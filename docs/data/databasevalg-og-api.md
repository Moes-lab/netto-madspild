# Databasevalg og API

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-12-01 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Projektet bruger en relationel database (PostgreSQL), fordi data er faste rækker med de samme felter og forbindelser mellem butik, vare og måling, og fordi analysen er SQL med `GROUP BY`. Rådatafilerne i `data/` er *source of truth*: databasen kan altid bygges igen fra dem. REST-API'et har 33 operationer med GET, POST, PUT, PATCH og DELETE. Det er beskrevet i OpenAPI, kan afprøves i Swagger UI på <http://localhost:3001/api-docs> og testes med `npm test`.

| Begreb | Forklaring |
|---|---|
| **Relationel database** | Data i tabeller med faste kolonner og forbindelser (fremmednøgler). Spørges med SQL. Fx PostgreSQL og MySQL. |
| **Dokumentdatabase** | Data som JSON-dokumenter uden fast skema. Fx MongoDB. |
| **Tidsseriedatabase** | Lavet til målinger over tid. Fx TimescaleDB, en udvidelse til PostgreSQL. |
| **Source of truth** | Det sted, hvor de rigtige data findes, hvis kopierne er uenige. |
| **Backup** | En kopi af data, man kan gendanne fra. |
| **OpenAPI** | En standard til at beskrive et REST-API i en fil: adresser, parametre, svar og fejl. |
| **Swagger UI** | En webside, der viser en OpenAPI-fil og lader én afprøve API'et. |
| **Autentificering** | At finde ud af, hvem brugeren er (login). Fejler den, svarer API'et 401 |
| **Autorisation** | At afgøre, hvad brugeren må (rolle og butik). Fejler den, svarer API'et 403 |
| **Token** | En signeret tekst, som serveren giver ved login, og som klienten sender med hvert kald i stedet for adgangskoden |
| **HMAC** | En signatur lavet med en hemmelig nøgle. Ændres ét tegn i tokenet, passer signaturen ikke længere |
| **scrypt-hash** | En langsom envejsberegning af adgangskoden med et tilfældigt salt. Databasen gemmer kun hashen, så adgangskoden ikke kan læses, selvom databasen bliver stjålet |
| **CSRF** | Når en anden hjemmeside får brugerens browser til at sende en ændring. Forhindres med `SameSite=Strict` og krav om JSON |
| **Breaking change** | En ændring i API'et, der får eksisterende klienter til at gå i stykker, fx et felt, der skifter navn. |

---

## 1. Valg af database

| Krav fra projektet | Relationel (PostgreSQL) | Dokument (MongoDB) | Kun filer (JSON/CSV) |
|---|---|---|---|
| Faste felter (pris, rabat, antal, tid) | ✅ Passer til et fast skema | Muligt, men skemaet håndhæves ikke | ✅ |
| Forbindelser: butik, vare og måling | ✅ Fremmednøgler | Data gentages i hvert dokument | Gentages i hver fil |
| Undgå dubletter | ✅ UNIQUE-regel | Kræver eget indeks | Kræver egen kode |
| Analyse: antal og gennemsnit pr. kategori, butik og tid | ✅ SQL med `GROUP BY`, views | Aggregation pipelines, mere kode | Skal regnes i Python hver gang |
| Flere brugere med forskellige rettigheder | ✅ Roller og `GRANT` | ✅ | ❌ |
| Holdets erfaring og eksamensstakken | ✅ PostgreSQL og Drizzle | ❌ | ✅ |

**Valg: PostgreSQL 17** (relationel). Data er strukturerede, og spørgsmålene er klassiske SQL-spørgsmål. Tidsseriedatabase er fravalgt: ca. 2.000 rækker om dagen er ingen udfordring for almindelig PostgreSQL. Bliver mængden stor, kan TimescaleDB lægges oven på uden at skifte database.

MySQL blev brugt først (dag 3). Vi skiftede til PostgreSQL, fordi gruppen bruger den i eksamensprojektet, og fordi Drizzle og views passer godt til den ([B11](../projekt/beslutninger.md)).

## 2. Source of truth, nedlukning og backup

| Spørgsmål | Svar |
|---|---|
| **Hvad er source of truth?** | Rådatafilerne i `data/` (ét svar fra API'et pr. fil, aldrig ændret). Databasen er en kopi, der kan bygges igen med `seed` |
| **Hvad sker der, når containerne lukkes?** | Ingenting med data. Databasen ligger i volumen `postgres-drizzle_netto-pgdata`, og filerne ligger i projektmappen. Kun `docker compose down -v` eller `docker volume rm` sletter databasen |
| **Backup af databasen** | `pg_dump` i containeren til `backup/netto_ÅÅÅÅ-MM-DD_TTMM.sql` ([quickstart §2](../../specs/001-madspilds-radar/quickstart.md), [Drift](../teknik/drift.md)). Collectoren tager selv en backup før hver skemaændring |
| **Gendan databasen** | Registrerede data (kvitteringer, genvurderinger, regler, brugere, kaldlog) kun fra backup. Målingerne kan også bygges helt forfra: collectoren kører SQL-filerne i `postgres-drizzle/sql/` på en tom database, og `seed` læser alle filer i `data/` (quickstart §9). Brug **ikke** `npm run db:push`: Drizzle kender ikke views, triggere og rettigheder (G14). Begge gendannelser er afprøvet 01/12 |
| **Backup af rådata** | Kopiér mappen `data/` (den er ikke i Git) |

## 3. Brugere og rettigheder

| Databasebruger | Bruges af | Må |
|---|---|---|
| `netto` | Collectoren (målinger, `api_kald`, status på bestillinger, skemaændringer) og administration | Alt (ejer databasen) |
| `dashboard_app` | Dashboardets server og API'et (containeren `netto-web`) | Læse `store`, `tableau_maalinger`, `tableau_dashboard`, `radar_omraader`, `bruger` og `api_kald`. Oprette, ændre og slette i `kvittering`, `genvurdering`, `rabatregel` og `login_forsoeg`. Læse og oprette i `indsamling`. **Ikke** oprette brugere og **ikke** røre `measurement` og `product` |
| `dashboard_laeser` | Tableau Desktop og andre analyseværktøjer | Kun `SELECT` på `tableau_maalinger` og `tableau_dashboard` |

Testet: `dashboard_laeser` får "permission denied" på `measurement`, og `dashboard_app` har kun de rettigheder, tabellen viser. Rollerne laves af `postgres-drizzle/sql/laeserolle.sql` og `approlle.sql`, og rettighederne sættes af `rettigheder.sql` ved hver start af collectoren. Adgangskoderne er tilfældige og ligger kun i `.env`-filer.

### Tabeller

| Tabel | Slags | Skrives af |
|---|---|---|
| `store`, `product`, `measurement` | Observeret (fra Salling Groups API, ændres aldrig) | Collectoren |
| `api_kald` | Observeret: én række pr. kald til Salling, planlagt eller bestilt | Collectoren |
| `kvittering`, `genvurdering`, `rabatregel`, `bruger` | Registreret af butikken | Web (brugere: administratoren) |
| `indsamling` | Registreret: souschefens bestilling af en måling | Web opretter, collectoren sætter status |
| `login_forsoeg` | Driftsdata: forkerte login pr. brugernavn (HMAC af navnet, aldrig selve navnet) | Web |
| `skemaaendring` | Driftsdata: hvilke skemaændringer er kørt | Collectoren |

Kolonnerne står i [Datamodel](datamodel.md).

---

## 4. REST-API

| | |
|---|---|
| **Beskrivelse** | `dashboard/public/openapi.yaml` (OpenAPI 3.1, version 1.1.0): 23 adresser og 33 operationer |
| **Afprøv** | <http://localhost:3001/api-docs> (Swagger UI) |
| **Test** | `npm test` i `dashboard/` mod den kørende server og `npm run test:fixtur` mod en testdatabase med kendte data. 01/12: 22 bestået og 3 sprunget over, fixturen 18 bestået ([Testplan](../teknik/testplan.md)) |
| **Format** | JSON ind og ud. Alle tider er dansk tid. Fejl har altid `{ "fejl": "...", "felter": { ... } }` |

### Ressourcer, metoder og statuskoder

| Ressource | Metode og adresse | Svar | Bruges til |
|---|---|---|---|
| Login | `POST /api/login` | 200 + cookie, 400, **401**, 415, **429** + `Retry-After` og `ventMinutter` | Log ind med brugernavn og adgangskode. Giver et token (8 timer) |
| | `POST /api/logout` | 204 | Sletter cookien |
| | `GET /api/mig` | 200, **401** | Hvem er logget ind |
| Oversigt | `GET /api/oversigt` | 200, 503 | Færdige tal til dashboardet |
| Butikker | `GET /api/butikker` | 200 | Liste over butikker |
| | `GET /api/butikker/{id}` | 200, 400, 404 | Én butik |
| Målinger | `GET /api/maalinger?butik&kategori&fra&til&side&antal` | 200, 400 | Nedsatte varer i sider |
| | `GET /api/maalinger/{id}` | 200, 400, 404 | Én måling |
| Kvitteringer | `GET /api/kvitteringer?butikId&dato` | 200, 400 | Hvilke områder er tjekket i dag |
| | `POST /api/kvitteringer` | **201** + `Location`, 400, **409**, **415** | Morgenholdet kvitterer for et område (TO-BE-09) |
| | `GET /api/kvitteringer/{id}` | 200, 404 | Én kvittering |
| | `PUT /api/kvitteringer/{id}` | 200, 400, 404, 409 | Erstat hele kvitteringen |
| | `DELETE /api/kvitteringer/{id}` | **204**, 404 | Fortryd en kvittering |
| Genvurderinger | `GET /api/genvurderinger?butikId&dato&status` | 200, 400 | Dagens liste kl. 14 |
| | `POST /api/genvurderinger` | 201 + `Location`, 400, 409, 415 | Sæt en vare på listen (TO-BE-10) |
| | `GET /api/genvurderinger/{id}` | 200, 404 | Én genvurdering |
| | `PATCH /api/genvurderinger/{id}` | 200, 400, 404 | Ret status, ny rabat eller kommentar (TO-BE-11) |
| | `PUT /api/genvurderinger/{id}` | 200, 400, 404 | Erstat alle tre felter |
| | `DELETE /api/genvurderinger/{id}` | 204, 404 | Fjern varen fra listen |
| | `GET /api/genvurderinger/opsummering?butikId&fra&til` | 200, 400, 404, 503 | Antal pr. status og andel solgt de seneste 14 dage (SC-007) |
| Indsamlinger | `GET /api/indsamlinger` | 200 | De seneste anmodninger |
| | `POST /api/indsamlinger` | **202** + `Location`, **409** (der venter allerede en), **429** + `Retry-After`, `dataAlderMinutter` og `kanBestillesOmMinutter` | Bed collectoren om en måling nu. Højst én pr. 15 minutter efter seneste kald til Salling, også et fejlet |
| | `GET /api/indsamlinger/{id}` | 200, 404 | Status: afventer, koerer, faerdig eller fejl |
| Dagens liste | `GET /api/dagens-liste?butik&dato` | 200, 400, 404 | Morgenholdets liste delt på områder, med kvittering (TO-BE-02 og 03) |
| Områder | `GET /api/omraader?butik` | 200, 400, 404, 503 | Butikkens områder de seneste 7 dage. En kvittering skal gælde et af dem |
| Datastatus | `GET /api/datastatus` | 200, 503 | Hvor gamle tallene er, seneste kald og hvornår en ny måling kan bestilles |
| Ikke-sælger | `GET /api/ikke-saelger?butik&timer` | 200, 400 | Nedsatte varer, hvor antallet ikke er faldet i `timer` timer (TO-BE-10) |
| Anbefalinger | `GET /api/anbefalinger?butik&timer&vare&handling` | 200, 400, 404 | Anbefalet rabat pr. vare ud fra reglerne (TO-BE-05) |
| Salg | `GET /api/salg?gruppe&butik&kategori&fra&til&antal` | 200, 400 | Skønnet salg pr. kategori eller vare |
| Rabatregler | `GET /api/rabatregler` | 200 | Alle regler, Standard først |
| | `GET /api/rabatregler/{kategori}` | 200, 404 | Én regel |
| | `PUT /api/rabatregler/{kategori}` | **201** + `Location` eller 200, 400, 415 | Opret eller erstat en regel |
| | `DELETE /api/rabatregler/{kategori}` | 204, 404, **409** | Slet en kategori-regel. Standard kan ikke slettes |
| Alle | Metoder, der ikke findes | **405** | Fx `DELETE /api/butikker` |

Alle `POST`, `PUT`, `PATCH` og `DELETE` (undtagen login og logout) kan også give **401** og **403**, se næste afsnit.

### Login og roller

| | |
|---|---|
| **Roller** | `medarbejder` (morgen- og aftenhold) og `souschef`. Hver bruger hører til én butik |
| **Brugernavne** | Kun rolle og nummer, fx `souschef-1`. Aldrig et personnavn |
| **Adgangskoder** | Gemmes kun som **scrypt-hash** med tilfældigt salt i tabellen `bruger`. Oprettes af administratoren med `dashboard/scripts/opret-bruger.mjs` |
| **Token** | Signeret med HMAC-SHA256 og `SESSION_SECRET` (kun i `.env`). Gælder 8 timer (én vagt). Sendes som `Authorization: Bearer ...` eller i cookien `radar_session` (`HttpOnly`, `SameSite=Strict`) |
| **Læsning** | Alle `GET` er åbne. Dashboardet og radaren viser kun offentlige tilbudsdata |

Adgangsmatricen fra constitution, princip IV:

| Operation | Ikke logget ind | Medarbejder | Souschef | Butik |
| --- | --- | --- | --- | --- |
| Læse målinger, butikker, beregninger, kvitteringer, genvurderinger, rabatregler, indsamlinger | ✅ | ✅ | ✅ | Alle butikker |
| Se egen bruger | 401 | ✅ | ✅ | – |
| Logge ind og ud | ✅ | ✅ | ✅ | – |
| Kvitteringer (oprette, erstatte, slette) | 401 | ✅ kun som morgenhold eller aftenhold (ellers 403) | ✅ | Kun egen butik (ellers 403) |
| Genvurderinger | 401 | 403 | ✅ | Kun egen butik |
| Rabatregler | 401 | 403 | ✅ | Ingen binding |
| Ekstra indsamling | 401 | 403 | ✅ | Ingen binding |
| Ændre butikker, varer, målinger | 405 | 405 | 405 | – |
| Oprette og ændre brugere | Ikke i API'et. Kun administratoren med `opret-bruger.mjs` | | | |

| Statuskode | Betyder | Eksempel |
|---|---|---|
| **401 Unauthorized** | Vi ved ikke, hvem du er | Intet token, forkert signatur, udløbet token eller en deaktiveret bruger ("Brugeren er deaktiveret. Kontakt administratoren."). Svaret har headeren `WWW-Authenticate: Bearer` |
| **403 Forbidden** | Vi ved, hvem du er, men du må ikke | En medarbejder prøver at ændre en rabatregel |
| **429 Too Many Requests** | For mange forkerte forsøg | 5 forkerte adgangskoder for samme brugernavn inden for 15 minutter. Svaret siger, hvor mange minutter der er tilbage. Spærringen gemmes i `login_forsoeg` og holder efter en genstart |

Testet 01/12 i `npm test` og fixturen: 401 uden login, 403 for medarbejder på genvurderinger, regler og indsamling, 403 for souschef i en anden butik ved kvitteringer og genvurderinger, 401 for et token med ændret signatur, 401 med det samme for en deaktiveret bruger, 429 efter 5 forkerte forsøg (også med rigtig adgangskode som sjette forsøg) og spærringen efter genstart af web. `dashboard_app` får "permission denied", hvis den prøver at ændre i `bruger`.

### Hvorfor sådan

| Valg | Begrundelse |
|---|---|
| **Målinger kan kun læses** | Det er rådata fra Salling Groups API. De må ikke ændres (B8), og vi skriver aldrig tilbage til Netto (B2) |
| **Kvitteringer og genvurderinger kan ændres** | Det er vores egne data, som TO-BE-processen har brug for |
| **PUT og PATCH begge** | `PUT` erstatter hele ressourcen (alle felter skal med). `PATCH` retter kun de felter, der sendes, fx når souschefen kun skifter status |
| **POST giver 201 og Location** | Klienten får adressen på det nye med det samme |
| **DELETE giver 204** | Der er intet at sende tilbage |
| **409 Conflict** | Samme område kan kun kvitteres én gang pr. dag. Databasens UNIQUE-regel håndhæver det, også hvis to telefoner sender samtidig |
| **415 Unsupported Media Type** | Body skal være JSON. Så kan en formular ikke sende data ved en fejl |
| **202 Accepted ved indsamling** | Målingen laves af collectoren bagefter (inden for ca. 20 sekunder). Status følges på `Location`-adressen |
| **429 Too Many Requests** | Højst én ekstra måling 15 minutter efter seneste kald til Salling, planlagt eller bestilt, også et fejlet, og højst 5 kald i én time (HC-08). Tjekket i én transaktion med en lås i databasen, så to samtidige bestillinger ikke begge går igennem. `Retry-After` siger, hvor længe man skal vente |
| **Reglen om højst 50 % rabat** | Tjekkes både i API'et (400) og i databasen (`CHECK`) |
| **Radaren regnes i SQL** | Dagens liste, ikke-sælger, anbefalinger og salg er beregninger. De gemmes ikke, men regnes hver gang ud fra de nyeste målinger, så de aldrig er forældede |
| **PUT på rabatregler kan oprette** | Kategorien er selve nøglen, så klienten kender adressen på forhånd. 201 første gang, 200 bagefter |
| **409 ved sletning af Standard** | Standard bruges af alle kategorier uden egen regel. Uden den kan radaren ikke regne |
| **Login først, så validering** | 401 og 403 kommer før 400, så man ikke kan bruge fejlbeskederne til at udforske API'et uden login |
| **Brugeren slås op ved hvert kald** | En bruger, der sættes til `aktiv = false`, mister adgangen med det samme, selvom tokenet ikke er udløbet |
| **Samme svar ved ukendt brugernavn og forkert adgangskode** | Man kan ikke gætte, hvilke brugernavne der findes. Login tager også lige så lang tid i begge tilfælde |
| **Cookie med SameSite=Strict, og body skal være JSON** | Beskytter mod at en anden hjemmeside sender ændringer i brugerens navn (CSRF) |
| **Rolle i stedet for navn** | `rolle` kan kun være morgenhold, aftenhold, souschef eller butikschef, så der aldrig gemmes personnavne |

Testet 28/11: `POST /api/indsamlinger` gav 202, collectoren meldte "faerdig" efter ca. 20 sekunder, og et nyt `POST` gav 429 med `Retry-After: 857`. I `npm test` er netop den test sprunget over som standard, fordi den laver et rigtigt kald til Salling Groups API (`INDSAMLING=1 npm test` tager den med).

### Dokumentation og kode skal passe sammen

- OpenAPI-filen ligger i samme mappe som koden og ændres i samme commit.
- `npm test` tjekker alle statuskoder i tabellen ovenfor mod den kørende server.

### Breaking changes og versionering

Nye felter og nye adresser er ikke breaking. Skal et felt omdøbes eller fjernes, laves en ny version på `/api/v2/...`, og den gamle får lov at køre videre i en periode. Det er samme konvention, som Salling Group bruger (`/v1/`).

### Ikke løst endnu

- **HTTPS:** Lokalt kører serveren på http. I drift skal den bag HTTPS, ellers kan tokenet læses på netværket. Cookien får `Secure`, når forespørgslen kommer over https, eller når `COOKIE_SECURE=1` (testet 01/12, R15). Se [Drift](../teknik/drift.md).
- **Log ud før tid:** `POST /api/logout` sletter cookien, men et token, der er kopieret, gælder til det udløber (højst 8 timer). I drift: en liste over spærrede tokens, eller sæt brugeren til `aktiv = false` (virker med det samme).
- **Rigtigt login i drift** ville bruge Salling Groups eget medarbejderlogin (SSO). Det har vi ikke adgang til, og vi bruger det ikke (B2).
- **Salget er et skøn:** Et fald i antal kan også være kassation eller flytning, og en vare, der forsvinder helt mellem to målinger, tælles ikke med. Salling Groups API har ingen salgstal.
- **Dagens liste kender kun nedsatte varer:** API'et viser kun varer med gul etiket. I drift skulle listen bruge Nettos egne datoer fra MyStore.
- **Automatisk tjek af svarene mod OpenAPI-skemaet** (testene tjekker statuskoder og vigtige felter, ikke hele skemaet).
