#!/bin/bash
# Collectoren. Ved start bygges og ændres databasen efter data-model.md, "Ændringer og migrering" (R14):
#   1) vent på databasen
#   2) observerede_tabeller.sql, tableau_maalinger.sql og api_tabeller.sql (kan køres igen og igen)
#   3) er aendringer_001 ikke kørt: backup med pg_dump 17 til backup/ (genbruges samme dag), derefter
#   4) aendringer_001.sql i én transaktion. Fejler backup eller ændring, stopper collectoren med en besked
#   5) rettigheder.sql
#   6) oprydning efter et stop: kald og bestillinger, der stadig "kører", sættes til fejl (G25)
#   7) løkken: lige efter hver hele time kl. 7-22 (dansk tid) en planlagt måling, og hvert 20. sekund
#      bestillinger fra POST /api/indsamlinger (tabellen indsamling)
export PGHOST=db PGPORT=5432 PGUSER=netto PGDATABASE=netto PGPASSWORD="$POSTGRES_PASSWORD"
unset DATABASE_URL                       # .env-filens adresse peger på localhost og passer ikke inde i Docker
SQL=/app/postgres-drizzle/sql
LOG=/app/logs/opdater.log
mkdir -p /app/logs /app/backup
log()  { echo "$(date) $*" | tee -a "$LOG"; }
stop() { log "STOP (collector-container): $*"; exit 1; }
koer() { psql -q -v ON_ERROR_STOP=1 "$@" >> "$LOG" 2>&1; }

# 1
until pg_isready -q; do echo "Venter på databasen ..."; sleep 3; done

# 2
for f in observerede_tabeller tableau_maalinger api_tabeller; do
  koer -f "$SQL/$f.sql" || stop "$f.sql fejlede (se linjerne ovenfor)"
  log "Kørt: $f.sql"
done

# 3 og 4
koert=nej
if [ "$(psql -tAq -c "SELECT to_regclass('public.skemaaendring') IS NOT NULL")" = "t" ] \
   && [ "$(psql -tAq -c "SELECT count(*) FROM skemaaendring WHERE id = 'aendringer_001'")" = "1" ]; then
  koert=ja
fi
if [ "$koert" = nej ]; then
  version=$(pg_dump --version | grep -oE '[0-9]+' | head -1)
  [ "${version:-0}" -ge 17 ] || stop "pg_dump er version ${version:-?}. Den skal være 17 som serveren (G24). aendringer_001 er ikke kørt"
  BACKUP=$(ls -1 /app/backup/foer_aendringer_001_"$(date +%F)"_*.sql 2>/dev/null | head -1)
  if [ -n "$BACKUP" ] && [ -s "$BACKUP" ]; then
    log "Genbruger dagens backup: backup/$(basename "$BACKUP")"
  else
    BACKUP=/app/backup/foer_aendringer_001_$(date +%F_%H%M).sql
    if pg_dump -f "$BACKUP.tmp" 2>>"$LOG" && [ -s "$BACKUP.tmp" ]; then
      mv "$BACKUP.tmp" "$BACKUP"
      log "Backup gemt: backup/$(basename "$BACKUP")"
    else
      rm -f "$BACKUP.tmp"
      stop "Backuppen fejlede. aendringer_001 er ikke kørt"
    fi
  fi
  koer -v backup="backup/$(basename "$BACKUP")" -f "$SQL/aendringer_001.sql" \
    || stop "aendringer_001.sql fejlede og er rullet tilbage (se linjerne ovenfor)"
  log "Kørt: aendringer_001.sql"
fi

# 5
koer -f "$SQL/rettigheder.sql" || stop "rettigheder.sql fejlede (se linjerne ovenfor)"
log "Kørt: rettigheder.sql"

# 6
koer <<'SQL' || stop "Oprydningen fejlede (se linjerne ovenfor)"
UPDATE api_kald SET resultat = 'fejl', afsluttet = now()
WHERE resultat = 'koerer' AND startet < now() - interval '5 minutes';
UPDATE indsamling SET status = 'fejl', afsluttet = now(), besked = 'Collectoren blev genstartet under målingen. Bestil igen'
WHERE status = 'koerer';
SQL
log "Collector startet. Måling hver hele time kl. 7-22 og ved bestilling via API'et."

# 7
naeste=$(( $(date +%s) - $(date +%s) % 3600 + 3600 + 5 ))   # 5 sekunder efter næste hele time
while true; do
  # Bestilling fra API'et?
  id=$(psql -tAq -c "UPDATE indsamling SET status = 'koerer', startet = now()
                     WHERE id = (SELECT id FROM indsamling WHERE status = 'afventer' ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED)
                     RETURNING id" | grep -E '^[0-9]+$')
  if [ -n "$id" ]; then
    bash /app/collector/indsaml.sh manuel "$id"
    case $? in
      0) besked="Måling gemt" ;;
      2) besked="Salling blev ikke kaldt: højst 5 kald i timen og 15 minutter mellem bestillinger" ;;
      *) besked="Målingen fejlede. Se logs/opdater.log" ;;
    esac
    # Status ud fra kaldets resultat i kaldloggen: faerdig kun ved ok
    koer -v id="$id" -v besked="$besked" <<'SQL'
UPDATE indsamling i
SET status = CASE WHEN EXISTS (SELECT 1 FROM api_kald k WHERE k.indsamling_id = i.id AND k.resultat = 'ok')
                  THEN 'faerdig' ELSE 'fejl' END,
    afsluttet = now(), besked = :'besked'
WHERE i.id = :id;
SQL
  fi

  # Fast måling hver time
  if [ "$(date +%s)" -ge "$naeste" ]; then
    time=$((10#$(date +%H)))
    if [ "$time" -ge 7 ] && [ "$time" -le 22 ]; then bash /app/collector/indsaml.sh planlagt; fi
    naeste=$(( naeste + 3600 ))
  fi
  sleep 20
done
