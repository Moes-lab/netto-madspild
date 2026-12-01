# Testplan for Madspilds-radaren

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-30 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Her står, hvordan hver HC-regel bevises, hvilke testnavne der er beviset, og hvad der skal køres i hånden. Resultaterne skrives ned med dato. Bevis i test, accepttest og målt effekt holdes adskilt (princip IX): en test viser, at reglen holder i koden; en accepttest viser, at en bruger kan gennemføre flowet; en måling viser, om butikken faktisk sparer tid eller smider mindre ud.

Kommandoerne står i [quickstart.md](../../specs/001-madspilds-radar/quickstart.md#5-automatiske-tests). Testnavnene skal stå præcis sådan i testfilerne, fordi de er HC-beviserne i constitution.

## Opsætning

Testene læser adgangskoder og forbindelser fra `dashboard/.env.local`. Filen kommer aldrig i Git. Den skal have disse variabler (værdierne her er pladsholdere):

| Variabel | Bruges til |
| --- | --- |
| `BASE_URL` | Serveren, som kontrakttestene kalder. Standard `http://localhost:3001` |
| `TEST_SOUSCHEF_ADGANGSKODE` | `souschef-9001` i butik A |
| `TEST_MEDARBEJDER_ADGANGSKODE` | `medarbejder-9001` i butik A |
| `TEST_SOUSCHEF2_ADGANGSKODE` | `souschef-9002` i butik B (HC-06) |
| `TEST_DATABASE_URL` | `postgres://dashboard_app:<adgangskode>@localhost:5434/netto` til "DB:"-testene |

Fixtur-testene læser desuden `DATABASE_URL` fra `postgres-drizzle/.env` og bruger den kun mod databasen `netto_fixtur`.

## Testniveauer

| Niveau | Kommando | Hvad |
| --- | --- | --- |
| Unit | `npm run test:enhed` | Rene funktioner uden database: `anbefal` og visningsnavne |
| Kontrakt | `npm test` | Hele API'et mod den kørende server og den rigtige database, også "DB:"-testene som `dashboard_app` |
| Fixtur | `npm run test:fixtur` | Kendte tal i `netto_fixtur` med web på port 3002. Kun kl. 07:00–22:59 |
| Særkørsel | `INDSAMLING=1` eller `GENSTART=1` | Kald til Salling og genstart af web. Se herunder |
| Accept | Manuel | Flow A og B på en telefon (quickstart §7) |

## HC-regler og beviser

| HC | Bevistype | Testnavn eller trin | Seneste resultat |
| --- | --- | --- | --- |
| HC-01 | Test | "Genvurderinger: POST 201, PATCH 200, regel om højst 50 % giver 400, PUT, DELETE 204" | |
| HC-01 | Test | "Rabatregler: loft over 50 giver 400 (HC-01)" | |
| HC-01 | Test (DB) | "DB: CHECK afviser rabat over 50 for webserverens bruger (HC-01)" | |
| HC-01 | Test (unit) | "Anbefaling: aldrig over 50 og aldrig under nuværende rabat (FR-006, HC-01)" | |
| HC-01 | Test (fixtur) | "Anbefaling: 60 % kræver manuel vurdering (FR-005)" | |
| HC-02 | Test | "Kvitteringer: POST 201, dublet 409, GET, PUT, DELETE 204, derefter 404" | |
| HC-02 | Test | "Kvitteringer: ukendt område giver 400 (FR-010, HC-02)" | |
| HC-02 | Test (DB) | "DB: område uden for butikkens områder afvises (HC-02)" | |
| HC-03 | Test | "Rabatregler: liste, PUT 201/200, 400, 409 og DELETE 204/404" | |
| HC-03 | Test (DB) | "DB: Standard kan ikke slettes eller slås fra med webserverens bruger (HC-03)" | |
| HC-04 | Manuel | Kodegennemgang af `hent.sh`, `collector/indsaml.sh` og `collector/loop.sh`: kun `GET` til Salling | 01/12: bestået. Eneste kald til Salling er `curl` med GET i `hent.sh`. Nøglen kun i `Authorization`-headeren |
| HC-05 | Test | "Metoder, der ikke findes, giver 405" | |
| HC-05 | Test (DB) | "DB: webserverens bruger kan ikke ændre butikker, varer og målinger (HC-05)" | |
| HC-06 | Test | "Roller: 401 uden login, 403 for forkert rolle og for anden butik" | |
| HC-06 | Test | "Roller: anden butik giver 403 ved PUT og DELETE af kvitteringer og ved genvurderinger (HC-06)" | 01/12: sprunget over, fordi `souschef-9002` og `TEST_SOUSCHEF2_ADGANGSKODE` mangler |
| HC-07 | Test | "Roller: 401 uden login, 403 for forkert rolle og for anden butik" | |
| HC-08 | Særkørsel | "POST /api/indsamlinger giver 202 eller 409/429" med `INDSAMLING=1` | 01/12 kl. 17:15: bestået. 202, collectoren færdig efter 21 sekunder, ét manuelt kald i `api_kald`. Næste kørsel fik 409/429 og lavede intet kald |
| HC-08 | Test (fixtur) | "Indsamlinger: 429 regnes fra seneste kald, også et fejlet (FR-029, HC-08)" | 01/12: bestået |
| HC-08 | Manuel | Kodegennemgang (intet genforsøg) og SQL over `api_kald` (højst 5 kald i én time) | 01/12: bestået. Højst 2 kald i én time, 0 manuelle kald under 15 minutter efter forrige kald |
| HC-09 | Test | "Login: 400, 401, 200 for begge roller, /api/mig og 429 efter 5 forkerte forsøg" | 01/12: bestået |
| HC-09 | Særkørsel | "Login: spærringen holder efter genstart af web (HC-09)" med `GENSTART=1` | 01/12 kl. 17:18: bestået |
| HC-10 | Test | "Kvitteringer: validering 400 og forkert indholdstype 415" | |
| HC-10 | Test | "Kvitteringer og genvurderinger: fri tekst afvises, faste bemærkninger accepteres (FR-012, HC-10)" | |
| HC-10 | Test (fixtur, DB) | "DB: CHECK afviser ukendt rolle, bemærkning og brugernavn med personnavn (HC-10)" | |
| HC-10 | Manuel | `opret-bruger.mjs` afviser et navn som brugernavn (quickstart §4 trin 3) | 01/12: bestået. Et fornavn, "souschef-" plus et fornavn, "medarbejder-12" med rollen souschef og "souschef-12345" giver exit 1 og "Ugyldigt brugernavn …" uden SQL. "souschef-12" giver SQL |
| HC-11 | Manuel | Kodegennemgang af `hent.sh`: `mv -n` og nyt navn ved konflikt | 01/12: bestået. Findes filen, får den nye et nyt navn, og `mv -n` overskriver aldrig. Ingen kode sletter eller ændrer rådatafiler |

## Særkørsler og manuelle trin

Køres efter [quickstart.md §6](../../specs/001-madspilds-radar/quickstart.md#6-særkørsler-og-manuelle-trin). HC-09 med genstart køres til sidst, fordi brugeren er spærret i 15 minutter bagefter.

| Trin | Dato | Resultat |
| --- | --- | --- |
| HC-08 mod Salling (`INDSAMLING=1`, kun når `kanBestillesOmMinutter` er 0) | 01/12 kl. 17:15 | Bestået. `/api/datastatus` viste `kanBestillesOmMinutter` 0. `npm test` med `INDSAMLING=1`: 23 bestået, 2 sprunget over. Bestilling 2 gav 202 kl. 17:15:42 og stod som `faerdig` med "Måling gemt" kl. 17:16:03. `api_kald` fik én række (`manuel`, `ok`, 200) med `indsamling_id` 2. En kørsel lige efter fik 409/429 og gav intet nyt kald |
| HC-08: SQL over `api_kald` (højst 5 kald i én time, intet genforsøg) | 01/12 kl. 17:00 | Bestået. 13 kald fra 30/11 kl. 18 (alle `ok`), højst 2 kald i én time, ingen planlagt time med to planlagte kald og 0 manuelle kald under 15 minutter efter forrige kald. 01/12 kl. 7–10 mangler, fordi computeren var slukket |
| HC-09 med genstart (`GENSTART=1`) | 01/12 kl. 17:18 | Bestået. 5 forkerte forsøg, `docker compose restart web`, og sjette forsøg gav stadig 429. `souschef-9001` er spærret til ca. kl. 17:33 |
| HC-04 og HC-11: kodegennemgang | 01/12 | Bestået. `hent.sh`, `collector/indsaml.sh` og `collector/loop.sh`: kun `curl` med GET til Salling, nøglen kun i headeren, intet genforsøg, nyt filnavn ved konflikt og `mv -n`. Grænserne i HC-08 tjekkes i samme `INSERT` som kaldet logges med, under en lås i databasen |
| 503 med `docker compose stop db` | 01/12 kl. 17:00 | Bestået. `/api/dagens-liste`, `/api/omraader`, `/api/datastatus` og `/api/genvurderinger/opsummering` gav 503 "Databasen svarer ikke. Kører netto-postgres?", og `/liste` viste "Databasen svarer ikke lige nu. Prøv igen om lidt." Efter `docker compose start db` gav alle 200 |
| Gendannelse 1: målinger fra rådata (T106) | 01/12 kl. 17:03 | Bestået. 86 filer på 9 sekunder til en midlertidig database. 5.375 målinger, 75 måletidspunkter, 3 butikker og 335 varer, samme tal som `netto` ([Drift](drift.md)) |
| Gendannelse 2: hele databasen fra backup (T106) | 01/12 kl. 17:04 | Bestået. `backup/netto_2026-12-01_1702.sql` til en midlertidig database: 0 kvitteringer, 0 genvurderinger, 4 regler, 2 brugere, 1 bestilling, 13 kald, 5.375 målinger og `aendringer_001` i `skemaaendring`. De midlertidige databaser er slettet |
| Ren checkout (T107) | – | Ikke kørt. Venter på, at ændringerne er committet (quickstart §10) |
| Sikkerhedstjek (T108) | 01/12 | Se rapportskabelonen, afsnit om risici |

## Kørsler

Én række pr. kørsel af de tre testpakker. `npm test` skal bestå, før en ændring committes (princip VI).

| Dato | Opgave | `npm test` | `test:enhed` | `test:fixtur` | Note |
| --- | --- | --- | --- | --- | --- |
| 30/11 | T006 | 13 bestået, 1 sprunget over | – | – | Testbrugerne omdøbt til `souschef-9001` og `medarbejder-9001` |
| 30/11 | T017–T018 før drift | 9 bestået, 9 fejlet, 1 sprunget over | – | – | Forventet rødt: de nye tests kørt mod den gamle server |
| 30/11 | T037 | 18 bestået, 1 sprunget over | 2 bestået | 3 bestået | Drift kl. 17:27: `aendringer_001` står i `skemaaendring` med `backup/foer_aendringer_001_2026-11-30_1727.sql`, databasen på `127.0.0.1:5434`, SQL-filerne i rækkefølge i `logs/opdater.log`, 4230 målinger før og efter. Ingen gammel fri tekst og ingen ugyldige brugernavne. Rollerne fandtes, så ingen nye adgangskoder. De fire DB-tests kørte med administratorforbindelsen skiftet til `dashboard_app`, fordi `TEST_DATABASE_URL` mangler i `.env.local`. Sprunget over: `POST /api/indsamlinger` (kun med `INDSAMLING=1`) |
| 30/11 | T038–T043 | 14 bestået, 4 fejlet, 1 sprunget over | 3 bestået | – | De fire fejl er DB-testene uden `TEST_DATABASE_URL` i `.env.local` (bestod i T037 med administratorforbindelsen). Headless Chrome på 360 × 740: ingen vandret rulning på `/`, `/login` og `/api-docs`, navigationen på alle tre, tomme felter giver feltfejl (400), og en forkert adgangskode giver "Forkert brugernavn eller adgangskode" (401). Login med en rigtig bruger og "Log ud" er ikke prøvet i browseren |
| 30/11 | T045–T049 | 14 bestået, 4 fejlet, 1 sprunget over | 3 bestået | 5 bestået | T045 og T046 fejlede først mod den gamle `dagensListe` og bestod efter T047. "Radaren …" tjekker nu K05-felterne. De fire fejl er DB-testene uden `TEST_DATABASE_URL`. `/liste` på 360 × 740 med rigtige data: ingen vandret rulning. Anbefalingen pr. vare testes først i T052 (US2) |
| 30/11 | T051–T056 | 14 bestået, 4 fejlet, 1 sprunget over | 5 bestået | 7 bestået | T051 og T052 fejlede først (modulet fandtes ikke, og den gamle SQL foreslog over 50 %). Unit testens eget tjek af "for få målinger" ved over 50 % er rettet: række 1 i `anbefal` går forud. "Radaren …" tjekker nu, at forslaget er `null` eller højst 50 og aldrig under den målte rabat. De fire fejl er DB-testene uden `TEST_DATABASE_URL`. `/liste` på 360 × 740 med rigtige data: ingen vandret rulning, "Anbefalet … %" med Skøn og grunden, og "Kræver manuel vurdering" ved over 50 % |
| 30/11 | T058–T061 | 16 bestået, 4 fejlet, 1 sprunget over | 5 bestået | 7 bestået | T058 fejlede først: 409 uden besked og `Location`, og den samtidige kvittering fik 409 uden `eksisterende`. "Ukendt område" bestod allerede på grund af triggeren, nu tjekker API'et først. De fire fejl er DB-testene uden `TEST_DATABASE_URL`. Kørt én gang med administratorforbindelsen skiftet til `dashboard_app`: 20 bestået, 1 sprunget over, og ingen testkvitteringer tilbage |
| 30/11 | T064–T069 | 20 bestået, 1 sprunget over | 5 bestået | 8 bestået | `npm test` kørt med administratorforbindelsen skiftet til `dashboard_app`, fordi `TEST_DATABASE_URL` mangler. T064 og T065 fejlede først: `/api/ikke-saelger` havde ikke `status`, `maalt` og `foraeldet`, og POST af en genvurdering tog ikke imod `nyRabat`, afviste ikke `status` og gav 409 uden `eksisterende`. Genvurderingstestene bruger nu en etiket fra butikkens seneste måling (`etiketNu`). Ingen genvurderinger tilbage efter kørslen |
| 30/11 | T071–T075 | 21 bestået, 1 sprunget over | 5 bestået | 10 bestået | `npm test` kørt med administratorforbindelsen skiftet til `dashboard_app`, fordi `TEST_DATABASE_URL` mangler (uden: 17 bestået, de fire DB-tests fejlet). Testene blev skrevet før koden, men den røde kørsel blev sprunget over, fordi fixturen kun må køre til kl. 22:59. T073 var allerede lavet: startreglerne lægges kun i en tom `rabatregel`, og fixtur-testen bekræfter, at en slettet "Mejeri & køl" ikke kommer igen, og at kødpiloten ikke nulstilles. Startrabat over loftet giver nu fejlen ved `startRabat`. `/regler` på 360 × 740 kl. 22:38 (15 trin bestået): Standard først med "Altid aktiv" og kun Ret, de to faste tekster, Pilot, ingen knapper uden login, loft 60 giver fejl ved loftet og gemmer intet, afkrydsningerne er 44 punkter høje, ny regel vælger varegruppen på en liste, og ingen vandret rulning |
| 01/12 | T077–T080 | 21 bestået, 1 sprunget over | 5 bestået | 12 bestået | `npm test` med administratorforbindelsen skiftet til `dashboard_app` (`TEST_DATABASE_URL` mangler stadig). Fixturen har fået butik D med varer kun til overblikket. T077 fejlede først: `etiketter` manglede, og en etiket, der var væk i én måling og kom igen, blev ikke talt som forsvundet. Efter T078 og T079: A 8 → 5 → 2 og B 4 → 4 → 6 → 3 giver 9 af 14 = 64,3 %, nævneren 0 giver `null`, 29,9/30/49,9/50/60 lander i 1/2/2 pr. niveau, og niveauerne tæller målinger. Én forventning i testen var forkert (en vare manglede i en måling midt i perioden og blev med rette talt som forsvundet), så testdataene blev rettet, ikke koden. Forsvundet tælles nu mod alle målinger i postnummeret (R1), sammenlignet på minuttet. `/` på 360 × 740: ingen vandret rulning, og tabellen "Pr. varegruppe" ruller inde i kortet. Med rigtige data: Mejeri & køl 17,9 % skønnet solgt |
| 01/12 | T081–T082 | 21 bestået, 1 sprunget over | 5 bestået | 13 bestået | `npm test` med administratorforbindelsen skiftet til `dashboard_app`. T081 fejlede først kun på linjen på `/kl14`: dagens liste viste allerede hold og klokkeslæt og det fortrudte område som manglende. Linjen er én tekst, så tallene ikke deles af React. Flow B (`flowB.mjs`) kørt igen efter ændringen: alle trin bestået |
| 01/12 | T084–T086 | 21 bestået, 1 sprunget over | 5 bestået | 14 bestået | `npm test` med administratorforbindelsen skiftet til `dashboard_app`. T084 og 405-testen fejlede først: `/api/genvurderinger/opsummering` fandtes ikke og ramte `{id}`. Efter T085: 6 solgt og 2 kasseret giver 75,0, en ældre solgt kommer kun med i en længere periode (77,8), en butik uden udfald giver `null`, standardperioden er i dag og 13 dage tilbage, `fra` efter `til` og en forkert dato giver 400, en ukendt butik 404, og POST, PATCH og DELETE giver 405. En genvurdering beholder sin status, selv om etiketten ikke er i den nyeste måling (US8 AC2) |
| 01/12 | T087 | 21 bestået, 1 sprunget over | 5 bestået | 14 bestået | Kun accepttest, ingen ny kode, så ingen rød kørsel. `npm test` med administratorforbindelsen skiftet til `dashboard_app` (`TEST_DATABASE_URL` mangler stadig). US9 i headless Chrome: se Accepttest |
| 01/12 | T089–T091 | 21 bestået, 1 sprunget over | 5 bestået | 15 bestået | `npm test` med administratorforbindelsen skiftet til `dashboard_app` (`TEST_DATABASE_URL` mangler stadig). T089 fejlede først: et fejlet kald for 10 minutter siden gav 202, fordi ventetiden blev regnet fra seneste måling. Efter T090 regnes den fra `MAX(api_kald.startet)` og ellers fra seneste måling. 50 og 10 minutter giver 429 med `Retry-After` på under 300 sekunder, `dataAlderMinutter` 50, `kanBestillesOmMinutter` 5 og beskeden med begge tider. 16 minutter giver 202 og så 409, 14 minutter giver 429 med "1 minut", og to samtidige bestillinger giver én 202 og én 409 med én række i `indsamling` (lås i transaktionen). Testen kører før målingerne indlæses og har sin egen souschef (`souschef-9102`), som slettes igen. Særkørslen med `INDSAMLING=1` er ikke kørt, fordi den kalder Salling. Flow B trin 6: se Accepttest |
| 01/12 | T092–T098 | 22 bestået, 3 sprunget over | 5 bestået | 18 bestået | `npm test` med administratorforbindelsen skiftet til `dashboard_app` (`TEST_DATABASE_URL` mangler stadig). Sprunget over: HC-06-testen med `souschef-9002` (brugeren og `TEST_SOUSCHEF2_ADGANGSKODE` mangler), særkørslen med genstart (`GENSTART=1`, fase 14) og `INDSAMLING=1`. HC-06 er i stedet bevist i fixturen med `souschef-9201` mod butik A: PUT og DELETE af en kvittering og POST, PATCH, PUT og DELETE af en genvurdering giver 403, og intet ændres. Rødt først: 429 ved login havde ikke `ventMinutter` (både `npm test` og fixturen), og en deaktiveret bruger fik "Du skal være logget ind". Efter T095 ligger spærringen i `login_forsoeg` med en HMAC-nøgle på 64 hex-tegn og ikke brugernavnet, og 429 giver "Prøv igen om 15 minutter.", `ventMinutter` og `Retry-After`. Efter T096 giver en deaktiveret bruger 401 "Brugeren er deaktiveret. Kontakt administratoren." på `GET /api/mig` og ved næste ændring, og intet gemmes, mens login giver samme 401 som en forkert adgangskode. Secure-testen bestod også før T097, fordi Next bygger adressen ud fra `X-Forwarded-Proto`. Nu tjekkes headeren og `COOKIE_SECURE=1` direkte. T098: se HC-10 |
| 01/12 | T099–T111 | 22 bestået, 3 sprunget over | 5 bestået | 18 bestået | Kun dokumentation, driftstrin og særkørsler, ingen ny kode, så ingen rød kørsel. `npm test` med administratorforbindelsen skiftet til `dashboard_app` (`TEST_DATABASE_URL` mangler stadig). Sprunget over som standard: HC-06 med `souschef-9002`, `GENSTART=1` og `INDSAMLING=1`. De to særkørsler er kørt hver for sig (se Særkørsler). Første kørsel lige efter `GENSTART=1` gav 11 fejl, fordi testbrugerne stadig var spærret i 15 minutter, som forventet. Efter kl. 17:32: grønt. `tsc --noEmit` uden fejl. T107 (ren checkout) venter på commit |


## Accepttest

Gennemføres på en telefon eller i Chrome med 360 × 740 punkter (quickstart §7). Rollen skrives uden navn.

| Flow eller kriterium | Dato | Rolle | Resultat | Note |
| --- | --- | --- | --- | --- |
| Flow A (US1–US3), T061 | 30/11 | Medarbejder (testbruger) | Bestået i headless Chrome, 360 × 740 | Trin 1–7 automatisk kl. 21:46: login fører til `/liste`, datastatus og gule etiketter, alle 5 områder med Uden kategori sidst, ingen vandret rulning, 12 varer med pris, dato og anbefaling (Skøn eller manuel vurdering), kvittering med 2 tryk som Aftenhold (efter kl. 14), dublet fra en anden bruger viser "Området er allerede kvitteret i dag kl. 21:46 af Souschef." og listen hentes igen, kvitteringen ses efter log ud med "Log ind for at kvittere", og Fortryd med "Ja, fortryd". AC3: siden har ingen knap, der sætter en pris, og den eneste registrering er kvitteringen. Mangler: gennemgang på en rigtig telefon før kl. 14 (Morgenhold) |
| Flow B uden udvidelser (US4), T069 | 30/11 | Souschef (testbruger) | Bestået i headless Chrome, 360 × 740 | Trin 1–4 og 7 automatisk kl. 22:12: login fører til `/kl14`, 3 timer som standard og 2 timer kan vælges (`?timer=2`), 27 varer med antal nu og før, sammenligningens tidspunkt, dato og anbefaling, ingen vandret rulning, "Sæt på listen" udfyldt med den anbefalede rabat (48,23), 55 giver "Højst 50 %", 40 gemmes som Afventer og varen får "På listen", "Bekræft nedsat" giver Sat ned (også efter genindlæsning), og "Fjern" med "Ja, fjern". Trin 4 "Solgt", 5 (US8) og 6 (US10) venter på de historier. Mangler: gennemgang på en rigtig telefon |
| Flow B trin 4 "Solgt" og trin 5 (US8), T086 | 01/12 | Souschef (testbruger) | Bestået i headless Chrome, 360 × 740 | Automatisk kl. 15:51 i samme kørsel som trin 1–4 og 7: "Solgt" giver status Solgt, Solgt-knappen forsvinder, og Kasseret står tilbage. Status står stadig efter genindlæsning, og systemet ændrer den ikke selv. Overblikket for butikken viser "Solgt: 1", "Andel solgt: 100 %" og "Afventer og sat ned tælles for sig." uden vandret rulning. "Vis dag" med i går viser kun "Genvurderingslisten 30/11" uden "Sælger ikke" og "Sæt på listen", feltet tillader ikke datoer efter i dag, og en dato efter i dag giver dagens liste. Genvurderingen er fjernet igen (trin 7). Mangler: gennemgang på en rigtig telefon |
| Flow B trin 6 (US10), T091 | 01/12 | Souschef (testbruger) | Bestået i headless Chrome, 360 × 740, mod fixturen | Automatisk kl. 16:18 (`us10.mjs`, 17 trin bestået). Fixturen kalder aldrig Salling: kaldene og statusskiftene er skrevet direkte i databasen. Uden login er der ingen knap. Med en vellykket måling for 50 minutter siden og et fejlet kald for 10 minutter siden står der "Kan bestilles om 5 min" under knappen (44 punkter høj), og et tryk viser "Tallene er 50 minutter gamle. Du kan bestille igen om 5 minutter." uden at oprette noget. Med seneste kald for 20 minutter siden giver et tryk "Måling bestilt" og "Status: Venter", knappen er slået fra, og status skifter til "Kører" inden for 5 sekunder. Ved fejl står der "Målingen fejlede. Tallene er stadig fra seneste vellykkede måling.", og datastatus viser stadig "Målt kl. 15:58" (US10 AC3). En anden ventende bestilling giver "Der venter allerede en måling.", og den følges til "Målingen er færdig. Tallene er opdateret." Ingen vandret rulning. Mangler: en rigtig bestilling med collectoren (kun med `INDSAMLING=1`) og gennemgang på en rigtig telefon |
| US7 AC1–AC2, T082 | 01/12 | Souschef (testbruger) | Bestået i headless Chrome, 360 × 740 | Automatisk kl. 15:24: `/kl14` viser "Kvitteret i dag: 0 af 5 områder ›". Efter en kvittering af Mejeri & køl står der "1 af 5", linket er 44 punkter højt og fører til `/liste` for butikken, hvor området står med "✓ Kvitteret 15:24 · Souschef" og de 4 andre som manglende (AC1). Efter fortrydelse står der igen "0 af 5" (AC2). Ingen vandret rulning. Testens kvittering er fortrudt. Mangler: gennemgang på en rigtig telefon |
| US9 AC1–AC2, T087 | 01/12 | Medarbejder (testbruger) | Bestået i headless Chrome, 360 × 740 | Automatisk kl. 16:00 for alle tre butikker (`us9.mjs`): hvert område viser antal varer, og tallet er det samme som i `/api/dagens-liste`, antallet af varekort og en optælling direkte i databasen for målingen kl. 16:00 (varer med tilbud, der slutter i dag til og med reglens dage før). Støberiet: Mejeri & køl 8, Brød & kager 2. Tranehavevej: Mejeri & køl 9, Brød & kager 4, Kød & fisk 2. Vestre Teglgade: Brød & kager 7, Kød & fisk 3, Mejeri & køl 3, Uden kategori 2. De 6 områder med 0 varer vises med "0 varer" og er lukket (AC1). Siden har intet felt til, hvem der tager et område, og antallet af kvitteringer, genvurderinger, rabatregler og brugere var det samme før og efter (0/0/4/2), så fordelingen gemmer intet (AC2). Ingen vandret rulning. Ingen ny kode. Mangler: gennemgang på en rigtig telefon |
| Tværgående kriterier, T104 | 01/12 | Ikke logget ind, medarbejder og souschef (testbrugere) | Bestået i headless Chrome og fixturen | Uden login: `/liste` viser "Log ind for at kvittere", `/kl14` "Log ind som souschef for at genvurdere" og `/regler` "Log ind som souschef for at rette reglerne", og ingen knapper til ændringer. Deaktiveret bruger, spærring efter 5 forsøg, anden butik (403), ingen data og 0 varer: fixturtestene. Datastatus og forældede tal: alle sider. Databasen nede: 503 og besked på `/liste` (Særkørsler). Mangler: HC-06-testen i `npm test` med `souschef-9002` og gennemgang på en rigtig telefon |
| `opret-bruger.mjs` afviser navn som brugernavn, T098 | 01/12 | Administrator | Bestået | Se HC-10 (manuel) |
| Kødpiloten: butikkens afklaring af tjekdato og nedmærkningsdato (O3), T075 | | Souschef | Ikke afklaret endnu | Kødpiloten ("Kød & fisk", 2 dage før, startrabat 30 %) står som pilot og slået fra. Den må først slås til i en rigtig butik, når butikken har afklaret, hvilken dag kødet tjekkes (tjekdato), og hvilken dag det sættes ned (nedmærkningsdato). Skriv datoen, rollen og svaret her, før piloten slås til på `/regler` |

## NFR-målinger

Måles efter [quickstart.md §8](../../specs/001-madspilds-radar/quickstart.md#8-målinger-af-nfr) og R18.

| Krav | Dato | Målt | Mål | Opfyldt |
| --- | --- | --- | --- | --- |
| NFR-001 (datafriskhed) | 01/12 | Alle visninger viser "Målt kl. …". Fixturen: over 120 minutter kl. 7–22 giver `foraeldet` | Tidspunkt altid vist, forældet efter 2 timer kl. 7–22 | Ja |
| NFR-002 (andel planlagte kald pr. uge) | 01/12 kl. 17 | 12 af 12 planlagte kald `ok` fra 30/11 kl. 18 (under én uge). Kørsler, mens computeren var slukket (01/12 kl. 7–10), findes ikke i `api_kald` | Mindst 107 af 112 om ugen | Ikke målt endnu. Kræver en hel uge, hvor collectoren kører hele tiden |
| NFR-003 (to tider ved afslag) | 01/12 | "Tallene er 50 minutter gamle. Du kan bestille igen om 5 minutter." (fixtur og `us10.mjs`) | Begge tider i hele minutter | Ja |
| NFR-004 (svartid, median fra pc) | 01/12 kl. 16:59 | Serveren, median af 20 kald: `/liste` 0,037 s, `/kl14` 0,039 s, `/` 0,084 s | Højst 2 sekunder i 95 % på en telefon i butikken | Delvis. Målt fra pc'en. Måling på en telefon i butikken mangler |
| NFR-008 (360 punkter, 2 tryk) | 30/11–01/12 | Headless Chrome 360 × 740: ingen vandret rulning på alle sider, kvittering med 2 tryk, knapper mindst 44 punkter høje | 360 punkter, højst 2 tryk | Ja i headless Chrome. Rigtig telefon mangler |

## Målt effekt (SC-001–SC-009)

Holdes adskilt fra test og accepttest (IX). Baseline måles før radaren tages i brug.

| Mål | Baseline (dato) | Efter (dato) | Resultat | Manglende målinger |
| --- | --- | --- | --- | --- |
| SC-001 | – | – | Ikke målt | Tidtagning af morgenholdets datotjek i 5 hverdage uden radaren (baseline) og 5 med, samme butik og ugedage. Souschefens skøn på 2–3 timer er ikke en måling |
| SC-002 | – | – | Ikke målt | 10 hverdage i en butik og morgenvagtens sluttid fra butikken |
| SC-003 | – | – | Ikke målt | 3 testpersoner, der ikke har brugt radaren, med tidtagning |
| SC-004 | – | – | Ikke målt | 10 par af ens situationer i accepttesten. Reglen er dækket af fixturtestene, men parrene er ikke talt |
| SC-005 | – | 01/12 | 0 forslag over 50 % i alle test. 0 genvurderinger og 4 regler med loft på højst 50 | Gennemgang af alle registreringer igen lige før aflevering |
| SC-006 | – | – | Ikke målt | Tidtagning af en souschef med en liste på op til 20 varer |
| SC-007 | Ingen baseline (findes ikke) | – | Ikke målt | Mindst 2 uger med genvurderinger i en butik. Opsummeringen på `/` viser tallet |
| SC-008 | – | – | Ikke målt | Kun hvis kødpiloten slås til. Kræver O3 og 2 + 2 uger |
| SC-009 | – | – | Ikke målt | Vurdering fra mindst én person fra Netto og 2 medarbejdere, skrevet ned med rolle og dato |
