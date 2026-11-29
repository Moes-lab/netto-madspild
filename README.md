# Madspilds-radaren

Studie- og øveprojekt om **datotjek, nedmærkning og madspild i Netto** · IT-arkitektur, 3. semester, Erhvervsakademi København

> [!IMPORTANT]
> Det her er et studieprojekt, ikke et officielt projekt fra Netto eller Salling Group. Det bruger kun **offentlige data** og egne observationer. Der står ingen navne og ingen interne tal.

## Hvad er projektet?

Netto sætter hver dag varer med kort dato ned med en gul etiket. Projektet undersøger, hvordan det foregår i dag, hvor der opstår spild, og hvordan data om de nedsatte varer kan hjælpe med at få flere af dem solgt og færre smidt ud.

**Problemformulering (udkast):** Hvordan kan Netto bruge data om nedsatte varer til at gøre nedmærkningen mere effektiv og mindske madspildet?

Projektet er nu et **øveprojekt**: fagets metoder (BPMN, Lean, 5 Whys, SIPOC, BMC, datamodel, dashboard og arkitektur) øves på en proces, vi kender indefra.

**Start her:** [Dokumentationen i `docs/`](docs/README.md) · [Status og plan](docs/projekt/status-og-plan.md)

## Indhold

| Mappe / fil | Indhold | I Git? |
|---|---|---|
| `hent.sh` | Henter dagens nedsatte varer fra Salling Groups API og gemmer én måling | ✅ |
| `docker-compose.yml` | Starter database, collector og dashboard | ✅ |
| `collector/` | Docker-image, der henter en måling hver time og lægger den i databasen | ✅ |
| `opdater.sh` | Samme som collectoren, men til Git Bash (bruges ikke automatisk mere) | ✅ |
| `dashboard/` | Eget dashboard i Next.js med grafer, live fra PostgreSQL (http://localhost:3001) | ✅ |
| `scripts/lav_csv.py` | Laver alle målinger om til én CSV-fil til Tableau | ✅ |
| `postgres-drizzle/` | Målingerne i PostgreSQL med Drizzle (Docker) | ✅ |
| `docs/` | Al dokumentation: analyse, empiri, data, teknik og logbog | ✅ |
| `.env` | API-nøglen (`SALLING_TOKEN`) | ❌ hemmelig |
| `data/` | Rådata: én JSON-fil pr. måling i `data/ÅÅÅÅ-MM-DD/TTMM.json` | ❌ |
| `export/` | `maalinger.csv` og Tableau-filer | ❌ |
| `hent.log`, `opdater.log` | Én linje pr. kørsel | ❌ |

## Kom i gang

### Det skal du have

| Værktøj | Bruges til |
|---|---|
| Git Bash | `hent.sh` og Git |
| Python 3 | `scripts/lav_csv.py` |
| Docker Desktop | Databaserne |
| Node.js og npm | Drizzle i `postgres-drizzle/` |
| Tableau Desktop | Dashboardet |

### 1. API-nøgle

Opret filen `.env` i projektmappen med én linje:

```text
SALLING_TOKEN=<din nøgle fra Salling Groups udviklerportal>
```

`.env` står i `.gitignore` og kommer aldrig i Git.

### 2. Hent en måling

```bash
./hent.sh
```

Målingen gemmes i `data/ÅÅÅÅ-MM-DD/TTMM.json`. Intet bliver overskrevet.

### 3. Lav CSV til Tableau

```bash
python scripts/lav_csv.py
```

Resultatet er `export/maalinger.csv`. Sådan åbnes den i Tableau: [docs/teknik/tableau.md](docs/teknik/tableau.md).

### 4. Start det hele med Docker Compose

```bash
docker compose up -d --build
```

Det starter databasen (`netto-postgres`), collectoren (`netto-collector`, henter data hver time kl. 7–22) og dashboardet (`netto-web`) på <http://localhost:3001>. API-dokumentation: <http://localhost:3001/api-docs>. Kræver `postgres-drizzle/.env` og `dashboard/.env.docker.local`, se [Kommandoer](docs/teknik/kommandoer.md).

### 5. Kun databasen (PostgreSQL med Drizzle, til udvikling)

```bash
cd postgres-drizzle
cp .env.example .env     # kun i postgres-drizzle/. Skift adgangskoden i den nye .env
docker compose up -d
npm install
npm run db:push
npm run seed
```

I PowerShell skrives `npm.cmd` i stedet for `npm`. Flere kommandoer: [docs/teknik/kommandoer.md](docs/teknik/kommandoer.md). Fejl: [docs/teknik/fejlfinding.md](docs/teknik/fejlfinding.md).

## Mappestruktur

```text
Netto-Madspild/
├── README.md               denne fil
├── hent.sh                 henter én måling
├── scripts/
│   └── lav_csv.py          data/ → export/maalinger.csv
├── postgres-drizzle/       PostgreSQL + Drizzle (Docker Compose)
├── docs/
│   ├── README.md           oversigt over al dokumentation
│   ├── ordliste.md         alle fagbegreber
│   ├── projekt/            case, status, beslutninger, kilder, kvalitetskrav
│   ├── analyse/            AS-IS, problemer og rodårsager, SIPOC, BMC
│   ├── empiri/             interviewguide, interview, bilag, møde
│   ├── praesentation/      slides til mødet med Netto
│   ├── data/               datakilde, målinger og fund, datamodel
│   ├── teknik/             opsætning, kommandoer, Tableau, fejlfinding
│   ├── logbog/             dag for dag
│   ├── bpmn/               AS-IS_Nedmaerkning.bpmn (Camunda)
│   └── sql/                schema.sql (MySQL)
├── data/                   rådata (ikke i Git)
├── export/                 CSV og Tableau (ikke i Git)
└── .env                    API-nøglen (ikke i Git)
```

## Regler i projektet

1. API-nøglen ligger kun i `.env`. Aldrig i kode, Git, en URL eller en chat.
2. Intet internt materiale fra Netto eller Salling Group, fx medarbejderportalen, uden skriftlig tilladelse.
3. Ingen navne, kun roller: souschef, distriktschef, medarbejder.
4. Ingen interne tal.
5. Rådata bliver ikke slettet eller overskrevet.
6. Kør aldrig `docker volume prune`, `docker system prune --volumes` eller `docker compose down -v`. Det sletter databaserne.

Begrundelserne står i [beslutningsloggen](docs/projekt/beslutninger.md).
