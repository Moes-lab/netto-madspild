# Øvelse: Netto-målinger i PostgreSQL med Drizzle

Samme stak som eksamensprojektet (Postgres + Drizzle), øvet på Netto-data.

```
data/*.json  ──seed.ts──▶  PostgreSQL (Docker)  ──▶  Tableau / Next.js senere
```

## Første gang
```bash
cp .env.example .env            # skift adgangskoden i .env (begge steder)
cd ..
docker compose up -d --build    # collectoren anvender SQL-filerne i postgres-drizzle/sql/
cd postgres-drizzle
npm install
npm run seed                    # læs alle målinger i ../data ind
npm run db:studio               # se data i browseren
```

Databaseskemaet vedligeholdes i `sql/` og anvendes af collectoren ved opstart. Brug ikke `npm run db:push`; se [Drift](../docs/teknik/drift.md) for skemaændringer og backup.

## Filer
| Fil | Hvad den gør |
|---|---|
| `docker-compose.yml` | Starter Postgres i en container med et volume |
| `src/db/schema.ts` | Tabellerne `store`, `product`, `measurement` i TypeScript |
| `drizzle.config.ts` | Fortæller drizzle-kit, hvor skema og database er |
| `src/seed.ts` | Læser `../data/ÅÅÅÅ-MM-DD/TTMM.json` og gemmer i databasen |
| `.env` | Adgangskode og database-URL. Kommer aldrig i Git |
