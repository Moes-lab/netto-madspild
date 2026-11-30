---
description: "Implementeringsopgaver for Madspilds-radaren"
---

# Opgaver – Madspilds-radaren

Grundlag er [spec'en](spec.md), [planen](plan.md), [datamodellen](data-model.md), [research](research.md), [API-ændringerne](contracts/api-aendringer.md), [skærmkontrakten](contracts/skaermbilleder.md) og [afprøvningen](quickstart.md).

- `[X]` betyder, at det angivne grundlag findes i prototypen. `[P]` betyder, at den angivne opgave kan køre parallelt med de andre opgaver i dens gruppe, når forudsætningerne er opfyldt. Opgaver med fælles filer udføres efter hinanden.
- Skriv og kør de nye kontrakt- og accepttests, før den berørte adfærd ændres. Brug den kørende server og PostgreSQL. Behold beviset for, at den nye kontrol først fejler og derefter består. Se konstitutionens princip VI.
- Opdatér `dashboard/public/openapi.yaml` i samme commit som hver ændring af API'ets kontrakt. Brug [K01–K16](contracts/api-aendringer.md) som grundlag, og registrér navngivne HC-beviser i testplanen.
- **O1 og O2** følger planens foreløbige adfærd for rettelse af kvittering og rækkefølgen af rabatregler. **O3** følges op med butikken, før kødpiloten aktiveres. **O4** står i T003. Opgavelisten kan bruges til at forberede arbejdet, mens B15–B21 afventer godkendelse.

## Fase 1 – Opsætning

- [X] T001 Genbrug de tre Compose-services, databaselagringen, containerbygningerne og de eksisterende beregninger ved forespørgsel som grundlag (B20, B21) i `docker-compose.yml`, `collector/Dockerfile`, `dashboard/Dockerfile` og `dashboard/lib/radar.ts`.
- [X] T002 Genbrug den eksisterende HTTP-testpakke mod den kørende server, herunder det opt-in-baserede testkald til Salling, i `dashboard/tests/api.test.mjs` og `dashboard/package.json`.
- [ ] T003 Afklar O4 med projektgruppen og registrér udfaldet for B15–B21 i `docs/projekt/beslutninger.md` og `specs/001-madspilds-radar/plan.md`. Afstem ændringerne til K01–K04 efter B15 og R6. Bring datamodellens `-test`-brugernavne i overensstemmelse med HC-10's rolle-og-nummer, og afstem Flow B's MVP-test med de valgfrie US8 og US10. Kør `/speckit-analyze` på de afstemte artefakter, herunder `specs/001-madspilds-radar/tasks.md`.
- [ ] T004 [P] Lås major-versionerne ud fra den eksisterende lockfil og verificér reproducerbar installation (R16, G8) i `dashboard/package.json` og `dashboard/package-lock.json`.
- [ ] T005 [P] Tilføj pladsholdere for miljøvariabler og ignorér backup- og logmapper, så en ren checkout har de dokumenterede indstillinger (R14, G19) i `.env.example`, `dashboard/.env.docker.example`, `postgres-drizzle/.env.example` og `.gitignore`.

## Fase 2 – Fælles fundament

### Testgrundlag

- [ ] T006 Tilføj fixturkørslen for B19 og R12 samt testkommandoerne fra quickstart i `dashboard/scripts/fixtur.mjs` og `dashboard/package.json`. Brug en særskilt PostgreSQL-database `netto_fixtur`, syntetiske råfiler indlæst via seed, web på port 3002 og oprydning af den dedikerede testdatabase og webproces, også når en test fejler. Kør et tomt datasæt før de udfyldte fixturer.
- [ ] T007 [P] Navngiv og skriv tests mod PostgreSQL for backupkrævet migrering, gammel og gentagen opstart, bevarede rækker, områdetrigger og dublet, Standard-værn, rabat- og bemærkningsgrænser, kontonavne og databasebrugerens læse- og skriverettigheder (HC-01, HC-02, HC-03, HC-05, HC-10) i `dashboard/tests/fixtur.test.mjs`. Kør de relevante direkte SQL-kontroller som `dashboard_app` i fixturen.
- [ ] T008 [P] Udvid login-, rolle- og 405-testene samt K14 og K15 i `dashboard/tests/api.test.mjs`. Dæk offentlig læsning, rækkefølgen 401 → 403 → 400, deaktivering med en eksisterende session, fem forkerte forsøg, 429 med ventetid og en opt-in-særkørsel med genstart. Dæk samtidig adgang til beskyttede handlinger og det planlagte HTTPS-cookieværn (HC-05–HC-07, HC-09, FR-031–FR-033).
- [ ] T009 [P] Opret testplan med navngivne tests og særkørsler fra planens HC-tabel, plads til daterede resultater og manuelle trin for 503, envejsintegration, uændrede råsvar og kaldlog ved timeout eller manglende databaseadgang (HC-04, HC-08, HC-11) i `docs/teknik/testplan.md`. Skeln mellem prototypebevis, forventet testresultat og senere måling i butikken.

### Skema, drift og adgang

- [ ] T010 Gør den tomme database opstartsklar uden schema-push (R14, G14, G18) i `postgres-drizzle/sql/observerede_tabeller.sql`, `postgres-drizzle/sql/tableau_maalinger.sql` og `postgres-drizzle/sql/api_tabeller.sql`. Følg [data-model.md](data-model.md) for `store.store_id`, `store.name`, `store.street`, `store.zip`, `store.city`, `product.ean`, `product.description`, `product.category`, `measurement.measurement_id`, `measurement.measured_at`, `measurement.store_id`, `measurement.product_ean`, `measurement.offer_ean`, `measurement.original_price`, `measurement.new_price`, `measurement.discount`, `measurement.percent_discount`, `measurement.stock`, `measurement.stock_unit`, `measurement.offer_start` og `measurement.offer_end`. Bevar den eksisterende bestillingskontrakt efter [data-model.md](data-model.md) for `indsamling.id`, `indsamling.status`, `indsamling.anmodet`, `indsamling.startet`, `indsamling.afsluttet` og `indsamling.besked`.
- [ ] T011 Indfør den transaktionelle engangsmigrering med backupreference, kaldlog, indeks og loginspærring (R2, R3, R14, G20, HC-08, HC-09) i `postgres-drizzle/sql/aendringer_001.sql`. Følg [data-model.md](data-model.md) for `skemaaendring.id`, `skemaaendring.koert`, `skemaaendring.backup`, `api_kald.id`, `api_kald.art`, `api_kald.indsamling_id`, `api_kald.startet`, `api_kald.afsluttet`, `api_kald.http_status`, `api_kald.resultat`, `api_kald.fil`, `api_kald.maalt`, `login_forsoeg.noegle`, `login_forsoeg.antal` og `login_forsoeg.vindue_til`.
- [ ] T012 Indfør faste bemærkninger og registrering af opretteren. Bevar tidligere bemærkninger via kolonneomdøbning efter gennemgangen i datamodellen (R7, D2, HC-01, HC-02, HC-10) i `postgres-drizzle/sql/aendringer_001.sql`. Følg [data-model.md](data-model.md) for `kvittering.id`, `kvittering.store_id`, `kvittering.omraade`, `kvittering.dato`, `kvittering.rolle`, `kvittering.bemaerkning`, `kvittering.kommentar_udgaaet`, `kvittering.oprettet`, `kvittering.oprettet_af`, `genvurdering.id`, `genvurdering.store_id`, `genvurdering.offer_ean`, `genvurdering.dato`, `genvurdering.status`, `genvurdering.ny_rabat`, `genvurdering.bemaerkning`, `genvurdering.kommentar_udgaaet`, `genvurdering.opdateret` og `genvurdering.oprettet_af`.
- [ ] T013 Indfør kødpiloten som slået fra én gang, beskyt Standard mod deaktivering, pilot, omdøbning og sletning, og tjek gamle kontonavne før ændring af kontoreglen (R9, R10, D7, D10, G11) i `postgres-drizzle/sql/aendringer_001.sql`. Følg [data-model.md](data-model.md) for `rabatregel.kategori`, `rabatregel.dage_foer`, `rabatregel.start_rabat`, `rabatregel.maks_rabat`, `rabatregel.aktiv`, `rabatregel.pilot`, `rabatregel.opdateret`, `bruger.id`, `bruger.brugernavn`, `bruger.rolle`, `bruger.store_id`, `bruger.hash`, `bruger.aktiv` og `bruger.oprettet` med kontonavne afstemt i T003.
- [ ] T014 Implementér det butiksspecifikke område-view og triggeren ved indsættelse eller ændring af område eller butik. Bevar tidligere kvitteringer ved uændret område, og behold Tableau-viewenes kategorinøgler (R4, R8, D9) i `postgres-drizzle/sql/aendringer_001.sql`. Følg [data-model.md](data-model.md) for `radar_omraader.store_id`, `radar_omraader.omraade`, `kvittering.store_id` og `kvittering.omraade`.
- [ ] T015 Flyt rettigheder til opstarten, og gør loginrollefilerne ansvarlige for login og adgangskode. Test webrollens adgang til de nye objekter og Tableau-rollens fortsatte læseadgang til de to views (R14, HC-05) i `postgres-drizzle/sql/rettigheder.sql`, `postgres-drizzle/sql/approlle.sql` og `postgres-drizzle/sql/laeserolle.sql`.
- [ ] T016 [P] Afstem seedets Drizzle-typer med SQL-skemaet efter T010–T015 (G14) i `postgres-drizzle/src/db/schema.ts`. Brug tabellerne og relationerne i [data-model.md](data-model.md) og verificér, at eksisterende seeddata kan indlæses uden schema-push.
- [ ] T017 [P] Kobl databaseopstart, migrationsbackup og rettigheder sammen efter R14. Bind databaseporten til loopback, gør `PGDATA_VOLUME` konfigurerbar, og montér log- og backupmapper. Stop ved backup- eller migrationsfejl, og bevis at genstart hverken genanvender migreringen eller nulstiller piloten (G10, G18–G19, NFR-009) i `docker-compose.yml` og `collector/loop.sh`.
- [ ] T018 [P] Implementér vedvarende loginspærring med konsistent optælling ved samtidige forsøg samt deaktivering og ventetidsbesked. Tilføj `Secure`-cookie bag driftsplatformens HTTPS, og bevar den lokale afprøvning fra quickstart (R3, R15, K14–K15, D11, G4, G9, G16, HC-09) i `dashboard/lib/auth.ts`, `dashboard/app/api/login/route.ts`, `dashboard/app/api/mig/route.ts`, `dashboard/app/api/logout/route.ts` og `dashboard/public/openapi.yaml`. Følg [data-model.md](data-model.md) for `login_forsoeg.noegle`, `login_forsoeg.antal`, `login_forsoeg.vindue_til`, `bruger.hash` og `bruger.aktiv`.
- [ ] T019 [P] Håndhæv den afstemte rolle-og-nummer-regel og rolleoverensstemmelse, før der oprettes en bruger (G11, HC-10) i `dashboard/scripts/opret-bruger.mjs`. Følg [data-model.md](data-model.md) for `bruger.brugernavn`, `bruger.rolle`, `bruger.store_id` og `bruger.hash`.
- [ ] T020 Vis login, logout og navigationsadgang efter rolle i `dashboard/app/login/page.tsx`, `dashboard/app/layout.tsx` og `dashboard/components/Login.tsx`. Brug K14–K15 og skærmkontrakten til at vise ventetid, validering og deaktivering. Før en medarbejder til `/liste` og en souschef til `/kl14` (G1, FR-031–FR-032).
- [ ] T021 Giv indsamlingen timeout og én-fils indlæsning. Gem svar og fejlsvar uændret med unikke navne, og behold indlæsning af alle råsvar uden filargument (R13, G6–G7, HC-04, HC-11) i `hent.sh`, `collector/indsaml.sh` og `postgres-drizzle/src/seed.ts`.
- [ ] T022 Registrér og afslut hvert planlagt og manuelt kald, og tjek grænserne igen før et kald sendes. Håndtér afbrudte kørsler og afslut bestillinger som beskrevet i R2 og ADR-03. Afprøv samtidige bestillinger, timings tæt på en planlagt kørsel, timeout og manglende logskrivning (D3, G20, HC-08, NFR-002) i `collector/loop.sh` og `collector/indsaml.sh`. Følg [data-model.md](data-model.md) for `api_kald.art`, `api_kald.indsamling_id`, `api_kald.startet`, `api_kald.afsluttet`, `api_kald.http_status`, `api_kald.resultat`, `api_kald.fil`, `api_kald.maalt` og `indsamling.status`.
- [ ] T023 Skriv K08's kontrakttest for ingen måling, tom butik i seneste måling, præcis 120 minutter, over 120 minutter, og hver sin tid for måling og fejlet kald (FR-030, FR-034, NFR-001) i `dashboard/tests/fixtur.test.mjs`.
- [ ] T024 Implementér fælles datastatus for hele postnummeret ud fra nyeste vellykkede kald eller den ældre målingshistorik, med separat ventetid fra seneste kald (R1, K08, D4–D5, G5) i `dashboard/lib/radar.ts`, `dashboard/app/api/datastatus/route.ts`, `dashboard/components/DataStatus.tsx` og `dashboard/public/openapi.yaml`. Følg [data-model.md](data-model.md) for `api_kald.maalt`, `api_kald.startet` og `api_kald.resultat`.

## Fase 3 – US1 · Dagens liste · Must

**Mål.** Medarbejderen ser dagens gule etiketter, dækningsgrænsen, måletid og alle butikkens områder.

**Selvstændig test.** Åbn en butik med et område fra dag 7, et fra dag 8, et tomt område og en anden butiks varer. Tjek grupper, nye priser, tomtilstand og tid for den fælles måling.

- [ ] T025 [P] [US1] Skriv fixtur-kontrakttest for K05 og K07 med datastatus, dansk syvdagesgrænse, flere kategoriniveauer, områder uden varer, `Uden kategori`, forkert butik og forventede værdier for pris og filtrering (FR-001–FR-004, FR-034) i `dashboard/tests/fixtur.test.mjs`.
- [ ] T026 [P] [US1] Skriv enhedstesten og implementér derefter de faste visningsnavne for områder, hold og bemærkninger, så `Ukendt` vises som `Uden kategori` (R8, R19, D8) i `dashboard/tests/enhed/tekster.test.ts` og `dashboard/lib/tekster.ts`.
- [ ] T027 [US1] Tilføj områdeopslag og offentligt GET med stabile nøgler og visningsnavne (K07, R4) i `dashboard/lib/radar.ts`, `dashboard/app/api/omraader/route.ts` og `dashboard/public/openapi.yaml`. Følg [data-model.md](data-model.md) for `radar_omraader.store_id` og `radar_omraader.omraade`.
- [ ] T028 [US1] Ret dagens liste til seneste relevante måling for postnummeret, genbrug områdereglen og vis alle områder, gældende regel, ny pris, kvitteringsstatus og dækningsnote (K05, D4–D6, D8, G5, G17, FR-001–FR-004) i `dashboard/lib/radar.ts`, `dashboard/app/api/dagens-liste/route.ts` og `dashboard/public/openapi.yaml`.
- [ ] T029 [US1] Byg den offentlige `/liste` med butiksvalg, områderegel, kvitteringsstatus, beløb og dato, dækningsnote for manuelle datotjek og de særskilte tilstande for ingen data, nul varer, forældede data og fejl (G1, R11, NFR-008) i `dashboard/app/liste/page.tsx`. Kobl anbefaling og områdeskrivning til US2 og US3.

## Fase 4 – US2 · Anbefalet rabat · Must

**Mål.** Samme målte situation giver samme forslag og grund. En målt rabat over 50 % vises med manuel vurdering.

**Selvstændig test.** Brug kendte varer med 60 %, 45 % over et loft på 40 %, 50 % og for få målinger. Sammenlign forslagene på tværs af de tre læseadresser.

- [ ] T030 [P] [US2] Skriv enhedstesten for grænser, trin på 15 procentpoint, manglende rabat, for få målinger, startrabat og lighed på tværs af ens situationer (R5, R19, FR-005–FR-008, HC-01) i `dashboard/tests/enhed/anbefaling.test.ts`.
- [ ] T031 [P] [US2] Skriv K01-fixturtest for uændret observeret 60 %, `null`-forslag, loftet ved 45 % mod 40 % og sammenligningsmålingen præcis tre timer før. Kontrollér de samme resultater på dagens liste, listen kl. 14 og anbefalingsadressen (D1, D12, G12, SC-004, SC-005) i `dashboard/tests/fixtur.test.mjs`.
- [ ] T032 [US2] Implementér én ren funktion til rabat og grund med rækkefølgen i datamodellen og O2 som afstemt (R5, HC-01) i `dashboard/lib/anbefaling.ts`. Følg [data-model.md](data-model.md) for `rabatregel.start_rabat`, `rabatregel.maks_rabat` og `measurement.percent_discount`.
- [ ] T033 [US2] Genbrug funktionsresultatet på alle tre radar-læsninger. Tilføj den fælles sammenligningsmåling, understøt filteret `manuel vurdering` og fjern den dublerede rabatlogik (K01, K05–K06, D1, D12, G12, FR-005–FR-009, FR-015) i `dashboard/lib/radar.ts`, `dashboard/app/api/dagens-liste/route.ts`, `dashboard/app/api/ikke-saelger/route.ts`, `dashboard/app/api/anbefalinger/route.ts` og `dashboard/public/openapi.yaml`.
- [ ] T034 [US2] Vis den målte rabat, det tydeligt markerede skøn med grund eller `Kræver manuel vurdering` efter skærmkontrakten. Vis den manuelle prisbeslutning uden en skrivevej til Netto (HC-04, FR-035) i `dashboard/app/liste/page.tsx`.

## Fase 5 – US3 · Kvittering for et område · Must

**Mål.** Morgenholdet kan kvittere for et gyldigt område i egen butik, også ved nul varer, og næste vagt kan se status.

**Selvstændig test.** Kvittér for et tomt område, send en samtidig dublet, læs status uden login, og prøv at rette og fortryde i egen og anden butik.

- [ ] T035 [P] [US3] Udvid kontrakttestene for K02, K04 og K11 med gyldigt tomt område, to samtidige kvitteringer, område uden for butikkens liste, dubletsvar med `Location`, hold og klokkeslæt, rettelse og fortrydelse. Test hold og adgang på tværs af butikker, afvis fri tekst og ryd kun testbrugerens egne data (G15, G21, FR-010–FR-013, HC-02, HC-06, HC-07, HC-10) i `dashboard/tests/api.test.mjs`.
- [ ] T036 [P] [US3] Skriv det manuelle accepttrin for overlevering mellem vagter og to tryk ved kvittering. Brug skærmkontraktens forventning til ugyldigt område, dublet og umiddelbar synlig status (Flow A, NFR-008) i `docs/teknik/testplan.md`.
- [ ] T037 [US3] Håndhæv område, butik, hold og bemærkning ved oprettelse og erstatning, og vis dubletdetaljer efter samtidige forsøg. Bevar historiske rækker og anvend O1 for rettelse og sletning (K02, K04, K11, D2, D9, G2) i `dashboard/app/api/kvitteringer/route.ts`, `dashboard/app/api/kvitteringer/[id]/route.ts`, `dashboard/lib/api.ts` og `dashboard/public/openapi.yaml`. Følg [data-model.md](data-model.md) for `kvittering.store_id`, `kvittering.omraade`, `kvittering.dato`, `kvittering.rolle`, `kvittering.bemaerkning`, `kvittering.kommentar_udgaaet`, `kvittering.oprettet` og `kvittering.oprettet_af`.
- [ ] T038 [US3] Tilføj `Kvittér`, `Ret` og `Fortryd` med opdateret status efter svar, feltspecifikke fejl og besked ved manglende adgang. Genbrug områdelisten til nul-varer-tilfældet (G1, FR-010–FR-013, NFR-008) i `dashboard/components/Kvittering.tsx` og `dashboard/app/liste/page.tsx`.

## Fase 6 – US4 · Genvurdering kl. 14 · Must

**Mål.** Souschefen finder varer, kan lægge dem på dagens genvurderingsliste og selv bekræfte gennemført nedmærkning.

**Selvstændig test.** Brug forløbet 6 → 8 → 6 ved tre timers afstand. Gem 40 % som `afventer`, se afvisning ved 55 %, og sæt først status til `sat ned` efter bekræftelse.

- [ ] T039 [P] [US4] Skriv fixtur-kontrakttest for K06 og FR-015–FR-016 med `6 → 8 → 6`, for få målinger, valg af 1, 3 og 24 timer, fald i antal, måletid og eksisterende genvurdering i `dashboard/tests/fixtur.test.mjs`.
- [ ] T040 [P] [US4] Udvid kontrakttesten for K04 og K10 med 40/55 %, gyldig og ugyldig bemærkning, link til den eksisterende genvurdering ved dublet, `afventer` ved oprettelse og eksplicit `sat_ned`. Kontrollér 403 for en medarbejder eller anden butik ved oprettelse, rettelse og sletning (G21, HC-01, HC-06, HC-07, HC-10) i `dashboard/tests/api.test.mjs`.
- [ ] T041 [US4] Færdiggør kl. 14-listens antal, tidspunkt, handling, grund, pilotflag og markering af den genvurderede etiket efter K06 (G1, FR-015–FR-016) i `dashboard/lib/radar.ts`, `dashboard/app/api/ikke-saelger/route.ts` og `dashboard/public/openapi.yaml`.
- [ ] T042 [US4] Ved oprettelse kræves en etiket fra butikkens seneste vellykkede måling. Bevar genvurderingen, når etiketten senere forsvinder. Validér input og adgang, gem `afventer`, oplys ID og status ved dublet, og anvend faste bemærkninger på alle ændringsmetoder (K04, K10, G3, FR-017–FR-019, FR-036) i `dashboard/app/api/genvurderinger/route.ts`, `dashboard/app/api/genvurderinger/[id]/route.ts`, `dashboard/lib/api.ts` og `dashboard/public/openapi.yaml`. Følg [data-model.md](data-model.md) for `genvurdering.store_id`, `genvurdering.offer_ean`, `genvurdering.dato`, `genvurdering.status`, `genvurdering.ny_rabat`, `genvurdering.bemaerkning`, `genvurdering.kommentar_udgaaet`, `genvurdering.opdateret` og `genvurdering.oprettet_af`.
- [ ] T043 [US4] Byg `/kl14` med datastatus, timevalg, vareoplysninger og listen over dagens beslutninger. Tilføj oprettelse, visning af rabatfejl og dublet, manuel bekræftelse af `sat ned` og rettelse eller fjernelse i egen butik. Afprøv Flow B før arbejdet med US8 og US10 (G1, R11, FR-016–FR-019) i `dashboard/app/kl14/page.tsx` og `dashboard/components/Genvurdering.tsx`.

## Fase 7 – US5 · Rabatregel pr. varegruppe · Should

**Mål.** Souschefen ændrer fælles regler, Standard er beskyttet, og kødpiloten er identificerbar og som udgangspunkt slået fra.

**Selvstændig test.** Prøv at slette og slå Standard fra, gem et ugyldigt loft, og aktivér piloten i en fixtur. Tjek at næste visning bruger pilotreglen uden at ændre gemte registreringer.

- [ ] T044 [P] [US5] Udvid K12-kontrakttesten med loft over 50, start over loft, dage uden for intervallet, Standard som inaktiv eller pilot, Standards sletning og medarbejderens 403 (FR-021–FR-025, HC-01, HC-03, HC-07) i `dashboard/tests/api.test.mjs`.
- [ ] T045 [P] [US5] Skriv fixturtest for Standard som fallback, efterfølgende aktivering af kødpilot og uændrede historiske registreringer (D7, D10, FR-025–FR-026) i `dashboard/tests/fixtur.test.mjs`.
- [ ] T046 [US5] Tilføj pilot til læse- og skrivekontrakten, validér de fælles regler og oversæt Standard-værnet til de aftalte fejl. Sørg for, at næste forespørgsel bruger den gældende regel (K12, R9–R10, FR-021–FR-026) i `dashboard/app/api/rabatregler/route.ts`, `dashboard/app/api/rabatregler/[kategori]/route.ts`, `dashboard/lib/api.ts`, `dashboard/lib/radar.ts` og `dashboard/public/openapi.yaml`. Følg [data-model.md](data-model.md) for `rabatregel.kategori`, `rabatregel.dage_foer`, `rabatregel.start_rabat`, `rabatregel.maks_rabat`, `rabatregel.aktiv`, `rabatregel.pilot` og `rabatregel.opdateret`.
- [ ] T047 [US5] Byg `/regler` med læsning for alle og redigering for souschefen. Vælg varegruppe fra kendte værdier, vis feltfejl og pilotmarkering, og vis Standard som altid aktiv (G1, O3) i `dashboard/app/regler/page.tsx` og `dashboard/components/Rabatregler.tsx`. Afprøv aktivering i fixtur, og registrér butikkens afklaring af tjek- og nedmærkningsdato før en rigtig pilot.

## Fase 8 – US6 · Overblik pr. kategori · Should

**Mål.** Souschefen kan se målte rabatter og filtrere de tydeligt mærkede skøn.

**Selvstændig test.** Brug kendte etiketter, gentagne målinger, decimalrabatter og en forsvundet vare. Tjek `9/14 = 64,3 %`, rabatniveauer og filter på butik, varegruppe og periode.

- [ ] T048 [US6] Skriv fixturtest for K13 og salg med 9/14, genopfyldning, forsvundet etiket, nul nævner, 49,5 % og 50 %, flere butikker og samme etiket i flere målinger (R17, FR-027–FR-028, FR-035) i `dashboard/tests/fixtur.test.mjs`.
- [ ] T049 [US6] Beregn unikke etiketter, rabatniveauer pr. måling og det aftalte salgsskøn med filtrering. Brug [data-model.md](data-model.md) for `measurement.store_id`, `measurement.offer_ean`, `measurement.measured_at`, `measurement.stock` og `measurement.percent_discount`. Bevar Tableau-nøglerne (R8, R17) i `dashboard/lib/data.ts` og `dashboard/lib/radar.ts`.
- [ ] T050 [P] [US6] Offentliggør de aftalte værdier og grænser i K13 og bring salgssvaret i overensstemmelse med FR-028. Bevar eksisterende felters betydning fra kontrakten (FR-027–FR-028, FR-034) i `dashboard/app/api/oversigt/route.ts`, `dashboard/app/api/salg/route.ts` og `dashboard/public/openapi.yaml`.
- [ ] T051 [P] [US6] Opdatér overblik, filtre og grafer til etiketter, niveauer, salgsskøn og forsvundne varer. Vis underlaget og datastatus efter skærmkontrakten (FR-027–FR-028, FR-034–FR-035) i `dashboard/app/page.tsx`, `dashboard/components/Filtre.tsx` og `dashboard/components/Grafer.tsx`.

## Fase 9 – US7 · Opfølgning på kvitteringer · Should

**Mål.** Souschefen ser både kvitterede og manglende områder med hold og klokkeslæt.

**Selvstændig test.** Kvittér to af tre områder, åbn opfølgningen, fortryd én kvittering og se det opdaterede overblik.

- [ ] T052 [US7] Tilføj accepttesten for FR-014 med to af tre områder, tomt område og fortrydelse. Kontrollér, at opfølgningen er læsbar uden login, og at ændringer stadig følger rolle og butik i `docs/teknik/testplan.md`.
- [ ] T053 [US7] Tilføj souschefens opfølgning efter skærmkontrakten ved at genbruge dagens områdeliste og kvitteringsstatus. Vis også det manglende område efter en fortrydelse (FR-014, SC-002) i `dashboard/app/liste/page.tsx` og `dashboard/components/Kvittering.tsx`.

## Fase 10 – US8 · Udfald af genvurderingen · Should

**Mål.** Souschefen kan registrere et kendt udfald, og overblikket adskiller kendte og uafklarede udfald.

**Selvstændig test.** Registrér solgt og kasseret manuelt efter dagen. Brug K09-eksemplets 6 solgte og 2 kasserede og tjek 75,0 %, selv med afventende rækker.

- [ ] T054 [US8] Skriv kontrakttest for K09 og accepttrin for manuelle udfald efter dagen, ukendt status, fortsat uafklaret status, periodegrænser og intet kendt udfald (FR-018, FR-020, SC-007) i `dashboard/tests/fixtur.test.mjs` og `docs/teknik/testplan.md`.
- [ ] T055 [US8] Implementér det offentlige statusoverblik med valideret butik og periode samt `andelSolgt` efter K09. Følg [data-model.md](data-model.md) for `genvurdering.store_id`, `genvurdering.dato` og `genvurdering.status` i `dashboard/lib/radar.ts`, `dashboard/app/api/genvurderinger/opsummering/route.ts` og `dashboard/public/openapi.yaml`.
- [ ] T056 [US8] Tilføj `Solgt` og `Kasseret` som manuelle valg og vis statusantal, kendt andel og uafklarede udfald på overblikket (FR-018, FR-020) i `dashboard/components/Genvurdering.tsx`, `dashboard/app/kl14/page.tsx` og `dashboard/app/page.tsx`.

## Fase 11 – US9 · Fordeling af områder · Could

**Mål.** Souschefen kan bruge områdenavne og antal i planlægningen af vagten. Fordelingen foregår mundtligt.

**Selvstændig test.** Vis områder med 12, 5 og 3 varer og et tomt område. Fordel områder uden at gemme en person eller en tilknytning i radaren.

- [ ] T057 [US9] Tilføj et accepttrin for US9 og TO-BE-01 med kendte antal, mundtlig fordeling og kontrol af de registreringer, der gemmes i `docs/teknik/testplan.md`.
- [ ] T058 [US9] Kontrollér i `dashboard/app/liste/page.tsx`, at områdenavne og antal fra US1 er synlige for souschefen, også ved nul varer. Ret visningen, hvis US9's scenarie mangler. Genbrug områdelisten som eneste grundlag (FR-001, FR-004).

## Fase 12 – US10 · Bestil en ekstra måling · Could

**Mål.** Souschefen kan bestille en ekstra måling og følge dens status med særskilt dataalder og ventetid.

**Selvstændig test.** Brug en vellykket måling kl. 09 og et fejlet kald kl. 10. Kl. 10.10 viser det afviste svar 70 minutters dataalder og 5 minutters ventetid.

- [ ] T059 [P] [US10] Skriv K03-fixturtest for fejlet seneste kald, grænsen ved præcis 15 minutter, samtidig bestilling, 409 for ventende bestilling, 429 med `Retry-After` og særskilt dataalder (D3, FR-029–FR-030, HC-08) i `dashboard/tests/fixtur.test.mjs`.
- [ ] T060 [P] [US10] Udvid den eksisterende `INDSAMLING=1`-særkørsel og almindelige adgangstests med statusforløb, genforsøgsgrænse og uændrede tal efter fejl (FR-029–FR-030, HC-07, HC-08, NFR-003) i `dashboard/tests/api.test.mjs`. Behold rigtig Salling-trafik bag særkørslen.
- [ ] T061 [US10] Afvis fra seneste påbegyndte kald, også et fejlet, og returnér de to tider og K03's header. Genbrug status, og håndhæv én ventende bestilling ved samtidighed (R2, K03, D3, HC-08) i `dashboard/app/api/indsamlinger/route.ts`, `dashboard/app/api/indsamlinger/[id]/route.ts`, `dashboard/lib/radar.ts` og `dashboard/public/openapi.yaml`. Følg [data-model.md](data-model.md) for `api_kald.startet`, `api_kald.resultat`, `indsamling.id` og `indsamling.status`.
- [ ] T062 [US10] Vis den valgfrie handling `Bestil ny måling`, ventetid, status og opdateret måletid ved succes. Ved fejl beholdes tallene og måletiden (K03, K08, NFR-003) i `dashboard/components/Indsamling.tsx` og `dashboard/app/kl14/page.tsx`.

## Fase 13 – Fælles verificering og aflevering

- [ ] T063 [P] Færdiggør K16's OpenAPI-beskrivelse, versionsoplysning, adgangskrav og ændringslog efter udfaldet for B15. Tjek K01–K16, at de ændrede statuskoder har beviser, og at ændringerne er fulgt med koden (G13, princip V) i `dashboard/public/openapi.yaml` og `specs/001-madspilds-radar/contracts/api-aendringer.md`.
- [ ] T064 [P] Afstem den offentlige læsning, butiksskrivning, kaldgrænser, roller og gendannelse med v2.0.0, og erstat det forældede TO-BE-forslag om ekstra lag (D3, G13, princip II–V og VIII) i `docs/teknik/arkitektur.md`, `docs/data/databasevalg-og-api.md` og `docs/data/datamodel.md`.
- [ ] T065 [P] Dokumentér ren checkout, ugentlig rådatakopi, backup før migrering og aflevering, de to gendannelser, HTTPS og sessioner (R14–R15, VIII, NFR-009) i `docs/teknik/drift.md`. Tilføj de dokumenterede trin og nødvendige roller fra `specs/001-madspilds-radar/quickstart.md`.
- [ ] T066 Kør unit-, kontrakt- og fixturpakker, og registrér navngivne resultater. Kør HC-08- og HC-09-særkørslerne efter de relevante ændringer og før aflevering. Gennemgå HC-04 og HC-11 og kør 503-trinnet i et særskilt Compose-testmiljø (princip VI) i `docs/teknik/testplan.md` med `dashboard/tests/api.test.mjs` og `dashboard/tests/fixtur.test.mjs`.
- [ ] T067 Verificér Compose fra en ren checkout med en særskilt tom volumen. Gennemfør de to gendannelser, og kontrollér HTTPS, cookies, loginspærring, rettigheder og håndtering af hemmeligheder efter afleveringsporten. Registrér dato, udfald og eventuelle restrisici i `docs/teknik/drift.md` og `docs/teknik/testplan.md`.
- [ ] T068 Afprøv MVP's to flows med tværgående acceptkriterier, herunder nul varer, ingen data, åben læsning, bemærkninger og manglende adgang. Registrér desuden 360 punkter, to tryk, mobilsvartid, den ugentlige succesrate og HC-08-grænserne efter quickstart og R18 (NFR-001–NFR-008, SC-003–SC-006) i `docs/teknik/testplan.md`.
- [ ] T069 Indsaml og dokumentér baseline for samme datotjek før pilotstart, opfølgende tid og områdedækning, kendte genvurderingsudfald og feedback uden navn. Mål kødpilotens effekt, hvis butikken har afklaret O3 og piloten aktiveres. Registrér feedback, accepttest og målt effekt særskilt med dato, underlag og eventuelle manglende målinger (SC-001–SC-002, SC-007–SC-009, IX) i `docs/teknik/testplan.md` og `docs/projekt/rapport-skabelon.md`.
- [ ] T070 Opdatér beviserne i HC-tabellen som PATCH via `/speckit-constitution`, når de navngivne tests og resultater foreligger. Registrér de væsentlige prompts, arbejdets vurdering og de aftalte begrundelser til rapporten (VI, IX) i `.specify/memory/constitution.md`, `docs/projekt/beslutninger.md` og `docs/projekt/rapport-skabelon.md`.
- [ ] T071 Kør `/speckit-converge` efter implementering. Afstem D1–D12, G1–G21, K01–K16, de elleve HC-regler og afleveringsporten mod kode og testresultater. Registrér nye fund og markér kun opgaver med bevis som færdige i `specs/001-madspilds-radar/tasks.md`, `specs/001-madspilds-radar/spec.md` og `docs/teknik/testplan.md`.

## Afhængigheder og rækkefølge

1. **Opsætning → fundament.** T004 og T005 kan udføres parallelt. T006–T009 forbereder tests. T010–T015 etablerer datagrundlag og rettigheder. T016–T019 kan derefter køre parallelt. T020 bruger login fra T018. T021–T022 bruger T017 og skemaet. T023 går forud for T024.
2. **Fundament → US1 → US2 og US3 → US4.** US2 bruger dagens liste og genererer de anbefalinger, som US4 viser. US3 bruger område-viewet og visningen fra US1. US4 genbruger også fejlbehandlingen fra US3. Kør Flow A efter US3 og Flow B efter US4.
3. **Udvidelser.** US5 bruger de fælles rabatregler og visninger fra US1, US2 og US4. US6 bruger de fælles beregninger og datastatus. US7 bruger US3. US8 bruger US4 og US6. US9 bruger US1. US10 bruger T022–T024 og `/kl14` fra US4.
4. **Verificering.** T063–T065 kan udføres parallelt, når de relevante kontrakter er implementeret. T066–T068 samler beviser. Start baselinedelen af T069 før pilotstart. T070 bruger de faktiske beviser, og T071 udføres efter implementering.

### Eksempler på parallelt arbejde

| Historie | Arbejde, der kan foregå parallelt | Samling |
| --- | --- | --- |
| US1 | T026 om visningsnavne og T025 om områdedata kan skrives i hver sin testfil | T027–T029 |
| US2 | T030 om enhedstesten og T031 om de tre HTTP-svar | T032–T034 |
| US3 | T035 om API-test og T036 om accepttrin | T037–T038 |
| US4 | T039 om listen og T040 om genvurderingens ændringer | T041–T043 |
| US5 | T044 om regelkontrakten og T045 om fixturen | T046–T047 |
| US6 | T050 om API og T051 om visning, begge efter T049 | Samlet test med T048 |
| US7 | T052 kan forberedes samtidig med US5's kontrakttest i T044 | T053 efter US3 |
| US8 | T054 kan forberedes samtidig med US5's kontrakttest i T044 efter US4 | T055–T056 efter US6 |
| US9 | T057 kan forberedes samtidig med US5's kontrakttest i T044 | T058 efter US1 |
| US10 | T059 om fixturen og T060 om særkørslen | T061–T062 |

### Leveringsstrategi

- **MVP:** Lever US1–US4, når morgenholdet kan gennemføre datotjek og områdekvittering, og souschefen kan gennemføre genvurdering og bekræfte nedmærkning. Brug de obligatoriske accepttrin i spec'en og resultaterne fra T068.
- **Derefter:** Lever US5–US10 efter deres afhængigheder. Arbejd sekventielt ved fælles filer som `dashboard/lib/radar.ts`, `dashboard/public/openapi.yaml` og testfilerne.
- **Aflevering:** Brug `quickstart.md` til at gentage kørslerne og saml de daterede resultater. Vis produkteffekt i takt med den faktiske afprøvning og hold et åbent udfald synligt i rapporten.
