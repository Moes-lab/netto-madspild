#!/usr/bin/env bash
# Henter en ny måling og lægger den i PostgreSQL, så Tableau viser de nyeste data.
# Køres af Windows Opgavestyring (se docs/teknik/tableau.md) eller i hånden: ./opdater.sh
cd "$(dirname "$0")"
LOG=opdater.log

./hent.sh

if docker ps --format '{{.Names}}' 2>/dev/null | grep -qx 'netto-postgres'; then
  if (cd postgres-drizzle && npm run --silent seed) >> "$LOG" 2>&1 \
     && docker exec -i netto-postgres psql -q -U netto -d netto < postgres-drizzle/sql/tableau_maalinger.sql >> "$LOG" 2>&1; then
    echo "$(date) OK: måling gemt og databasen opdateret" >> "$LOG"
  else
    echo "$(date) FEJL: databasen blev ikke opdateret (se linjerne ovenfor)" >> "$LOG"
  fi
else
  echo "$(date) netto-postgres kører ikke: kun JSON-filen er gemt. Den kommer med næste gang." >> "$LOG"
fi
