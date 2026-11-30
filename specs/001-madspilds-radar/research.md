# Research: Madspilds-radaren

> Fase 0 i `/speckit-plan` · 2026-11-29 · hører til [plan.md](plan.md) og [spec.md](spec.md)

> [!NOTE]
> **Kort fortalt**
> Prototypen findes allerede, så stakken er kendt, og Technical Context har ingen `NEEDS CLARIFICATION`. Research handler om to ting: hvordan prototypen skal ændres for at opfylde spec'en, og de huller, planlægningen fandt i koden (G1–G26). Hver beslutning (R1–R19) har en begrundelse og de alternativer, der blev fravalgt. Beslutninger, der former arkitekturen, står også i beslutningsloggen som B15–B19. B20 og B21 dokumenterer to valg, prototypen allerede har truffet (ADR-01 og ADR-02).

**Kilder:** koden i `dashboard/`, `collector/`, `postgres-drizzle/`, `hent.sh` og `docker-compose.yml` (læst 29/11) · [Arkitektur](../../docs/teknik/arkitektur.md) · [Databasevalg og API](../../docs/data/databasevalg-og-api.md) · [constitution](../../.specify/memory/constitution.md) v2.0.0 · [spec.md](spec.md) med forskellene D1–D12.

---

## Fund i prototypen (G1–G26)

Forskellene D1–D12 står i spec'en under Assumptions. Planlægningen fandt desuden disse:

| ID | Fund | Hvor | Krav |
| --- | --- | --- | --- |
| G1 | Der er ingen skærme til Flow A og B: dagens liste, kvittering, listen kl. 14, regler og login. Kun overblikket findes | `dashboard/app/page.tsx` | US1–US5, NFR-008 |
| G2 | En dublet-kvittering giver en generel 409-besked uden hold og klokkeslæt | `dashboard/lib/api.ts` (`koer`) | FR-011 |
| G3 | En genvurdering kan ikke få en ny rabat, når den oprettes, og en dublet peger ikke på den eksisterende | `dashboard/app/api/genvurderinger/route.ts` | FR-017, US4 AC5 og AC7 |
| G4 | Beskeden ved loginspærring siger ikke, hvor mange minutter der skal ventes | `dashboard/app/api/login/route.ts` | Tværgående AC5 |
| G5 | "Seneste måling" findes pr. butik. Har en butik 0 nedsatte varer i den nyeste måling, viser listen varerne fra en ældre måling, som om de var nye | `dashboard/lib/radar.ts` | FR-034, FR-016 |
| G6 | `seed.ts` indlæser alle rådatafiler ved hver måling, så tiden vokser med antallet af filer | `collector/indsaml.sh`, `postgres-drizzle/src/seed.ts` | NFR-002, US10 |
| G7 | `hent.sh` har ingen timeout. Et kald, der hænger, stopper collectoren | `hent.sh` | NFR-002 |
| G8 | Afhængighederne i `dashboard/package.json` står som `latest` | `dashboard/package.json` | Rammer for teknik (versioner) |
| G9 | Cookien får kun `Secure`, når serveren selv ser `https`. Bag en proxy med HTTPS sker det ikke | `dashboard/app/api/login/route.ts` | IV (HTTPS i drift) |
| G10 | Databasens port 5434 er åben på alle netkort | `docker-compose.yml` | IV (mindste angrebsflade) |
| G11 | Brugernavnet tjekkes kun for a-z, 0-9 og bindestreg. Formen "rolle-nummer" håndhæves ikke | `postgres-drizzle/sql/api_tabeller.sql`, `dashboard/scripts/opret-bruger.mjs` | HC-10 (hul) |
| G12 | Reglen for anbefalet rabat findes to steder (anbefalinger og ikke-sælger) med forskellig logik | `dashboard/lib/radar.ts` | FR-006, FR-008 |
| G13 | OpenAPI-beskrivelsen siger stadig "har endnu ingen login" | `dashboard/public/openapi.yaml` | V |
| G14 | API-tabellerne er beskrevet både i `schema.ts` og `api_tabeller.sql`, og de er ikke ens (fx `CHECK` på brugernavn). `drizzle-kit push` kan fjerne regler | `postgres-drizzle/` | III |
| G15 | Kontrakttestene kvitterer for frie tekster som område ("TEST område …"). Det bliver afvist efter FR-010 | `dashboard/tests/api.test.mjs` | VI |
| G16 | En deaktiveret bruger får beskeden "Du skal være logget ind" | `dashboard/lib/auth.ts` | Tværgående AC4, FR-032 |
| G17 | Dagens liste viser ikke varens nye pris | `dashboard/lib/radar.ts` (`dagensListe`) | FR-004 |
| G18 | Fra en ren checkout mangler tabellerne `store`, `product` og `measurement`. De laves kun med `npm run db:push` fra værten, så collectoren fejler | `collector/loop.sh` | Afleveringsport (produktionsklar) |
| G19 | `hent.log` og `opdater.log` monteres som filer. Findes de ikke, laver Docker mapper med de navne, og logningen fejler. Der er ingen `.env.example` i roden og ingen eksempelfil til webserveren | `docker-compose.yml` | Afleveringsport, IV |
| G20 | Planlagte kald står kun som tekst i `opdater.log`. NFR-002 og HC-08 kan ikke regnes ud fra databasen | `collector/` | NFR-002, HC-08 |
| G21 | Der mangler tests af HC-06 for `PUT` og `DELETE` af en kvittering i en anden butik og for genvurderinger i en anden butik | `dashboard/tests/api.test.mjs` | HC-06, VI |
| G22 | `api_tabeller.sql` lægger startreglerne ind med `ON CONFLICT DO NOTHING` ved hver start. En slettet regel kommer derfor igen, og en slettet "Kød & fisk" kommer igen som aktiv og uden pilot | `postgres-drizzle/sql/api_tabeller.sql` | FR-023, FR-025 |
| G23 | Web godkender en bestilling, og collectoren tager den op til 20 sekunder senere. Et planlagt kald kan komme imellem, så grænserne i HC-08 kan brydes, hvis kun web tjekker dem | `collector/indsaml.sh`, `dashboard/app/api/indsamlinger/route.ts` | HC-08 |
| G24 | Collectorens image har Alpines standard-`postgresql-client`. `pg_dump` skal have samme major-version som serveren (17), ellers fejler backuppen, og migreringen køres aldrig | `collector/Dockerfile` | VIII, R14 |
| G25 | Stopper collectoren midt i et kald, står kaldet og bestillingen som `koerer` for altid. Bestillingen giver så 409 for alle nye bestillinger | `collector/loop.sh` | US10, FR-029 |
| G26 | To bestillinger, der kommer samtidig, kan begge passere tjekket for en ventende bestilling og begge blive oprettet | `dashboard/app/api/indsamlinger/route.ts` | HC-08, FR-029 |

Fund, der ikke kræver et valg, har ingen beslutning herunder. De løses direkte:

- i [kontrakten](contracts/api-aendringer.md): G2 (K11), G3 (K10), G4 (K14), G13 (K16), G16 (K15) og G17 (K05)
- i [datamodellen](data-model.md): G11 (`bruger`)
- i testene: G15 og G21 (se [plan.md](plan.md#test-og-hc-beviser))
- i collectoren og SQL-filerne: G22–G26, fundet under `/speckit-tasks` (se [data-model.md](data-model.md#ændringer-og-migrering) og opgaverne T011, T030, T031, T073 og T090). G23 bygger på R2: grænserne tjekkes igen i den SQL-sætning, der skriver kaldet i `api_kald`. G26 løses med `pg_advisory_xact_lock`, fordi `dashboard_app` ikke må låse tabellen

---

## Beslutninger

### R1. Seneste vellykkede måling regnes for hele postnummeret

- **Beslutning:** Ét kald dækker alle butikker i 2450. "Seneste vellykkede måling" er den nyeste af to tider: det seneste kald i kaldloggen med resultatet `ok` og det seneste tidspunkt i målingerne. Den gælder for alle butikker. En butik uden rækker på det tidspunkt har 0 nedsatte varer.
- **Begrundelse:** Lukker G5 og D4 og svarer til FR-029 (en måling dækker alle butikker). Tiden fra målingerne tages med, så historikken fra før kaldloggen stadig tæller.
- **Alternativer:** Seneste måling pr. butik (som nu, viser gamle varer som nye). Kun kaldloggen (mister historikken fra før loggen).

### R2. Kaldlog i databasen (ADR-03, B16)

- **Beslutning:** Ny tabel `api_kald`. Collectoren skriver en række, før den kalder Food Waste API (art `planlagt` eller `manuel`), og retter rækken bagefter med HTTP-status, resultat, rådatafil og målingens tidspunkt. Resultatet er `ok`, kun når filen er gemt, og databasen er opdateret. Webserveren kan kun læse tabellen.
- **Begrundelse:** HC-08 regner ventetiden fra det seneste kald, også et fejlet (D3, FR-029, FR-030). NFR-002 kan så tælles med SQL i stedet for i en logfil (G20).
- **Alternativer:** Regne fra seneste måling (som nu, forkert efter et fejlet kald). Læse `hent.log` (ligger i collector-containeren, som webserveren ikke kan se). En tæller i webserverens hukommelse (ser ikke de planlagte kald og nulstilles ved genstart).

### R3. Loginspærring i databasen (ADR-04, B17)

- **Beslutning:** Ny tabel `login_forsoeg` med en nøgle, antal forkerte forsøg og tidspunktet, hvor vinduet slutter. Nøglen er HMAC-SHA256 af brugernavnet med `SESSION_SECRET`. Én SQL-sætning tæller op, så to samtidige forsøg ikke kan snyde tælleren. Rækken slettes ved korrekt login, og gamle rækker ryddes ved hvert login.
- **Begrundelse:** HC-09 skal holde efter en genstart (D11, NFR-006). Nøglen er hashet, fordi et forkert brugernavn kan være et personnavn (HC-10).
- **Alternativer:** Hukommelsen (som nu, nulstilles). Redis (ny service, bryder starttopologien, VII). En fil i containeren (forsvinder ved en ny build).

### R4. Butikkens områder (clarify Q1)

- **Beslutning:** Nyt view `radar_omraader`: de øverste varegrupper, som butikken har haft nedsatte varer i inden for 7 kalenderdage (i dag og 6 dage tilbage, dansk tid), plus `Ukendt` for hver butik. API'et tjekker området og svarer 400 med en besked. En trigger tjekker det samme i databasen ved `INSERT` og ved `UPDATE`, når området ændres.
- **Begrundelse:** Lukker D9 og et hul i HC-02: i dag kan stavevarianter af samme område kvitteres hver for sig. Princip III kræver, at regler om varegrupper håndhæves i begge lag.
- **Alternativer:** En fast liste, som souschefen vedligeholder (clarify Q1 C, kræver administration). Kun områder med varer i dag (clarify Q1 B, strider mod FR-010).

### R5. Én ren funktion for anbefalet rabat

- **Beslutning:** Ny fil `dashboard/lib/anbefaling.ts` med funktionen `anbefal`. Den bruger ikke databasen. SQL'en leverer de rå værdier (rabat, antal nu og ved sammenligningen, gældende regel), og dagens liste, ikke-sælger og anbefalinger bruger alle funktionen. Rækkefølgen er:
  1. Rabat over 50 %: ingen anbefaling, "kræver manuel vurdering" (FR-005).
  2. Sælger ikke: nuværende rabat + 15 procentpoint, højst loftet, men aldrig under den nuværende rabat. Er rabatten over loftet, anbefales den nuværende med grunden "over regelens loft" (clarify Q2).
  3. Under startrabatten: startrabatten.
  4. Ellers: den nuværende rabat ("for få målinger til at se salget", når der ikke er en sammenligningsmåling).

  Resultatet er altid højst 50 (HC-01).
- **Begrundelse:** Lukker D1, D12 og G12. Funktionen kan unit-testes, så FR-008 og SC-004 kan bevises uden data.
- **Alternativer:** Beholde `CASE` i SQL to steder (G12). En funktion i databasen (sværere at teste og forklare).

### R6. HC-rettelser laves i v1 (B15)

- **Beslutning:** Fire ændringer er breaking efter princip V, men lukker et hul i en HC-regel:
  - anbefalinger over 50 % (HC-01)
  - områder som fri tekst (HC-02)
  - ventetid regnet fra seneste vellykkede måling (HC-08)
  - fri tekst i kommentarer (HC-10)

  De laves i v1 med det samme, fordi en HC-regel aldrig må brydes, heller ikke i en udfasningsperiode på 14 dage. Alle andre ændringer er nye valgfrie felter eller nye adresser. Kontraktens version går fra 1.0.0 til 1.1.0. Ændringerne står i en ændringslog i kontrakten og i [contracts/api-aendringer.md](contracts/api-aendringer.md).
- **Begrundelse:** Princip V og HC-tabellen modsiger hinanden netop her. Princip V har type E og C, så fravigelsen kræver en række i beslutningsloggen (Governance), ikke en afvigelse i planen. Eksamensopgaven siger intet om versionering. Kontrakten har ingen klienter uden for repoet, kun dashboardet og testene.
- **Alternativer:** `/api/v2` for fem ressourcer og v1 videre i 14 dage (v1 ville bryde HC-reglerne i perioden, og to versioner skal testes). Vente med HC-rettelserne (bryder HC).

### R7. Faste bemærkninger

- **Beslutning:** Ny kolonne `bemaerkning` på `kvittering` og `genvurdering` med værdierne `udsolgt`, `flyttet`, `beskadiget` eller `andet` (eller tom) og en `CHECK`. Kolonnen `kommentar` omdøbes til `kommentar_udgaaet`, beholder sine data og bruges ikke af API'et.
- **Begrundelse:** D2, FR-012 og HC-10. Princip VIII: en skemaændring må ikke slette data.
- **Alternativer:** Slette kolonnen (sletter data). En `CHECK` om, at kommentaren er tom (kan ikke lægges på uden at slette den tekst, der findes).

### R8. "Ukendt" er nøglen, "Uden kategori" er navnet

- **Beslutning:** Data, views og API bruger stadig `Ukendt` som værdi for varer uden kategori. API'et giver et ekstra felt `navn` med "Uden kategori", og skærmene viser navnet.
- **Begrundelse:** D8 handler om den tekst, brugeren ser. Tableau (B12) og filtrene i API'et bruger `Ukendt`, så det ville være en breaking change at ændre værdien (V).
- **Alternativer:** Ændre view'en (bryder Tableau og filtrene).

### R9. Kødpiloten er et flag på reglen

- **Beslutning:** `rabatregel` får kolonnen `pilot` (standard `false`). En migrering sætter én gang "Kød & fisk" til `pilot = true` og `aktiv = false`. Souschefen slår piloten til. Standardreglen kan ikke være en pilot.
- **Begrundelse:** D7 og FR-025.
- **Alternativer:** En særskilt tabel til piloter (mere skema). Kun en markering i navnet (kan ikke testes).

### R10. Standardreglen beskyttes også i databasen

- **Beslutning:** En `CHECK`, der kræver, at Standard altid er aktiv og ikke er en pilot, og en trigger, der afviser sletning og omdøbning af Standard. `koer()` laver fejlkoden om til 409.
- **Begrundelse:** D10, HC-03 (hul i databasen) og princip III.
- **Alternativer:** Kun API'et (som nu). Fjerne retten til `DELETE` for `dashboard_app` (så kunne andre regler heller ikke slettes).

### R11. Skærmene læser på serveren og skriver gennem REST-API'et (ADR-05, B18)

- **Beslutning:** Nye sider `/liste`, `/kl14`, `/regler` og `/login` i Next.js. Siderne bygges på serveren med de samme funktioner, som API'et bruger, ligesom overblikket i dag. Alt, der ændrer data, sender browseren til REST-API'et med `fetch` og JSON og cookien fra login.
- **Begrundelse:** Lukker G1. Validering og adgang ligger kun ét sted (API'et), og kontrakttestene dækker det. Første visning kommer færdig fra serveren, hvilket hjælper NFR-004.
- **Alternativer:** Next.js Server Actions (en anden skrivevej uden om kontrakten og testene). En ren klient-app, der henter alt med `fetch` (langsommere første visning på en telefon).

### R12. Testdata i en særskilt fixtur-database (B19)

- **Beslutning:** Acceptkriterier med præcise tal testes i databasen `netto_fixtur` i samme PostgreSQL-server. Det gælder fx 6 → 8 → 6, 9/14 = 64,3 %, varen med 60 % og 45 % med et loft på 40 %. Et script gør dette:
  1. laver databasen og lægger skemaet og rettighederne på
  2. laver syntetiske rådatafiler med tider i forhold til "nu" og indlæser dem med `seed.ts` (`DATA_DIR`)
  3. indsætter rækker i kaldloggen
  4. starter en webserver på port 3002 mod databasen

  Butikkerne hedder "TEST Butik A" og "TEST Butik B", så de ikke kan forveksles med rigtige data. Databasen slettes og laves igen ved hver kørsel. Første del af kørslen tester den tomme database ("ingen data endnu").
- **Begrundelse:** Observerede data må ikke ændres (HC-05), så kendte tilfælde kan ikke laves i den rigtige database. Fixtur-databasen er stadig den rigtige PostgreSQL, så kravet om ingen mocks holder (VI). Der kommer ingen ny service (VII).
- **Alternativer:** Kun manuelle tests på rigtige data (tallene skifter hver time). En ekstra PostgreSQL-container (mere opsætning). Mocks (forbudt, VI).

### R13. Collectoren: timeout, én fil ad gangen, ingen genforsøg

- **Beslutning:** `curl` får `--connect-timeout 10` og `--max-time 60`. `seed.ts` kan få en fil som argument og indlæser så kun den. Uden argument indlæses alle filer, som ved en gendannelse. Et fejlet kald gentages ikke (HC-08).
- **Begrundelse:** G6 og G7.
- **Alternativer:** Genforsøg med backoff (forbudt af HC-08). Fortsat fuld indlæsning (tiden vokser hver dag).

### R14. En ren checkout virker med de dokumenterede trin

- **Beslutning:**
  - **Rækkefølge ved start:** Collectoren opretter de observerede tabeller (ny fil `observerede_tabeller.sql` med `IF NOT EXISTS`), views, API-tabeller, ændringer og rettigheder, i den rækkefølge.
  - **Backup før ændringer:** Står en skemaændring ikke i `skemaaendring`, tager collectoren først en backup med `pg_dump` i mappen `backup/`, som monteres i containeren (`./backup`). Fejler backuppen, køres ændringen ikke.
  - **Roller og rettigheder:** Rettighederne til `dashboard_app` og `dashboard_laeser` flyttes til en ny fil, `rettigheder.sql`, uden adgangskoder, så nye tabeller får rettigheder ved hver start. Mangler rollerne, opretter filen dem uden login. `approlle.sql` og `laeserolle.sql` giver dem login og adgangskode, og administratoren kører dem én gang.
  - **Filer uden for Git:** Logfilerne flyttes til mappen `logs/`. `backup/` og `logs/` kommer i `.gitignore`, fordi en backup indeholder brugere og registrerede data. Eksempelfilerne `.env.example` og `dashboard/.env.docker.example` kommer i Git med pladsholdere.
  - **Volumen:** Databasens volumen er ekstern, så den overlever `docker compose down`. På en ny maskine oprettes den derfor først med `docker volume create postgres-drizzle_netto-pgdata`. Navnet kan skiftes med `PGDATA_VOLUME`, så en ren checkout kan afprøves med en tom volumen uden at røre de rigtige data.
  - **Kilde til skemaet:** SQL-filerne er kilden til alle tabeller og regler. `schema.ts` giver kun typer til `seed.ts`, og `npm run db:push` bruges ikke mod en database med data (G14).
- **Begrundelse:** G14, G18, G19 og afleveringsporten. Princip VIII kræver en backup før hver skemaændring.
- **Alternativer:** Kræve `npm run db:push` fra værten (endnu et trin, og Drizzle kender ikke alle reglerne). En volumen, som Compose selv opretter (den ville få et nyt navn, så de eksisterende data skulle flyttes, og `docker compose down -v` ville slette den).

### R15. HTTPS, cookie og databaseport i drift

- **Beslutning:** HTTPS afsluttes i driftsplatformens load balancer. Cookien får `Secure`, når forespørgslen kom over HTTPS (`X-Forwarded-Proto: https`), eller når `COOKIE_SECURE=1`. Databasens port bindes til `127.0.0.1:5434`, så kun Tableau Desktop og administratoren på samme maskine kan nå den.
- **Begrundelse:** G9, G10 og afleveringsporten (sikkerhed i drift).
- **Alternativer:** En fjerde service med Caddy eller nginx (ændrer starttopologien). Ingen port til databasen (så kan Tableau ikke forbinde, B12).

### R16. Versioner låses til en major-version

- **Beslutning:** `dashboard/package.json` får `^`-versioner ud fra `package-lock.json`: `next ^16.4.6`, `react` og `react-dom ^19.3.1`, `postgres ^4.1.1`, `recharts ^3.11.2`, `typescript ^7.0.2` og typerne tilsvarende. Docker-images er allerede låst (`postgres:17`, `node:22-alpine`).
- **Begrundelse:** G8 og Rammer for teknik.
- **Alternativer:** Faste versioner uden `^` (sikkerhedsrettelser kommer ikke med af sig selv).

### R17. Rabatniveauer tælles pr. måling

- **Beslutning:** Fordelingen på rabatniveauer i overblikket tæller målinger (rækker), ligesom Tableau og spec'ens tal (97 af 796). "Antal nedsatte varer" tæller gule etiketter. Skærmen skriver, hvad der tælles.
- **Begrundelse:** Overblikket, Tableau og rapporten viser de samme tal.
- **Alternativer:** Seneste rabat pr. gul etiket (giver andre tal end Tableau).

### R18. Sådan måles NFR-004 og NFR-008

- **NFR-004:** Manuel test på en Android-telefon med Chrome over mobilnet (ikke wifi), 20 visninger af hver af siderne `/liste`, `/kl14` og `/`. Tiden aflæses i Chrome via fjernfejlfinding (Navigation Timing, `loadEventEnd`). Målet er nået, når mindst 19 af 20 visninger pr. side tager højst 2 sekunder. Desuden sender et script 20 kald pr. side fra en pc, og medianen skal være under 500 ms (grænsen i princip VII).
- **NFR-008:** Chrome med en skærmbredde på 360 punkter og en rigtig telefon. `/liste` må ikke kunne rulles vandret, og en kvittering skal kræve to tryk (Kvittér, Bekræft).
- **Begrundelse:** Spec'en flyttede målemetoden til planen. Begge mål skal kunne gentages.

### R19. Unit tests med Nodes type stripping

- **Beslutning:** Rene funktioner (`lib/anbefaling.ts` og visningsnavne) testes med `node --test` direkte på `.ts`-filerne. Node 22.18 og nyere kan køre TypeScript uden et byggetrin, når filen kun bruger typer, der kan fjernes. Lokalt kører Node 24.14.
- **Begrundelse:** Ingen ny afhængighed og intet byggetrin.
- **Alternativer:** `tsx` (findes allerede i `postgres-drizzle/`). Et særskilt byggetrin for testene.

---

## Åbne punkter

| ID | Punkt | Hvad planen gør nu | Afklares af |
| --- | --- | --- | --- |
| O1 | Hvem må rette eller fortryde en kvittering, og hvor længe? (clarify-spørgsmål 3 blev ikke besvaret) | Planen følger adgangsmatrixen i princip IV: medarbejder (som hold) og souschef i egen butik, uden tidsgrænse. En strammere regel ændrer matrixen og er en breaking change (V) | Brugeren: `/speckit-clarify` og evt. `/speckit-constitution` |
| O2 | FR-006 trin 1 kan give en anbefaling under startrabatten (fx 5 % rabat og startrabat 25 % giver 20 %) | Planen følger spec'en, som den står | Spec (`/speckit-clarify`) |
| O3 | Kødpiloten gælder i alle tre butikker, når den slås til, fordi reglerne er fælles | Som spec'en og princip IV | Butikken, før piloten slås til |
