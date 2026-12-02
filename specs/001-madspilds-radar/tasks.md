---
description: "Opgaveliste for Madspilds-radaren (feature 001)"
---

# Tasks: Madspilds-radaren – datotjek og nedmærkning

**Input**: Designdokumenterne i `specs/001-madspilds-radar/`

**Prerequisites**: [plan.md](plan.md) og [spec.md](spec.md) (påkrævet), [research.md](research.md), [data-model.md](data-model.md), [contracts/api-aendringer.md](contracts/api-aendringer.md), [contracts/skaermbilleder.md](contracts/skaermbilleder.md) og [quickstart.md](quickstart.md)

**Tests**: Påkrævet af princip VI. En ny test skrives først og ses fejle. Testene kører mod den rigtige server og PostgreSQL uden mocks. Testnavne i anførselstegn skal hedde præcis sådan: navnene fra [plan.md](plan.md#test-og-hc-beviser) og [contracts/api-aendringer.md](contracts/api-aendringer.md) er HC-beviserne. Et navn markeret "(nyt navn)" står ikke i planen og føres ind i testplanen.

**Organization**: Opgaverne er delt efter user story, så hver historie kan bygges og afprøves for sig. Det, prototypen allerede har bygget, står som `[X]` med filen. Nye opgaver dækker kun det, der mangler.

> [!NOTE]
> **Kort fortalt**
> 112 opgaver. 18 er allerede løst i prototypen og står som `[X]`: de tre services, API'et med login, collectoren, overblikket og testpakken. De 94 åbne opgaver bygger fire ting: skærmene til de to brugerflows (dagens liste med kvittering og listen kl. 14), én regel for anbefalet rabat, databasens værn for HC-reglerne (kaldlog, loginspærring, områder og Standard) og tests med kendte tal i en fixtur-database. MVP er US1–US4. Flow A afprøves efter US3 og Flow B efter US4. Fase 13 lukker de sidste huller i HC-tabellen, og fase 14 klargør afleveringen.

## Format: `[ID] [P?] [Story] Description`

- `[X]`: findes i prototypen. Filen står i opgaven. Den ændres kun, når en åben opgave siger det.
- `[P]`: rækkefølgen er fri i forhold til andre `[P]`-opgaver i samme fase: andre filer og ingen åben opgave, den venter på.
- `[USn]`: hører til user story n i [spec.md](spec.md). Fase 1, 2, 13 og 14 har ingen historie.
- **Felter i data-model.md:** Et felt med regler står som `tabel.felt` og henviser til [data-model.md](data-model.md), hvor reglen står. Reglen gentages ikke her. Står der en regel i opgaven, er det en tilføjelse eller en stramning, og det står der.
- ID'erne henviser til spec'en (US, FR, NFR, SC og D), research (G og R), kontrakten (K), planen (O og ADR), beslutningsloggen (B) og constitution (HC og principperne I–IX).

## Stier

Alle stier er fra projektets rodmappe:

- **Web (skærme og REST-API):** `dashboard/` med `app/`, `components/`, `lib/`, `scripts/` og `tests/`
- **Collector:** `collector/` og `hent.sh`
- **Database:** `postgres-drizzle/sql/` (kilden til skemaet) og `postgres-drizzle/src/`
- **Dokumentation:** `docs/` og `specs/001-madspilds-radar/`

## Arbejdsregler

1. Én agent ad gangen. Kun Codex skriver kode under `/speckit-implement` ([guiden](../../docs/projekt/spec-kit-guide.md)).
2. Kør `npm test` i `dashboard/` efter hver opgave, og `npm run test:enhed` og `npm run test:fixtur`, når opgaven rører dem. En ny test må fejle, indtil opgaven, der får den til at bestå, er lavet. Commit først, når hele pakken består (Før commit i constitution).
3. Byg og start web igen efter en ændring: `docker compose build web` og `docker compose up -d web`. Ændringer i container-, compose- eller skemafiler prøves med `docker compose up -d --build` af alle services.
4. Kontrakten `dashboard/public/openapi.yaml` ændres i samme commit som koden (V).
5. Ingen personnavne, hemmeligheder eller rådata i diffen. API-nøglen sendes kun i `Authorization`-headeren.
6. Observerede data ændres aldrig. Testdata laves af testbrugerne og ryddes op ud fra `oprettet_af`. Tal, der skal være kendte, testes i fixturen. Salling kaldes kun i særkørslen med `INDSAMLING=1`.
7. Kør aldrig `docker compose down -v`.

## Fund fra /speckit-tasks

| Fund | Opgave |
| --- | --- |
| Testbrugerne `souschef-test`, `medarbejder-test` og `souschef-test2` er ikke rolle og nummer (HC-10, FR-031). data-model.md og quickstart.md er rettet efter `/speckit-analyze`. Databasen og testfilen mangler | T006 |
| `api_tabeller.sql` lægger en slettet rabatregel tilbage ved hver start. En slettet "Kød & fisk" kommer igen som aktiv og uden pilot (G22, FR-023, FR-025) | T073 |
| Web godkender en bestilling op til 20 sekunder, før collectoren tager den, og et planlagt kald kan komme imellem. Collectoren skal derfor tjekke grænserne igen i den SQL-sætning, der skriver kaldet (G23, HC-08) | T030 |
| `dashboard_app` har kun `SELECT` på `bruger`, så HC-10-testen af brugernavnet kan ikke køre som webserverens bruger. Den del kører som `netto` i fixturen | T020 |
| Migreringen omdøber `kommentar`, så webserveren uden K04 svarer 500 på kvitteringer og genvurderinger. K04 og migreringen skal i drift samtidig | T033, T037 |
| Områdetriggeren og de andre `CHECK` giver samme fejlkode (23514). `koer()` skal skelne på navnet på reglen | T025, T032 |
| `pg_dump` skal have samme major-version som serveren. Ellers fejler backuppen, og migreringen køres aldrig (G24) | T011, T031 |
| Unit testene importerer `.ts`-filer med endelsen. Det kræver `allowImportingTsExtensions`, ellers fejler `next build` | T007 |
| Fixtur-testene afhænger af klokken (datastatus kl. 7–22 og datoskift ved midnat) | T019 |
| Flow B i quickstart §7 har trin fra US8 og US10, men Flow B skal kunne gennemføres uden dem. Trinnene er markeret i quickstart.md efter `/speckit-analyze` | T069 |
| En bestilling, der står som `koerer`, når collectoren stopper, blokerer nye bestillinger med 409 (G25) | T031 |
| To samtidige bestillinger kan begge blive oprettet (G26) | T090 |
| Testen af sjette loginforsøg med rigtig adgangskode spærrer brugeren i 15 minutter. Den skal køre i fixturen | T094 |
| `tableau/Netto-dashboard.twb` forbinder som `netto` (ejeren). Constitution tillader kun Tableau at læse direkte med en bruger, der kun kan læse de godkendte views (V, B12). Fundet under `/speckit-analyze` | T108 |

---

## Fase 1: Opsætning (Setup)

**Formål**: Godkendte beslutninger, låste versioner, eksempelfiler, testplanens skelet og en sikrere Compose-opsætning.

### Findes i prototypen (opsætning)

- [X] T001 Tre services `db`, `collector` og `web` med healthcheck på `db` og ekstern volumen (B20, VII) i `docker-compose.yml`, `collector/Dockerfile` (`node:22-alpine` med bash, curl, psql og tzdata) og `dashboard/Dockerfile` (standalone-build).
- [X] T002 Kontrakttests mod den kørende server og den rigtige database, bl.a. "Roller: 401 uden login, 403 for forkert rolle og for anden butik" og "Metoder, der ikke findes, giver 405", i `dashboard/tests/api.test.mjs` med scriptet `test` i `dashboard/package.json`. Kaldet til Salling køres kun med `INDSAMLING=1`.
- [X] T003 Kontrakten OpenAPI 1.0.0 i `dashboard/public/openapi.yaml`, vist med Swagger UI i `dashboard/app/api-docs/page.tsx`.
- [X] T004 Eksempelfil med pladsholdere til databasen i `postgres-drizzle/.env.example`.

### Nye opgaver (opsætning)

- [X] T005 Få B15–B21 godkendt af projektgruppen (O4, IX). Fjern noten under tabellen i `docs/projekt/beslutninger.md`, og skriv udfaldet ved O4 i `specs/001-madspilds-radar/plan.md`. Afvises B15, laves K01–K04 i `/api/v2` efter princip V, og `plan.md` og `contracts/api-aendringer.md` rettes, før fase 2 begynder. Afvises en af B16–B21, rettes planen og de opgaver her, der bygger på den.
- [X] T006 Omdøb testbrugerne til rolle og nummer efter data-model.md `bruger.brugernavn` og quickstart §4 (HC-10, FR-031, NFR-007): `souschef-test` → `souschef-9001`, `medarbejder-test` → `medarbejder-9001` og `souschef-test2` → `souschef-9002` (butik B). Ret brugernavnene i `dashboard/tests/api.test.mjs`, og omdøb de eksisterende brugere med `psql` som `netto` (`UPDATE bruger SET brugernavn = …`), så `npm test` stadig består, og så migreringens tjek af brugernavne (T024) ikke stopper. Findes `souschef-test2` ikke, oprettes `souschef-9002` i butik B med `dashboard/scripts/opret-bruger.mjs`. Design-dokumenterne er allerede rettet.
- [X] T007 [P] Lås versionerne og tilføj test-scripts (G8, R16, R19) i `dashboard/package.json`, `dashboard/package-lock.json` og `dashboard/tsconfig.json`:
  - `^`-versioner fra R16 i stedet for `latest`
  - `test:enhed`: `node --test "tests/enhed/*.test.ts"`
  - `test:fixtur`: `node --env-file-if-exists=.env.local --env-file-if-exists=../postgres-drizzle/.env --test tests/fixtur.test.mjs`
  - `"allowImportingTsExtensions": true` og `"erasableSyntaxOnly": true` i `tsconfig.json`, så unit testene kan importere `lib/*.ts` med endelsen, og `next build` stadig består
  - kør `npm install`, og commit lockfilen
- [X] T008 [P] Læg eksempelfiler med pladsholdere i Git, og hold de nye mapper uden for Git (R14, G19): `.env.example` (`SALLING_TOKEN=<pladsholder>`), `dashboard/.env.docker.example` (`PGPASSWORD`, `SESSION_SECRET` på mindst 32 tegn og `COOKIE_SECURE=0`) og `/backup/` og `/logs/` i `.gitignore`.
- [X] T009 [P] Lav testplanen `docs/teknik/testplan.md` (VI): én række pr. HC-regel med bevistype og de præcise testnavne fra plan.md, særkørslerne og de manuelle trin fra quickstart §6, kolonner til dato og resultat, afsnit til accepttest og NFR-målinger og variablerne i `dashboard/.env.local` med pladsholdere: `BASE_URL`, `TEST_SOUSCHEF_ADGANGSKODE`, `TEST_MEDARBEJDER_ADGANGSKODE`, `TEST_SOUSCHEF2_ADGANGSKODE` og `TEST_DATABASE_URL=postgres://dashboard_app:<adgangskode>@localhost:5434/netto`. Hold de tre valideringsresultater adskilt (IX): bevis i test, accepttest og målt effekt.
- [X] T010 [P] Bind databasen til `127.0.0.1:5434:5432` (R15, G10), montér `./logs:/app/logs` og `./backup:/app/backup` i stedet for filerne `hent.log` og `opdater.log` (G19), og lad volumennavnet være `${PGDATA_VOLUME:-postgres-drizzle_netto-pgdata}` (R14) i `docker-compose.yml`. Flyt logfilerne til `logs/` i `hent.sh`, `collector/indsaml.sh` og `collector/loop.sh`. Tjek med `docker compose up -d --build` og `docker compose port db 5432`.
- [X] T011 [P] Installér `postgresql17-client` i stedet for `postgresql-client` i `collector/Dockerfile` (G24), så `pg_dump` har samme major-version som serveren (`postgres:17`). En ældre `pg_dump` kan ikke tage backup af en nyere server, og uden backup køres migreringen ikke (T031).

**Checkpoint**: Beslutningerne er godkendt, eller planen er rettet. Testbrugerne hedder rolle og nummer. Versioner, eksempelfiler og testplanens skelet ligger i Git, og `npm test` består.

---

## Fase 2: Fundament (Foundational, blokerer alle historier)

**Formål**: Skemaændringen, kaldloggen, de faste bemærkninger (K04), fixturen og de fælles skærmdele.

**⚠️ Ingen historie kan begynde, før fasen er færdig.** T017–T037 er ét samlet skift: migreringen omdøber `kommentar`, så K04, collectorens nye startrækkefølge og migreringen skal i drift samtidig. Afprøv SQL-filerne i fixturen (`npm run test:fixtur`) undervejs, aldrig mod `netto`, og commit, når T037 er kørt, og alle tre testpakker består.

### Findes i prototypen (fundament)

- [X] T012 Observerede tabeller med `UNIQUE (measured_at, store_id, offer_ean)` i `postgres-drizzle/src/db/schema.ts`, indlæst uændret fra rådatafilerne med `ON CONFLICT DO NOTHING` i `postgres-drizzle/src/seed.ts`, og views `tableau_maalinger` og `tableau_dashboard` (uden testkørsler) i `postgres-drizzle/sql/tableau_maalinger.sql`. Felter i data-model.md: `tableau_maalinger.maalt`, `tableau_maalinger.dato`, `tableau_maalinger.butik`, `tableau_maalinger.kategori`, `tableau_maalinger.rabat_pct`, `tableau_maalinger.rabat_niveau`, `tableau_maalinger.er_koed`, `tableau_maalinger.antal`, `tableau_maalinger.tilbud_slut` og `tableau_maalinger.testkoersel`.
- [X] T013 API-tabellerne med `UNIQUE` og `CHECK` i `postgres-drizzle/sql/api_tabeller.sql` og rollerne med rettigheder i `postgres-drizzle/sql/approlle.sql` og `postgres-drizzle/sql/laeserolle.sql`. Felter i data-model.md: `kvittering.id`, `kvittering.store_id`, `kvittering.omraade`, `kvittering.dato`, `kvittering.rolle`, `kvittering.oprettet`, `genvurdering.id`, `genvurdering.store_id`, `genvurdering.offer_ean`, `genvurdering.dato`, `genvurdering.status`, `genvurdering.ny_rabat`, `genvurdering.opdateret`, `rabatregel.kategori`, `rabatregel.dage_foer`, `rabatregel.start_rabat`, `rabatregel.maks_rabat`, `rabatregel.aktiv`, `rabatregel.opdateret`, `bruger.id`, `bruger.rolle`, `bruger.store_id`, `bruger.hash`, `bruger.aktiv`, `bruger.oprettet`, `indsamling.id`, `indsamling.status`, `indsamling.anmodet`, `indsamling.startet`, `indsamling.afsluttet` og `indsamling.besked`.
- [X] T014 Login med to roller (B14) i `dashboard/lib/auth.ts` (scrypt, signeret token i 8 timer, cookien `radar_session` med `HttpOnly` og `SameSite=Strict`, `kraev`, `egenButik`, `kraevEgen`, `MEDARBEJDER_HOLD` og tjek af `aktiv` ved hvert kald), `dashboard/app/api/login/route.ts`, `dashboard/app/api/logout/route.ts`, `dashboard/app/api/mig/route.ts` og `dashboard/scripts/opret-bruger.mjs` (hash og SQL til en ny bruger).
- [X] T015 Fælles API-hjælpere i `dashboard/lib/api.ts` (`koer()`, fejlformatet, 415 ved andet end JSON og 409 ved `UNIQUE`), `dashboard/lib/felter.ts` og `dashboard/lib/db.ts`. Butikker og målinger kan kun læses, og andre metoder giver 405 (HC-05 i logiklaget) i `dashboard/app/api/butikker/route.ts`, `dashboard/app/api/butikker/[id]/route.ts`, `dashboard/app/api/maalinger/route.ts` og `dashboard/app/api/maalinger/[id]/route.ts`.
- [X] T016 Collectoren: tidsplanen hver hele time kl. 7–22 og bestillinger fra `indsamling` hvert 20. sekund i `collector/loop.sh`, kun `GET` med nøglen i `Authorization`-headeren og `mv -n` med et nyt navn ved konflikt (HC-04, HC-11) i `hent.sh`, og indlæsningen i `collector/indsaml.sh`.

### Tests først (fundament)

- [X] T017 Tilføj en DB-hjælper og fire tests direkte mod databasen som `dashboard_app` i `dashboard/tests/api.test.mjs`. Forbindelsen er `TEST_DATABASE_URL`. Mangler den, fejler testene med en besked i stedet for at blive sprunget over. Hver test kører i en transaktion, der altid rulles tilbage, eller med `WHERE false`, så intet ændres, heller ikke hvis et værn mangler:
  - "DB: CHECK afviser rabat over 50 for webserverens bruger (HC-01)": `ny_rabat` 60 i `genvurdering` og `maks_rabat` 60 i `rabatregel` giver 23514
  - "DB: område uden for butikkens områder afvises (HC-02)": en kvittering for et område, der ikke er i `radar_omraader`, giver 23514
  - "DB: Standard kan ikke slettes eller slås fra med webserverens bruger (HC-03)": `DELETE` og omdøbning giver 23001, og `aktiv = false` og `pilot = true` giver 23514
  - "DB: webserverens bruger kan ikke ændre butikker, varer og målinger (HC-05)" (FR-033): `INSERT`, `UPDATE` og `DELETE` på `store`, `product` og `measurement` giver 42501. Tjek også, at `api_kald` og `bruger` kun kan læses (ADR-03)
  - HC-01- og HC-05-testene kan bestå med det samme, fordi værnene findes. HC-02- og HC-03-testene fejler mod den rigtige database, indtil T037 har kørt migreringen
- [X] T018 Ret kvitteringstestene til et rigtigt område og faste bemærkninger (G15, K04) i `dashboard/tests/api.test.mjs`:
  - "Kvitteringer: POST 201, dublet 409, GET, PUT, DELETE 204, derefter 404" kvitterer for et område fra `GET /api/omraader?butik=`, som ikke er kvitteret i dag, i stedet for "TEST område …", og sletter kvitteringen igen
  - alle steder, der sender `kommentar`, bl.a. "Kvitteringer: validering 400 og forkert indholdstype 415" og "Genvurderinger: POST 201, PATCH 200, regel om højst 50 % giver 400, PUT, DELETE 204", sender `bemaerkning`
  - ny test "Kvitteringer og genvurderinger: fri tekst afvises, faste bemærkninger accepteres (FR-012, HC-10)": `kommentar` med tekst giver 400 med `felter.kommentar`, `kommentar: null` accepteres, `bemaerkning` `udsolgt` giver 201, og en ukendt bemærkning giver 400
  - en oprydning i `after()` sletter kvitteringer og genvurderinger, hvor `oprettet_af` er en testbruger, gennem `TEST_DATABASE_URL`, også når en test fejler
- [X] T019 [P] Lav fixturen (R12, B19) i `dashboard/scripts/fixtur.mjs` med funktionerne `opret()`, `indlaes()` og `ryd()`, som `dashboard/tests/fixtur.test.mjs` bruger:
  - **Database:** Forbindelsen som administrator er `DATABASE_URL` fra `postgres-drizzle/.env` med databasenavnet skiftet til `netto_fixtur`. Scriptet nægter at slette en database med et andet navn. `opret()` sletter og laver `netto_fixtur` og kører SQL-filerne i samme rækkefølge som collectoren (T031) med `docker cp` til `netto-postgres` og `docker exec netto-postgres psql -U netto -d netto_fixtur -v ON_ERROR_STOP=1`
  - **Data:** `indlaes()` skriver syntetiske rådatafiler for "TEST Butik A" og "TEST Butik B" i samme JSON-form, som `seed.ts` læser, med filnavne i dansk tid som `hent.sh` og tider i forhold til nu (bl.a. dag −7, dag −6, N − 4 t, N − 3 t, N − 2 t og N). Filerne skrives i en midlertidig mappe, aldrig i `data/`, kopieres til `netto-collector` og indlæses der med `seed.ts` med de samme PG-variabler som `collector/indsaml.sh`, men med `PGDATABASE=netto_fixtur` og `DATA_DIR` (T028). Rækker i `api_kald` indsættes direkte
  - **Brugere:** en souschef og en medarbejder i hver butik (`souschef-9101` og `medarbejder-9101` i butik A, `souschef-9201` og `medarbejder-9201` i butik B, jf. data-model.md `bruger.brugernavn`), oprettet med `dashboard/scripts/opret-bruger.mjs` og tilfældige adgangskoder
  - **Web:** `docker run` af `madspilds-radaren-web` på netværket `madspilds-radaren_default` med `dashboard/.env.docker.local`, `PGDATABASE=netto_fixtur`, et tilfældigt `SESSION_SECRET` pr. kørsel og port 3002 kun på 127.0.0.1. Scriptet venter, til `/api/datastatus` svarer. Imaget skal være bygget med `docker compose build web`
  - **Oprydning:** `ryd()` stopper webserveren og sletter `netto_fixtur`. Testfilen kalder den i `after()`, så det også sker, når en test fejler
  - **Klokken:** Uden for kl. 07:00–22:59 dansk tid stopper scriptet med en besked, fordi datastatus og datoskift ellers giver falske resultater
  - Den rigtige collector læser kun `indsamling` i databasen `netto`, så en bestilling i fixturen kalder aldrig Salling
- [X] T020 Lav `dashboard/tests/fixtur.test.mjs`, der først afprøver den tomme database og derefter indlæser data, med de første tests:
  - "Områder: butikkens varegrupper fra 7 dage og Uden kategori (FR-001)" (K07): en varegruppe set på dag −6 er et område, en varegruppe set kun på dag −7 er ikke, `Ukendt` har navnet "Uden kategori", og hver butik har sine egne områder
  - "Datastatus: forældet efter 2 timer kl. 7–22 og to tider ved fejlet kald (FR-030, NFR-001)" (K08): `ingen_data` i den tomme database, `ok` efter 119 minutter og `foraeldet` efter 121 minutter, `dataAlderMinutter` fra seneste vellykkede måling og `kanBestillesOmMinutter` fra seneste kald, også et fejlet
  - "DB: CHECK afviser ukendt rolle, bemærkning og brugernavn med personnavn (HC-10)": rolle og bemærkning som `dashboard_app` og brugernavn som `netto`, fordi `dashboard_app` kun har `SELECT` på `bruger`. Et navn som brugernavn, et brugernavn, hvor første led ikke er rollen, og et `-test`-navn afvises

### Skema og migrering

- [X] T021 [P] Beskriv de observerede tabeller med `IF NOT EXISTS`, så en tom database kan bygges uden `npm run db:push` (G18, R14), i `postgres-drizzle/sql/observerede_tabeller.sql` (ny). Filen skal svare præcis til tabellerne i dag: sammenlign med `\d` i `psql`, før den tages i brug. Felter i data-model.md: `store.store_id`, `store.name`, `store.street`, `store.zip`, `store.city`, `product.ean`, `product.description`, `product.category`, `measurement.measurement_id`, `measurement.measured_at`, `measurement.store_id`, `measurement.product_ean`, `measurement.offer_ean`, `measurement.original_price`, `measurement.new_price`, `measurement.discount`, `measurement.percent_discount`, `measurement.stock`, `measurement.stock_unit`, `measurement.offer_start` og `measurement.offer_end`.
- [X] T022 Lav rammen og trin 1, 2 og 7 i `postgres-drizzle/sql/aendringer_001.sql` (ny) efter "Ændringer og migrering" i data-model.md: én transaktion, `skemaaendring` oprettes, filen gør intet, hvis `aendringer_001` allerede står der, og backupfilens navn kommer fra `psql`-variablen `backup`. Trin 2 tilføjer `bemaerkning`, omdøber `kommentar` til `kommentar_udgaaet` og tilføjer `oprettet_af` på `kvittering` og `genvurdering` (R7, D2). Felter i data-model.md: `skemaaendring.id`, `skemaaendring.koert`, `skemaaendring.backup`, `kvittering.bemaerkning`, `kvittering.kommentar_udgaaet`, `kvittering.oprettet_af`, `genvurdering.bemaerkning`, `genvurdering.kommentar_udgaaet` og `genvurdering.oprettet_af`.
- [X] T023 Lav trin 3 i `postgres-drizzle/sql/aendringer_001.sql`: `pilot` på `rabatregel`, "Kød & fisk" sat til `pilot = true` og `aktiv = false` kun denne ene gang, `CHECK` om Standard og en trigger før `DELETE` og før `UPDATE OF kategori`, der afviser Standard med 23001 (R9, R10, D7, D10, hul i HC-03). Felter i data-model.md: `rabatregel.kategori`, `rabatregel.aktiv` og `rabatregel.pilot`.
- [X] T024 Lav trin 4 og 5 i `postgres-drizzle/sql/aendringer_001.sql`: tjek de eksisterende brugernavne, stop med en besked, hvis et ikke passer, og erstat den gamle `CHECK` med den nye med mønstret fra T006 (G11, hul i HC-10). Opret `api_kald` med indeks på `startet` og `login_forsoeg` (R2, R3). Felter i data-model.md: `bruger.brugernavn`, `bruger.rolle`, `api_kald.id`, `api_kald.art`, `api_kald.indsamling_id`, `api_kald.startet`, `api_kald.afsluttet`, `api_kald.http_status`, `api_kald.resultat`, `api_kald.fil`, `api_kald.maalt`, `login_forsoeg.noegle`, `login_forsoeg.antal` og `login_forsoeg.vindue_til`.
- [X] T025 Lav trin 6 i `postgres-drizzle/sql/aendringer_001.sql`: viewet `radar_omraader` med kategorien regnet som i `tableau_maalinger` og en trigger på `kvittering` ved `INSERT` og ved `UPDATE` af `omraade` eller `store_id` (R4, D9, hul i HC-02). Triggeren giver 23514 og navngiver reglen med `RAISE … USING CONSTRAINT`, så `koer()` kan skelne den fra andre `CHECK` (T032). Gamle kvitteringer bliver stående. Felter i data-model.md: `radar_omraader.store_id`, `radar_omraader.omraade`, `kvittering.omraade` og `kvittering.store_id`.
- [X] T026 [P] Flyt rettighederne til `postgres-drizzle/sql/rettigheder.sql` (ny), som collectoren kører ved hver start: rollerne laves uden login, hvis de mangler, og får rettighederne fra tabellen "Rettigheder pr. databasebruger" i data-model.md, også til de nye objekter. `postgres-drizzle/sql/approlle.sql` og `postgres-drizzle/sql/laeserolle.sql` giver kun login og adgangskode med `-v pw=…` (R14, HC-05).
- [X] T027 Hold typerne i takt med SQL-filerne efter T021–T025 i `postgres-drizzle/src/db/schema.ts` (G14). Skriv øverst i filen, at `npm run db:push` ikke må bruges mod en database med data, fordi Drizzle ikke kender triggerne og den nye `CHECK` på brugernavn.
- [X] T028 [P] Lad `postgres-drizzle/src/seed.ts` læse mappen fra `DATA_DIR` (standard `data/` som i dag) og tage én fil som argument, som så er den eneste, der indlæses (R13, G6). Uden argument indlæses alle filer som ved gendannelse 1.

### Collector

- [X] T029 [P] Giv `curl` `--connect-timeout 10` og `--max-time 60` (R13, G7), og skriv én resultatlinje til collectoren med filen relativt til `data/` og HTTP-statussen (`0` ved intet svar) i `hent.sh`. Behold `mv -n`, et nyt navn ved konflikt og ingen genforsøg (HC-04, HC-08, HC-11).
- [X] T030 Skriv kaldloggen (ADR-03, R2, G20, G23) i `collector/indsaml.sh`, som får argumentet `planlagt` eller `manuel <indsamling-id>`:
  - **Før kaldet:** Én SQL-sætning indsætter rækken i `api_kald` og tjekker samtidig grænserne fra HC-08: under 5 kald den seneste time, ved `manuel` intet kald de seneste 15 minutter, og ved `planlagt` intet andet planlagt kald i samme hele time. Kommer der ingen række tilbage, eller fejler indsættelsen, kaldes Salling ikke, og en bestilling får status `fejl` med en besked
  - **Efter kaldet:** Rækken får `http_status`, `fil`, `resultat` og `afsluttet`, og `maalt` ved `ok`. Resultatet er `ok`, kun når filen er gemt og indlæst. Kun den nye fil indlæses (`seed.ts <fil>`, T028)
  - Felter i data-model.md: `api_kald.art`, `api_kald.indsamling_id`, `api_kald.startet`, `api_kald.afsluttet`, `api_kald.http_status`, `api_kald.resultat`, `api_kald.fil`, `api_kald.maalt`, `indsamling.status` og `indsamling.besked`
- [X] T031 Lav startrækkefølgen, backuppen og oprydningen efter "Ændringer og migrering" i data-model.md (R14, G18, G24, G25, VIII) i `collector/loop.sh`:
  - Vent på `pg_isready`. Kør `observerede_tabeller.sql`, `tableau_maalinger.sql` og `api_tabeller.sql`
  - Er `aendringer_001` ikke kørt: tag en backup med `pg_dump` til `backup/foer_aendringer_001_ÅÅÅÅ-MM-DD_TTMM.sql`, og genbrug en backup fra i dag. Stop med en besked i loggen, hvis `pg_dump` er ældre end major-version 17, hvis backuppen fejler, eller hvis `aendringer_001.sql` fejler med `ON_ERROR_STOP`
  - Kør `rettigheder.sql`. Sæt rækker i `api_kald`, der står som `koerer` og er over 5 minutter gamle, til `fejl`, og sæt bestillinger, der står som `koerer`, til `fejl`, så de ikke blokerer nye bestillinger
  - Løkken kalder `indsaml.sh planlagt` og `indsaml.sh manuel <id>` og sætter bestillingens status ud fra kaldets resultat
  - Felter i data-model.md: `skemaaendring.id`, `skemaaendring.backup`, `api_kald.resultat` og `indsamling.status`

### Logik og kontrakt

- [X] T032 Udvid `koer()` og hjælperne i `dashboard/lib/api.ts`: 23001 giver 409 med begrundelsen, at radaren ikke kan regne uden Standard (R10, US5 AC5), 23514 giver 400 ud fra navnet på reglen (områdetriggeren giver `felter.omraade` "Vælg et af butikkens områder", K02), en hjælper til `bemaerkning` (fast værdi eller `null`, K04) og en hjælper til `FejlKonflikt` med `eksisterende` og `Location` (K10, K11).
- [X] T033 Erstat `kommentar` med `bemaerkning`, og gem opretteren (K04, D2, R7) i `dashboard/lib/felter.ts`, `dashboard/app/api/kvitteringer/route.ts`, `dashboard/app/api/kvitteringer/[id]/route.ts`, `dashboard/app/api/genvurderinger/route.ts`, `dashboard/app/api/genvurderinger/[id]/route.ts` og `dashboard/public/openapi.yaml`. `kommentar` med tekst giver 400, `kommentar: null` ignoreres, og PUT kræver `bemaerkning` (værdi eller `null`) i stedet for `kommentar`. `oprettet_af` sættes til den indloggede bruger ved oprettelse og vises aldrig. Ændringen skal i drift samtidig med migreringen (T037), fordi omdøbningen af `kommentar` får den gamle kode til at svare 500. Felter i data-model.md: `kvittering.bemaerkning`, `kvittering.oprettet_af`, `genvurdering.bemaerkning` og `genvurdering.oprettet_af`.
- [X] T034 [P] Skriv unit testen "Tekster: alle faste værdier har et visningsnavn (R8)" (nyt navn) i `dashboard/tests/enhed/tekster.test.ts`, se den fejle, og lav derefter `dashboard/lib/tekster.ts` med visningsnavnene fra "Faste tekster" i skærmkontrakten og fejlteksterne fra fælles regel 7, fx `Ukendt` → "Uden kategori" (D8). Filen er ren og har ingen imports (R19).
- [X] T035 Tilføj `senesteMaaling()`, `datastatus()` og `omraader(butik)` i `dashboard/lib/radar.ts` efter "Beregnede værdier" i data-model.md (R1, G5, D4, D5): seneste vellykkede måling gælder hele postnummeret, datastatus er `ingen_data`, `foraeldet` eller `ok`, ventetiden regnes fra seneste kald (også et fejlet) og ellers fra seneste måling, og områderne kommer fra `radar_omraader` med `navn` fra `tekster.ts`. Felter i data-model.md: `api_kald.maalt`, `api_kald.resultat`, `api_kald.startet`, `api_kald.art`, `radar_omraader.store_id`, `radar_omraader.omraade` og `tableau_maalinger.maalt`.
- [X] T036 Lav `GET /api/omraader` (K07) og `GET /api/datastatus` (K08) i `dashboard/app/api/omraader/route.ts` og `dashboard/app/api/datastatus/route.ts` (nye) og i `dashboard/public/openapi.yaml`. Begge er åbne for læsning (IV). Andre metoder giver 405, og "Metoder, der ikke findes, giver 405" i `dashboard/tests/api.test.mjs` udvides med de to adresser.

### Første kørsel

- [X] T037 Sæt migreringen og K04 i drift samlet, og skriv resultatet i `docs/teknik/testplan.md`:
  1. Tag backup, og gennemgå den gamle frie tekst for navne efter quickstart §2.
  2. Byg og start alle services: `docker compose up -d --build`.
  3. Tjek efter quickstart §3: én række i `skemaaendring`, backupfilen i `backup/`, porten `127.0.0.1:5434` og SQL-filerne i rækkefølge i loggen.
  4. Giv rollerne adgangskode efter quickstart §4, hvis de er nye.
  5. Kør `npm test`, `npm run test:enhed` og `npm run test:fixtur`. Alle tre skal bestå.

### Fælles skærmdele

- [X] T038 [P] Lav `dashboard/lib/klient.ts` til klient-komponenterne (ADR-05): `fetch` med JSON og cookien, og svarene 400, 401, 403, 409, 429, 503 og ingen forbindelse oversat til teksterne i fælles regel 7 fra `tekster.ts`, med `felter` til feltfejl.
- [X] T039 [P] Lav navigationen efter fælles regel 9 i `dashboard/components/Navigation.tsx` og `dashboard/components/LogUd.tsx`: Dagens liste · Kl. 14 · Regler · Overblik og enten "Log ind" eller brugernavnet med "Log ud" (`POST /api/logout`, derefter `/liste`). `?butik=` følger med mellem siderne.
- [X] T040 [P] Lav `dashboard/components/Datastatus.tsx`, der viser K08 efter fælles regel 3 og tabellen "Tilstande": "Målt kl. 09:00 (for 23 min siden)", den gule bjælke ved forældede tal og "Ingen data endnu …". Komponenten får K08-svaret som prop.
- [X] T041 [P] Lav butiksvalget og mærkerne i `dashboard/components/ButikValg.tsx` og `dashboard/components/Maerke.tsx`: en bruger, der er logget ind, ser sin egen butik, andre vælger en, og browseren husker valget (fælles regel 9). Mærkerne **Skøn** og **Pilot** vises med tekst (fælles regel 4 og 8).
- [X] T042 Vis navigationen på alle sider, og hold siderne på 360 punkter uden vandret rulning (fælles regel 1, NFR-008) i `dashboard/app/layout.tsx`. Tilføj en hjælper i `dashboard/lib/auth.ts`, der læser brugeren fra cookien på serveren med samme tjek af `aktiv` som `kraev`.
- [X] T043 Lav `/login` efter skærmkontrakten i `dashboard/app/login/page.tsx` og `dashboard/components/LoginFormular.tsx`: feltfejl ved 400, altid "Forkert brugernavn eller adgangskode" ved 401, beskeden fra API'et ved 429, og efter login går en medarbejder til `/liste` og en souschef til `/kl14` (G1, FR-031).

**Checkpoint**: Migreringen er kørt én gang, K04 er i drift, alle tre testpakker består, og skærmene har fælles navigation, datastatus og login. Historierne kan begynde.

---

## Fase 3: US1 – Dagens liste delt på områder (Must, MVP)

**Mål**: Medarbejderen ser dagens liste for sin butik delt på alle butikkens områder, med dækning, målingens tidspunkt, regel, ny pris og kvitteringsstatus.

**Selvstændig test**: I fixturen viser `/liste?butik=TEST Butik A` og `GET /api/dagens-liste` de rigtige varer i de rigtige områder (US1 AC1–AC5), også områder med 0 varer og "Uden kategori", og "ingen data endnu" kan skelnes fra nul varer.

### Findes i prototypen (US1)

- [X] T044 [US1] `dagensListe(butik, dato)` i `dashboard/lib/radar.ts` bag `GET /api/dagens-liste` i `dashboard/app/api/dagens-liste/route.ts`: varer med 0 til `dage_foer` dage til `tilbud_slut`, delt på områder, og reglen for området med Standard som reserve (FR-002, FR-022).

### Tests til US1

- [X] T045 [US1] Skriv fixtur-testen "Dagens liste: alle områder, ny pris, anbefaling og status (FR-001–FR-004)" i `dashboard/tests/fixtur.test.mjs` efter US1 AC1–AC4: tre mejerivarer med dato i dag eller i morgen og én om 4 dage, en kødvare i overmorgen med og uden piloten slået til (med `pilot` ved reglen), en vare uden kategori under `Ukendt` med Standard, et område med 0 varer, `prisEfter`, reglen pr. område og kvitteringen med hold og klokkeslæt. Den anden butiks varer er ikke med.
- [X] T046 [US1] Skriv fixtur-testen "Dagens liste: ingen data endnu kan skelnes fra nul varer (FR-034)" i `dashboard/tests/fixtur.test.mjs`: `ingen_data` med `maalt: null` i den tomme database, `ok` med 0 varer og alle områder efter en måling uden relevante varer, `foraeldet` efter 121 minutter (US1 AC5), og en butik med 0 nedsatte varer i den nyeste måling viser ikke varer fra en ældre måling (G5).

### Implementering af US1

- [X] T047 [US1] Ret `dagensListe` i `dashboard/lib/radar.ts` efter K05: brug `senesteMaaling()` for hele postnummeret (R1, G5), vis alle områder fra `omraader()`, også med 0 varer (FR-001), og tilføj `status`, `maalt`, `foraeldet`, `navn`, `antal`, `regel` med `pilot`, `prisEfter` (G17) og `kvitteret` med `id` og `bemaerkning`. Felter i data-model.md: `rabatregel.dage_foer`, `rabatregel.start_rabat`, `rabatregel.maks_rabat`, `rabatregel.aktiv`, `rabatregel.pilot`, `measurement.new_price`, `tableau_maalinger.tilbud_slut`, `kvittering.dato`, `kvittering.rolle` og `kvittering.oprettet`.
- [X] T048 [US1] Opdatér svaret i `dashboard/app/api/dagens-liste/route.ts` og K05 i `dashboard/public/openapi.yaml`. `note` om dækningen beholdes (FR-003). Udvid "Radaren: ikke-sælger, anbefalinger, salg og dagens liste" i `dashboard/tests/api.test.mjs` med K05-felterne.
- [X] T049 [US1] Lav `/liste` som server-komponent efter skærmkontrakten i `dashboard/app/liste/page.tsx`: datastatus, dækningen (FR-003), områderne med antal, regel, **Pilot** og kvitteringsstatus, og varerne med varenavn, ny pris, rabat, antal og dato i den rækkefølge, kontrakten siger. Med `ingen_data` vises ingen tomme tabeller (tværgående AC1 og AC2). Anbefalingen kommer i US2 og knapperne i US3.

**Checkpoint**: Flow A trin 1–3 kan vises på en telefon.

---

## Fase 4: US2 – Anbefalet rabat for varen (Must, MVP)

**Mål**: Samme situation giver samme anbefalede rabat og grund. Forslaget er aldrig over 50 % og aldrig under den nuværende rabat, og en målt rabat over 50 % kræver manuel vurdering.

**Selvstændig test**: `npm run test:enhed` regner alle eksemplerne fra spec'en uden database, og fixturen viser samme forslag på dagens liste, listen kl. 14 og anbefalingerne og i begge butikker.

### Findes i prototypen (US2)

- [X] T050 [US2] Anbefalinger som SQL i `dashboard/lib/radar.ts` (`CASE` i `anbefalinger` og `LEAST(nu.rabat_pct + 15, …)` i `ikkeSaelger`) bag `GET /api/anbefalinger` i `dashboard/app/api/anbefalinger/route.ts`. Reglen står to steder (G12), kan foreslå over 50 % (D1) og under den nuværende rabat (D12) og erstattes i T053–T055.

### Tests til US2

- [X] T051 [P] [US2] Skriv unit testene i `dashboard/tests/enhed/anbefaling.test.ts` (R19): "Anbefaling: aldrig over 50 og aldrig under nuværende rabat (FR-006, HC-01)" (FR-007) med alle kombinationer af rabat 0–60, startrabat og loft, og "Anbefaling: eksemplerne fra spec'en (US2 AC1–AC6)" (nyt navn) med tabellen "Eksempler fra spec'en" i data-model.md og "for få målinger til at se salget" (AC5).
- [X] T052 [P] [US2] Skriv fixtur-testene i `dashboard/tests/fixtur.test.mjs`: "Anbefaling: 60 % kræver manuel vurdering (FR-005)" (`anbefaletRabat: null`, `handling` `manuel vurdering` og 60 % uændret på dagens liste, listen kl. 14 og anbefalingerne, K01) og "Anbefaling: samme situation giver samme forslag i begge butikker (FR-008)" (nyt navn) med mindst 10 par ens situationer i butik A og B (SC-004).

### Implementering af US2

- [X] T053 [US2] Lav den rene funktion `anbefal()` i `dashboard/lib/anbefaling.ts` (ny) efter tabellen "`anbefal`: anbefalet rabat" i data-model.md, uden imports og kun med typer, der kan fjernes (R5, R19, FR-006–FR-008). O2 følger spec'en, som den står. Felter i data-model.md: `rabatregel.start_rabat`, `rabatregel.maks_rabat` og `measurement.percent_discount`.
- [X] T054 [US2] Lad SQL'en i `dashboard/lib/radar.ts` levere de rå værdier (rabat, antal nu og ved sammenligningen, sammenligningens tidspunkt og den gældende regel), og lad `dagensListe`, `ikkeSaelger` og `anbefalinger` alle bruge `anbefal()`. Fjern `CASE` og `LEAST(…)` (G12, D1, D12).
- [X] T055 [US2] Opdatér `dashboard/app/api/anbefalinger/route.ts`, `dashboard/app/api/dagens-liste/route.ts` og `dashboard/public/openapi.yaml` efter K01 og K06 for anbefalingerne: `anbefaletRabat` kan være `null`, `handling` har `manuel vurdering` (også som filter), og hver anbefaling har `pilot` og øverst `status`, `maalt` og `foraeldet`.
- [X] T056 [US2] Vis anbefalingen på `/liste` i `dashboard/app/liste/page.tsx`: den anbefalede rabat med **Skøn** og grunden eller "Kræver manuel vurdering" uden forslag, og den målte rabat uændret. Der er ingen knap, der sætter en pris (FR-009, HC-04).

**Checkpoint**: Flow A trin 1–4 kan vises.

---

## Fase 5: US3 – Kvittering for et område (Must, MVP)

**Mål**: Morgenholdet kvitterer for et af butikkens områder i egen butik, også uden varer, og næste vagt ser kvitteringen med det samme.

**Selvstændig test**: Med testbrugerne mod den rigtige server: kvittering for et område fra `GET /api/omraader`, dublet, to samtidige kvitteringer, ukendt område og fortryd. Derefter Flow A i quickstart §7.

### Findes i prototypen (US3)

- [X] T057 [US3] Kvitteringer i `dashboard/app/api/kvitteringer/route.ts` (GET med filtre, POST 201 med `Location` og 409 ved dublet) og `dashboard/app/api/kvitteringer/[id]/route.ts` (GET, PUT og DELETE 204/404) med `kraevEgen` og `MEDARBEJDER_HOLD` (HC-06, HC-07).

### Tests til US3

- [X] T058 [US3] Tilføj i `dashboard/tests/api.test.mjs`: "Kvitteringer: ukendt område giver 400 (FR-010, HC-02)" (POST og PUT med et område, der ikke er i `GET /api/omraader`, giver `felter.omraade`, og intet gemmes) og "Kvitteringer: to samtidige kvitteringer giver én 201 og én 409 (FR-011)" (nyt navn). Udvid "Kvitteringer: POST 201, dublet 409, GET, PUT, DELETE 204, derefter 404" med beskeden, `eksisterende` og `Location` fra K11.

### Implementering af US3

- [X] T059 [US3] Tjek området mod `omraader(butik)` før `INSERT` og `UPDATE` (K02; triggeren er sidste værn), og svar 409 med hold, klokkeslæt og `Location` for den eksisterende kvittering, også når to kvitterer samtidig (K11, G2), i `dashboard/app/api/kvitteringer/route.ts`, `dashboard/app/api/kvitteringer/[id]/route.ts` og `dashboard/public/openapi.yaml`. Ret og Fortryd følger adgangsmatrixen uden tidsgrænse, indtil O1 er afklaret (FR-013). Felter i data-model.md: `kvittering.omraade`, `kvittering.store_id`, `kvittering.dato`, `kvittering.rolle` og `kvittering.oprettet`.
- [X] T060 [US3] Lav Kvittér, Ret og Fortryd efter skærmkontrakten i `dashboard/components/Kvittering.tsx` og `dashboard/app/liste/page.tsx`: 2 tryk (Kvittér, Bekræft, NFR-008), holdet valgt på forhånd (morgenhold før kl. 14, aftenhold fra kl. 14, souschef for en souschef), en frivillig bemærkning fra de faste værdier, "Ja, fortryd" ved Fortryd og "Log ind for at kvittere" uden login. Siden hentes igen efter svaret, så kvitteringen ses med det samme (FR-013).
- [X] T061 [US3] Gennemfør Flow A efter quickstart §7 på en skærm på 360 × 740 punkter, og skriv resultatet med dato i `docs/teknik/testplan.md`. Tjek også Flow A AC3: den eneste registrering er kvitteringen, og ingen pris er sat eller sendt.

**Checkpoint**: Flow A er gennemført. Første halvdel af MVP er klar.

---

## Fase 6: US4 – Genvurdering kl. 14 af varer, der ikke sælger (Must, MVP)

**Mål**: Souschefen ser kl. 14 de nedsatte varer, der ikke sælger, sætter dem på dagens genvurderingsliste med en ny rabat på højst 50 % og bekræfter selv "sat ned".

**Selvstændig test**: Fixturen med 6 → 8 → 6 (US4 AC1–AC4 og AC9), kontrakttestene med 40 %, 55 % og dublet, og Flow B i quickstart §7.

### Findes i prototypen (US4)

- [X] T062 [US4] `ikkeSaelger(butik, timer)` i `dashboard/lib/radar.ts` med `NU_OG_FOER` (`d.maalt <= s.m - make_interval(hours => timer)`, så præcis 3 timer tæller med) og `paaListen`, bag `GET /api/ikke-saelger` i `dashboard/app/api/ikke-saelger/route.ts`.
- [X] T063 [US4] Genvurderinger i `dashboard/app/api/genvurderinger/route.ts` (GET og POST) og `dashboard/app/api/genvurderinger/[id]/route.ts` (PATCH, PUT og DELETE), kun for souschefen i egen butik og med 400 for `nyRabat` over 50 (HC-01 i logiklaget).

### Tests til US4

- [X] T064 [P] [US4] Skriv fixtur-testen "Ikke-sælger: 6 → 8 → 6 og præcis 3 timer (FR-015)" i `dashboard/tests/fixtur.test.mjs` efter US4 AC1–AC4 og AC9: målingen imellem tæller ikke, et fald fjerner varen, "for få målinger" står ikke som "sælger ikke", præcis 3 timer tæller med, 2 timer kan vælges, `timer` uden for 1–24 giver 400, og en vare på dagens genvurderingsliste er markeret (FR-016).
- [X] T065 [P] [US4] Udvid "Genvurderinger: POST 201, PATCH 200, regel om højst 50 % giver 400, PUT, DELETE 204" i `dashboard/tests/api.test.mjs` efter K10: `nyRabat` 40 giver 201 med `afventer`, 55 giver 400, en dublet giver 409 med `eksisterende` og `Location`, og en etiket uden for butikkens seneste måling giver 400. En medarbejder får 403 (US4 AC8). Udvid "Radaren: ikke-sælger, anbefalinger, salg og dagens liste" med K06-felterne for ikke-sælger.

### Implementering af US4

- [X] T066 [US4] Opdatér `ikkeSaelger` i `dashboard/lib/radar.ts`, `dashboard/app/api/ikke-saelger/route.ts` og `dashboard/public/openapi.yaml` efter K06: `status`, `maalt` og `foraeldet` øverst, og `handling`, `grund` og `pilot` pr. vare. Brug `senesteMaaling()` (R1). `siden` er stadig sammenligningsmålingens tidspunkt.
- [X] T067 [US4] Udvid oprettelsen efter K10 og FR-017–FR-019 (G3) i `dashboard/app/api/genvurderinger/route.ts`, `dashboard/app/api/genvurderinger/[id]/route.ts` og `dashboard/public/openapi.yaml`: `nyRabat` og `bemaerkning` ved oprettelse, status altid `afventer` (body tager ikke imod `status`), etiketten skal findes i butikkens seneste vellykkede måling (400), og 409 med `eksisterende` og `Location`. Felter i data-model.md: `genvurdering.offer_ean`, `genvurdering.status`, `genvurdering.ny_rabat`, `genvurdering.dato` og `genvurdering.opdateret`.
- [X] T068 [US4] Lav `/kl14` efter skærmkontrakten i `dashboard/app/kl14/page.tsx` og `dashboard/components/Genvurdering.tsx`: datastatus, valg af 1–24 timer (standard 3), pr. vare rabat, antal nu og før, sammenligningens tidspunkt, dato, anbefaling med **Skøn** og "På listen", og dagens genvurderingsliste. Handlingerne er Sæt på listen (udfyldt med den anbefalede rabat og "Højst 50 %" ved fejl), Bekræft nedsat, Ret og Fjern ("Ja, fjern"). Kun souschefen i egen butik ser knapperne.
- [X] T069 [US4] Gennemfør Flow B efter quickstart §7 uden trinnene markeret (US8) og (US10), og skriv resultatet med dato i `docs/teknik/testplan.md`.

**Checkpoint**: Flow A og B er gennemført. MVP er færdig.

---

## Fase 7: US5 – Rabatregel pr. varegruppe (Should)

**Mål**: Souschefen ændrer reglen for en varegruppe. Standard er beskyttet, og kødpiloten er slået fra, indtil en souschef slår den til.

**Selvstændig test**: I fixturen slås kødpiloten til og fra, og dagens liste og anbefalingerne følger reglen ved næste visning. En slettet regel kommer ikke igen ved næste start.

### Findes i prototypen (US5)

- [X] T070 [US5] Rabatregler i `dashboard/app/api/rabatregler/route.ts` (liste) og `dashboard/app/api/rabatregler/[kategori]/route.ts` (GET, PUT 201/200, DELETE 204/404 og 409 for Standard), kun for souschefen og med 400 pr. felt.

### Tests til US5

- [X] T071 [P] [US5] I `dashboard/tests/api.test.mjs`: tilføj "Rabatregler: loft over 50 giver 400 (HC-01)" (`maksRabat` 60, startrabat over loftet og dage 0 og 8 giver 400 ved hvert felt, US5 AC2–AC3, FR-021), og udvid "Rabatregler: liste, PUT 201/200, 400, 409 og DELETE 204/404" med `pilot` (K12), Standard med `aktiv: false` eller `pilot: true` (400) og en medarbejder (403, US5 AC6).
- [X] T072 [P] [US5] Skriv fixtur-testene i `dashboard/tests/fixtur.test.mjs`: "Rabatregler: dagens liste og anbefalinger følger en ændret regel (FR-026)" (nyt navn; kødpiloten slået til giver kød i overmorgen på listen med `pilot` og startrabat 30, slået fra eller slettet gælder Standard, og gemte kvitteringer og genvurderinger er uændrede, US5 AC1 og AC4) og "Rabatregler: en slettet regel kommer ikke igen ved næste start (FR-023, FR-025)" (nyt navn; slet "Mejeri & køl", kør `api_tabeller.sql` igen som ved en start, og reglen er stadig væk).

### Implementering af US5

- [X] T073 [US5] Lad `postgres-drizzle/sql/api_tabeller.sql` kun lægge startreglerne i `rabatregel`, når tabellen er tom (G22, "Ændringer og migrering" i data-model.md). I dag lægger `ON CONFLICT DO NOTHING` en slettet regel tilbage ved hver start, og en slettet "Kød & fisk" kommer igen som aktiv og uden pilot. Tabeldefinitionerne ændres ikke her; ændringer ligger kun i `aendringer_001.sql`, så en ny og en gammel database ender ens. Felter i data-model.md: `rabatregel.kategori`, `rabatregel.dage_foer`, `rabatregel.start_rabat` og `rabatregel.maks_rabat`.
- [X] T074 [US5] Tilføj `pilot` efter K12 i `dashboard/lib/felter.ts`, `dashboard/app/api/rabatregler/route.ts`, `dashboard/app/api/rabatregler/[kategori]/route.ts` og `dashboard/public/openapi.yaml`. Standard med `aktiv: false` eller `pilot: true` giver 400 med begrundelsen, og `DELETE` giver 409 (FR-021, FR-024). Databasens værn (T023) er sidste værn. Felter i data-model.md: `rabatregel.kategori`, `rabatregel.dage_foer`, `rabatregel.start_rabat`, `rabatregel.maks_rabat`, `rabatregel.aktiv`, `rabatregel.pilot` og `rabatregel.opdateret`.
- [X] T075 [US5] Lav `/regler` efter skærmkontrakten i `dashboard/app/regler/page.tsx` og `dashboard/components/Rabatregler.tsx`: alle kan læse, og souschefen retter og opretter med varegruppen valgt fra `GET /api/omraader` (ikke fri tekst), med fejl ved hvert felt (FR-023, FR-036). Standard vises som "Altid aktiv" uden slet-knap, piloten har **Pilot**, og de to faste tekster står på siden. Før piloten slås til i en rigtig butik, skal butikken have afklaret tjekdato og nedmærkningsdato (FR-025, O3). Skriv afklaringen i `docs/teknik/testplan.md`.

**Checkpoint**: Reglerne kan ændres, og Standard er beskyttet i begge lag.

---

## Fase 8: US6 – Overblik pr. kategori (Should)

**Mål**: Souschefen ser pr. varegruppe antal nedsatte varer, rabat, rabatniveauer og skønnet salg, filtreret på butik, varegruppe og periode.

**Selvstændig test**: I fixturen giver etiketterne A (8 → 5 → 2) og B (4 → 4 → 6 → 3) skønnet solgt 9 af 14 = 64,3 %, og rabatterne 29,9, 30, 49,9 og 50 havner i de rigtige niveauer.

### Findes i prototypen (US6)

- [X] T076 [US6] Overblikket i `dashboard/app/page.tsx` med `dashboard/components/Filtre.tsx`, `dashboard/components/Grafer.tsx`, `dashboard/components/AutoOpdater.tsx` og `dashboard/lib/data.ts` (filtre på butik, varegruppe og periode og rabatniveauer), `GET /api/oversigt` i `dashboard/app/api/oversigt/route.ts` og `salg()` med `LAG` i `dashboard/lib/radar.ts` bag `GET /api/salg` i `dashboard/app/api/salg/route.ts`.

### Tests til US6

- [X] T077 [US6] Skriv fixtur-testene i `dashboard/tests/fixtur.test.mjs`: "Salg: skønnet solgt 9 af 14 og forsvundet (FR-028)" (nyt navn; US6 AC2 og AC3: stigninger tæller ikke, en forsvundet etiket tæller som forsvundet og ikke som solgt, og nævneren 0 giver `null`) og "Oversigt: etiketter og niveauer pr. varegruppe (FR-027)" (K13 `etiketter`, niveauerne tæller målinger (R17), 29,9/30/49,9/50 og over 50 i det sidste niveau, og filteret på varegruppe, US6 AC4–AC5).

### Implementering af US6

- [X] T078 [US6] Ret `salg()` i `dashboard/lib/radar.ts`, `dashboard/app/api/salg/route.ts` og `dashboard/public/openapi.yaml` efter FR-028 og "Beregnede værdier" i data-model.md: tælleren er summen af fald mellem to målinger i træk, nævneren er summen af hver etikets højeste antal, og en etiket, der forsvinder, tælles som forsvundet. Felter i data-model.md: `measurement.offer_ean`, `measurement.store_id`, `measurement.measured_at` og `measurement.stock`.
- [X] T079 [US6] Tilføj `etiketter` pr. varegruppe og de præcise grænser for niveauerne i beskrivelsen (K13, R17) i `dashboard/lib/data.ts`, `dashboard/app/api/oversigt/route.ts` og `dashboard/public/openapi.yaml`. Niveauernes værdier ændres ikke, fordi Tableau og filtrene bruger dem (K13). Felter i data-model.md: `tableau_maalinger.kategori`, `tableau_maalinger.rabat_pct` og `tableau_maalinger.rabat_niveau`.
- [X] T080 [US6] Opdatér overblikket efter skærmkontrakten i `dashboard/app/page.tsx`, `dashboard/components/Filtre.tsx` og `dashboard/components/Grafer.tsx`: datastatus, nedsatte varer som antal etiketter, gennemsnitlig rabat, niveauerne med grænserne, skønnet solgt, andel solgt og forsvundne med **Skøn** (FR-035), og "ingen data endnu" uden tomme grafer.

**Checkpoint**: Overblikket viser de samme tal som Tableau, og skøn er markeret.

---

## Fase 9: US7 – Opfølgning på kvitteringer (Should)

**Mål**: Souschefen ser, hvilke områder der er kvitteret i dag med hold og klokkeslæt, og hvilke der mangler.

**Selvstændig test**: I fixturen kvitteres to af tre områder, og ét fortrydes. Dagens liste viser hold og klokkeslæt ved det kvitterede område og de to andre som manglende.

### Tests til US7

- [X] T081 [US7] Skriv fixtur-testen "Opfølgning: to af tre områder kvitteret, og et fortrudt område mangler (FR-014)" (nyt navn) i `dashboard/tests/fixtur.test.mjs` med fixturens souschef gennem API'et (US7 AC1–AC2).

### Implementering af US7

- [X] T082 [US7] Tilføj linjen "Kvitteret i dag: 5 af 7 områder" med link til `/liste` på `/kl14` efter skærmkontrakten i `dashboard/app/kl14/page.tsx` (FR-014). Tallene kommer fra `GET /api/dagens-liste`. Skriv accepttesten af US7 AC1–AC2 i `docs/teknik/testplan.md`.

**Checkpoint**: Souschefen kan følge op på manglende områder før vagtens slutning.

---

## Fase 10: US8 – Udfaldet af genvurderingen (Should)

**Mål**: Souschefen registrerer, om en genvurderet vare blev solgt eller kasseret, og overblikket viser antal pr. status.

**Selvstændig test**: I fixturen giver 6 solgte og 2 kasserede `andelSolgt` 75,0, og afventer og sat ned tælles for sig.

### Findes i prototypen (US8)

- [X] T083 [US8] Status kan ændres med `PATCH /api/genvurderinger/{id}` i `dashboard/app/api/genvurderinger/[id]/route.ts`, også tilbage og efter dagen (FR-018), og en ukendt status giver 400 (US8 AC4).

### Tests til US8

- [X] T084 [US8] Skriv fixtur-testen "Genvurderinger: opsummering pr. status for butik og periode (FR-020)" i `dashboard/tests/fixtur.test.mjs` efter K09: antal pr. status, `andelSolgt` 75,0 med 6 solgte og 2 kasserede, `null` uden kendt udfald, standardperioden på 14 dage og 400 for `fra` efter `til`. Tjek også, at en genvurdering beholder sin status, når etiketten forsvinder i en ny måling (US8 AC2).

### Implementering af US8

- [X] T085 [US8] Lav `GET /api/genvurderinger/opsummering` (K09) i `dashboard/lib/radar.ts`, `dashboard/app/api/genvurderinger/opsummering/route.ts` (ny) og `dashboard/public/openapi.yaml`. Den statiske adresse går forud for `{id}`, og andre metoder giver 405 ("Metoder, der ikke findes, giver 405" i `dashboard/tests/api.test.mjs` udvides). Felter i data-model.md: `genvurdering.store_id`, `genvurdering.dato` og `genvurdering.status`.
- [X] T086 [US8] Tilføj Solgt og Kasseret og feltet "Vis dag" (`/kl14?dato=ÅÅÅÅ-MM-DD`, i dag eller en tidligere dato uden grænse bagud, FR-018, uden "Sælger ikke" og "Sæt på listen" for en tidligere dag) efter `/kl14` i skærmkontrakten i `dashboard/components/Genvurdering.tsx` og `dashboard/app/kl14/page.tsx`, og vis antal pr. status og andel solgt med "Afventer og sat ned tælles for sig." på overblikket i `dashboard/app/page.tsx` (FR-018, FR-020). Gennemfør derefter "Solgt" i trin 4 og trin 5 i Flow B, og skriv resultatet i `docs/teknik/testplan.md`.

**Checkpoint**: Udfaldet kan registreres, og SC-007 kan tælles.

---

## Fase 11: US9 – Fordeling af områder om morgenen (Could)

**Mål**: Souschefen ser om morgenen antal varer pr. område og fordeler områderne mundtligt. Radaren gemmer intet om fordelingen.

**Selvstændig test**: Dagens liste viser antallet ved hvert område (bygget i US1), og der findes intet felt om, hvem der har et område.

### Accepttest af US9

- [X] T087 [US9] Afprøv US9 AC1–AC2 på `/liste`, og skriv resultatet i `docs/teknik/testplan.md`: antallet ved hvert område stemmer med målingen, også 0, og efter fordelingen er der ikke gemt noget nyt i databasen. US9 kræver ingen ny kode, fordi US1 viser antallet (FR-004). Mangler noget, rettes det i `dashboard/app/liste/page.tsx`.

**Checkpoint**: US9 er afprøvet uden ny kode.

---

## Fase 12: US10 – Bestil en ekstra måling (Could)

**Mål**: Souschefen bestiller en ekstra måling, følger dens status og ser ved et afslag både, hvor gamle tallene er, og hvornår der kan bestilles igen.

**Selvstændig test**: I fixturen med en vellykket måling for 50 minutter siden og et fejlet kald for 10 minutter siden giver en bestilling 429 med begge tider. Fixturen kalder aldrig Salling.

### Findes i prototypen (US10)

- [X] T088 [US10] Bestillinger i `dashboard/app/api/indsamlinger/route.ts` (liste og POST 202 kun for souschefen, 409, når en bestilling venter, og 429 med `Retry-After`) og `dashboard/app/api/indsamlinger/[id]/route.ts` (200/404), udført af collectoren (T016). Særkørslen "POST /api/indsamlinger giver 202 eller 409/429" kører med `INDSAMLING=1` i `dashboard/tests/api.test.mjs`.

### Tests til US10

- [X] T089 [US10] Skriv fixtur-testen "Indsamlinger: 429 regnes fra seneste kald, også et fejlet (FR-029, HC-08)" i `dashboard/tests/fixtur.test.mjs` efter K03 og US10 AC2: en vellykket måling for 50 minutter siden og et fejlet kald for 10 minutter siden giver 429 med `Retry-After`, `dataAlderMinutter` 50, `kanBestillesOmMinutter` 5 og beskeden med begge tider. Et kald for 16 minutter siden giver 202, ét for 14 minutter siden giver 429, og to samtidige bestillinger giver én 202 og én 409.

### Implementering af US10

- [X] T090 [US10] Regn ventetiden fra `MAX(api_kald.startet)` og ellers fra seneste måling (K03, D3, hul i HC-08) i `dashboard/app/api/indsamlinger/route.ts`, `dashboard/lib/radar.ts` og `dashboard/public/openapi.yaml`. 429 får `dataAlderMinutter`, `kanBestillesOmMinutter` og beskeden. Opret bestillingen i én transaktion med `pg_advisory_xact_lock` (G26), så to samtidige bestillinger ikke begge oprettes (`dashboard_app` har kun `SELECT` og `INSERT` på `indsamling`). Felter i data-model.md: `api_kald.startet`, `api_kald.resultat`, `indsamling.status` og `indsamling.anmodet`.
- [X] T091 [US10] Tilføj Bestil ny måling for souschefen efter skærmkontrakten i `dashboard/components/Indsamling.tsx` og `dashboard/app/kl14/page.tsx`: "Kan bestilles om 5 min" før bestillingen, status hvert 5. sekund fra `GET /api/indsamlinger/{id}`, siden hentes igen ved færdig eller fejl, begge tider ved 429 (NFR-003) og "Der venter allerede en måling." ved 409. Ved fejl beholdes tallene og tidspunktet (US10 AC3).

**Checkpoint**: Alle ti historier er bygget.

---

## Fase 13: Tværgående sikkerhed (HC-06, HC-09, HC-10, FR-031, FR-032)

**Formål**: Luk de sidste huller i HC-tabellen om login og adgang, og gør cookien klar til HTTPS i drift (R15). Fasen kan laves sideløbende med fase 7–12 efter fase 2, men skal være færdig før en pilot i butikken og før aflevering.

- [X] T092 Tilføj "Roller: anden butik giver 403 ved PUT og DELETE af kvitteringer og ved genvurderinger (HC-06)" i `dashboard/tests/api.test.mjs` med `souschef-9002` (butik B, `TEST_SOUSCHEF2_ADGANGSKODE`) mod en kvittering og en genvurdering i butik A: PUT og DELETE af kvitteringen og POST, PATCH, PUT og DELETE af genvurderingen giver 403, og intet ændres (hul i HC-06, G21, NFR-005).
- [X] T093 Udvid login-testene i `dashboard/tests/api.test.mjs`: "Login: 400, 401, 200 for begge roller, /api/mig og 429 efter 5 forkerte forsøg" tjekker `ventMinutter` og `Retry-After` (K14), den nye test "Login: cookien får Secure bag HTTPS (R15)" (nyt navn) viser `Secure` med `X-Forwarded-Proto: https` og ikke uden headeren, når `COOKIE_SECURE=0`, og særkørslen "Login: spærringen holder efter genstart af web (HC-09)" køres med `GENSTART=1` efter quickstart §6 (3 forkerte forsøg, `docker compose restart web`, 2 forkerte og 1 rigtigt giver 429).
- [X] T094 [P] Skriv fixtur-testene i `dashboard/tests/fixtur.test.mjs`: "Login: deaktiveret bruger mister adgangen med det samme (FR-031)" (K15: `aktiv = false` sat som `netto` giver 401 "Brugeren er deaktiveret. Kontakt administratoren." på næste ændring og på `GET /api/mig`, intet gemmes, og login giver samme 401 som en forkert adgangskode) og "Login: sjette forsøg med rigtig adgangskode giver 429 med minutter (AC5)" (nyt navn). Testene kører i fixturen, fordi de ellers spærrer eller deaktiverer en rigtig testbruger.
- [X] T095 Flyt loginspærringen til `login_forsoeg` efter reglerne 1–4 i data-model.md (R3, ADR-04, D11, NFR-006, hul i HC-09) i `dashboard/lib/auth.ts`, `dashboard/app/api/login/route.ts` og `dashboard/public/openapi.yaml`, og fjern tælleren i hukommelsen. Nøglen er HMAC-SHA256 af brugernavnet med `SESSION_SECRET`, og 429 får beskeden med minutter rundet op, `ventMinutter` og `Retry-After` (K14, G4). Felter i data-model.md: `login_forsoeg.noegle`, `login_forsoeg.antal` og `login_forsoeg.vindue_til`.
- [X] T096 Giv en deaktiveret bruger 401 "Brugeren er deaktiveret. Kontakt administratoren." på alle ændrende adresser og `GET /api/mig` (K15, G16) i `dashboard/lib/auth.ts`, `dashboard/app/api/mig/route.ts` og `dashboard/public/openapi.yaml`. Felter i data-model.md: `bruger.aktiv`.
- [X] T097 Sæt `Secure` på cookien, når forespørgslen kom over HTTPS (`X-Forwarded-Proto: https`), eller når `COOKIE_SECURE=1` (R15, G9), i `dashboard/app/api/login/route.ts`.
- [X] T098 [P] Tjek brugernavnet mod samme mønster som databasens `CHECK`, og at første led er rollen, før SQL'en skrives (G11, NFR-007, hul i HC-10), i `dashboard/scripts/opret-bruger.mjs`. Afprøv quickstart §4 trin 3 med et navn som brugernavn, og skriv resultatet i `docs/teknik/testplan.md`. Felter i data-model.md: `bruger.brugernavn`, `bruger.rolle`, `bruger.store_id` og `bruger.hash`.

**Checkpoint**: Alle HC-regler har et bevis, der består. Særkørslerne køres i fase 14.

---

## Fase 14: Afslutning og aflevering (Polish & Cross-Cutting Concerns)

**Formål**: Kontrakten og dokumentationen følger koden. Særkørsler, accepttest og målinger er skrevet ned med dato, og afleveringsporten er opfyldt før 16/12.

- [X] T099 [P] Færdiggør K16 i `dashboard/public/openapi.yaml`: `info.version` 1.1.0, den nye beskrivelse, pladsholderen for driftsserveren og ændringsloggen fra K16 (G13). Tjek mod tabellen "Statuskoder, der kommer til" i `contracts/api-aendringer.md`, at hver ny statuskode har en test.
- [X] T100 [P] Ret dokumentationen til adgangsmatrixen, kaldgrænserne og gendannelsen (constitution, udskudte punkter) i `docs/teknik/arkitektur.md` (matrixen, og §5 uden service- og repository-lag efter princip VII), `docs/data/databasevalg-og-api.md` (matrix, nye tabeller og lukkede huller) og `docs/data/datamodel.md` (i takt med data-model.md).
- [X] T101 [P] Skriv driftsvejledningen `docs/teknik/drift.md` (ny): backup før skemaændringer og før aflevering, ugentlig kopi af rådata, de to gendannelser, ren checkout, HTTPS, cookie og databaseport i drift, at `npm run db:push` ikke må bruges (G14), og at `docker compose down -v` aldrig må køres.
- [X] T102 [P] Ret "D1–D11" til "D1–D12" i `specs/001-madspilds-radar/checklists/requirements.md`.
- [X] T103 Kør særkørslerne og de manuelle trin efter quickstart §6, og skriv dato og resultat i `docs/teknik/testplan.md`: HC-08 med `INDSAMLING=1`, kun når `kanBestillesOmMinutter` er 0, og SQL over `api_kald` (højst 5 kald i én time og intet genforsøg), HC-09 med `GENSTART=1` til sidst, kodegennemgang af `hent.sh`, `collector/indsaml.sh` og `collector/loop.sh` (HC-04, HC-11) og 503 med `docker compose stop db`.
- [X] T104 Afprøv de tværgående acceptkriterier efter tabellen i quickstart §7 (ingen data og nul varer, åben læsning med "Log ind for at …", deaktiveret bruger, loginspærring og anden butik), og skriv resultatet i `docs/teknik/testplan.md`.
- [X] T105 Mål NFR-001–NFR-004 og NFR-008 efter quickstart §8 og R18 (20 visninger pr. side på en telefon over mobilnet, median under 500 ms fra en pc, 360 punkter og 2 tryk og den ugentlige andel af planlagte kald), og skriv tallene i `docs/teknik/testplan.md`.
- [X] T106 Afprøv begge gendannelser efter quickstart §9 i en tom database, og skriv dato, antal rækker og resultat i `docs/teknik/drift.md` og `docs/teknik/testplan.md` (VIII, NFR-009).
- [ ] T107 Afprøv en ren checkout efter quickstart §10 med `PGDATA_VOLUME=netto-test-pgdata`, så de rigtige data ikke røres, og skriv resultatet i `docs/teknik/drift.md` (afleveringsport: produktionsklar).
- [X] T108 Tjek sikkerheden i drift efter afleveringsporten: HTTPS foran web, `COOKIE_SECURE=1`, sessionens levetid, spærring efter genstart, skiftede standardadgangskoder, ingen hemmeligheder i Git (`git ls-files` viser ingen `.env`-filer), og at forbindelsen i `tableau/Netto-dashboard.twb` bruger `dashboard_laeser`, ikke `netto`, og ingen gemt adgangskode (V, IV, B12). Tableau må kun læse de godkendte views direkte med en bruger, der kun kan læse dem. Skriv de kendte huller fra planen som risici med modtræk i `docs/projekt/rapport-skabelon.md`.
- [X] T109 Mål SC-001–SC-009 efter spec'en med baseline før start (5 hverdage uden radaren til SC-001 og 2 uger før piloten til SC-008), og skriv bevis, accepttest og målt effekt hver for sig med dato, rolle uden navn og manglende målinger i `docs/teknik/testplan.md` og `docs/projekt/rapport-skabelon.md` (IX).
- [X] T110 Saml de væsentlige prompts fra feature 001 med formål og resultat (trinene i `docs/projekt/spec-kit-guide.md` og reviewrunderne), og skriv metodeafsnittet om brugen af AI i `docs/projekt/rapport-skabelon.md`. Mindst ét AI-forslag, der er ændret eller bevidst beholdt, skal stå i `docs/projekt/beslutninger.md` (IX).
- [X] T111 Opdatér beviserne i HC-tabellen med de nye testnavne som en PATCH-ændring med `/speckit-constitution`, når testene består, i `.specify/memory/constitution.md`.
- [X] T112 Kør `/speckit-converge`, når opgaverne er lavet, og afstem D1–D12, G1–G26, K01–K16, HC-01–HC-11 og afleveringsporten mod koden og testresultaterne. Nye fund bliver opgaver i `specs/001-madspilds-radar/tasks.md`.

---

## Afhængigheder og rækkefølge (Dependencies & Execution Order)

### Faser

- **Fase 1 (Opsætning):** ingen afhængigheder. T005 skal være afklaret, før K01–K04 bygges.
- **Fase 2 (Fundament):** efter fase 1. Blokerer alle historier. T017–T037 er ét samlet skift.
- **Fase 3–12 (historierne):** efter fase 2, i prioriteret rækkefølge eller sideløbende, hvor tabellen herunder tillader det.
- **Fase 13 (Tværgående sikkerhed):** efter fase 2. Kan laves sideløbende med historierne, men skal være færdig før en pilot i butikken.
- **Fase 14 (Afslutning):** efter de historier, der skal med i afleveringen, og efter fase 13.

### Historierne

| Historie | Afhænger af | Kan afprøves for sig |
| --- | --- | --- |
| US1 | Fase 2 | Ja, i fixturen og på `/liste` |
| US2 | US1 (`/liste` og `dagensListe`) | Ja, `anbefal` med unit tests uden database |
| US3 | US1 (`/liste`) | Ja, kontrakttests mod den rigtige server |
| US4 | Fase 2 og US2 (`anbefal`) | Ja, i fixturen og på `/kl14` |
| US5 | Fase 2 | Ja, i fixturen og på `/regler` |
| US6 | Fase 2 | Ja, i fixturen og på `/` |
| US7 | US3 og US4 (`/kl14`) | Ja, i fixturen |
| US8 | US4. Overblikket fra US6 viser tallene | Ja, i fixturen |
| US9 | US1 | Ja, kun accepttest |
| US10 | Fase 2 (T030 og T031) og US4 (`/kl14`) | Ja, i fixturen uden kald til Salling |

### Inden for en historie

- Testene skrives før koden og ses fejle.
- SQL og `lib/` før adresserne, og adresserne før skærmene.
- Opgaver i samme fil laves efter hinanden i ID-rækkefølge.
- Filer, mange opgaver deler: `dashboard/lib/radar.ts`, `dashboard/public/openapi.yaml`, `dashboard/tests/api.test.mjs`, `dashboard/tests/fixtur.test.mjs`, `dashboard/app/liste/page.tsx` og `dashboard/app/kl14/page.tsx`.

## Eksempler på parallelt arbejde (Parallel Example)

Guiden siger én agent ad gangen. `[P]` betyder derfor, at rækkefølgen er fri, ikke at to agenter skal skrive samtidig.

| Fase eller historie | Rækkefølgen er fri mellem |
| --- | --- |
| Fase 1 | T007, T008, T009, T010 og T011 |
| Fase 2 | T019, T021, T026, T028, T029 og T034, og senere T038, T039, T040 og T041 |
| US2 | T051 (unit) og T052 (fixtur) |
| US4 | T064 (fixtur) og T065 (kontrakt) |
| US5 | T071 (kontrakt) og T072 (fixtur) |
| Fase 13 | T094 (fixtur) og T098 (`opret-bruger.mjs`) |
| Fase 14 | T099, T100, T101 og T102 |

US1, US3 og US6–US10 har ingen `[P]`-opgaver, fordi testene ligger i én fil, og koden deler `radar.ts` og siderne.

## Leveringsstrategi (Implementation Strategy)

### MVP først (US1–US4)

1. Fase 1 og fase 2.
2. US1 → US2 → US3. Afprøv Flow A (T061).
3. US4. Afprøv Flow B (T069). **Stop og vis:** MVP'en dækker begge målgrupper.
4. Fase 13, før radaren prøves i en rigtig butik.

### Derefter i prioriteret rækkefølge

- Should: US5, US6, US7 og US8. Could: US9 og US10.
- Hver historie lægges oven på de forrige uden at bryde dem. Hele testpakken består efter hver historie.
- Fase 14 før aflevering (16/12). Start baseline-målingerne til SC-001 og SC-008 (T109), før radaren og piloten tages i brug.

### Åbne punkter, opgaverne bygger på

- **O1:** Ret og Fortryd følger adgangsmatrixen uden tidsgrænse (T059, T060). En strammere regel er en breaking change (V).
- **O2:** `anbefal` følger FR-006, som den står (T053).
- **O3:** Kødpiloten slås kun til i en rigtig butik efter butikkens afklaring (T075).
- **O4:** B15–B21 skal godkendes (T005).

## Noter (Notes)

- `[X]`-opgaverne er grundlaget. De laves ikke om, medmindre en åben opgave siger det.
- Hver opgave henviser til ID'er i spec, research og kontrakt, så den kan spores (IX).
- Rører en ændring adfærd, acceptkriterier, API-kontrakten eller arkitekturen, rettes `spec.md` eller `plan.md` først, derefter `tasks.md`, og `/speckit-analyze` køres, før koden ændres (constitution, Ændringer undervejs).
- Kør `/speckit-analyze` før `/speckit-implement`, så spec, plan og tasks er afstemt.

## Phase 15: Convergence

- [X] T113 Fjern vejledningen om `npm run db:push` i `README.md` (linje 88), `postgres-drizzle/README.md` og `docs/teknik/kommandoer.md`, og henvis i stedet til collectorens SQL-filer og [drift.md](../../docs/teknik/drift.md), per plan: G14 og Constitution VIII (contradicts)
- [ ] T114 Opret `souschef-9002` i butik B med `opret-bruger.mjs`, sæt `TEST_SOUSCHEF2_ADGANGSKODE` og `TEST_DATABASE_URL` i `dashboard/.env.local`, og kør `npm test` uden ekstra preload, så HC-06-testen og "DB:"-testene kører i API-pakken. Skriv resultatet i `docs/teknik/testplan.md`, per Constitution VI og HC-06 (partial)
- [ ] T115 Mål NFR-004 på en telefon over mobilnet i butikken (20 visninger af `/liste`, `/kl14` og `/`), og skriv tallene i `docs/teknik/testplan.md`, per NFR-004 (partial)
- [ ] T116 Mål NFR-002 over en hel uge, hvor collectoren kører hele tiden (SQL over `api_kald` efter quickstart §8), og skriv resultatet i `docs/teknik/testplan.md`, per NFR-002 (partial)
- [X] T117 Fjern den gamle kladde `specs/001-madspilds-radar/tasks.tidligere-udkast.md` fra repoet (`git rm`), per plan: projektstruktur (unrequested)
