# Drift

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-12-01 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Sådan holdes løsningen kørende og data sikre: backup før skemaændringer og før aflevering, ugentlig kopi af rådata, to måder at gendanne på, en ren checkout som bevis for, at løsningen kan bygges fra Git, og sikkerheden i drift (HTTPS, cookie og databaseport). Kommandoerne står i [quickstart.md](../../specs/001-madspilds-radar/quickstart.md), og her står reglerne og resultaterne.

| Begreb | Forklaring |
|---|---|
| **Observerede data** | Målingerne fra Salling Groups API: `store`, `product` og `measurement`, og rådatafilerne i `data/`. De ændres aldrig (princip III) |
| **Registrerede data** | Det, butikken selv skriver: kvitteringer, genvurderinger, rabatregler, brugere, bestillinger og kaldloggen |
| **Volumen** | Docker-mappen, hvor databasen ligger. Den hedder `postgres-drizzle_netto-pgdata` |

---

## 1. To regler, der aldrig brydes

| Regel | Hvorfor |
|---|---|
| Kør **aldrig** `docker compose down -v` | `-v` sletter volumen og dermed alle registrerede data. Brug `docker compose down` eller `docker compose stop` |
| Brug **ikke** `npm run db:push` i `postgres-drizzle/` | Drizzle kender ikke views, triggere, rettigheder og kaldloggen og kan slette dem (G14). Skemaet bygges af collectoren med SQL-filerne i `postgres-drizzle/sql/` |

## 2. Backup

| Hvornår | Hvad | Hvordan |
|---|---|---|
| Før en skemaændring | Hele databasen | Collectoren tager selv en backup i `backup/foer_<ændring>_<dato>.sql`, før den kører ændringen, og stopper, hvis backuppen fejler. Tag alligevel en manuel backup (quickstart §2) |
| Før aflevering og før en pilot | Hele databasen | `pg_dump` i containeren og `docker cp` ud til `backup/netto_ÅÅÅÅ-MM-DD_TTMM.sql` (quickstart §2) |
| Hver uge | Rådata i `data/` | `robocopy data <ekstern disk>\netto-raadata /E`. Kopien skal ligge uden for projektmappen og computeren |

`backup/` og `data/` er uden for Git. Backupfilerne indeholder brugernes adgangskode-hash, men ingen navne (HC-10).

## 3. De to gendannelser

Begge gendanner til en midlertidig database ved siden af `netto`, så de rigtige data ikke røres (quickstart §9).

| Gendannelse | Hvad den dækker | Afprøvet | Resultat |
|---|---|---|---|
| 1. Målinger fra rådata | `store`, `product` og `measurement` bygges igen fra alle filer i `data/` med `seed.ts` | 01/12 kl. 17:03 | Bestået. 86 filer indlæst på 9 sekunder. `netto` og `netto_gendan` har begge 5.375 målinger fordelt på 75 måletidspunkter, 3 butikker og 335 varer |
| 2. Registrerede data fra backup | Alle tabeller fra `backup/netto_2026-12-01_1702.sql` (940 kB) | 01/12 kl. 17:04 | Bestået. Samme tal som lige efter backuppen: 0 kvitteringer, 0 genvurderinger, 4 rabatregler, 2 brugere, 1 bestilling, 13 kald og 5.375 målinger. `skemaaendring` har `aendringer_001` |

De midlertidige databaser er slettet igen. Ved en fuld gendannelse på en ny server laves `dashboard_app` og `dashboard_laeser` først med `approlle.sql` og `laeserolle.sql`, fordi `pg_dump` ikke tager databasebrugerne med.

## 4. Ren checkout

Afleveringsporten kræver, at løsningen kan bygges og startes fra Git kun med de dokumenterede trin og eksempelfilerne (quickstart §10). Den køres med en tom testvolumen (`PGDATA_VOLUME=netto-test-pgdata`), så de rigtige data ikke røres, og mellem to hele timer, så ingen planlagt måling går tabt.

| Afprøvet | Resultat |
|---|---|
| Ikke endnu | Venter på, at ændringerne fra feature 001 er committet. En klon af repoet indeholder kun det committede |

## 5. Sikkerhed i drift

| Emne | Lokalt | I drift |
|---|---|---|
| HTTPS | Nej, `http://localhost:3001` | HTTPS afsluttes i driftsplatformens load balancer foran `web`. Kun HTTPS (OpenAPI-serveren er en pladsholder) |
| Cookie `radar_session` | `HttpOnly`, `SameSite=Strict`, uden `Secure` (`COOKIE_SECURE=0`) | `Secure` sættes, når load balanceren sender `X-Forwarded-Proto: https`. Sæt også `COOKIE_SECURE=1` i `dashboard/.env.docker.local` |
| Sessionens levetid | 8 timer (én vagt) | Samme |
| Loginspærring | 5 forkerte forsøg pr. brugernavn pr. 15 minutter, gemt i `login_forsoeg`, så den holder efter en genstart (HC-09) | Samme |
| Databaseport | `127.0.0.1:5434`, kun fra samme maskine | Samme. Porten må ikke åbnes udadtil. Tableau Desktop forbinder som `dashboard_laeser` |
| Databasebrugere | `netto` (administrator, kun collectoren og administratoren), `dashboard_app` (web), `dashboard_laeser` (Tableau, kun læsning af de godkendte views) | Skift alle standardadgangskoder før drift |
| Hemmeligheder | `.env`, `postgres-drizzle/.env`, `dashboard/.env.local` og `dashboard/.env.docker.local` er uden for Git. Kun `*.example` med pladsholdere er i Git | Samme. `SESSION_SECRET` er mindst 32 tilfældige tegn og skiftes, hvis den kan være lækket (igangværende spærringer forsvinder så) |
| Testbrugere | Numre fra 9001 | Sættes til `aktiv = false`, når der ikke testes |

## 6. Overvågning

| Hvad | Hvor | Grænse |
|---|---|---|
| Planlagte målinger | `api_kald` (quickstart §8, NFR-002) | Mindst 107 af 112 planlagte kørsler om ugen |
| Kaldgrænser | `api_kald` (quickstart §8, HC-08) | Højst 5 kald i én time og ingen manuelle kald under 15 minutter efter forrige kald |
| Forældede tal | `/api/datastatus` | `foraeldet` er `true`, når seneste vellykkede måling er over 120 minutter gammel kl. 7–22 |
| Log | `logs/opdater.log` og `logs/hent.log` | `FEJL` og `IKKE KALDT` læses igennem |

Collectoren henter kun, mens computeren og Docker kører. Står maskinen slukket eller sover, mangler de planlagte målinger i den periode (fx 01/12 kl. 7–10).

Se også [Teknisk opsætning](teknisk-opsaetning.md), [Kommandoer](kommandoer.md), [Fejlfinding](fejlfinding.md) og [Testplan](testplan.md).
