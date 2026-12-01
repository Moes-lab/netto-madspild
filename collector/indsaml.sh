#!/bin/bash
# Én måling: tjek grænserne og skriv kaldet i kaldloggen, hent fra API'et, læg den nye fil i databasen, opdatér views.
#   bash /app/collector/indsaml.sh planlagt           den faste måling hver hele time
#   bash /app/collector/indsaml.sh manuel <id>        en bestilling fra POST /api/indsamlinger (indsamling.id)
# Kan også køres i hånden:  docker exec netto-collector bash /app/collector/indsaml.sh planlagt
# Slutkoder: 0 = måling gemt, 1 = kaldet eller indlæsningen fejlede, 2 = Salling blev ikke kaldt (grænse eller ingen kaldlog).
# Grænserne (HC-08) tjekkes i samme SQL-sætning, som skriver rækken i api_kald, før Salling kaldes (ADR-03, G23):
#   højst 5 kald den seneste time, ved manuel intet kald de seneste 15 minutter, ved planlagt kun ét planlagt kald pr. hele time.
export PGHOST=${PGHOST:-db} PGPORT=${PGPORT:-5432} PGUSER=${PGUSER:-netto} PGDATABASE=${PGDATABASE:-netto} PGPASSWORD="${PGPASSWORD:-$POSTGRES_PASSWORD}"
unset DATABASE_URL
cd /app
mkdir -p /app/logs
LOG=/app/logs/opdater.log
log() { echo "$(date) $*" >> "$LOG"; }

ART="$1"; IID="${2:-}"
case "$ART" in
  planlagt) IID="" ;;
  manuel)   [[ "$IID" =~ ^[0-9]+$ ]] || { echo "Brug: indsaml.sh manuel <indsamling-id>" >&2; exit 1; } ;;
  *)        echo "Brug: indsaml.sh planlagt | manuel <indsamling-id>" >&2; exit 1 ;;
esac

# Før kaldet: én sætning tjekker grænserne og skriver rækken. pg_advisory_xact_lock gør, at to kørsler
# på samme tid ikke begge kan se "under grænsen" (G26). Ingen række tilbage = Salling kaldes ikke.
KALD=$(psql -tA -v ON_ERROR_STOP=1 -v art="$ART" -v iid="$IID" 2>>"$LOG" <<'SQL' | grep -E '^[0-9]+$' | tail -1
\set QUIET on
BEGIN;
SELECT pg_advisory_xact_lock(hashtext('api_kald'));
INSERT INTO api_kald (art, indsamling_id)
SELECT :'art', NULLIF(:'iid', '')::int
WHERE (SELECT count(*) FROM api_kald WHERE startet > now() - interval '1 hour') < 5
  AND (:'art' <> 'manuel' OR NOT EXISTS (
        SELECT 1 FROM api_kald WHERE startet > now() - interval '15 minutes'))
  AND (:'art' <> 'planlagt' OR NOT EXISTS (
        SELECT 1 FROM api_kald WHERE art = 'planlagt'
          AND date_trunc('hour', startet AT TIME ZONE 'Europe/Copenhagen') = date_trunc('hour', now() AT TIME ZONE 'Europe/Copenhagen')))
RETURNING id;
COMMIT;
SQL
)
if [ -z "$KALD" ]; then
  log "IKKE KALDT (collector-container, $ART${IID:+ $IID}): grænsen for kald er nået, eller kaldloggen kunne ikke skrives (HC-08)"
  exit 2
fi

# Kaldet. hent.sh slutter med "RESULTAT <http-status> <fil relativt til data/>"
ud=$(bash ./hent.sh 2>>"$LOG")
echo "$ud"
read -r _ STATUS FIL <<< "$(echo "$ud" | grep '^RESULTAT ' | tail -1)"
[[ "$STATUS" =~ ^[0-9]+$ ]] || STATUS=0

RES=fejl; MAALT=""
if [ "$STATUS" = "200" ] && [ -n "$FIL" ]; then
  # Kun den nye fil indlæses (T028). ok kræver, at filen er gemt OG databasen opdateret.
  if (cd postgres-drizzle && npx tsx src/seed.ts "$FIL") >> "$LOG" 2>&1 \
     && psql -q -v ON_ERROR_STOP=1 -f postgres-drizzle/sql/tableau_maalinger.sql >> "$LOG" 2>&1; then
    RES=ok
    navn=${FIL##*/}
    MAALT="${FIL%%/*} ${navn:0:2}:${navn:2:2}"     # dansk tid fra mappe og filnavn, fx "2026-11-30 09:00"
    log "OK (collector-container, $ART): måling gemt i data/$FIL og databasen opdateret"
  else
    log "FEJL (collector-container, $ART): data/$FIL er gemt, men databasen blev ikke opdateret (se linjerne ovenfor)"
  fi
else
  log "FEJL (collector-container, $ART): API'et svarede $STATUS. Svaret er gemt i data/${FIL:-?}"
fi

# Efter kaldet: resultatet i kaldloggen. Skrives altid, også ved fejl.
psql -q -v ON_ERROR_STOP=1 -v id="$KALD" -v status="$STATUS" -v fil="$FIL" -v res="$RES" -v maalt="$MAALT" >> "$LOG" 2>&1 <<'SQL'
UPDATE api_kald
SET http_status = :status, fil = NULLIF(:'fil', ''), resultat = :'res',
    maalt = NULLIF(:'maalt', '')::timestamp, afsluttet = now()
WHERE id = :id;
SQL

[ "$RES" = ok ] && exit 0 || exit 1
