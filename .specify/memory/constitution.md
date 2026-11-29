<!--
Sync Impact Report
- Versionsændring: 1.0.0 → 1.1.0 (MINOR)
- Begrundelse: nyt princip IX og ny sektion "Hårde regler (HC)". Kvalitetsportene er udvidet med
  casens krav. Teksten er rettet, så den passer til koden. Intet princip er fjernet eller omdøbt.
- Ændrede principper (samme titler):
  - I: kvoten gælder ét kald for postnummer 2450, ikke ét pr. butik
  - III: gælder rabatter, systemet gemmer eller foreslår. Målte Salling-rabatter over 50 % vises
    uændret
  - IV: undtagelse for login og logout. Databasebruger pr. komponent (collectoren bruger ejeren
    netto). Alle .env-filer er nævnt
  - V: Tableau må læse de to views direkte som dashboard_laeser (B12). SQL-reglen er præciseret
  - VI: testplan (unit, integration, accept). Tests rydder op. 503 er undtaget. Prototypen er
    undtaget fra rækkefølgen "test først"
  - VII: ekstra lag kun via Complexity Tracking, også delingen af lib/data.ts
  - VIII: kun målingerne kan bygges igen fra data/. API'ets egne tabeller sikres med pg_dump
- Tilføjet: princip IX (Rød tråd og ejerskab), sektionen "Hårde regler (HC)" (HC-01 til HC-11),
  en Kilder-linje under hvert princip, en Constitution Check-tabel, spec- og plankrav fra casen
- Fjernet: ingen. Punktet "Hypoteser" er flyttet til princip IX
- Skabeloner: ingen ændret. Plan-, spec- og tasks-skabelonerne læser constitution ved kørsel
- Udskudte TODO'er: ingen
-->

# Madspilds-radaren Constitution

Denne constitution gælder for hver spec, plan, opgave og linje kode i repoet. MUST, SHOULD og MAY
bruges som i RFC 2119. Under hvert princip står dets kilder: B1–B14 er rækker i
`docs/projekt/beslutninger.md`, "casen" er `docs/projekt/casebeskrivelse.md`, og "kvalitetskrav"
er `docs/projekt/kvalitetskrav.md`.

## Core Principles

### I. Kun offentlige data

- Systemet MUST kun hente data fra Salling Groups offentlige Food Waste API (`/v1/food-waste/`).
- Systemet MUST NOT bruge interne Netto- eller Salling Group-systemer (MyStore, PDA, My Netto,
  medarbejderportal, SSO) uden skriftlig tilladelse fra lederen.
- Data, som API'et ikke giver (fx salg og datoer på varer uden gul etiket), MUST stå som skøn
  eller antagelse, aldrig som målt fakta.
- Collectoren MUST kalde API'et højst én gang i timen efter planen (ét kald for postnummer 2450
  kl. 7–22) og højst én ekstra gang pr. 15 minutter på bestilling (HC-08).

**Begrundelse:** Projektet må ikke afhænge af fortrolige oplysninger, og Salling Groups kvote skal
overholdes.

**Kilder:** B2 · casen (Datagrundlag og advarslen om fortroligt materiale) ·
`docs/teknik/arkitektur.md` §1

### II. Anbefaling, ikke automatik

- Systemet MUST NOT skrive tilbage til Netto eller Salling Group: ingen priser, nedmærkninger
  eller hyldeforkanter. Det eneste kald udad er `GET` mod Food Waste API (HC-04).
- Radaren MUST kun anbefale (dagens liste, ikke-sælger, anbefalet rabat). Et menneske
  (medarbejder eller souschef) MUST træffe den endelige beslutning om prisen.
- Målingerne (`store`, `product`, `measurement`) MUST være skrivebeskyttede for API'et (HC-05).
  Kun vores egne TO-BE-data (kvitteringer, genvurderinger, rabatregler, indsamlinger) må ændres.

**Begrundelse:** Anbefalingerne kan være forkerte, fordi salget kun skønnes. Derfor bliver
ansvaret for prisen hos butikken.

**Kilder:** B2 · WT2 (`docs/analyse/swot-tows.md`) · `docs/data/databasevalg-og-api.md` §4

### III. Rabatloftet håndhæves to steder

- En rabat, som systemet gemmer eller foreslår at sætte, MUST være højst 50 % (HC-01). Det MUST
  tjekkes både i API'et (400 med `felter`) og i databasen (`CHECK`).
- Målte rabatter fra Salling MUST gemmes og vises uændret, også over 50 % (VIII). Hvorfor de
  findes, er et åbent spørgsmål under P2.
- Nye regler for rabat eller varegrupper MUST håndhæves på samme måde: i logiklaget for brugbare
  fejlbeskeder og i datalaget som sidste værn.
- Standard-reglen MUST NOT kunne slettes (HC-03), fordi radaren ikke kan regne uden den.

**Begrundelse:** Højst 50 % er butikkens egen regel. API'et kan omgås, fx med SQL direkte, men
databasens regel gælder altid, også ved samtidige kald.

**Kilder:** interview 2.6 og 3.3 · P2 og RC4 (`docs/analyse/problemer-og-rodaarsager.md`) ·
TO-BE-05 · `docs/data/databasevalg-og-api.md` §4

### IV. Anonymitet og hemmeligheder

- Systemet MUST NOT gemme eller vise personnavne (HC-10). Brugernavne MUST være rolle og nummer
  (fx `souschef-1`), og alle `rolle`-felter MUST have faste værdier (fx morgenhold eller souschef).
- Interne tal fra Netto eller Salling Group MUST NOT indgå i data eller dokumentation.
- Adgangskoder MUST kun gemmes som scrypt-hash med tilfældigt salt.
- Hemmeligheder (`SALLING_TOKEN`, databaseadgangskoder, `SESSION_SECRET`, testbrugernes
  adgangskoder) MUST kun ligge i `.env`-filer, som Git ignorerer (`.env`, `postgres-drizzle/.env`,
  `dashboard/.env*.local`). `.env.example` MUST kun have pladsholdere. API-nøglen MUST kun sendes
  i `Authorization`-headeren, aldrig i en URL eller en log.
- Alle ændringer (`POST`, `PUT`, `PATCH`, `DELETE`) undtagen `POST /api/login` og
  `POST /api/logout` MUST kræve login (HC-06, HC-07). Login (401) og rettigheder (403: rolle og
  egen butik) MUST tjekkes før validering (400). Forkerte login-forsøg MUST begrænses (HC-09).
- Hver komponent MUST bruge den databasebruger med færrest rettigheder, der rækker: webserveren
  `dashboard_app`, Tableau og andre analyseværktøjer `dashboard_laeser`. Ejeren `netto`
  (superbruger) MUST kun bruges af collectoren og til administration.

**Begrundelse:** Souschefen gav samtykke "uden navn". En nøgle eller adgangskode i Git kan læses
af alle, og en superbruger kan slette alt.

**Kilder:** B3 · B4 · B14 · casen (Systemkrav: Sikkerhed og Krav: Software Arkitektur) ·
`docs/data/databasevalg-og-api.md` §3–4

### V. Tre lag og dokumenteret REST-API

- Løsningen MUST være delt i præsentation (browser), logik (Next.js-server og collector) og data
  (PostgreSQL og `data/`). Afhængigheder MUST kun pege nedad: browseren kender ikke databasen, og
  databasen kender ikke Next.js.
- Funktionalitet til andre systemer MUST udstilles som REST-API med JSON ind og ud og fejlformatet
  `{ "fejl": "...", "felter": { ... } }`. Eneste undtagelse: Tableau MAY læse de to views direkte
  som `dashboard_laeser` (kun `SELECT`) eller læse CSV-eksporten (B12).
- Hver adresse og statuskode MUST stå i `dashboard/public/openapi.yaml` (OpenAPI 3.1), og filen
  MUST ændres i samme commit som koden.
- Nye felter og adresser er tilladt. Omdøbning eller fjernelse af et felt (breaking change) MUST
  ske i en ny version (`/api/v2/...`), mens den gamle kører videre en periode.
- SQL med værdier fra klienter MUST bruge parametre, aldrig tekst sat ind i SQL'en, og alle
  filterværdier MUST tjekkes mod kendte værdier. Scripts, der skriver SQL som tekst (fx
  `opret-bruger.mjs`), MUST først tjekke hver værdi mod et fast mønster.
- Et CLI-interface (Spec Kits eksempel "CLI Interface") bruges **ikke**. Brugerne er medarbejdere
  og souschefer på telefon og pc, ikke udviklere i en terminal. REST med JSON giver samme
  tekstbaserede, testbare grænseflade, kan bruges af dashboardet og andre systemer og kan afprøves
  i Swagger UI. Driftsscripts (`hent.sh`, `opdater.sh`, `seed`, `opret-bruger.mjs`) er værktøjer
  til administratoren, ikke produktets grænseflade.

**Begrundelse:** Tre lag og REST/JSON med OpenAPI er casens faste rammer. Lagene kan udskiftes, og
kontrakten kan læses og testes. Undtagelsen for Tableau holder grænsen, fordi `dashboard_laeser`
kun kan læse de to views.

**Kilder:** casen (Systemkrav: Backend og Kontrakt; Krav: Software Arkitektur) · B12 ·
`docs/teknik/arkitektur.md` §2 · `docs/data/databasevalg-og-api.md` §3–4

### VI. Test først mod det rigtige system (NON-NEGOTIABLE)

- Ny funktionalitet MUST have en kontrakttest i `dashboard/tests/` (`node:test`, `npm test`), før
  den implementeres. Testen MUST fejle først og bestå bagefter. Prototypen, der var bygget, før
  denne constitution blev vedtaget (2026-11-29), er undtaget fra rækkefølgen. Ændres dens kode,
  gælder reglen for ændringen.
- Kontrakttests MUST køre mod den kørende server og den rigtige PostgreSQL i Docker. Mocks af
  databasen eller API'et MUST NOT bruges. Unit tests af rene funktioner uden database (fx token og
  filtre) MAY køre uden server.
- Tests, der skriver, MUST kun røre API'ets egne tabeller, MUST markere deres data (fx `TEST` i
  navnet) og MUST slette dem igen.
- Hver statuskode i OpenAPI-filen MUST være dækket af mindst én test, ikke nødvendigvis på hver
  adresse. Undtaget er koder, der kun opstår ved driftsfejl (503).
- Hver hård regel (HC) MUST have et bevis: helst en automatisk test, ellers en dokumenteret manuel
  test eller kodegennemgang. En regel uden bevis MUST have en opgave i `tasks.md`.
- Tests, der kalder Salling Groups rigtige API, MUST være slået fra som standard og kun køre med et
  eksplicit flag (`INDSAMLING=1`).
- Testplanen MUST dække unit, integration (kontrakttests) og accept (acceptkriterierne), og
  resultaterne MUST skrives ned. `npm test` MUST bestå, før en ændring committes.

**Begrundelse:** Fejl i rettigheder, `CHECK`- og UNIQUE-regler viser sig kun mod den rigtige
database. En mock ville skjule netop de fejl, der betyder mest.

**Kilder:** `docs/projekt/spec-kit-guide.md` trin 1 · casen (Krav: Systemudvikling) ·
`docs/data/databasevalg-og-api.md` §4

### VII. Enkelhed

- Systemet MUST bestå af præcis tre containere i `docker-compose.yml`: `db`, `collector` og `web`
  (`web` er casens `api` og serverer også dashboardet). En ny container MUST begrundes i
  Complexity Tracking i planen.
- Koden MUST bruge frameworket (Next.js, Drizzle til skema) og SQL direkte. Ekstra abstraktionslag
  (service- og repository-lag, ORM-wrappers, egne frameworks) MUST NOT tilføjes, medmindre planen
  skriver det konkrete problem i Complexity Tracking. Det gælder også delingen af `lib/data.ts`,
  som `docs/teknik/arkitektur.md` §5 foreslår.
- Beregninger i radaren (dagens liste, ikke-sælger, anbefalinger, salg) SHOULD regnes i SQL ud fra
  de nyeste målinger i stedet for at blive gemt, så de aldrig er forældede.
- Skalerbarhed ud over én server er fravalgt, indtil data viser et behov. Drift for alle 553
  butikker MUST beskrives i planen som en overvejelse, ikke bygges.

**Begrundelse:** Tre butikker og ca. 16 målinger om dagen kræver ikke mere. Hvert ekstra lag skal
vedligeholdes og kunne forklares til eksamen, og kvalitetskravene advarer mod for stort scope.

**Kilder:** `docs/projekt/spec-kit-guide.md` trin 1 · casen (Krav: IT-Infrastruktur) ·
kvalitetskrav (2.B og regel 6) · `docs/teknik/arkitektur.md` §4–5

### VIII. Rådata er source of truth

- Hvert svar fra Food Waste API MUST gemmes uændret som én fil i `data/ÅÅÅÅ-MM-DD/TTMM.json`.
  Findes navnet, tilføjes sekunder eller et løbenummer. Fejlsvar MUST gemmes i `data/fejl/`.
- Rådatafiler MUST NOT overskrives eller slettes (HC-11).
- Målingerne i databasen (`store`, `product`, `measurement`) MUST altid kunne bygges igen fra
  `data/` med `npm run db:push`, `npm run seed` og SQL-filerne i `postgres-drizzle/sql/`. Er
  database og filer uenige, gælder filerne.
- API'ets egne tabeller (kvitteringer, genvurderinger, rabatregler, brugere, indsamlinger) findes
  kun i databasen. De MUST sikres med `pg_dump`, før skemaet ændres. `docker compose down -v` og
  `docker volume rm` MUST NOT bruges på databasens volumen.
- `data/`, `export/` og logfiler MUST NOT komme i Git.
- Skemaændringer MUST NOT slette data. Gamle tabeller omdøbes i stedet for at blive slettet.

**Begrundelse:** API'et husker kun i går og i dag. Uden egne filer kan historikken ikke genskabes,
og uden backup er TO-BE-dataene væk, hvis volumen slettes.

**Kilder:** B8 · B9 · B10 · casen (Krav: Software Arkitektur: Dataarkitektur) ·
`docs/data/databasevalg-og-api.md` §2

### IX. Rød tråd og ejerskab

- Krav, user stories og beslutninger MUST have et ID og henvise til det, de bygger på: problem
  (P1–P5) → rodårsag (RC) → TO-BE-trin (TO-BE-01 til TO-BE-12) → user story (US) → krav (FR og
  NFR) → beslutning (B) → test → nøgletal. Testnavne SHOULD nævne det krav eller den HC-regel, de
  beviser.
- Hvert tal MUST have en kilde (`docs/projekt/fakta-og-kilder.md`, interview, egen observation
  eller egne målinger) eller stå som antagelse. En rodårsag MUST kunne skrives uden at nævne vores
  system og MUST stå som hypotese, indtil flere butikker eller målinger bekræfter den.
- Effekt MUST vises med baseline og antagelser. Løsningen kaldes først valideret, når feedback fra
  en person fra Netto (fx butiks- eller distriktschef) er skrevet ned.
- Den, der kører AI-agenten, MUST læse hele ændringen før commit og MUST kunne forklare og vurdere
  den. AI-forslag, der ændres eller bevidst beholdes, SHOULD stå i beslutningsloggen, og før
  aflevering MUST mindst ét stå der.

**Begrundelse:** Den røde tråd fra problem til effekt er projektets vigtigste kvalitetskrav, og
casen kræver, at man kan forklare og vurdere alt, AI'en har lavet.

**Kilder:** casen (Systemkrav: Udvikling) · kvalitetskrav (regel 2, 4, 5, 8 og 9) · B7

## Hårde regler (HC)

Reglerne må aldrig brydes. Spec, plan og tests MUST henvise til deres ID.

| ID | Regel | Håndhæves | Bevis |
| --- | --- | --- | --- |
| HC-01 | En rabat, som systemet gemmer eller foreslår at sætte, er højst 50 % | API 400 · `CHECK` på `genvurdering` og `rabatregel` | `npm test` (genvurdering). Rabatregel over 50 %: ingen test |
| HC-02 | Et område kvitteres højst én gang pr. butik pr. dag | UNIQUE `uq_kvittering` · API 409 | `npm test` |
| HC-03 | Standard-rabatreglen kan ikke slettes | API 409 | `npm test` |
| HC-04 | Intet skrives tilbage til Netto eller Salling: kun `GET` mod Food Waste API | `hent.sh` | Kodegennemgang |
| HC-05 | Målinger og varer kan ikke ændres gennem API'et | Ingen skrivemetoder (405) · `dashboard_app` har ingen rettigheder på `measurement` og `product` | `npm test` (405) · manuel test af rettighederne |
| HC-06 | Ændringer kræver login og må kun ske i egen butik | API 401 og 403 | `npm test` |
| HC-07 | Kun souschefen må ændre genvurderinger og rabatregler og bestille en indsamling | API 403 | `npm test` |
| HC-08 | Højst én ekstra indsamling pr. 15 minutter | API 429 og `Retry-After` | `npm test` med `INDSAMLING=1` |
| HC-09 | Højst 5 forkerte login-forsøg pr. brugernavn pr. 15 minutter | API 429 og `Retry-After` | `npm test` |
| HC-10 | Ingen personnavne: `rolle` har faste værdier, brugernavne er rolle og nummer | `CHECK` på `rolle` · brugernavne kun som konvention | `npm test` (rolle). Brugernavne: ingen test |
| HC-11 | Rådata overskrives og slettes aldrig | `hent.sh` (`mv -n` og nyt navn ved konflikt) | Kodegennemgang |

**Kilder:** interview 2.6 og 3.3 (HC-01) · TO-BE-09 (HC-02) · B2 (HC-04, HC-05) ·
B14 (HC-06, HC-07, HC-09) · B4 (HC-10) · B8 (HC-11) · `docs/data/databasevalg-og-api.md` §3–4

## Teknologi og begrænsninger

- **Stak:** Next.js 16 (App Router), React og Recharts, PostgreSQL 17, Drizzle (skema),
  postgres.js, Docker Compose, `node:test` og Tableau (B12). PostgreSQL afviger fra casens MySQL
  (B11).
- **Versioner** SHOULD låses til en major-version (ikke `latest`), så en ny build ikke skifter
  Next.js eller React uden en beslutning.
- **Konventioner:** JSON fra Salling i camelCase oversættes til snake_case i databasen. Tider
  gemmes i UTC og vises i dansk tid. EAN gemmes som tekst. Kategorier er stier med `>`.
- **Drift:** PostgreSQL på port 5434 (Tableau og administration). Webserveren på port 3001 med
  Swagger UI på `/api-docs`. Collectoren kører lige efter hver hele time kl. 7–22.
- **Kendte begrænsninger,** der MUST stå i spec og plan, når en feature rører dem: salget er kun
  et skøn; dagens liste kender kun varer med gul etiket; lokalt kører serveren uden HTTPS; et
  kopieret token gælder til det udløber (8 timer); låsen ved forkerte login-forsøg nulstilles ved
  genstart.
- **Sprog:** Dokumentation, spec, plan og tasks MUST skrives på dansk. Kode, kommentarer og
  commit-beskeder SHOULD følge sproget i den fil, der ændres.

## Udviklingsforløb og kvalitetsporte

- **Rækkefølge:** constitution → specify → clarify → plan → tasks → implement → converge. Forløbet
  MUST dokumenteres. Et nyt krav ændres først i `spec.md`, derefter i `plan.md` og `tasks.md`, og
  til sidst i koden.
- **Ændringer undervejs:** En fejlrettelse eller en lille ændring bliver en ny opgave i
  `tasks.md`. En ændring af arkitektur eller komponenter MUST stå i `plan.md` først. En ny
  funktion, et nyt flow eller et nyt acceptkriterium MUST stå i `spec.md` først. Koden MUST NOT
  afvige fra spec og plan i stilhed, og `/speckit-converge` MUST køres, når de kan være kommet ud
  af trit.
- **Spec** MUST være fri for teknik, bygge på TO-BE-analysen og brugerrejsen og have:
  - mindst 8 user stories (`Som <rolle> vil jeg <mål>, så <fordel>`) med acceptkriterier
    (Givet/Når/Så)
  - prioritet med MoSCoW (ikke P1–P3, så den ikke forveksles med problemerne P1–P5) og en
    markeret MVP, der SHOULD have højst 4 stories
  - mindst 5 målbare ikke-funktionelle krav, hvert med en begrundelse for tallet
  - en liste "Bevidst udeladt" med begrundelse
  - `[NEEDS CLARIFICATION]` eller en antagelse ved alt, der er uklart
- **Plan** MUST bestå Constitution Check før og efter design. Afvigelser MUST stå i Complexity
  Tracking med begrundelse. Planen MUST også have: mindst 4 kvalitetsattributter (QA1 …) med
  begrundelse, 2 fulde scenarier (6 dele) og 2 trade-offs; et arkitekturdiagram med komponenter
  og lag; mindst 2 fulde ADR'er (problem, kvalitetsattribut, hvad vi opgiver, alternativet);
  domæne- og datamodel; dataarkitektur (sandhedskilde, datakvalitet, begrænsninger); sikkerhed
  (trusler og modtræk); netværket mellem containerne; driftsovervejelsen for 553 butikker.
- **Tasks** MUST indeholde testene fra princip VI. Opgaver, som prototypen allerede har løst,
  markeres `[X]` med henvisning til filen.
- **Før commit:** `npm test` består; OpenAPI-filen passer til koden; ingen hemmeligheder,
  personnavne eller rådata i diffen. Ændringer i Docker-filer, compose-filen eller skemaet MUST
  være prøvet med `docker compose up -d --build`.
- **Beslutninger:** En arkitekturbeslutning MUST stå i `docs/projekt/beslutninger.md` med
  begrundelse og konsekvens. En beslutning ændres ikke i stilhed: en ny række henviser til den
  gamle.

**Constitution Check:** Planen svarer ja til hver gate. Ellers står afvigelsen i Complexity
Tracking.

| Gate | Spørgsmål |
| --- | --- |
| I | Bruges kun Food Waste API, og overholdes kvoten? |
| II | Anbefaler radaren kun, og skrives intet tilbage til Netto? |
| III | Håndhæves rabatloftet i både API og database? |
| IV | Ingen personnavne, hemmeligheder kun i ignorerede `.env`-filer, login før ændringer og den mindste databasebruger? |
| V | Ligger hver ny komponent i ét lag, og er OpenAPI-filen ændret i samme commit? |
| VI | Er testene skrevet først, uden mocks, og rydder de op efter sig? |
| VII | Stadig tre containere og intet nyt lag uden begrundelse? |
| VIII | Gemmes rådata uændret, og kan målingerne bygges igen fra `data/`? |
| IX | Har krav og beslutninger ID og kilde, og kan ændringen forklares? |
| HC | Holder planen alle hårde regler, og har hver berørt regel et bevis? |

## Governance

- **Rangorden:** Denne constitution går forud for andre vaner og retningslinjer i projektet. Ved
  konflikt gælder constitution, derefter `docs/projekt/beslutninger.md`. Constitution bygger på
  casens systemkrav. En afvigelse fra casen MUST stå i beslutningsloggen med begrundelse (fx B11:
  PostgreSQL i stedet for MySQL).
- **Faste regler:** HC-reglerne og casens krav kan ikke fraviges i en plans Complexity Tracking.
  De ændres kun ved en ændring af denne constitution eller, for casens krav, ved en ny række i
  beslutningsloggen.
- **Ændringer:** Forslaget skrives med begrundelse og konsekvens og registreres i
  beslutningsloggen. Ændringen laves med `/speckit-constitution` og committes med versionen i
  commit-beskeden. Bagefter tjekkes spec, plan og tasks med `/speckit-analyze`.
- **Versionering (semver):** MAJOR, når et princip eller en HC-regel fjernes eller ændrer
  betydning. MINOR, når et princip, en HC-regel eller et afsnit tilføjes eller udvides væsentligt.
  PATCH ved omformulering og rettelser uden ny betydning.
- **Overholdelse:** Hver plan MUST bestå Constitution Check. `/speckit-analyze` MUST køres før
  `/speckit-implement`, og `/speckit-converge` efter. Før aflevering MUST HC-tabellen og casens
  krav gennemgås én gang til.
- **Sporbarhed:** Hver regel MUST have en kilde (Kilder-linjen under hvert princip og under
  HC-tabellen).
- **Vejledning i det daglige:** `docs/projekt/spec-kit-guide.md`, `docs/projekt/kvalitetskrav.md`,
  `docs/teknik/arkitektur.md` og `docs/data/databasevalg-og-api.md`.

**Version**: 1.1.0 | **Ratified**: 2026-11-29 | **Last Amended**: 2026-11-29
