# Implementation Plan: Madspilds-radaren – datotjek og nedmærkning

**Branch**: `main` (feature-mappe `specs/001-madspilds-radar`) | **Date**: 2026-11-29 | **Spec**: [spec.md](spec.md)

**Input**: Feature-specifikationen i `specs/001-madspilds-radar/spec.md` efter review (runde 1) og to svar i `/speckit-clarify`

> [!NOTE]
> **Kort fortalt**
> Planen beskriver den løsning, der allerede er bygget (prototypen), og de ændringer, der skal til, før den opfylder spec'en og constitution v2.0.0. Arkitekturen er den samme: tre services (database, collector og web) i tre lag med et dokumenteret REST-API. De største ændringer er:
>
> - skærme til de to brugerflows (dagens liste med kvittering og listen kl. 14), som ikke findes endnu
> - én regel for anbefalet rabat, som aldrig går over 50 % og aldrig under den nuværende rabat
> - en kaldlog og en loginspærring i databasen, så HC-08 og HC-09 holder
> - faste værdier i stedet for fri tekst og områder, som tjekkes mod butikkens varegrupper
>
> Detaljerne står i [research.md](research.md), [data-model.md](data-model.md), [contracts/](contracts/) og [quickstart.md](quickstart.md).

## Summary

Spec'en kræver to Must-flows:

- **Flow A (morgenholdet):** dagens liste delt på områder, med anbefalet rabat og kvittering for området (US1–US3).
- **Flow B (souschefen):** kl. 14 en liste over nedsatte varer, der ikke sælger, og en genvurderingsliste for samme dag (US4).

Regler, kvitteringsstatus, overblik og ekstra måling er Should og Could (US5–US10).

Den tekniske tilgang er at beholde prototypens arkitektur og lukke forskellene til spec'en (D1–D12 i spec'en og G1–G26 i research):

- **Præsentation:** nye sider `/liste`, `/kl14`, `/regler` og `/login` ved siden af overblikket (`/`). Siderne læser på serveren og skriver gennem REST-API'et (ADR-05).
- **Logik:** API-ruterne får nye felter og tre nye adresser (`/api/omraader`, `/api/datastatus` og `/api/genvurderinger/opsummering`). Anbefalingen bliver én ren funktion (R5). Collectoren får en timeout og en kaldlog og indlæser én fil ad gangen (R2, R13). Den tjekker kaldgrænserne igen i samme SQL-sætning, som skriver kaldet, rydder op efter et stop og tager backup med `pg_dump` 17 (G23–G25).
- **Data:** to nye tabeller (`api_kald` og `login_forsoeg`), ét nyt view (`radar_omraader`), nye kolonner og nye regler i databasen (`bemaerkning`, `pilot`, værn om Standard og `CHECK` på brugernavn). Ingen data slettes (VIII).

Fire ændringer i API'et er breaking, men lukker hver et hul i en HC-regel. De laves i v1 efter beslutning B15 (R6). Alle andre ændringer er nye valgfrie felter og nye adresser.

## Technical Context

**Language/Version**: TypeScript 7.0 (Next.js og seed), Bash (collector) og SQL (PostgreSQL 17). Node.js 22 i containerne (`node:22-alpine`), Node 24.14 lokalt.

**Primary Dependencies**:

- Next.js 16.4 (App Router) med React 19.3
- postgres.js 4.1 til SQL med parametre
- Recharts 3.11 til grafer
- Drizzle ORM 0.45 og drizzle-kit 0.31, kun til typer og seed
- tsx 4.23, som kører seed
- curl og psql i collectoren
- Swagger UI på `/api-docs`

**Storage**:

- PostgreSQL 17 i containeren `netto-postgres` med volumen `postgres-drizzle_netto-pgdata`.
- Rådata som JSON-filer i `data/ÅÅÅÅ-MM-DD/TTMM.json` og `data/fejl/`. Filerne er source of truth for målingerne (VIII).

**Testing**: `node:test`. Testene er:

- kontrakttests mod den kørende server og den rigtige database (`dashboard/tests/api.test.mjs`)
- tests mod fixtur-databasen `netto_fixtur` (R12)
- unit tests af rene funktioner (R19)
- særkørsler og manuelle trin i testplanen

**Target Platform**: Linux-containere med Docker Compose (lokalt Docker 29.7 på Windows 11). Brugerne har en telefon (Chrome eller Safari, 360 punkter bred) og en pc-browser.

**Project Type**: Webapplikation: én Next.js-server med REST-API og skærme, en collector og en database.

**Performance Goals**:

- Dagens liste, listen kl. 14 og overblikket vises på højst 2 sekunder i mindst 95 % af visningerne på en telefon (NFR-004).
- Median svartid under 500 ms for API og sider (princip VII). Målt 25 ms for siden og 23 ms for API'et den 27/11.

**Constraints**:

- Kaldene til Salling holder de tre grænser og gentages aldrig (HC-08):
  - højst ét planlagt kald pr. time kl. 7–22
  - et manuelt kald, kun når det seneste kald er mindst 15 minutter gammelt
  - højst 5 kald i én time
- Rabatten er højst 50 % (HC-01).
- Ingen personnavne (HC-10).
- Systemet læser kun fra Salling (HC-04).
- Data markeres som forældede efter 2 timer kl. 7–22 (NFR-001).

**Scale/Scope**:

- 3 butikker i postnummer 2450, 16 planlagte målinger om dagen og ca. 2.000 nye rækker i `measurement` om dagen.
- Under 10 samtidige brugere.
- 5 skærme og 23 API-adresser (20 i dag og 3 nye).

Intet står som `NEEDS CLARIFICATION`. Stakken er bygget og kørt. Det åbne spørgsmål fra clarify (O1) handler om adfærd, ikke teknik, og står under [Åbne punkter](#åbne-punkter).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Udfaldene følger constitution: **Opfyldt**, **Ikke relevant** eller **Godkendt afvigelse**.

- **Før design:** Kolonnen viser, hvad gennemgangen af prototypen fandt. Fundene blev til punkter i research. Ingen af dem krævede en afvigelse, så gaten før fase 0 var bestået.
- **Efter design:** Kolonnen er vurderet ud fra afsnittene i denne plan og designdokumenterne.

| Gate | Før design (prototypen) | Efter design | Udfald |
| --- | --- | --- | --- |
| I | Kun Food Waste API. Grænsen for manuelle kald regnes fra seneste vellykkede måling (hul i HC-08). Skærmene viser ikke, hvad der er skøn | Kaldloggen gør, at de 15 minutter regnes fra seneste kald (R2, ADR-03). Collectoren gentager ikke et kald. Hver vist værdi har en slags i spec'en, og skøn har et mærke på skærmen ([skærmkontrakten](contracts/skaermbilleder.md)) | Opfyldt |
| II | Collectoren laver kun `GET`. `dashboard_app` kan kun læse `store` og har ingen ret på `product` og `measurement` | Uændret. De nye tabeller giver ingen skrivevej til observerede data. Radaren anbefaler kun | Opfyldt |
| III | Huller: anbefaling over 50 %, Standard er kun beskyttet i API'et, området er fri tekst, og brugernavnets form tjekkes ikke | Hver regel håndhæves i begge lag ([data-model.md](data-model.md#regler-og-hvor-de-håndhæves)) via R4, R5, R7, R10 og G11 | Opfyldt |
| IV | Loginspærringen ligger i hukommelsen. Cookien får ikke `Secure` bag en proxy. Databasens port er åben på alle netkort. Der er ingen eksempelfiler | Matrixen er kopieret. Tre nye læseadresser hører under den første række. Spærringen ligger i databasen (R3). Cookien får `Secure` bag HTTPS, og porten er bundet til 127.0.0.1 (R15). Eksempelfilerne kommer i Git (R14) | Opfyldt |
| V | Kontrakten er ikke fulgt med koden (beskrivelsen siger "ingen login") | Hver ny komponent ligger i ét lag. Kontrakten ændres i samme commit som koden. Fire breaking changes laves i v1 efter B15, som fraviger et casekrav i beslutningsloggen (R6) | Opfyldt, når B15 er godkendt |
| VI | Testpakken kører mod den rigtige server og database. Testene kvitterer med fri tekst. Der er ingen testplan, og flere HC-regler har huller | Hver HC-regel har et navngivet bevis ([Test og HC-beviser](#test-og-hc-beviser)). Fixtur-databasen er den rigtige PostgreSQL, ikke en mock (R12). Testene rydder op ud fra `oprettet_af` | Opfyldt |
| VII | Tre services og ingen ekstra lag. Skærmene viser ikke datafriskhed, og indsamlingen kan ikke tælles i databasen | Stadig tre services. `lib/anbefaling.ts` er en ren funktion, ikke et lag. Hver visning viser målingens tidspunkt og markerer forældede data (R1). NFR-002 tælles i `api_kald` | Opfyldt |
| VIII | Rådata gemmes uændret. Gendannelse fra rådata er beskrevet, men gendannelse af registrerede data er ikke afprøvet | Ændringerne sletter ingen data (`kommentar` omdøbes, R7). Collectoren tager en backup før hver skemaændring. Begge gendannelser står i [quickstart.md](quickstart.md#9-de-to-gendannelser) og afprøves før aflevering | Opfyldt |
| IX | US, FR, HC og B har ID'er | R1–R19, G1–G26, ADR-01–05 og B15–B21 har kilder. Se [Sporbarhed](#sporbarhed) | Opfyldt |
| E | Spec'en har to målgrupper, men der er ingen skærme. Analysen af Nettos arkitektur og begrundelsen for databasen findes i `docs/` | Skærme til begge flows (ADR-05). Planens afsnit om Nettos arkitektur og databasetypen. Produktionsklar: ren checkout (R14), HTTPS og cookie (R15) | Opfyldt |
| HC | Huller i HC-01, HC-02, HC-03, HC-06, HC-08, HC-09 og HC-10 | Alle elleve regler holder efter design og har et bevis. Hvert hul bliver en opgave i `tasks.md` | Opfyldt |

Planen har ingen godkendte afvigelser, så [Complexity Tracking](#complexity-tracking) er tom.

## Nettos nuværende arkitektur og hvad den former

Analysen står i [arkitektur.md §1](../../docs/teknik/arkitektur.md). Fundene former løsningen sådan:

| Fund i Nettos arkitektur | Kilde | Betydning for løsningen |
| --- | --- | --- |
| Salling Group styrer kæderne og deres systemer centralt. Butikken bruger MyStore på en PDA | [1], egen observation | Radaren ligger ved siden af Nettos systemer og bruges på en telefon. Medarbejderen sætter selv prisen i PDA'en (II, FR-009) |
| Udvalgte data deles som offentlige REST-API'er over HTTPS med en API-nøgle som Bearer-token | [17] | Collectoren sender nøglen i en header og kun over HTTPS. Vores eget API følger samme stil: REST, JSON og Bearer-token eller cookie (V) |
| API'et har en kvote og spike protection, men intet tal er oplyst | [17] | Tre kaldgrænser og ingen genforsøg (HC-08). Kaldloggen viser, at grænserne holder (ADR-03) |
| Food Waste API viser kun nedsættelser fra i går og i dag | [18] | Vi gemmer selv hvert svar som rådatafil og i databasen (VIII). Historikken findes kun hos os |
| Kun varer, der allerede er sat ned (gul etiket), er med i API'et | [18], egne målinger | Dagens liste viser sin dækning (FR-003). Varer uden gul etiket tjekkes manuelt som i dag |
| Priser kan sættes centralt via elektroniske hyldeforkanter | [14] | Bruges ikke. Radaren anbefaler kun (HC-04, TOWS WT2) |

**Nettos konventioner, og hvordan vi følger dem** (Rammer for teknik):

| Konvention hos Salling | Følger vi den? |
| --- | --- |
| Versioneret adresse (`/v1/food-waste/`) | Delvist. Vores adresser hedder `/api/...` uden version. En breaking change skal ske i `/api/v2/...` (V). Undtagelsen for HC-rettelserne står i B15 |
| Feltnavne i camelCase i JSON | Ja i API'et. Databasen bruger snake_case, og `seed.ts` og API-ruterne oversætter |
| Tider i UTC med `Z` | Ja i de observerede tabeller. Views og API viser dansk tid uden tidszone ("Alle tider er dansk tid" i kontrakten), fordi butikken arbejder efter klokken på væggen |
| EAN som tekst | Ja (`varchar(20)`), så foranstillede nuller ikke forsvinder |
| Kategorier som sti delt med `>` | Ja. Et område er første led af stien (FR-001). En vare uden sti får `Ukendt` |

## Databasetype

PostgreSQL 17 er valgt (B11). Hele begrundelsen står i [databasevalg-og-api.md §1](../../docs/data/databasevalg-og-api.md). Kort fortalt:

- **Data er relationelle.** Butik, vare og måling hænger sammen med fremmednøgler, og de registrerede data peger på butikker og varer. Databasen håndhæver reglerne som sidste værn med `UNIQUE`, `CHECK`, fremmednøgler og triggere (III).
- **Mængden er lille.** Ca. 2.000 rækker om dagen. En tidsseriedatabase (TimescaleDB) blev fravalgt, fordi den ikke giver noget ved den mængde.
- **Planen bruger PostgreSQL-funktioner:** `CHECK`, triggere, `INSERT … ON CONFLICT`, `FILTER` og vinduesfunktionen `LAG`, som skønner salget.
- **Afvigelse fra casen:** Casen nævner MySQL. PostgreSQL er en begrundet afvigelse fra et casekrav (B11). Tableau kan læse PostgreSQL direkte (B12).
- **Dokumentlager fravalgt:** Et dokumentlager (fx MongoDB) blev fravalgt, fordi rådatafilerne allerede er dokumenterne. Databasen skal kunne lave joins og håndhæve regler på tværs af tabeller.

## Arkitektur

### Diagram

```mermaid
flowchart TB
  subgraph P["Præsentation"]
    T["Telefon: /liste og /kl14"]
    PC["Pc: overblik /, /regler og /api-docs"]
    TB["Tableau Desktop"]
  end
  subgraph L["Logik"]
    LB["Load balancer med HTTPS<br/>(kun i drift)"]
    W["web: Next.js<br/>sider og REST-API /api/*<br/>lib: radar, anbefaling, auth"]
    C["collector: bash og tsx<br/>loop.sh, indsaml.sh, hent.sh, seed.ts"]
  end
  subgraph D["Data"]
    DB[("db: PostgreSQL 17<br/>observeret: store, product, measurement, api_kald<br/>registreret: kvittering, genvurdering, rabatregel, bruger, indsamling<br/>views: tableau_maalinger, tableau_dashboard, radar_omraader")]
    F[["Rådatafiler i data/<br/>source of truth for målingerne"]]
  end
  S(["Salling Group Food Waste API<br/>HTTPS og Bearer-token"])
  T -->|"HTTPS, JSON og cookie"| LB
  PC -->|"HTTPS, JSON og cookie"| LB
  LB --> W
  W -->|"SQL med parametre som dashboard_app"| DB
  TB -.->|"SQL, kun views, som dashboard_laeser"| DB
  C -->|"GET hver time kl. 7–22 og bestilte kald"| S
  C -->|"gemmer svaret uændret"| F
  C -->|"indlæser og skriver kaldlog som netto"| DB
```

Afhængighederne peger kun nedad (V). Browseren kender ikke databasen, og databasen kender ikke webserveren.

- **Bestillinger:** En bestilling fra web er en række i `indsamling`. Collectoren henter den inden for 20 sekunder (ADR-01).
- **Tableau:** Tableau læser kun de godkendte views. Det er den undtagelse, princip V tillader (B12).

### Komponenter og ansvar

| Komponent | Lag | Ansvar | Kode |
| --- | --- | --- | --- |
| Skærme | Præsentation (bygges af web, vises i browseren) | Dagens liste, listen kl. 14, regler, login og overblik | `dashboard/app/{liste,kl14,regler,login}/page.tsx`, `dashboard/app/page.tsx`, `dashboard/components/` |
| REST-API | Logik | Adgang (401 og 403), validering (400), statuskoder og fejlformat | `dashboard/app/api/**/route.ts`, `dashboard/lib/api.ts`, `dashboard/lib/auth.ts` |
| Radarens beregninger | Logik | Dagens liste, ikke-sælger, salg, områder og datastatus (SQL over views) | `dashboard/lib/radar.ts`, `dashboard/lib/data.ts` |
| Anbefaling | Logik | Én ren funktion for den anbefalede rabat | `dashboard/lib/anbefaling.ts` (ny) |
| Collector | Logik | Tidsplan, kald, rådatafiler, indlæsning, kaldlog og bestillinger | `collector/loop.sh`, `collector/indsaml.sh`, `hent.sh`, `postgres-drizzle/src/seed.ts` |
| Database | Data | Tabeller, views, regler og rettigheder | `postgres-drizzle/sql/*.sql` |
| Rådatafiler | Data | Uændrede svar fra Salling | `data/` (ikke i Git) |

### Et request trin for trin: en kvittering

[arkitektur.md §3](../../docs/teknik/arkitektur.md) viser en læsning. En ændring går sådan:

1. Medarbejderen trykker **Kvittér** og **Bekræft** på `/liste`. Browseren sender `POST /api/kvitteringer` med JSON og cookien `radar_session`.
2. Ruten tjekker i rækkefølgen login (401), rolle og butik (403) og input (400). Input omfatter, at området er et af butikkens områder (FR-010).
3. Ruten indsætter rækken med parametre som `dashboard_app`. `UNIQUE` og triggeren på området er sidste værn. En dublet giver 409 med hold og klokkeslæt (FR-011).
4. Svaret er 201 med `Location`. Siden henter listen igen og viser "Kvitteret kl. 07:42 · Morgenhold".

## Kvalitetsattributter

| ID | Kvalitetsattribut | Hvorfor den er valgt | Krav | Hvordan designet understøtter den |
| --- | --- | --- | --- | --- |
| QA1 | Korrekthed og ensartethed | P2: samme vare får forskellig pris. Anbefalingen skal være til at stole på | FR-005–FR-008, FR-015, FR-028, SC-004, SC-005 | Én ren funktion (R5), præcise definitioner ([data-model.md](data-model.md#beregnede-værdier)) og fixtur-tests med kendte tal (R12) |
| QA2 | Sikkerhed | Eksamensopgaven kræver en løsning uden sikkerhedshuller. B14: ændringer kun i egen butik | HC-06, HC-07, HC-09, HC-10, NFR-005–NFR-007 | Adgangsmatrix, spærring i databasen (ADR-04), faste værdier og HTTPS i drift |
| QA3 | Pålidelighed og datafriskhed | Radaren afhænger af et eksternt API med en ukendt kvote | NFR-001, NFR-002, FR-029, FR-030 | Kaldlog (ADR-03), timeout, ingen genforsøg og markering af forældede data |
| QA4 | Brugbarhed ved hylden | P3: datotjekket må ikke tage længere tid. Medarbejderen har varer i hånden | NFR-004, NFR-008, SC-001, SC-003 | Sider bygget på serveren (ADR-05), 360 punkter brede og en kvittering med 2 tryk |
| QA5 | Genskabelighed | Food Waste API husker kun i går og i dag | NFR-009, HC-11, princip VIII | Rådatafiler, backup før skemaændringer og to gendannelser, som er afprøvet |
| QA6 | Ændringsvenlighed | Reglerne skal kunne ændres uden ny kode (fx kød 2 dage før), og kontrakten bruges af andre | FR-021–FR-026, princip V | Reglerne ligger i databasen, anbefalingen i én funktion, og kontrakten har version og ændringslog |

**Fravalgt:**

- **Skalerbarhed:** Én server rækker til 3 butikker (VII). Drift for 553 butikker er en overvejelse [herunder](#drift-for-553-butikker).
- **Tilgængelighed døgnet rundt:** Butikken bruger radaren kl. 7–22. En genstart på under et minut er acceptabel, og data er alligevel højst så friske som den seneste måling.

### Scenarier

#### S1 (QA3): Salling svarer ikke kl. 10

| Del | Indhold |
| --- | --- |
| Kilde | Salling Groups Food Waste API |
| Stimulus | Den planlagte kørsel kl. 10:00 får HTTP 503 eller intet svar inden for 60 sekunder |
| Artefakt | Collectoren, kaldloggen og de visninger, der bygger på målinger |
| Miljø | Normal drift på en hverdag. Seneste vellykkede måling er fra kl. 09:00 |
| Respons | Collectoren gemmer fejlsvaret i `data/fejl/`, skriver kaldet som `fejl` i `api_kald` og prøver ikke igen. Listerne bygger fortsat på målingen kl. 09:00 og viser tidspunktet. Kl. 10:10 bestiller souschefen en ekstra måling og får 429: "Tallene er 70 minutter gamle. Du kan bestille igen om 5 minutter." Fra kl. 11:00 er tallene over 2 timer gamle, og de markeres som forældede, indtil en måling lykkes |
| Responsmål | 0 kald ud over grænserne i HC-08. 100 % af visningerne viser målingens tidspunkt. Tallene markeres som forældede, senest når de er 2 timer gamle. Mindst 95 % af de planlagte kørsler lykkes hver uge (NFR-002) |

#### S2 (QA2): Gæt på en adgangskode, mens serveren genstartes

| Del | Indhold |
| --- | --- |
| Kilde | En person uden adgangskode, fx på butikkens wifi |
| Stimulus | 6 forkerte login-forsøg på `souschef-1` inden for 15 minutter. Web genstartes efter 3. forsøg |
| Artefakt | `POST /api/login` og tabellen `login_forsoeg` |
| Miljø | Drift med HTTPS. Web genstartes med `docker compose restart web` |
| Respons | Forsøg 1–5 giver 401 "Forkert brugernavn eller adgangskode". Forsøg 6 giver 429 med `Retry-After` og en besked som "Prøv igen om 12 minutter", også hvis adgangskoden er rigtig. Tællingen fortsætter efter genstarten, fordi den ligger i databasen. Brugernavnet gemmes kun som HMAC |
| Responsmål | 0 logins under spærringen. Højst 5 forkerte forsøg pr. brugernavn pr. 15 minutter, dvs. højst 480 pr. døgn. 0 brugernavne i klartekst i `login_forsoeg` |

### Trade-offs

| ID | Vi vælger | Frem for | Det giver | Det koster |
| --- | --- | --- | --- | --- |
| T1 | Kvoten (QA3, HC-08) | Friskere data | Grænserne holder, også når et kald fejler | Data er normalt op til 1 time gamle og op til 2 timer, før de markeres som forældede. Souschefen kan ikke bestille igen og igen |
| T2 | Beregning ved hver visning (QA1, QA6) | Gemte resultater | Nyeste regel og måling bruges altid, og intet skal holdes i takt | Det, radaren anbefalede på et tidligere tidspunkt, gemmes ikke. Databasen får mere at lave ved mange butikker |
| T3 | Åben læsning (QA4) | Login til alle visninger | Næste vagt og souschefen ser listen uden at logge ind | Alle med adressen kan se kvitteringer og genvurderinger. Det er acceptabelt, fordi de ikke har navne, og målingerne er offentlige (B14) |

## ADR'er

ADR-01 og ADR-02 beskriver valg, som prototypen allerede har truffet. ADR-03 til ADR-05 er nye. Alle står i beslutningsloggen.

### ADR-01: Collectoren er en separat service

- **Status:** Accepteret, dokumenterer prototypen (B20)
- **Problem:** Indsamlingen skal køre hver time, uafhængigt af om nogen bruger webserveren, og den skal holde kaldgrænserne. API-nøglen må kun ligge ét sted.
- **Kvalitetsattribut:** Pålidelighed (QA3) og sikkerhed (QA2)
- **Beslutning:** Collectoren er en container for sig.
  - Den kalder Salling efter sin tidsplan, gemmer rådata og indlæser dem i databasen.
  - Webserveren kalder aldrig Salling. En bestilling er en række i `indsamling`, som collectoren henter hvert 20. sekund.
- **Hvad vi opgiver:**
  - En bestilling starter først inden for ca. 20 sekunder, ikke med det samme.
  - Der er to containere med logik at drive og fejlsøge.
- **Alternativer:**
  - **Tidsplan i webserveren:** fravalgt. Nøglen ville ligge i webserveren, og flere instanser kunne kalde samtidig.
  - **Windows Opgavestyring:** blev brugt indtil 27/11 og slået fra. Kræver en bestemt pc og følger ikke med Docker Compose.

### ADR-02: Radarens beregninger regnes ved hver forespørgsel

- **Status:** Accepteret, dokumenterer prototypen (B21)
- **Problem:** Dagens liste, ikke-sælger, anbefalinger og salg skal altid bygge på den nyeste måling og den nyeste regel (FR-026).
- **Kvalitetsattribut:** Korrekthed (QA1) og ændringsvenlighed (QA6)
- **Beslutning:** Beregningerne er SQL over views og den rene funktion `anbefal`. Resultaterne gemmes ikke (VII).
- **Hvad vi opgiver:**
  - Historikken over, hvad radaren anbefalede på et tidspunkt.
  - Ydeevnen ved mange butikker.
- **Alternativ:** Tabeller med færdige resultater, som opdateres efter hver indlæsning. Fravalgt: de bliver forkerte, når en regel ændres, og kræver mere kode, som skal holde dem i takt. Valget revurderes efter udløserne i princip VII.

### ADR-03: Kaldlog i databasen

- **Status:** Foreslået (B16)
- **Problem:** Grænsen for manuelle kald skal regnes fra det seneste kald, også et fejlet (HC-08, FR-029), og NFR-002 skal kunne tælles. I dag findes kaldene kun som tekst i logfiler i collectorens container, som webserveren ikke kan læse.
- **Kvalitetsattribut:** Pålidelighed og datafriskhed (QA3)
- **Beslutning:**
  - Collectoren skriver en række i `api_kald`, før den kalder Salling, og retter rækken bagefter med HTTP-status, resultat, rådatafil og målingens tidspunkt.
  - Webserveren kan kun læse tabellen.
  - Kan collectoren ikke skrive rækken, kalder den ikke Salling i den kørsel.
- **Hvad vi opgiver:**
  - En tabel mere og to SQL-sætninger pr. kald.
  - Er databasen nede, mister vi den times måling, i stedet for at kalde uden at kunne bevise grænserne.
- **Alternativer:**
  - **Webserveren læser `hent.log`:** fravalgt. Det binder containerne sammen gennem en fil.
  - **En tæller i webserverens hukommelse:** fravalgt. Den ser ikke de planlagte kald og nulstilles ved genstart.

### ADR-04: Loginspærringen gemmes i databasen

- **Status:** Foreslået (B17)
- **Problem:** HC-09 skal i drift holde efter en genstart. Prototypen tæller forkerte forsøg i hukommelsen, så en genstart nulstiller spærringen.
- **Kvalitetsattribut:** Sikkerhed (QA2)
- **Beslutning:** Tabellen `login_forsoeg` har en nøgle, antallet af forkerte forsøg og tidspunktet, hvor vinduet på 15 minutter slutter.
  - Nøglen er HMAC-SHA256 af brugernavnet med `SESSION_SECRET`. Et forkert indtastet brugernavn, som kan være et personnavn, gemmes derfor aldrig (HC-10).
  - Én SQL-sætning tæller op, så samtidige forsøg ikke kan snyde tælleren.
- **Hvad vi opgiver:**
  - Én skrivning i databasen pr. forkert forsøg.
  - En angriber kan stadig låse en kendt bruger ude i 15 minutter. Det kunne angriberen også før.
- **Alternativer:**
  - **Redis:** fravalgt. Det er en fjerde service og bryder starttopologien (VII).
  - **Spærring pr. IP-adresse:** fravalgt. Hele butikken kan dele én IP-adresse på wifi, og HC-09 gælder pr. brugernavn.
  - **Beholde hukommelsen:** fravalgt. Bryder HC-09 i drift.

### ADR-05: Skærmene læser på serveren og skriver gennem REST-API'et

- **Status:** Foreslået (B18)
- **Problem:** Flow A og B har ingen skærme (G1). Validering og adgang må kun ligge ét sted, ellers kan de to skrivemåder komme til at sige noget forskelligt.
- **Kvalitetsattribut:** Sikkerhed (QA2), brugbarhed ved hylden (QA4) og ændringsvenlighed (QA6)
- **Beslutning:**
  - Siderne er server-komponenter i Next.js. De læser med de samme funktioner i `lib/`, som API'et bruger.
  - Knapper og formularer er klient-komponenter, der kalder REST-API'et med `fetch`, JSON og cookien fra login.
  - Server Actions bruges ikke.
- **Hvad vi opgiver:**
  - Lidt ekstra kode i klient-komponenterne til `fetch` og fejlbeskeder.
  - Siden viser data fra det øjeblik, den blev hentet, og skal hentes igen efter en ændring.
- **Alternativer:**
  - **Server Actions:** fravalgt. En anden skrivevej uden om kontrakten og kontrakttestene.
  - **En ren klient-app:** fravalgt. Den henter alt med `fetch` og viser første skærm langsommere på en telefon.

## Data

### Domæne- og datamodel

Hele modellen med felter, regler og tilstande står i [data-model.md](data-model.md).

| Slags (princip I) | Tabeller og views | Hvem skriver |
| --- | --- | --- |
| Observeret | `store`, `product`, `measurement` (fra Salling) og `api_kald` (målt af collectoren ved kaldet) | Collectoren |
| Registreret | `kvittering`, `genvurdering`, `rabatregel`, `indsamling` og `bruger` | Brugerne via API'et. Brugere oprettes kun af administratoren |
| Skøn | Dagens liste, ikke-sælger, anbefalet rabat og salg. Gemmes ikke, regnes ved hver visning (ADR-02) | – |
| Driftsdata | `login_forsoeg` (vises kun som ventetid) og `skemaaendring` | Webserveren og collectoren |

### Dataarkitektur

| Data | Source of truth | Gendannes fra |
| --- | --- | --- |
| Butikker, varer og målinger | Rådatafilerne i `data/` (VIII) | Rådatafilerne med `seed.ts` |
| Kvitteringer, genvurderinger, rabatregler, bestillinger og brugere | Databasen | Databasebackuppen |
| Kaldloggen | Databasen. Den er ikke en kopi af rådatafilerne | Databasebackuppen |
| Loginforsøg | Databasen. Rækkerne gælder højst 15 minutter | Genskabes ikke. En tom tabel er korrekt |
| Views og regler | SQL-filerne i `postgres-drizzle/sql/` | SQL-filerne, som collectoren kører ved start |

**Datakvalitet, og hvordan løsningen håndterer den:**

- **Rabat over 50 %** (fund 4): gemmes og vises uændret med "kræver manuel vurdering" og uden forslag (FR-005).
- **Varer uden kategori:** får `Ukendt` i data. Skærmen viser "Uden kategori" (R8).
- **Samme svar indlæst to gange:** `UNIQUE (measured_at, store_id, offer_ean)` og `ON CONFLICT DO NOTHING`.
- **Fejlsvar:** gemmes i `data/fejl/` og indlæses ikke.
- **Testkørsler fra prototypen:** er markeret i `tableau_maalinger.testkoersel` og udeladt i `tableau_dashboard`.
- **Udeblevne målinger:** data markeres som forældede (R1). Anbefalingen siger "for få målinger til at se salget", når der ikke er en sammenligningsmåling.
- **Antal, der stiger** (genopfyldning): tæller ikke som salg (FR-028).
- **Varer, der forsvinder mellem to målinger:** tælles som forsvundet, ikke som solgt (FR-028).

**Kendte begrænsninger i data:**

- Salget er et skøn: et fald i antal kan også være kassation eller flytning.
- Kun varer med gul etiket er med.
- Tidsopløsningen er én time.
- Salling oplyser ikke kvoten.

### Backup og de to gendannelser

- **Backup af databasen:** `pg_dump` før hver skemaændring og før aflevering.
  - Collectoren tager selv en backup i `backup/`, før den kører en skemaændring, der ikke er kørt før ([data-model.md](data-model.md#ændringer-og-migrering)).
  - En manuel backup tages med kommandoen i [quickstart.md](quickstart.md#2-backup-før-skemaændringen).
- **Kopi af rådata:** Rådatafilerne kopieres til et sted uden for projektmappen mindst én gang om ugen og før aflevering (VIII).
- **Gendannelse 1, målinger fra rådata:**
  1. Start fra en tom database.
  2. Kør SQL-filerne.
  3. Kør `seed.ts` uden argument, så den læser alle rådatafiler.
  4. Sammenlign antal rækker og antal måletidspunkter med den kørende database.
- **Gendannelse 2, registrerede data og brugere fra backup:**
  1. Indlæs backuppen i en tom database med `psql`.
  2. Sammenlign antal rækker i hver registreret tabel.
- **Fuld gendannelse:** Gendan backuppen, og kør derefter `seed.ts` over alle rådatafiler. `ON CONFLICT DO NOTHING` gør, at kun målinger efter backuppen kommer med.
- **Afprøvning:** Begge gendannelser afprøves før aflevering, med dato og resultat ([quickstart.md](quickstart.md#9-de-to-gendannelser)).

## Sikkerhed

### Adgangsmatrix (kopi af constitution, princip IV)

| Operation | Ikke logget ind | Medarbejder | Souschef | Butik |
| --- | --- | --- | --- | --- |
| Læse målinger, butikker, radarens beregninger, kvitteringer, genvurderinger, rabatregler og indsamlinger | ✅ | ✅ | ✅ | Alle butikker |
| Se sin egen bruger ("hvem er jeg") | 401 | ✅ | ✅ | – |
| Logge ind og ud | ✅ | ✅ | ✅ | – |
| Oprette, erstatte og slette kvitteringer | 401 | ✅ kun som morgenhold eller aftenhold (ellers 403) | ✅ | Kun egen butik (ellers 403) |
| Oprette, rette, erstatte og slette genvurderinger | 401 | 403 | ✅ | Kun egen butik (ellers 403) |
| Oprette, erstatte og slette rabatregler | 401 | 403 | ✅ | Ingen binding: en regel gælder én kategori i alle butikker |
| Bestille en ekstra indsamling | 401 | 403 | ✅ | Ingen binding: ét kald dækker hele postnummeret |
| Ændre butikker, varer og målinger | 405 | 405 | 405 | – |
| Oprette og ændre brugere | Ikke i API'et. Kun administratoren | | | |

**Adresser pr. række i matrixen:**

| Række | Adresser |
| --- | --- |
| Læse | `GET` på `/api/oversigt`, `/api/butikker[/{id}]`, `/api/maalinger[/{id}]`, `/api/dagens-liste`, `/api/ikke-saelger`, `/api/anbefalinger`, `/api/salg`, `/api/kvitteringer[/{id}]`, `/api/genvurderinger[/{id}]`, `/api/rabatregler[/{kategori}]`, `/api/indsamlinger[/{id}]` og de nye `/api/omraader`, `/api/datastatus` og `/api/genvurderinger/opsummering`. Skærmene `/`, `/liste`, `/kl14` og `/regler` kan ses uden login |
| Hvem er jeg | `GET /api/mig` |
| Logge ind og ud | `POST /api/login`, `POST /api/logout` og skærmen `/login` |
| Kvitteringer | `POST /api/kvitteringer`, `PUT` og `DELETE /api/kvitteringer/{id}` |
| Genvurderinger | `POST /api/genvurderinger`, `PATCH`, `PUT` og `DELETE /api/genvurderinger/{id}` |
| Rabatregler | `PUT` og `DELETE /api/rabatregler/{kategori}` |
| Ekstra indsamling | `POST /api/indsamlinger` |
| Butikker, varer og målinger | Alle andre metoder end `GET` på `/api/butikker*` og `/api/maalinger*` giver 405 |

De tre nye læseadresser viser kun offentlige tilbudsdata og registreringer uden navne. De hører derfor under den første række og kræver ikke login (IV, B14).

### Trusler og modtræk

| Trussel | Modtræk | Rest-risiko |
| --- | --- | --- |
| Gæt på adgangskoder | Højst 5 forkerte forsøg pr. 15 minutter, også efter genstart (ADR-04). scrypt med tilfældigt salt. Adgangskoder på mindst 12 tegn | En kendt bruger kan låses ude i 15 minutter |
| Stjålet cookie eller token | `HttpOnly`, `SameSite=Strict` og `Secure` i drift (R15). Token gælder 8 timer. `aktiv` tjekkes ved hvert kald | Logout sletter cookien, men et kopieret token gælder, til det udløber. Nødløsning: skift `SESSION_SECRET` |
| CSRF | `SameSite=Strict`. Ændringer kræver JSON (ellers 415). Ingen `GET` ændrer data | – |
| XSS | React viser tekst som tekst. Ingen fri tekst fra brugere (HC-10). Varenavne fra Salling vises som tekst | – |
| SQL injection | postgres.js med parametre. Filterværdier tjekkes mod kendte værdier. `opret-bruger.mjs` tjekker hver værdi mod et fast mønster (V) | – |
| Forkert rolle eller anden butik | Rækkefølgen 401 → 403 → 400. Rolle og butik læses fra databasen ved hvert kald, ikke fra en værdi, klienten sender. Test for alle ændrende metoder (G21) | – |
| Direkte SQL med webserverens bruger | `dashboard_app` har ingen ret på `product` og `measurement`, kun `SELECT` på `store` og `api_kald`. `CHECK`, `UNIQUE` og triggere afviser regelbrud | – |
| Lækket API-nøgle | Nøglen ligger kun i `.env` (ignoreret af Git), monteres kun i collectoren og kun til læsning og sendes kun i en header | Nøglen kan skiftes hos Salling |
| Lækket databaseadgangskode eller åben port | Porten er kun åben på 127.0.0.1 (R15). Adgangskoder ligger i ignorerede filer. Hver komponent har den mindste databasebruger. Standardadgangskoder skiftes før aflevering | Collectoren bruger superbrugeren (tilladt efter IV) |
| Personnavne i data | `CHECK` på brugernavn, rolle og bemærkning. Ingen fri tekst. Loginforsøg gemmes kun som HMAC | Gammel tekst i `kommentar_udgaaet` gennemgås før migreringen |
| Misbrug af kvoten | Grænserne i API'et og i collectoren. Kun souschefen bestiller. Ingen genforsøg (HC-08) | – |
| Åben læsning | Viser kun offentlige tilbudsdata og registreringer uden navne (B14). Nye læseadresser følger samme regel | Alle med adressen kan se registreringerne (T3) |
| Deaktiveret bruger | `aktiv` tjekkes ved hvert kald. Brugeren får 401 "Brugeren er deaktiveret" | – |
| Mange kald (DoS) | Under 10 brugere. Listerne over målinger er delt i sider. Driftsplatformens beskyttelse foran web | Ingen grænse for læsning i API'et |

### Kendte huller (mekanismerne bag spec'ens begrænsninger)

- **Lokalt uden HTTPS:** Lokalt går trafikken over HTTP på `localhost`. I drift kræves HTTPS foran web (R15).
- **Sessionens levetid:** 8 timer. Et kopieret token kan ikke trækkes tilbage enkeltvis.
- **Hvor loginforsøg gemmes:** i databasen (`login_forsoeg`). Er databasen nede, kan ingen logge ind (503).
- **Collectoren som superbruger:** Collectoren bruger superbrugeren `netto`. En egen collector-bruger er en mulig forbedring.

Hullerne skal stå i rapporten som risici med modtræk (afleveringsporten).

## Netværk, stak og drift

### Netværk mellem services

| Fra → til | Protokol og port | Bruger eller nøgle |
| --- | --- | --- |
| Browser → web | HTTP på 3001 lokalt. I drift HTTPS på 443 til load balanceren og videre til web på 3001 | Åben for læsning. Cookie eller Bearer-token til ændringer |
| Web → db | PostgreSQL på 5432 i Compose-netværket (værtsnavn `db`) | `dashboard_app` |
| Collector → db | PostgreSQL på 5432 (værtsnavn `db`) | `netto` (indsamling og administration) |
| Collector → `api.sallinggroup.com` | HTTPS på 443, kun udgående | API-nøglen i `Authorization`-headeren |
| Tableau og administrator → db | 127.0.0.1:5434 på værten | `dashboard_laeser` (Tableau) og `netto` (administrator) |

Alle tre services ligger på Compose-netværket `madspilds-radaren_default`. Servicenavnene er værtsnavne. Collectoren har ingen åbne porte, og databasen kan ikke nås udefra maskinen.

### Containere

| Service | Image | Porte | Volumener | Hemmeligheder | Start |
| --- | --- | --- | --- | --- | --- |
| `db` (`netto-postgres`) | `postgres:17` | `127.0.0.1:5434:5432` (ændres, R15) | `netto-pgdata` (ekstern: `postgres-drizzle_netto-pgdata`, kan skiftes med `PGDATA_VOLUME`, R14) | `postgres-drizzle/.env` | `restart: unless-stopped`, healthcheck `pg_isready` |
| `collector` (`netto-collector`) | `collector/Dockerfile` (`node:22-alpine` med bash, curl, psql og tzdata, `TZ=Europe/Copenhagen`) | Ingen | `./data`, `./logs` (ny) og `./backup` (ny) | `.env` (kun læse) og `postgres-drizzle/.env` | Venter, til `db` er sund |
| `web` (`netto-web`) | `dashboard/Dockerfile` (`node:22-alpine`, standalone-build) | `3001:3001` | Ingen | `dashboard/.env.docker.local` (`PGPASSWORD`, `SESSION_SECRET` og `COOKIE_SECURE`) | Venter, til `db` er sund |

### Stak og tekniske valg (Rammer for teknik)

| Emne | Valg |
| --- | --- |
| Web og API | Next.js 16.4 (App Router), React 19.3, TypeScript 7.0. Låses med `^` til major-version (R16) |
| Databaseadgang | postgres.js 4.1 med parametre. Drizzle 0.45 kun til typer og seed |
| Grafer | Recharts 3.11 |
| Database | PostgreSQL 17 (`postgres:17`) |
| Collector | Bash, curl og psql i `node:22-alpine`. `tsx` 4.23 kører `seed.ts` |
| Test | `node:test` på Node 22.18 eller nyere |
| Services | `db`, `collector` og `web` (starttopologien, VII) |
| Porte | Web 3001. Database 5432 internt og 5434 på værten (B11), kun på 127.0.0.1. Fixtur-web 3002, kun under test |
| Databasebrugere | `netto` (superbruger: collector og administrator), `dashboard_app` (web), `dashboard_laeser` (Tableau) |
| Views | `tableau_maalinger`, `tableau_dashboard` og `radar_omraader` (ny) |
| Kontrakt | `dashboard/public/openapi.yaml` (OpenAPI 3.1), vist på `/api-docs` |
| SQL | `postgres-drizzle/sql/`. SQL-filerne er kilden til skemaet. `schema.ts` holdes i takt og giver typer til `seed.ts` (R14) |
| Hemmeligheder | `.env` (API-nøgle), `postgres-drizzle/.env`, `dashboard/.env.docker.local` og `dashboard/.env.local` (testbrugere). Alle er ignoreret af Git og har en eksempelfil med pladsholdere |

### Drift for 553 butikker

Princip VII kræver, at drift for alle butikker beskrives som en overvejelse. Den bygges ikke.

- **Datamængde:** Ca. 670 rækker pr. butik pr. dag giver ca. 370.000 rækker om dagen og ca. 135 mio. om året. PostgreSQL kan bære det med partitionering af `measurement` pr. måned og indeks på butik og tidspunkt. Beregningerne pr. forespørgsel bliver tungere, så ADR-02 skal revurderes (fx views, der opdateres efter hver indlæsning).
- **Kald til Salling:** Food Waste API kaldes pr. postnummer. 553 butikker ligger i flere hundrede postnumre, dvs. flere hundrede kald i timen mod en kvote, vi ikke kender. Det kræver en aftale med Salling Group. Et internt datafeed kræver skriftlig tilladelse (I, B2).
- **Indlæsning:** Én fil ad gangen (R13) er nødvendigt. Postnumrene kan indlæses parallelt.
- **Web:** Webserveren gemmer ingen tilstand. Tokens er signeret, og spærringen ligger i databasen. Den kan derfor køre i flere instanser bag en load balancer.
- **Driftsform:**

  | Driftsform | Vurdering |
  | --- | --- |
  | On-prem i butikkerne | Fravalgt: 553 installationer og ingen IT-drift i butikkerne |
  | On-prem centralt hos Salling Group | Muligt, men kræver Sallings IT, fordi systemerne styres centralt [1] |
  | IaaS (virtuelle maskiner) | Fuld kontrol, men vi skal selv opdatere, tage backup og overvåge |
  | **PaaS (anbefalet)** | Administreret PostgreSQL med gendannelse til et tidspunkt (point-in-time recovery), en containerplatform med HTTPS og flere instanser, og collectoren som et planlagt job i en EU-region |
  | SaaS | Et færdigt nedmærkningsværktøj kræver interne data om salg og lager, som projektet ikke har adgang til (B2) |

- **Overvågning:** Alarm, når en planlagt kørsel fejler to gange i træk, og når andelen af vellykkede kørsler i en uge kommer under 95 % (NFR-002).
- **Udløsere:** Over ét postnummer, over 10 butikker eller en median svartid over 500 ms kræver en ny ADR (VII).

## API-kontrakt

- Kontrakten ligger i `dashboard/public/openapi.yaml` og ændres i samme commit som koden (V).
- Versionen går fra 1.0.0 til 1.1.0 med en ændringslog i beskrivelsen.
- Ændringerne står i [contracts/api-aendringer.md](contracts/api-aendringer.md): K01–K04 er breaking efter B15, og K05–K16 er nye felter og adresser.
- Skærmene står i [contracts/skaermbilleder.md](contracts/skaermbilleder.md).

## Test og HC-beviser

**Testniveauer** (VI). Kommandoerne står i [quickstart.md](quickstart.md#5-automatiske-tests):

- **Unit:** rene funktioner uden database, fx `anbefal` og visningsnavne.
- **Integration:**
  - kontrakttests mod den kørende server på 3001 og den rigtige database
  - tests mod fixtur-databasen med web på 3002
  - tests direkte mod databasen som `dashboard_app` (navne, der starter med "DB:")
- **Accept:** acceptkriterierne i spec'en, afprøvet på en telefon.
- **Særkørsler og manuelle trin:** står i testplanen (`docs/teknik/testplan.md`, ny). Det gælder også 503, når databasen er nede.

Testdata markeres med `oprettet_af` (en testbruger). Et område kan ikke længere hedde "TEST …" (FR-010), så testene kvitterer for et rigtigt område, som ikke er kvitteret i dag, og sletter kvitteringen igen.

| HC | Logiklaget | Datalaget | Bevis |
| --- | --- | --- | --- |
| HC-01 | 400 for `nyRabat` og regler. `anbefal` foreslår aldrig over 50 | `CHECK` på `genvurdering.ny_rabat` og `rabatregel` | **Test:** "Genvurderinger: POST 201, PATCH 200, regel om højst 50 % giver 400, PUT, DELETE 204" · **Test:** "Rabatregler: loft over 50 giver 400 (HC-01)" · **Test:** "DB: CHECK afviser rabat over 50 for webserverens bruger (HC-01)" · **Test (unit):** "Anbefaling: aldrig over 50 og aldrig under nuværende rabat (FR-006, HC-01)" · **Test (fixtur):** "Anbefaling: 60 % kræver manuel vurdering (FR-005)" |
| HC-02 | 409 med hold og klokkeslæt. Ukendt område giver 400 | `UNIQUE (store_id, omraade, dato)` og trigger på området | **Test:** "Kvitteringer: POST 201, dublet 409, GET, PUT, DELETE 204, derefter 404" (med et rigtigt område) · **Test:** "Kvitteringer: ukendt område giver 400 (FR-010, HC-02)" · **Test:** "DB: område uden for butikkens områder afvises (HC-02)" |
| HC-03 | 409 ved sletning. 400 ved `aktiv=false` eller `pilot=true` | `CHECK` og trigger på Standard | **Test:** "Rabatregler: liste, PUT 201/200, 400, 409 og DELETE 204/404" · **Test:** "DB: Standard kan ikke slettes eller slås fra med webserverens bruger (HC-03)" |
| HC-04 | Collectoren laver kun `GET` | – | **Manuel:** kodegennemgang af `hent.sh`, `indsaml.sh` og `loop.sh` |
| HC-05 | 405 | Rettigheder | **Test:** "Metoder, der ikke findes, giver 405" · **Test:** "DB: webserverens bruger kan ikke ændre butikker, varer og målinger (HC-05)" |
| HC-06 | 401 og 403 | – | **Test:** "Roller: 401 uden login, 403 for forkert rolle og for anden butik" · **Test:** "Roller: anden butik giver 403 ved PUT og DELETE af kvitteringer og ved genvurderinger (HC-06)" |
| HC-07 | 403 | – | **Test:** "Roller: 401 uden login, 403 for forkert rolle og for anden butik" |
| HC-08 | Collectorens tidsplan. API 409 og 429 med `Retry-After` | `api_kald` | **Særkørsel:** "POST /api/indsamlinger giver 202 eller 409/429" · **Test (fixtur):** "Indsamlinger: 429 regnes fra seneste kald, også et fejlet (FR-029, HC-08)" · **Manuel:** kodegennemgang (ingen genforsøg) og SQL over `api_kald` (højst 5 kald i én time) |
| HC-09 | 429 med `Retry-After` og minutter | `login_forsoeg` | **Test:** "Login: 400, 401, 200 for begge roller, /api/mig og 429 efter 5 forkerte forsøg" · **Særkørsel:** "Login: spærringen holder efter genstart af web (HC-09)" |
| HC-10 | 400 for ukendt rolle, bemærkning og fri tekst | `CHECK` på rolle, bemærkning og brugernavn | **Test:** "Kvitteringer: validering 400 og forkert indholdstype 415" · **Test:** "Kvitteringer og genvurderinger: fri tekst afvises, faste bemærkninger accepteres (FR-012, HC-10)" · **Test:** "DB: CHECK afviser ukendt rolle, bemærkning og brugernavn med personnavn (HC-10)" |
| HC-11 | Collectoren vælger et nyt navn ved konflikt og overskriver aldrig | – | **Manuel:** kodegennemgang af `hent.sh` (`mv -n`, nyt navn ved konflikt) |

Når testene er bygget, skal HC-tabellen i constitution have de nye navne. Det er en PATCH-ændring med `/speckit-constitution`.

## Sporbarhed

| Krav | Design | Bevis |
| --- | --- | --- |
| FR-001, FR-010 (områder) | R4, `radar_omraader`, K02, K07 | "Kvitteringer: ukendt område giver 400 (FR-010, HC-02)" |
| FR-003, FR-004 (dækning og visning) | K05, [/liste](contracts/skaermbilleder.md#liste-dagens-liste-flow-a) | Accepttest af Flow A |
| FR-005–FR-008 (anbefalet rabat) | R5, K01, `anbefal` | "Anbefaling: aldrig over 50 og aldrig under nuværende rabat (FR-006, HC-01)" |
| FR-011 (dublet) | K11 | "Kvitteringer: POST 201, dublet 409, …" |
| FR-012 (faste bemærkninger) | R7, K04 | "Kvitteringer og genvurderinger: fri tekst afvises, …" |
| FR-015–FR-018 (kl. 14) | K06, K10, [/kl14](contracts/skaermbilleder.md#kl14-listen-kl-14-flow-b) | Fixtur-tests og accepttest af Flow B |
| FR-020, FR-027, FR-028 (overblik) | K09, K13, R17 | Fixtur-test af salg (9/14) |
| FR-024, FR-025 (Standard og kødpilot) | R9, R10, K12 | "DB: Standard kan ikke slettes …" |
| FR-029, FR-030, NFR-003 (måling og tider) | R1, R2, ADR-03, K03, K08 | "Indsamlinger: 429 regnes fra seneste kald, …" |
| FR-031, FR-032 (login og adgang) | R3, R15, ADR-04, K14, K15 | Login- og rolle-tests, særkørsel med genstart |
| FR-034, NFR-001 (datafriskhed) | R1, K08 | Fixtur-test: ingen data, nul varer og forældede data |
| NFR-002 (indsamling) | R2, ADR-03 | SQL over `api_kald` ([quickstart.md](quickstart.md#8-målinger-af-nfr)) |
| NFR-004, NFR-008 (telefon) | R18, ADR-05 | Manuel måling på telefon |
| NFR-009 (genskabelse) | [Backup og de to gendannelser](#backup-og-de-to-gendannelser) | Manuel: begge gendannelser |

## Project Structure

### Documentation (this feature)

```text
specs/001-madspilds-radar/
├── spec.md                   # /speckit-specify og /speckit-clarify
├── plan.md                   # denne fil
├── research.md               # fase 0
├── data-model.md             # fase 1
├── quickstart.md             # fase 1
├── contracts/                # fase 1
│   ├── api-aendringer.md     # ændringer i REST-API'et (K01–K16)
│   └── skaermbilleder.md     # skærmkontrakten
├── checklists/
│   └── requirements.md
└── tasks.md                  # /speckit-tasks
```

### Source Code (repository root)

```text
docker-compose.yml                      # ændres: port på 127.0.0.1, logs/, backup/ og volumennavn fra PGDATA_VOLUME
.env.example                            # ny: SALLING_TOKEN=<pladsholder>
.gitignore                              # ændres: logs/ og backup/
hent.sh                                 # ændres: timeout, skriver filnavn og status til collectoren
collector/
├── Dockerfile
├── loop.sh                             # ændres: SQL-rækkefølge, backup før skemaændring, kaldlog
└── indsaml.sh                          # ændres: kaldlog, seed af én fil
postgres-drizzle/
├── .env.example
├── sql/
│   ├── observerede_tabeller.sql        # ny: store, product, measurement (IF NOT EXISTS)
│   ├── tableau_maalinger.sql
│   ├── api_tabeller.sql
│   ├── aendringer_001.sql              # ny: kolonner, regler, tabeller og view fra data-model.md
│   ├── rettigheder.sql                 # ny: rettigheder uden adgangskoder, køres ved hver start
│   ├── approlle.sql                    # ændres: kun bruger og adgangskode
│   └── laeserolle.sql                  # ændres: kun bruger og adgangskode
└── src/
    ├── seed.ts                         # ændres: DATA_DIR og én fil som argument
    └── db/schema.ts                    # ændres: i takt med SQL-filerne
dashboard/
├── .env.docker.example                 # ny
├── package.json                        # ændres: versioner med ^ og test-scripts
├── public/openapi.yaml                 # ændres: 1.1.0
├── app/
│   ├── page.tsx                        # ændres: overblik efter FR-020 og FR-027
│   ├── liste/page.tsx                  # ny: dagens liste (Flow A)
│   ├── kl14/page.tsx                   # ny: listen kl. 14 (Flow B)
│   ├── regler/page.tsx                 # ny: rabatregler
│   ├── login/page.tsx                  # ny
│   └── api/
│       ├── omraader/route.ts           # ny
│       ├── datastatus/route.ts         # ny
│       ├── genvurderinger/opsummering/route.ts  # ny
│       └── …                           # eksisterende ruter ændres efter contracts/api-aendringer.md
├── components/                         # nye klient-komponenter: kvittering, genvurdering, regler, login, datastatus, navigation
├── lib/
│   ├── anbefaling.ts                   # ny: ren funktion
│   ├── tekster.ts                      # ny: visningsnavne
│   ├── radar.ts                        # ændres
│   ├── auth.ts                         # ændres: spærring i databasen, Secure, besked ved deaktiveret bruger
│   └── api.ts                          # ændres: 23001 giver 409
├── scripts/
│   ├── opret-bruger.mjs                # ændres: brugernavnets form
│   └── fixtur.mjs                      # ny: laver netto_fixtur og testdata
└── tests/
    ├── api.test.mjs                    # ændres
    ├── fixtur.test.mjs                 # ny
    └── enhed/anbefaling.test.ts        # ny
docs/
├── teknik/testplan.md                  # ny
├── teknik/drift.md                     # ny: backup, de to gendannelser og ren checkout
├── teknik/arkitektur.md                # ændres: matrix og §5 uden service- og repository-lag
├── data/databasevalg-og-api.md         # ændres: matrix, nye tabeller og lukkede huller
├── data/datamodel.md                   # ændres
└── projekt/beslutninger.md             # B15–B21
```

**Structure Decision**: Webapplikationen beholder sin struktur med tre services. Der laves ingen nye mapper til backend og frontend, fordi Next.js-appen i `dashboard/` både er API og skærme (VII). SQL-filerne i `postgres-drizzle/sql/` er kilden til skemaet. `docs/teknik/arkitektur.md` §5 foreslår et service- og repository-lag. Det strider mod princip VII og bygges ikke, og afsnittet rettes som en opgave.

## Complexity Tracking

Ingen. Constitution Check har ingen godkendte afvigelser.

Versionsreglen i princip V fraviges for fire HC-rettelser. Reglen er et casekrav, så fravigelsen står i beslutningsloggen (B15) og ikke her, som Governance kræver.

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --- | --- | --- |
| – | – | – |

## Åbne punkter

| ID | Punkt | Hvad planen gør nu | Afklares af |
| --- | --- | --- | --- |
| O1 | Hvem må rette eller fortryde en kvittering, og hvor længe? Clarify-spørgsmål 3 blev ikke besvaret | Planen følger adgangsmatrixen: medarbejder (som hold) og souschef i egen butik, uden tidsgrænse. En strammere regel ændrer matrixen og er en breaking change (V). `oprettet_af` gør en strammere regel mulig senere | Brugeren: `/speckit-clarify` og evt. `/speckit-constitution` |
| O2 | FR-006 trin 1 kan give en anbefaling under startrabatten (fx 5 % rabat og startrabat 25 % giver 20 %) | Planen følger spec'en, som den står | Spec'en (`/speckit-clarify`) |
| O3 | Kødpiloten gælder i alle tre butikker, når den slås til, fordi reglerne er fælles | Som spec'en og princip IV | Butikken, før piloten slås til |
| O4 | B15–B21 er skrevet i beslutningsloggen af AI'en | Planen bygger på dem | Brugeren læser og godkender dem før `/speckit-tasks` (IX) |
