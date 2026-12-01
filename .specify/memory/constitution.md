<!--
Sync Impact Report
- Versionsændring: 2.0.0 → 2.0.1 (PATCH)
- Begrundelse: kun kolonnerne "Håndhæves" og "Bevis" i HC-tabellen er opdateret til de tests og
  særkørsler, der findes og består efter feature 001 (T111). Alle "Hul" er lukket. Ingen regel,
  intet princip og ingen sektion er ændret, tilføjet eller fjernet.
- Ændrede principper: ingen
- Skabeloner: ingen ændret
- Udskudte punkter: ingen

Tidligere rapport (1.1.0 → 2.0.0, MAJOR):
- Begrundelse: HC-06, HC-08 og HC-09 har fået ny betydning, princip VII's "præcis tre containere"
  er blevet en starttopologi, og tekniske valg er flyttet ud af principperne til plan og ADR.
  Gennemgangen af 1.1.0 mod eksamensopgaven, arkitekturen, databasevejledningen og
  beslutningsloggen fandt modstrid, mangler og uklare regler, som nu er rettet.
- Ændrede principper:
  - I: afgrænset til automatisk indsamling og integrationen med Netto/Salling. Fire slags data
    (observeret, registreret, skøn, antagelse). Tre kaldgrænser: planlagt, manuel og samlet
  - II: afgrænset til integrationen. Butikker (store) er nu med blandt de skrivebeskyttede data
  - III: "Rabatloftet håndhæves to steder" → "Forretningsregler håndhæves to steder". HC-03 gælder
    nu også webserverens databasebruger
  - IV: "Anonymitet og hemmeligheder" → "Adgang, anonymitet og hemmeligheder". Ny adgangsmatrix pr.
    operation. HC-09 skal holde efter genstart i drift. Filstier og rollenavne er flyttet til planen
  - V: versionsregel med udfasningsdato og definition af breaking change. Filsti fjernet
  - VI: HC-bevis med navngivne tests og fire bevistyper. 503 dækkes af et manuelt testtrin
  - VII: "Enkelhed" → "Enkelhed og driftsmål". Tre services er starttopologi. Mål for datafriskhed,
    indsamlingssucces og hvornår kapaciteten skal revurderes. Forslaget om lib/data.ts er fjernet
  - VIII: to gendannelsesforløb (målinger fra rådata, registrerede data fra backup), begge afprøvet
  - IX: "Rød tråd og ejerskab" → "Rød tråd, validering og ejerskab". Hypoteser skal angive
    støttende og afkræftende observationer. Tre særskilte valideringsresultater. Promptlog
- Tilføjet: typer for krav (E, C, P), adgangsmatrix, sektionen "Rammer for teknik" (erstatter
  "Teknologi og begrænsninger"), afleveringsport, krav om brugerflow pr. målgruppe i spec, krav om
  AS-IS-analyse og databasebegrundelse i plan, udløser for afstemning, gate-udfald, gate E
- Fjernet: stak, versioner, containernavne, porte, view-navne, databaserollenavne, filstier og
  kommandoer som varige regler. De hører til i plan.md, ADR'er og vejledningerne
- Skabeloner: ingen ændret. Plan-, spec- og tasks-skabelonerne læser constitution ved kørsel
  - ⚠ plan-template: Constitution Check skal bruge udfaldene Opfyldt / Ikke relevant / Godkendt
    afvigelse. Det følger af denne fil og kræver ingen ændring i skabelonen
- Udskudte punkter (uden for constitution, se Next Actions): arkitektur.md og
  databasevalg-og-api.md skal rettes til adgangsmatrixen, kaldgrænserne og gendannelsen.
  Hullerne i HC-tabellen skal blive til opgaver i tasks.md
-->

# Madspilds-radaren Constitution

Denne constitution gælder for hver spec, plan, opgave og linje kode i repoet. MUST, SHOULD og MAY
bruges som i RFC 2119. Constitution rummer de varige regler. Tekniske valg (stak, versioner,
services, porte, databaseroller, filstier, kommandoer) står i `plan.md`, i ADR'er og i
vejledningerne under `docs/`.

Under hvert princip står dets kilder og type. Typen afgør, hvordan reglen kan ændres (se
Governance):

- **E** er et eksamenskrav fra `context/teacher/Eksamensopgave.md`
- **C** er et casekrav fra `docs/projekt/casebeskrivelse.md`
- **P** er et projektvalg: B1–B14 i `docs/projekt/beslutninger.md`, interview eller analyse

## Core Principles

### I. Kun offentlige data

- Automatisk indsamling af eksterne data MUST kun ske fra Salling Groups offentlige Food Waste
  API. Reglen gælder systemets integration med Netto og Salling Group. Den gælder ikke brugernes
  egne registreringer i systemet og ikke de offentlige kilder, analysen bygger på (de står i
  `docs/projekt/fakta-og-kilder.md`).
- Systemet MUST NOT bruge interne Netto- eller Salling Group-systemer (fx MyStore, PDA, My Netto,
  medarbejderportal eller SSO) uden skriftlig tilladelse fra lederen.
- Hver værdi, som systemet gemmer eller viser, hører til én af fire slags. Spec og plan MUST
  angive slagsen, og brugeren MUST kunne se den, hvor den ikke er indlysende:
  - **observeret:** målt i Food Waste API, fx pris, rabat, antal og tidspunkt
  - **registreret:** indtastet af en bruger, fx kvitteringer, genvurderinger og rabatregler
  - **skøn:** beregnet af systemet, fx salg ud fra et fald i antal og anbefalet rabat
  - **antagelse:** sat af projektet uden måling

  Skøn og antagelser MUST NOT vises som observeret fakta.
- Kald til Food Waste API MUST holde tre grænser (HC-08):
  - **planlagt:** højst ét kald pr. hele time kl. 7–22 dansk tid
  - **manuelt** (bestilt af en souschef): kun når det seneste kald til API'et er mindst 15
    minutter gammelt. Det gælder, uanset om kaldet var planlagt eller manuelt, og om det lykkedes
  - **samlet:** reglerne giver højst 5 kald i én time. Et planlagt kald MAY komme mindre end 15
    minutter efter et manuelt, men collectoren MUST NOT gentage et kald, der fejlede eller fik
    429. Næste forsøg er den næste planlagte kørsel
- Salling Group oplyser kun, at der er en kvote og spike protection, ikke et tal [17].
  Projektets grænser MUST ligge under kvoten. Bliver kvoten oplyst, MUST den stå i
  `fakta-og-kilder.md`, og grænserne MUST tjekkes mod den.

**Begrundelse:** Projektet må ikke afhænge af fortrolige oplysninger, og Salling Groups kvote skal
overholdes, også når en planlagt og en manuel indsamling falder tæt på hinanden.

**Kilder:** B2 · casen (Datagrundlag, Collector og advarslen om fortroligt materiale) ·
`fakta-og-kilder.md` [17] · `docs/teknik/arkitektur.md` §1 · **Type:** P (B2), C (collector)

### II. Anbefaling, ikke automatik

- Integrationen med Netto og Salling Group MUST gå én vej: systemet læser fra Food Waste API og
  skriver aldrig til deres systemer. Det betyder ingen priser, nedmærkninger eller hyldeforkanter
  (HC-04).
- Radaren MUST kun anbefale (dagens liste, ikke-sælger, anbefalet rabat). Et menneske (medarbejder
  eller souschef) MUST træffe den endelige beslutning om prisen og sætte den i Nettos egne
  systemer.
- Observerede data (butikker, varer og målinger) MUST være skrivebeskyttede for API'et og for
  webserverens databasebruger (HC-05). Kun registrerede data må oprettes, ændres og slettes
  gennem API'et.

**Begrundelse:** Anbefalingerne kan være forkerte, fordi salget kun skønnes. Derfor bliver
ansvaret for prisen hos butikken.

**Kilder:** B2 · WT2 (`docs/analyse/swot-tows.md`) · `docs/teknik/arkitektur.md` §1 (grænseflader)
· **Type:** P

### III. Forretningsregler håndhæves to steder

- En rabat, som systemet gemmer eller foreslår, MUST være højst 50 % (HC-01). Det MUST tjekkes i
  logiklaget (400 med feltfejl) og i datalaget.
- Observerede rabatter fra Salling MUST gemmes og vises uændret, også over 50 % (VIII). Hvorfor de
  findes, er et åbent spørgsmål under P2.
- Standard-rabatreglen MUST NOT kunne slettes, hverken gennem API'et eller med webserverens
  databasebruger (HC-03), fordi radaren ikke kan regne uden den.
- Hver regel om rabatter og varegrupper MUST håndhæves begge steder: i logiklaget, så brugeren får
  en brugbar fejlbesked, og i datalaget som sidste værn. Findes en regel kun i ét lag, MUST den
  stå som hul i HC-tabellen med en opgave i `tasks.md`.

**Begrundelse:** Højst 50 % er butikkens egen regel. API'et kan omgås, fx med SQL direkte, men
databasens regel gælder altid, også ved samtidige kald.

**Kilder:** interview 2.6 og 3.3 · P2 og RC4 (`docs/analyse/problemer-og-rodaarsager.md`) ·
TO-BE-05 · **Type:** P

### IV. Adgang, anonymitet og hemmeligheder

- Adgangen MUST følge denne matrix. Den er projektets eneste kilde til adgangsregler, og
  arkitekturen, databasevejledningen og OpenAPI-kontrakten MUST vise den samme:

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

- Læsning er åben, fordi den kun viser offentlige tilbudsdata og registreringer uden personnavne
  (B14). En ny læseoperation, der viser andet, MUST kræve login og stå i matrixen, før den bygges.
  Fælles rabatregler for alle butikker er et projektvalg. Skal butikker have egne regler, MUST
  matrixen og HC-06 ændres først.
- API'et MUST tjekke i denne rækkefølge: login (401), så rolle og butik (403), så input (400).
- Forkerte login-forsøg MUST begrænses (HC-09). I drift MUST spærringen holde, også når serveren
  genstartes.
- Systemet MUST NOT gemme eller vise personnavne (HC-10). Brugernavne MUST være rolle og nummer
  (fx `souschef-1`), og felter for rolle MUST have faste værdier.
- Interne tal fra Netto eller Salling Group MUST NOT indgå i data eller dokumentation.
- Adgangskoder MUST kun gemmes som en langsom hash med tilfældigt salt.
- Hemmeligheder (API-nøglen, databasernes adgangskoder, nøglen til sessioner og testbrugernes
  adgangskoder) MUST NOT komme i Git. De ligger kun i filer, som Git ignorerer, og eksempelfiler
  MUST kun have pladsholdere. API-nøglen MUST kun sendes i en header, aldrig i en URL eller en log.
- Hver komponent MUST bruge en databasebruger med de færreste rettigheder, der rækker.
  Superbrugeren MUST kun bruges til indsamling og administration, og analyseværktøjer MUST kun
  kunne læse de godkendte views.
- I drift MUST al trafik til webserveren gå over HTTPS, og en bruger, der deaktiveres, MUST miste
  adgangen med det samme.

**Begrundelse:** Souschefen gav samtykke "uden navn". En nøgle eller adgangskode i Git kan læses
af alle, og en superbruger kan slette alt. Én matrix forhindrer, at dokumenterne siger noget
forskelligt om, hvem der må hvad.

**Kilder:** B3 · B4 · B14 · casen (Systemkrav: Sikkerhed; Krav: Software Arkitektur) ·
eksamensopgaven (klar til produktion uden sikkerhedshuller) · **Type:** E (sikkerhed), C, P

### V. Tre lag og dokumenteret REST-API

- Løsningen MUST være delt i præsentation (browser), logik (webserver og collector) og data
  (database og rådatafiler). Afhængigheder MUST kun pege nedad: browseren kender ikke databasen,
  og databasen kender ikke webserveren.
- Funktionalitet til andre systemer MUST udstilles som REST-API med JSON ind og ud og et fast
  fejlformat med en fejlbesked og fejl pr. felt. Eneste undtagelse: analyseværktøjet (Tableau)
  MAY læse de godkendte views direkte med en bruger, der kun kan læse dem, eller læse en
  CSV-eksport (B12).
- Hver adresse, metode, statuskode og hvert adgangskrav MUST stå i OpenAPI-kontrakten. Den ligger
  sammen med koden og MUST ændres i samme commit.
- **Breaking change** er at fjerne eller omdøbe et felt eller en adresse, at ændre et felts type
  eller betydning, at gøre et valgfrit felt påkrævet, at give en anden statuskode i samme
  situation eller at stramme adgangen. Nye valgfrie felter og nye adresser er ikke breaking.
- En breaking change MUST ske i en ny version (`/api/v2/...`). Den gamle version MUST markeres som
  udfaset med en dato i kontrakten og i beslutningsloggen og MUST køre videre til datoen, mindst
  14 dage.
- SQL med værdier fra klienter MUST bruge parametre, aldrig tekst sat ind i SQL'en. Filterværdier
  MUST tjekkes mod kendte værdier. Scripts, der skriver SQL som tekst, MUST først tjekke hver værdi
  mod et fast mønster.
- Et CLI-interface (Spec Kits eksempel "CLI Interface") bruges **ikke**. Brugerne er medarbejdere
  og souschefer på telefon og pc, ikke udviklere i en terminal. REST med JSON giver samme
  tekstbaserede og testbare grænseflade og kan bruges af dashboardet og andre systemer.
  Driftsscripts er værktøjer til administratoren, ikke produktets grænseflade.

**Begrundelse:** Eksamensopgaven forventer tre lag og dokumenterede REST-API'er, og casen kræver
REST/JSON og OpenAPI. Lagene kan udskiftes, og kontrakten kan læses og testes. Undtagelsen for
Tableau holder grænsen, fordi læsebrugeren kun kan læse de godkendte views.

**Kilder:** eksamensopgaven (Softwarearkitektur og IT-infrastruktur) · casen (Systemkrav: Backend
og Kontrakt) · B12 · `docs/teknik/arkitektur.md` §2 · **Type:** E, C

### VI. Test først mod det rigtige system (NON-NEGOTIABLE)

- Ny funktionalitet MUST have en kontrakttest, før den implementeres. Testen MUST fejle først og
  bestå bagefter. Prototypen, der var bygget, før constitution blev vedtaget (2026-11-29), er
  undtaget fra rækkefølgen. Ændres dens kode, gælder reglen for ændringen.
- Kontrakttests MUST køre mod den kørende server og den rigtige database. Mocks af databasen eller
  API'et MUST NOT bruges. Unit tests af rene funktioner uden database MAY køre uden server.
- Tests, der skriver, MUST kun røre registrerede data, MUST markere deres data (fx `TEST` i navnet)
  og MUST slette dem igen.
- Hver statuskode i kontrakten MUST være dækket af en automatisk test, ikke nødvendigvis på hver
  adresse. Koder, der kun opstår ved driftsfejl (fx 503, når databasen er nede), MUST i stedet
  have et dokumenteret manuelt testtrin. Testplanen og databasevejledningen MUST sige det samme om
  dækningen.
- Hver hård regel (HC) MUST have et bevis af en af disse typer, og HC-tabellen MUST nævne beviset
  ved navn:
  - **Test:** en automatisk test, der kører i den almindelige testpakke
  - **Særkørsel:** en test, der kræver et flag eller Salling Groups rigtige API. Den MUST køres, og
    resultatet MUST skrives ned efter hver ændring af reglen og før aflevering
  - **Manuel:** et testtrin i testplanen med dato og resultat
  - **Hul:** intet bevis endnu. Der MUST være en opgave i `tasks.md`
- Tests, der kalder Salling Groups rigtige API, MUST være slået fra som standard.
- Testplanen MUST dække unit, integration (kontrakttests) og accept (acceptkriterierne).
  Resultaterne MUST skrives ned med dato. Den automatiske testpakke MUST bestå, før en ændring
  committes. Kommandoer og flag står i testplanen.

**Begrundelse:** Fejl i rettigheder, `CHECK`- og UNIQUE-regler viser sig kun mod den rigtige
database. En mock ville skjule netop de fejl, der betyder mest. Et navngivet bevis gør det muligt
at se, hvilken regel der faktisk er testet.

**Kilder:** `docs/projekt/spec-kit-guide.md` trin 1 · casen (Krav: Systemudvikling, testplan) ·
**Type:** C, P

### VII. Enkelhed og driftsmål

- Den godkendte starttopologi er tre services: database, collector og web. Web er casens API og
  serverer også dashboardet. En ændring af topologien er et projektvalg og MUST begrundes i
  planens Complexity Tracking.
- Ekstra abstraktionslag (service- og repository-lag, ORM-wrappers, egne frameworks) MUST NOT
  tilføjes, medmindre planen beskriver det konkrete problem i Complexity Tracking.
- Radarens beregninger (dagens liste, ikke-sælger, anbefalinger, salg) SHOULD regnes ud fra de
  nyeste målinger i stedet for at blive gemt.
- **Datafriskhed:** Hver visning og hvert svar, der bygger på målinger, MUST vise tidspunktet for
  den måling, det bygger på. Kl. 7–22 MUST data markeres som forældede, når den nyeste vellykkede
  måling er over 2 timer gammel.
- **Indsamling:** Mindst 95 % af de planlagte kørsler i hver uge MUST lykkes. Tallet tælles i
  collectorens log og skrives ned med testresultaterne.
- **Kapacitet:** Én server rækker. Skalering MUST revurderes i en ADR, når én af disse sker: mere
  end ét postnummer eller over 10 butikker; median svartid over 500 ms for dashboard eller API
  (målt 25 ms den 27/11); under 95 % vellykkede planlagte kørsler i en uge på grund af manglende
  ressourcer. Drift for alle 553 butikker MUST beskrives i planen som en overvejelse, ikke bygges.

**Begrundelse:** Tre butikker og ca. 16 målinger om dagen kræver ikke mere. Hvert ekstra lag skal
vedligeholdes og kunne forklares til eksamen. Faste tal gør det muligt at se, hvornår data er for
gamle, og hvornår enkelheden ikke længere rækker.

**Kilder:** casen (Krav: IT-Infrastruktur) · kvalitetskrav (2.B og regel 6) ·
`docs/teknik/arkitektur.md` §4 · **Type:** C (services), P

### VIII. Rådata er source of truth for målingerne

- Hvert svar fra Food Waste API MUST gemmes uændret som sin egen fil, navngivet efter dato og
  tid. Fejlsvar MUST gemmes for sig.
- Rådatafiler MUST NOT overskrives eller slettes (HC-11).
- Databasen rummer to slags data, som gendannes på hver sin måde:
  - **Observerede data** er en kopi af rådatafilerne og MUST altid kunne bygges igen fra dem i en
    tom database. Er database og filer uenige, gælder filerne.
  - **Registrerede data og brugere** findes kun i databasen og kan ikke bygges fra rådata. En
    genopbygning fra rådata alene MUST NOT kaldes en fuld gendannelse.
- Rådatafilerne MUST kopieres til et sted uden for projektmappen mindst én gang om ugen og før
  aflevering. Databasen MUST sikres med en backup før hver skemaændring og før aflevering.
  Databasens lager MUST NOT slettes uden en ny backup.
- Begge gendannelser MUST være beskrevet i driftsvejledningen og afprøvet mindst én gang før
  aflevering, med dato og resultat: målingerne fra rådatafilerne og de registrerede data og
  brugerne fra databasebackuppen.
- Rådata, eksport og logfiler MUST NOT komme i Git.
- Skemaændringer MUST NOT slette data. Gamle tabeller omdøbes i stedet for at blive slettet.

**Begrundelse:** API'et husker kun i går og i dag. Uden egne filer kan historikken ikke genskabes,
og uden backup er de registrerede data væk, hvis databasens lager slettes.

**Kilder:** B8 · B9 · B10 · casen (Krav: Software Arkitektur: Dataarkitektur) · **Type:** C, P

### IX. Rød tråd, validering og ejerskab

- Krav, user stories og beslutninger MUST have et ID og henvise til det, de bygger på: problem
  (P1–P5) → rodårsag (RC) → TO-BE-trin (TO-BE-01 til TO-BE-12) → user story (US) → krav (FR og
  NFR) → beslutning (B) → test → nøgletal. Testnavne SHOULD nævne det krav eller den HC-regel, de
  beviser.
- Hvert tal MUST have en kilde (`fakta-og-kilder.md`, interview, egen observation eller egne
  målinger) eller stå som antagelse.
- En rodårsag MUST kunne skrives uden at nævne vores system. Den MUST have status *hypotese*,
  *støttet* eller *afkræftet* og angive, hvilken observation der vil støtte den, og hvilken der
  vil afkræfte den. Den bliver først *støttet*, når observationen er gjort i mindst én kilde ud
  over det første interview: en anden butik, egne målinger eller feedback fra Netto.
- Validering har tre særskilte resultater, som MUST skrives ned hver for sig:
  - **Feedback:** en person fra Netto (fx butiks- eller distriktschef) har vurderet løsningen.
    Rolle og dato skrives ned, ikke navnet
  - **Accepttest:** acceptkriterierne er afprøvet, og resultatet er skrevet ned
  - **Målt effekt:** effekten er målt mod en baseline med antagelserne skrevet ned

  Løsningen MUST kun beskrives med de resultater, der foreligger. Kun når alle tre foreligger, må
  den kaldes valideret uden forbehold.
- Den, der kører AI-agenten, MUST læse hele ændringen før commit og MUST kunne forklare og vurdere
  den. AI-forslag, der ændres eller bevidst beholdes, SHOULD stå i beslutningsloggen, og før
  aflevering MUST mindst ét stå der.
- Væsentlige prompts MUST samles løbende i repoet med formål og resultat, så rapporten kan vise et
  beskrivende udvalg.

**Begrundelse:** Den røde tråd fra problem til effekt er projektets vigtigste kvalitetskrav.
Eksamensopgaven kræver, at prompts og brugen af AI beskrives, og casen kræver, at man kan forklare
og vurdere alt, AI'en har lavet.

**Kilder:** eksamensopgaven (Metodeafsnit; prompts) · casen (Systemkrav: Udvikling) ·
kvalitetskrav (regel 2, 4, 5, 8 og 9) · B7 · **Type:** E, C, P

## Hårde regler (HC)

Reglerne må aldrig brydes. Spec, plan og tests MUST henvise til deres ID. Bevistyperne er
defineret i princip VI. Testnavnene er navnene i den automatiske testpakke.

| ID | Regel | Type | Håndhæves | Bevis |
| --- | --- | --- | --- | --- |
| HC-01 | En rabat, som systemet gemmer eller foreslår, er højst 50 % | P | Logiklaget (400) · `CHECK` i databasen på genvurderinger og rabatregler | **Test:** "Genvurderinger: POST 201, PATCH 200, regel om højst 50 % giver 400, PUT, DELETE 204" og "Rabatregler: loft over 50 giver 400 (HC-01)". **Test (DB):** "DB: CHECK afviser rabat over 50 for webserverens bruger (HC-01)". **Test (unit):** "Anbefaling: aldrig over 50 og aldrig under nuværende rabat (FR-006, HC-01)". **Test (fixtur):** "Anbefaling: 60 % kræver manuel vurdering (FR-005)" |
| HC-02 | Et område kvitteres højst én gang pr. butik pr. dag | P | UNIQUE i databasen · API 409 | **Test:** "Kvitteringer: POST 201, dublet 409, GET, PUT, DELETE 204, derefter 404" og "Kvitteringer: ukendt område giver 400 (FR-010, HC-02)". **Test (DB):** "DB: område uden for butikkens områder afvises (HC-02)" |
| HC-03 | Standard-rabatreglen kan ikke slettes, hverken gennem API'et eller med webserverens databasebruger | P | API 409 · `CHECK` og trigger i databasen | **Test:** "Rabatregler: liste, PUT 201/200, 400, 409 og DELETE 204/404". **Test (DB):** "DB: Standard kan ikke slettes eller slås fra med webserverens bruger (HC-03)" |
| HC-04 | Integrationen går én vej: kun læsning fra Food Waste API | P | Collectoren laver kun `GET` | **Manuel:** kodegennemgang af collectorens scripts |
| HC-05 | Butikker, varer og målinger kan ikke ændres gennem API'et eller med webserverens databasebruger | P | Ingen skrivemetoder (405) · databasebrugeren kan kun læse butikker og har ingen ret på varer og målinger | **Test:** "Metoder, der ikke findes, giver 405". **Test (DB):** "DB: webserverens bruger kan ikke ændre butikker, varer og målinger (HC-05)" |
| HC-06 | Ændringer kræver login, og butiksbundne ændringer (kvitteringer og genvurderinger) må kun ske i egen butik | E, P | API 401 og 403 | **Test:** "Roller: 401 uden login, 403 for forkert rolle og for anden butik" og "Roller: anden butik giver 403 ved PUT og DELETE af kvitteringer og ved genvurderinger (HC-06)" (kræver en testbruger i en anden butik). **Test (fixtur):** "Roller: anden butik giver 403 ved kvitteringer og genvurderinger (HC-06)" |
| HC-07 | Rollerne følger adgangsmatrixen: kun souschefen må ændre genvurderinger og rabatregler og bestille en indsamling, og en medarbejder kvitterer kun som morgenhold eller aftenhold | P | API 403 | **Test:** "Roller: 401 uden login, 403 for forkert rolle og for anden butik" |
| HC-08 | Kald til Food Waste API holder de tre grænser i princip I | C, P | Collectorens tidsplan · API 409 og 429 med `Retry-After` | **Særkørsel:** "POST /api/indsamlinger giver 202 eller 409/429" med `INDSAMLING=1`. **Test (fixtur):** "Indsamlinger: 429 regnes fra seneste kald, også et fejlet (FR-029, HC-08)". **Manuel:** kodegennemgang (intet genforsøg) og SQL over kaldloggen (højst 5 kald i én time) |
| HC-09 | Højst 5 forkerte login-forsøg pr. brugernavn pr. 15 minutter. I drift også efter en genstart | E | API 429 med `Retry-After` · spærringen gemmes i databasen | **Test:** "Login: 400, 401, 200 for begge roller, /api/mig og 429 efter 5 forkerte forsøg". **Test (fixtur):** "Login: sjette forsøg med rigtig adgangskode giver 429 med minutter (AC5)". **Særkørsel:** "Login: spærringen holder efter genstart af web (HC-09)" med `GENSTART=1` |
| HC-10 | Ingen personnavne: rolle har faste værdier, og brugernavne er rolle og nummer | C, P | `CHECK` på rolle, bemærkning og brugernavn · oprettelsesscriptet afviser andre brugernavne | **Test:** "Kvitteringer: validering 400 og forkert indholdstype 415" og "Kvitteringer og genvurderinger: fri tekst afvises, faste bemærkninger accepteres (FR-012, HC-10)". **Test (fixtur, DB):** "DB: CHECK afviser ukendt rolle, bemærkning og brugernavn med personnavn (HC-10)". **Manuel:** `opret-bruger.mjs` afviser et navn som brugernavn |
| HC-11 | Rådata overskrives og slettes aldrig | P | Collectoren vælger et nyt navn ved konflikt og overskriver aldrig | **Manuel:** kodegennemgang af collectorens scripts |

**Kilder:** interview 2.6 og 3.3 (HC-01) · TO-BE-09 (HC-02) · B2 (HC-04, HC-05) ·
B14 (HC-06, HC-07, HC-09) · eksamensopgaven: ingen sikkerhedshuller (HC-06, HC-09) ·
B4 og casen: ingen persondata (HC-10) · B8 (HC-11) · `docs/data/databasevalg-og-api.md` §3–4

## Rammer for teknik

- **Hvor teknikken står:** Stak, versioner, services, porte, databaseroller, view-navne, placering
  af kontraktfilen, placering af SQL og en eventuel opdeling af dataadgangen MUST stå i `plan.md`
  eller en ADR og MUST følge principperne. De nuværende valg er beskrevet i
  `docs/teknik/arkitektur.md` og `docs/data/databasevalg-og-api.md`.
- **Databasetype:** Valget MUST være begrundet (E). PostgreSQL i stedet for casens MySQL er en
  begrundet afvigelse fra et casekrav (B11 og `databasevalg-og-api.md` §1).
- **Versioner:** Afhængigheder MUST låses til en major-version (ikke `latest`), så en ny build
  ikke skifter framework uden en beslutning.
- **Nettos konventioner:** Konventionerne fra analysen af Nettos arkitektur (fx feltnavne, tider i
  UTC, EAN som tekst, kategorier som stier) MUST følges eller fraviges med begrundelse i planen.
- **Kendte begrænsninger:** Spec beskriver dem, som brugeren oplever dem: salget er et skøn,
  dagens liste kender kun varer med gul etiket, og data er højst så friske som den seneste
  måling. Planen beskriver mekanismerne bag og deres huller, fx transport uden HTTPS lokalt,
  sessionens levetid og hvor loginforsøg gemmes.
- **Sprog:** Dokumentation, spec, plan og tasks MUST skrives på dansk. Kode, kommentarer og
  commit-beskeder SHOULD følge sproget i den fil, der ændres.

## Udviklingsforløb og kvalitetsporte

- **Rækkefølge:** constitution → specify → clarify → plan → tasks → implement → converge. Forløbet
  MUST dokumenteres.
- **Ændringer undervejs:** En ændring, der rører adfærd, acceptkriterier, API-kontrakten eller
  arkitekturen, MUST først rettes i `spec.md` (adfærd og acceptkriterier) eller `plan.md`
  (kontrakt og arkitektur). Derefter rettes `tasks.md`, `/speckit-analyze` køres, og koden
  ændres. Bagefter MUST `/speckit-converge` køres. En ændring, der ikke rører de fire, fx en
  fejlrettelse, der får koden til at følge spec, bliver en opgave i `tasks.md`. Koden MUST NOT
  afvige fra spec og plan i stilhed.
- **Spec** MUST være fri for teknik, bygge på TO-BE-analysen og brugerrejsen og have:
  - mindst 8 user stories (`Som <rolle> vil jeg <mål>, så <fordel>`) med acceptkriterier
    (Givet/Når/Så)
  - mindst ét prioriteret brugerflow (Must) med acceptkriterier for hver af de to målgrupper:
    medarbejderen (fx kvittering for et område) og souschefen (fx genvurdering af en vare)
  - prioritet med MoSCoW (ikke P1–P3, så den ikke forveksles med problemerne P1–P5) og en
    markeret MVP, der SHOULD have højst 4 stories
  - mindst 5 målbare ikke-funktionelle krav, hvert med en begrundelse for tallet
  - for hver vist værdi, om den er observeret, registreret, skøn eller antagelse (princip I)
  - de kendte begrænsninger, som brugeren oplever dem
  - en liste "Bevidst udeladt" med begrundelse
  - `[NEEDS CLARIFICATION]` eller en antagelse ved alt, der er uklart
- **Plan** MUST bestå Constitution Check før og efter design og have:
  - en henvisning til analysen af Nettos nuværende arkitektur (beslutninger, grænseflader og
    konventioner) og en beskrivelse af, hvilke fund der former løsningen
  - begrundelsen for databasetypen
  - mindst 4 kvalitetsattributter (QA1 …) med begrundelse, 2 fulde scenarier (6 dele) og
    2 trade-offs
  - et arkitekturdiagram med komponenter og lag og mindst 2 fulde ADR'er (problem,
    kvalitetsattribut, hvad vi opgiver, alternativet)
  - domæne- og datamodel og dataarkitektur (sandhedskilde, datakvalitet, begrænsninger, backup
    og de to gendannelser)
  - sikkerhed (trusler og modtræk) med adgangsmatrixen fra princip IV
  - netværket mellem services, den valgte stak og driftsovervejelsen for 553 butikker
- **Tasks** MUST indeholde testene fra princip VI og en opgave for hvert hul i HC-tabellen.
  Opgaver, som prototypen allerede har løst, markeres `[X]` med henvisning til filen.
- **Før commit:** Den automatiske testpakke består. OpenAPI-kontrakten passer til koden. Diffen
  har ingen hemmeligheder, personnavne eller rådata. Ændringer i container-, compose- eller
  skemafiler MUST være prøvet ved at bygge og starte alle services.
- **Afleveringsport** (før 16/12). Hvert punkt MUST være opfyldt og skrevet ned med dato:
  - **Produktionsklar:** Fra en ren checkout af GitHub-repoet bygger og starter Docker Compose
    hele løsningen kun med de dokumenterede trin og eksempelfilen til hemmeligheder.
  - **Accepttest:** De prioriterede brugerflows for begge målgrupper er gennemført, og
    resultaterne er skrevet ned.
  - **Sikkerhed i drift:** Driftsopsætningen er tjekket for HTTPS foran webserveren, cookies, der
    kun sendes over HTTPS, sessionens levetid og afbrydelse, en loginspærring, der holder efter
    genstart, skiftede standardadgangskoder og ingen hemmeligheder i Git. Et hul, der ikke er
    lukket, står i rapporten som risiko med modtræk.
  - **HC og gendannelse:** HC-tabellen er gennemgået, særkørslerne er kørt, og begge gendannelser
    (princip VIII) er afprøvet.
  - **Spec Kit:** constitution, spec, plan og tasks ligger i repoet sammen med koden.
  - **Rapporten** har brugerrejsen, et metodeafsnit om brugen af AI til rapport, modeller og
    analyser, et beskrivende udvalg af de væsentligste prompts, analysen af Nettos nuværende
    arkitektur og begrundelsen for databasetypen.
  - **Forretningsdesign og analytics:** Rapporten bruger teori, metode eller modeller fra mindst
    to af fagets tre emneområder, og metodeafsnittet begrunder valget. Tableau-dashboardet (B12)
    er knyttet til projektets valgte analyse og er tilgængeligt for bedømmerne (link og
    skærmbillede).
- **Beslutninger:** En arkitekturbeslutning MUST stå i `docs/projekt/beslutninger.md` med
  begrundelse og konsekvens. En beslutning ændres ikke i stilhed: en ny række henviser til den
  gamle.

**Constitution Check:** Planen giver hver gate ét af tre udfald:

- **Opfyldt**
- **Ikke relevant**, med en begrundelse på én linje
- **Godkendt afvigelse**, beskrevet i Complexity Tracking. Det er kun muligt for projektvalg (P).
  Eksamenskrav (E) og HC-regler kan ikke fraviges i en plan, og et casekrav (C) kræver en ny række
  i beslutningsloggen

| Gate | Spørgsmål |
| --- | --- |
| I | Hentes eksterne data kun fra Food Waste API, holdes de tre kaldgrænser, og er hver værdi markeret som observeret, registreret, skøn eller antagelse? |
| II | Anbefaler radaren kun, og skrives intet til Netto? |
| III | Håndhæves hver forretningsregel i både logik- og datalag? |
| IV | Følger adgangen matrixen, ingen personnavne, hemmeligheder uden for Git og den mindste databasebruger? |
| V | Ligger hver ny komponent i ét lag, og er kontrakten ændret i samme commit uden breaking change? |
| VI | Er testene skrevet først, uden mocks, rydder de op, og har hver berørt HC-regel et navngivet bevis? |
| VII | Stadig starttopologien og intet nyt lag uden begrundelse, og holdes målene for datafriskhed og indsamling? |
| VIII | Gemmes rådata uændret, og er begge gendannelser mulige? |
| IX | Har krav og beslutninger ID og kilde, og kan ændringen forklares? |
| E | Dækker planen de eksamenskrav, den rører (to målgrupper, analyse af Nettos arkitektur, databasebegrundelse, produktionsklar drift)? |
| HC | Holder planen alle hårde regler? |

## Governance

- **Rangorden:** Ved konflikt gælder i denne rækkefølge:
  1. eksamensopgaven (`context/teacher/Eksamensopgave.md`)
  2. denne constitution
  3. beslutningsloggen (`docs/projekt/beslutninger.md`)
  4. casen (`docs/projekt/casebeskrivelse.md`)
  5. `plan.md` og ADR'er
  6. andre vaner og retningslinjer i projektet
- **Fravigelser efter type:**
  - **E** kan ikke fraviges. Hvor eksamensopgaven selv tillader et andet valg (fx en anden
    arkitektur end tre lag), MUST valget begrundes i beslutningsloggen og i rapporten.
  - **HC** ændres kun ved en ændring af denne constitution.
  - **C** fraviges kun med en ny række i beslutningsloggen med begrundelse, og kun hvis
    eksamensopgaven tillader det (fx B11: PostgreSQL i stedet for MySQL).
  - **P** kan ændres med en ny række i beslutningsloggen eller som godkendt afvigelse i en plans
    Complexity Tracking.
- **Ændringer:** Forslaget skrives med begrundelse og konsekvens og registreres i
  beslutningsloggen. Ændringen laves med `/speckit-constitution` og committes med versionen i
  commit-beskeden. Bagefter tjekkes spec, plan og tasks med `/speckit-analyze`.
- **Versionering (semver):** MAJOR, når et princip eller en HC-regel fjernes eller ændrer
  betydning. MINOR, når et princip, en HC-regel eller et afsnit tilføjes eller udvides væsentligt.
  PATCH ved omformulering og rettelser uden ny betydning.
- **Overholdelse:** Hver plan MUST bestå Constitution Check. `/speckit-analyze` MUST køres før
  `/speckit-implement`, og `/speckit-converge` efter. Afleveringsporten MUST være opfyldt før
  aflevering.
- **Sporbarhed:** Hver regel MUST have en kilde og en type (Kilder-linjen under hvert princip og
  under HC-tabellen).
- **Vejledning i det daglige:** `docs/projekt/spec-kit-guide.md`, `docs/projekt/kvalitetskrav.md`,
  `docs/teknik/arkitektur.md` og `docs/data/databasevalg-og-api.md`.

**Version**: 2.0.1 | **Ratified**: 2026-11-29 | **Last Amended**: 2026-12-01
