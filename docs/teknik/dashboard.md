# Dashboard: Madspilds-radaren

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Projektets eget dashboard er en lille Next.js-app i mappen `dashboard/`. Den læser live fra PostgreSQL og viser fire nøgletal og fire grafer. Den afløser Tableau i Netto-projektet. Data opdateres hver time af `opdater.sh`, og siden henter nye tal hvert 5. minut. Åbn den på <http://localhost:3001>.

| Begreb | Forklaring |
|---|---|
| **Next.js** | Et framework til webapps med React. Siden bygges på serveren, så databasen aldrig er synlig i browseren. |
| **React** | Et JavaScript-bibliotek til at bygge brugerflader af komponenter. |
| **Recharts** | Et React-bibliotek til grafer (linje, søjle osv.). |
| **Server component** | En del af siden, der kører på serveren og må tale med databasen. |
| **Client component** | En del af siden, der kører i browseren, fx graferne og den automatiske opdatering. |
| **REST-endpoint** | En adresse, der giver data som JSON, her `GET /api/oversigt?butik=…&kategori=…&fra=…&til=…`. |
| **View** | En gemt SQL-forespørgsel, der kan bruges som en tabel. Dashboardet bruger `tableau_dashboard`. |

---

## Hvad dashboardet viser

| Del | Viser | Spørgsmål, den besvarer |
|---|---|---|
| Filtre | Butik, kategori og periode. Valget står i adresselinjen, så et udsnit kan gemmes som bogmærke | Hvordan ser det ud i min butik? |
| Nøgletal | Nedsatte varer i seneste måling, gennemsnitlig rabat, rabat på kød mod andre varer, antal målinger | Hvordan ser det ud lige nu? |
| Nedsatte varer over tid | Én linje pr. butik, ét punkt pr. måling. Klik i forklaringen for at skjule en butik | Svinger antallet med dag og tidspunkt? |
| Hvad bliver sat ned? | Antal pr. kategori. Orange = lav rabat (under 28 %). Klik på en søjle for at filtrere | Hvilke varegrupper sættes ned, og hvor meget? |
| Rabatniveau pr. kategori | Under 30 %, 30–49 % og 50 % eller mere, stablet | Hvem får de store rabatter? (P2) |
| Kød mod andre varer | Gennemsnitlig rabat | Støtter data RC5? |
| Varer i seneste måling | De konkrete varer med laveste rabat først (højst 25) | Hvilke varer skal sættes ned igen i dag? (TO-BE-10) |

Målgruppe: souschef og butikschef (overblik i butikken) og driftsudvikling i Netto (mønstre på tværs). Testkørsler er fjernet i view'en.

## Sådan hænger det sammen

```mermaid
flowchart LR
    API["Salling Food Waste API"] --> O["opdater.sh<br/>hver time 7–22"]
    O --> DB[("PostgreSQL<br/>netto-postgres:5434")]
    DB --> V["view tableau_dashboard"]
    V --> S["Next.js-server<br/>lib/data.ts (SQL)"]
    S --> P["Siden /<br/>grafer i browseren"]
    S --> R["GET /api/oversigt<br/>JSON"]
```

Det er de tre lag fra faget: **præsentation** (siden og graferne), **logik** (`lib/data.ts`, der regner tallene i SQL) og **data** (PostgreSQL). Graferne får kun færdige tal.

## Filer

| Fil | Indhold |
|---|---|
| `dashboard/app/page.tsx` | Selve siden med nøgletal og grafer |
| `dashboard/components/Grafer.tsx` | De fire grafer (Recharts) |
| `dashboard/components/Filtre.tsx` | Filtrene øverst (skriver valget i adresselinjen) |
| `dashboard/components/AutoOpdater.tsx` | Henter nye tal hvert 5. minut |
| `dashboard/lib/data.ts` | SQL-forespørgslerne mod view'en |
| `dashboard/lib/db.ts` | Forbindelsen til PostgreSQL |
| `dashboard/app/api/oversigt/route.ts` | REST-endpoint med de samme tal som JSON |
| `dashboard/.env.local` | `DATABASE_URL` (kopieret fra `postgres-drizzle/.env`, ikke i Git) |
| `postgres-drizzle/sql/tableau_maalinger.sql` | View'erne `tableau_maalinger` og `tableau_dashboard` |

## Start og stop

Kør i mappen `dashboard/` (i PowerShell: `npm.cmd`):

| Hvad | Kommando |
|---|---|
| Første gang | `npm install` og opret `.env.local` med linjen `DATABASE_URL=…` fra `postgres-drizzle/.env` |
| Udvikling (genindlæser ved ændringer) | `npm run dev` |
| Byg og kør | `npm run build` og derefter `npm run start` |
| Åbn | <http://localhost:3001> |

I drift kører dashboardet i containeren `netto-web` (`docker compose up -d` i projektmappen) og logger ind som `dashboard_laeser`, der kun må læse. `npm run dev` bruges kun til udvikling. API-dokumentation: <http://localhost:3001/api-docs>.

> [!NOTE]
> Eksamensopgaven nævner Tableau som et eksempel under forretningsanalyse. I Netto-projektet bruger vi vores eget dashboard. Gruppens eksamenscase kan stadig kræve Tableau. Filerne i `tableau/` er ikke færdige og bruges ikke.
