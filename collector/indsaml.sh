#!/bin/bash
# Én måling: hent fra API'et, læg i databasen, opdatér views. Slutter med kode 1 ved fejl.
# Kan også køres i hånden:  docker exec netto-collector bash /app/collector/indsaml.sh
export PGHOST=${PGHOST:-db} PGPORT=${PGPORT:-5432} PGUSER=${PGUSER:-netto} PGDATABASE=${PGDATABASE:-netto} PGPASSWORD="${PGPASSWORD:-$POSTGRES_PASSWORD}"
unset DATABASE_URL
cd /app
LOG=/app/opdater.log

ud=$(bash ./hent.sh)
echo "$ud"
if echo "$ud" | grep -q '^FEJL'; then
  echo "$(date) FEJL (collector-container): API'et svarede ikke med 200" >> "$LOG"
  exit 1
fi
if (cd postgres-drizzle && npx tsx src/seed.ts) >> "$LOG" 2>&1 \
   && psql -q -f postgres-drizzle/sql/tableau_maalinger.sql >> "$LOG" 2>&1; then
  echo "$(date) OK (collector-container): måling gemt og databasen opdateret" >> "$LOG"
else
  echo "$(date) FEJL (collector-container): databasen blev ikke opdateret (se linjerne ovenfor)" >> "$LOG"
  exit 1
fi
