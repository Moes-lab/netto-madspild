#!/bin/bash
# Collectoren:
#  1) lige efter hver hele time kl. 7-22 (dansk tid) tages en måling
#  2) hvert 20. sekund ses efter anmodninger fra POST /api/indsamlinger (tabellen indsamling)
export PGHOST=db PGPORT=5432 PGUSER=netto PGDATABASE=netto PGPASSWORD="$POSTGRES_PASSWORD"
unset DATABASE_URL                       # .env-filens adresse peger på localhost og passer ikke inde i Docker

until pg_isready -q; do echo "Venter på databasen ..."; sleep 3; done
psql -q -f /app/postgres-drizzle/sql/tableau_maalinger.sql   # views
psql -q -f /app/postgres-drizzle/sql/api_tabeller.sql        # API'ets tabeller
echo "$(date) Collector startet. Måling hver hele time kl. 7-22 og ved anmodning via API'et."

naeste=$(( $(date +%s) - $(date +%s) % 3600 + 3600 + 5 ))   # 5 sekunder efter næste hele time
while true; do
  # Anmodning fra API'et?
  id=$(psql -tAq -c "UPDATE indsamling SET status = 'koerer', startet = now()
                     WHERE id = (SELECT id FROM indsamling WHERE status = 'afventer' ORDER BY id LIMIT 1)
                     RETURNING id")
  if [ -n "$id" ]; then
    if bash /app/collector/indsaml.sh; then
      psql -q -c "UPDATE indsamling SET status = 'faerdig', afsluttet = now(), besked = 'Måling gemt' WHERE id = $id"
    else
      psql -q -c "UPDATE indsamling SET status = 'fejl', afsluttet = now(), besked = 'Se opdater.log' WHERE id = $id"
    fi
  fi

  # Fast måling hver time
  if [ "$(date +%s)" -ge "$naeste" ]; then
    time=$((10#$(date +%H)))
    if [ "$time" -ge 7 ] && [ "$time" -le 22 ]; then bash /app/collector/indsaml.sh; fi
    naeste=$(( naeste + 3600 ))
  fi
  sleep 20
done
