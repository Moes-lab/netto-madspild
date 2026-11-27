# Øvelse: Netto-målinger i PostgreSQL med Drizzle

Samme stak som eksamensprojektet (Postgres + Drizzle), øvet på Netto-data.

```
data/*.json  ──seed.ts──▶  PostgreSQL (Docker)  ──▶  Tableau / Next.js senere
```

## Første gang
```bash
cp .env.example .env            # skift adgangskoden i .env (begge steder)
npm install drizzle-orm postgres dotenv
npm install -D drizzle-kit tsx typescript @types/node
docker compose up -d            # start Postgres på port 5434
npm run db:push                 # opret tabellerne ud fra src/db/schema.ts
npm run seed                    # læs alle målinger i ../data ind
npm run db:studio               # se data i browseren
```

## Filer
| Fil | Hvad den gør |
|---|---|
| `docker-compose.yml` | Starter Postgres i en container med et volume |
| `src/db/schema.ts` | Tabellerne `store`, `product`, `measurement` i TypeScript |
| `drizzle.config.ts` | Fortæller drizzle-kit, hvor skema og database er |
| `src/seed.ts` | Læser `../data/ÅÅÅÅ-MM-DD/TTMM.json` og gemmer i databasen |
| `.env` | Adgangskode og database-URL. Kommer aldrig i Git |
