# Netto-projektet – Kvalitetskrav (lært af Ridecenter og Ønskeskyen)

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Jeg har gennemgået vores to tidligere cases: **Ridecenter** (fuld tværfaglig: SIPOC, BPMN, 5 Whys, gap-analyse, arkitektur, POC med 9 automatiske tests) og **Ønskeskyen** (BMC, BME, SWOT, TOWS, VPC, BMP) inkl. den feedback, vi fik.
> **Konklusionen:** Ridecenter var **teknisk stærk og meget ambitiøs**, men havde de samme svagheder, som feedbacken på Ønskeskyen pegede på: **for lidt rød tråd mellem modellerne, for lidt dokumentation af effekt og for meget, der ikke kunne læses eller forsvares.**
> Netto-projektet skal være **smallere, skarpere og bedre bevist**. Nedenfor står de 10 regler, projektet skal følge, og hvordan de bruges trin for trin.

Hører til: [Casebeskrivelse](casebeskrivelse.md) · [Rapportskabelon](rapport-skabelon.md) · Modul 6 - Eksamen og vejen til 12

---

## 1. Hvad var godt i Ridecenter (det skal vi gøre igen)

| Styrke                                                                                                        | Hvorfor det er godt                                               |
| ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| **SIPOC med farvekoder** (værdiskabende / ikke-værdiskabende / nødvendig) og ⭐ ved de trin, løsningen hjælper | Viser præcist, **hvor** i processen IT-løsningen gør en forskel.  |
| **5 Whys som A3-ark** med containment og corrective actions                                                   | Professionelt Lean-format med ansvar og deadlines.                |
| **Gap-analyse med kolonnen "Action/MVP" og ID'er (F1.1, HC-02)**                                              | Det er begyndelsen på en **sporbarhed** fra problem til funktion. |
| **BPMN AS-IS og TO-BE med samme opbygning**                                                                   | Man kan sammenligne direkte.                                      |
| **Constitution med hårde og bløde restriktioner (HC-01…)**                                                    | Forretningsregler bliver til testbare regler.                     |
| **Målbare succeskriterier (SC-001: "under 15 sekunder")**                                                     | Kvalitetskrav med tal.                                            |
| **9 automatiske tests (e2e)**                                                                                 | Bevis på, at systemet virker. Det var der få grupper, der havde.  |
| **Progressionsmarkør i hjørnet** (Ønskeskyen)                                                                 | Fik ros i feedbacken. Censor kan følge med.                       |

---

## 2. Hvad var svagt (kritisk gennemgang)

### A. Rød tråd mellem modellerne
- **Feedback på Ønskeskyen:** *"Mangel på rød tråd mellem modellerne"* og *"Nævn i TOWS hvor og hvilke SWOT-elementer bruges."*
- **I Ridecenter** var tråden der delvist (SIPOC ⭐ → gap → F-numre), men den stoppede ved funktionerne. Den gik **ikke videre** til kvalitetsattributter, arkitekturbeslutninger, tests og effekt.
- **Forretningsdelen (BMC/VPC) var helt fraværende** i Ridecenter-præsentationen. Vi viste *hvad* vi byggede, men ikke *hvilken værdi* det skaber for virksomheden.

### B. For stort scope (overengineering)
- Spec'en har **28 funktionelle krav**, og `tasks.md` fylder **148 KB**.
- Arkitekturen har offline-synkronisering, AES-256-kryptering, hashkæde-revisionslog og "Gen 2"-modenhed, til en rideskole med 22 heste.
- **Problemet:** Det er ikke **begrundet** i en afvejning (trade-off) af omkostning mod gevinst. En censor vil spørge: *"Hvorfor skal en rideskole have en hashkæde? Hvad koster det at drive?"* Har man ikke et svar, trækker det ned.
- Jo mere AI har genereret, jo mere skal man **kunne forklare**. Eksamenskravet er, at man **ejer** det, AI har lavet.

### C. 5 Whys-rodårsager, der er løsninger i forklædning
- Eksempel: *"Der mangler et automatiseret system …"* er **ikke** en rodårsag. Det er vores løsning skrevet som et problem.
- En rigtig rodårsag beskriver **hvorfor** det sker i organisationen, fx *"Der findes ingen fælles registrering af hestenes belastning, så viden ligger kun hos den enkelte lærer."*

### D. Påstande uden belæg
- Ridecenter: *"Fremmøde skal registreres på under 15 sekunder"* er et **mål**, ikke et **målt** behov. Hvor kommer de 15 sekunder fra?
- Ønskeskyen: *"100 % GDPR-anonymisering"* og *"+15M global brugerbase"* er store påstande uden kilde.
- Interviewnoterne er korte og uformelle, og det er svært at se, hvilke krav der kommer fra **kunden**, og hvilke vi selv har fundet på.

### E. Ingen måling af effekt
- Hverken baseline (hvordan er det nu, i tal) eller forventet effekt (hvordan bliver det, i tal) blev vist.
- Der var ingen **validering** med brugerne: Så Malene løsningen og sagde, at den løste hendes problem?

### F. Formidling
- BPMN-slides kunne ikke læses (for små). Feedback på Ønskeskyen: *"Jeres screenshot-slides kan ikke læses."*
- Demo-sliden var en **AI-genereret illustration** og ikke den rigtige løsning.
- 75 sider screenshots bagerst er **ikke kurateret**. Censor læser dem ikke.

---

## 3. De 10 regler for Netto-projektet

### Regel 1: Ét skarpt problem
Vi løser **ét** problem: **nedmærkning af varer med kort holdbarhed i Netto-butikker**. Ikke vagtplan, ikke vareopfyldning, medmindre mødet med Netto ændrer fokus. Så skifter vi **helt**, i stedet for at tage det hele med.

### Regel 2: Én rød tråd med ID'er hele vejen igennem
Alle elementer får et **ID**, og hvert ID peger på det forrige. Det er det vigtigste i hele projektet.

| Trin | ID-format | Eksempel |
|---|---|---|
| Problem | `P1` | Varer kasseres, selv om de nedmærkes |
| Rodårsag (5 Whys) | `RC1` | Ingen data om, hvad der sker med nedmærkede varer |
| SWOT-punkt | `S1, W1, O1, T1` | O2: Salling har et åbent API |
| TOWS-strategi | `SO1 (S1+O2)` | Brug egne data + API til datadrevet nedmærkning |
| Capability og gap | `C1 / G1` | Nedmærkningsstyring: niveau 2 → 4 |
| User story | `US1` | Som butikschef vil jeg se sell-through pr. kategori … |
| Kvalitetsattribut | `QA1` | Tilgængelighed: ingen datatab ved API-udfald < 1 time |
| Arkitekturbeslutning | `ADR-01` | Separat collector-komponent |
| Komponent / endpoint | `GET /v1/stats/sell-through` | |
| Test | `T1` | Accepttest af US1 |
| KPI | `K1` | Sell-through % pr. kategori |

**I rapporten og på slides:** Skriv ID'et ved hvert element, fx *"SO1 bygger på S1 og O2"*. Til sidst kommer en **sporbarhedstabel**, der følger 2–3 tråde fra P1 til K1.

### Regel 3: Forretning først, teknik bagefter
Rækkefølgen er: **BMC → BME/PESTEL → SWOT → TOWS → VPC → SIPOC → BPMN AS-IS → Lean/5 Whys → Capabilities/gap → BPMN TO-BE → krav → arkitektur → infrastruktur → test → data → effekt.** Forretningsværdien skal vises **før** løsningen.

### Regel 4: Ægte rodårsager
Tjek hver rodårsag: *"Kan den skrives uden at nævne vores system?"* Hvis nej, så er det en løsning, ikke en årsag.

### Regel 5: Alt skal kunne bevises
| Påstand | Skal have |
|---|---|
| Tal om Netto | Kilde fra casemappen ([Fakta og kilder](fakta-og-kilder.md)) |
| Tal om processen | Interview (med tilladelse) eller egen observation, tydeligt markeret |
| Krav med tal (fx svartid) | Begrundelse: hvorfor netop dette tal? |
| Effekt | Baseline og målt eller beregnet forventning med antagelser |

Skriv **"fakta"** eller **"antagelse"** ved alt, du ikke har en kilde til (det kender du fra brugerrejser).

### Regel 6: Lille MVP, tydeligt "uden for scope"
- **MVP = 3–4 user stories**, ikke 28. Fx: (1) collector gemmer målinger, (2) API'et udstiller nedsættelser, (3) API'et beregner sell-through, (4) dashboard viser KPI'er.
- Skriv en liste **"Bevidst udeladt"** med begrundelse (fx login, kundeapp, elektroniske hyldeforkanter). Det viser modenhed.

### Regel 7: Hver arkitekturbeslutning har et trade-off
Ingen teknologi uden begrundelse. Hver ADR skal svare på: *Hvilket problem løser den? Hvilken kvalitetsattribut? Hvad opgiver vi? Hvad ville alternativet koste?*
Eksempel: *"Vi poller hvert 15. minut og ikke hvert minut: friskere data (ydeevne) mod API-kvote og driftsomkostning."*

### Regel 8: Verifikation og validering
- **Verifikation:** Tests, der beviser, at systemet gør det, spec'en siger (automatiske tests ligesom i Ridecenter).
- **Validering:** Vis løsningen eller dashboardet til en **rigtig Netto-person** (butikschef eller distriktschef), og skriv feedbacken ned. Hvad sagde de? Hvad ændrede vi?

### Regel 9: Mål effekten
- **Baseline:** Salling Groups madspild 1,8 % (2024), mål ca. 1,4 % i 2030. Egne målinger fra API'et (antal nedsættelser, rabatniveau).
- **Effekt:** Hvad viser vores data om sell-through ved forskellige rabatter? Hvad kunne det betyde, hvis anbefalingerne blev fulgt? Skriv antagelserne tydeligt.
- **Begrænsninger:** Lagerfald ≈ salg er en **antagelse** (kan også være kassation). Få dage med data. Kun offentlige data.

### Regel 10: Formidling, der kan læses
- **Én pointe pr. slide.** Overskriften er pointen.
- **Store diagrammer zoomes ind** i bidder: vis hele BPMN'en kort, og zoom derefter ind på det trin, der betyder noget.
- **Rigtige screenshots og live demo** med rigtige data, ingen AI-illustrationer som "demo".
- **Progressionsmarkør** i hjørnet (fik ros).
- Bilag: Kun det, der henvises til.

---

## 4. Projektets faser (opdateret plan)

| Fase | Indhold | Leverance | Bevis |
|---|---|---|---|
| **0. Afklaring** | Møde med Netto (distriktschef): emne, kontaktperson, fortrolighed | Mødereferat (Bilag) | Hvad han sagde, ordret hvor muligt |
| **1. Forretning** | BMC, PESTEL/BME, SWOT (S1…), TOWS (SO1…), VPC | Kapitel 2 | Kilder fra casemappen |
| **2. Proces** | SIPOC (farver + ⭐), BPMN AS-IS, Lean-spild, 5 Whys (A3), capabilities + gap | Kapitel 3 | Interview/observation markeret |
| **3. Krav** | Brugerrejse, 3–4 user stories (US1…), acceptkriterier, NFR med begrundelse, domænemodel, "uden for scope" | Kapitel 4 | Sporbar til G1/RC1 |
| **4. Arkitektur** | QA-scenarier (QA1…), lag, komponenter, REST + OpenAPI, 3–4 ADR'er med trade-offs, data og sikkerhed | Kapitel 5 | Sporbar til US og QA |
| **5. Infrastruktur** | Docker Compose (db, collector, api), netværk, drift | Kapitel 6 | Kører med `docker compose up` |
| **6. Byg og test** | Spec Kit-forløb, POC, automatiske tests (T1…), testresultater | Kapitel 7 | Testrapport |
| **7. Data og effekt** | Dashboard, KPI'er (K1…), 4 analysetyper, baseline og effekt, begrænsninger | Kapitel 8 | Rigtige data over flere dage |
| **8. Validering** | Vis for Netto-person, notér feedback, ret | Bilag + kapitel 9 | Feedback ordret |
| **9. Diskussion** | Sporbarhedstabel, trade-offs, alternativer, etik, konklusion | Kapitel 9 | Svarer direkte på problemformuleringen |

---

## 5. Tjekliste før hver aflevering eller præsentation
- [ ] Har hvert element et ID, og peger det på det forrige?
- [ ] Står der kilde eller "antagelse" ved alle tal?
- [ ] Kan hver rodårsag skrives uden at nævne vores løsning?
- [ ] Er MVP'en højst 4 user stories? Er "uden for scope" skrevet?
- [ ] Har hver ADR et trade-off?
- [ ] Er der både verifikation (tests) og validering (Netto-feedback)?
- [ ] Er effekten vist med baseline og begrænsninger?
- [ ] Kan alle diagrammer læses på en projektor?
- [ ] Kan jeg forklare **alt**, også det, AI'en har skrevet?

---

# Del 2: Teknisk standard (lært af Hotel Kong Arthur)

> [!NOTE]
> **Kort fortalt**
> Hotel Kong Arthur (HKA) er vores **tekniske målestok**. Den var langt stærkere teknisk end Ridecenter: rene lag, porte, 247 automatiske tests i 4 suiter, en database uden åben port, healthchecks og en OpenAPI-kontrakt, der er én fil.
> Til gengæld var forretningsdelen tynd (læreren leverede kravene, og der var ingen rigtig kunde), og tallene byggede på eksempeldata og **genererede** "realistiske" data.
> **Netto-projektet skal have HKA's tekniske niveau + Ridecenters procesanalyse + noget, ingen af dem havde: integration med et rigtigt eksternt system.**

## 1. Det skal vi kopiere fra HKA

| HKA gjorde | Hvorfor det er godt | I Netto-projektet |
|---|---|---|
| **3 lag med tydelige mapper**: `presentation/`, `business/`, `data/` + `business/ports.py` | Grænserne kan ses i koden. Porte gør lagene udskiftelige. | Samme struktur. Salling-API'et kaldes via en **port** (fx `ClearanceSource`). |
| **Databasen har ingen åben port** | "API'et er den eneste vej ind" (Constitution IV). Mindre angrebsflade. | Gør det samme. (Vores `-p 3307:3306` var kun til øvelse.) |
| **Healthchecks + `depends_on: service_healthy`** | Opstartsrækkefølge løst rigtigt: API'et starter først, når databasen er klar. | db → collector og api venter, til db er sund. |
| **Én OpenAPI-fil**, monteret i Swagger UI, aldrig kopieret | Én sandhedskilde for kontrakten. | `contracts/openapi.yaml` + Swagger UI. |
| **Contract-tests** (`test_contract_validity.py`) | Beviser, at koden svarer til kontrakten (SWA-spørgsmål 7). | Contract-tests på alle endpoints. |
| **Arkitekturtests** (`test_layers.py`) | Automatisk bevis for, at lagene ikke springes over. | `test_layers.py`: presentation må ikke importere data. |
| **"Golden reference"-tests** | Nøgletal tjekkes mod facit med tolerance. | Sell-through og rabat-KPI'er beregnes på et **kendt datasæt** (dine `data*.json`-filer) med kendt facit. |
| **Separat testdatabase + `profiles: ["test"]`** | Tests ødelægger ikke rigtige data. | `docker compose run --rm tests`. |
| **Git-release `v1.0.0`** før store ændringer | Bevarer en fungerende version (tillægsopgave uge 2). | Release `v1.0.0`, når MVP'en virker. |
| **Afviste AI-forslag med begrundelse** (fx Tableau-WDC, ORM) | Viser **ejerskab** (SWA-spørgsmål 10). | Før en log: "AI foreslog X, vi valgte Y, fordi …". |
| **Ærlige svagheder** (ingen auth, ingen kollisionstjek, aggregering i Python) | Kritisk refleksion = 12-tal. | Skriv 3 svagheder i diskussionen. |

## 2. Det var svagt i HKA (det skal vi gøre bedre)

| Svaghed i HKA | Netto-projektet gør det bedre ved at … |
|---|---|
| **Ingen rigtig kunde**: kravene kom fra læreren | … bruge interview med Netto og egne observationer som kilde til kravene. |
| **Genererede data** (`seed-realistic`: "~75 % belægning, ~115M DKK") kan forveksles med rigtige | … kun bruge **rigtige** data fra Salling-API'et. Eventuelle testdata markeres tydeligt som syntetiske. |
| **"Live" = manuel CRUD fra en formular** | … have **ægte live data**: en collector, der henter fra et eksternt system automatisk. |
| **Ingen autentificering** på et API, der kan skrive | … have et **read-only** API (ingen POST/PUT/DELETE fra klienter), så angrebsfladen er lille, og håndtere **Salling-nøglen** som en hemmelighed. Begrundes som trade-off. |
| **Kvalitetsattributter og ADR'er stod spredt** (research R1…R16) | … skrive **QA-scenarier (6 dele)** og **ADR'er** som egne afsnit med ID'er (QA1, ADR-01). |
| **Engelsk README, dansk rapport** | … vælge ét sprog til dokumentationen (dansk). |

## 3. Det nye, der løfter Netto over HKA: integration med et eksternt API
Det er her, projektet kan vise **mere** arkitekturforståelse end de tidligere cases:

| Emne | Hvad vi skal designe og kunne forklare | Fagord |
|---|---|---|
| **Upålideligt netværk** | Timeout, **retry med backoff**, og fortsat drift, når Salling ikke svarer | Tilgængelighed, robusthed |
| **Kvote** | Poll højst hvert 15. minut, og stop ved `429` | Rate limiting, trade-off |
| **Oversættelse af fremmed datamodel** | En **adapter** oversætter Salling-JSON til vores domæne (Nedsættelse, Måling), så ændringer hos Salling kun rammer ét sted | Anti-corruption layer, port & adapter |
| **Dubletter** | Samme vare hentes mange gange → **idempotent upsert** (samme EAN + butik + starttid = samme nedsættelse) | Idempotens, datakvalitet |
| **Tidszoner** | Salling sender UTC (`Z`). Gem i UTC, vis i dansk tid | Datakvalitet |
| **Tegnsæt** | `utf8mb4`, så æ, ø og å ikke forsvinder (dag 3) | Datakvalitet |
| **Kontrakt-test mod det eksterne API** | En **gemt prøve** (`data.json`) bruges som testdata, så tests ikke afhænger af nettet | Contract test, fixture |
| **Overvågning** | Collectoren logger hver kørsel (antal varer, fejl) | Observability |

## 4. De 10 SWA-spørgsmål, oversat til Netto (brug dem som tjekliste)
1. **Arkitekturdiagram:** db, collector, api, swagger-ui (+ Tableau udefra). Hvordan taler de sammen?
2. **Følg et request:** Hvad sker der fra collectoren kalder Salling, til en måling ligger i databasen? Og fra Tableau kalder `GET /v1/stats/sell-through`, til svaret er tilbage?
3. **3 lag:** Hvor går grænserne i koden? Vis noget, I bevidst har lagt i ét lag frem for et andet.
4. **Forretningslogikkens placering:** Hvor beregnes sell-through: i SQL, i business-laget eller i Tableau? Hvorfor?
5. **Udskiftelighed:** Hvad skal ændres, hvis Salling ændrer deres API, eller MySQL skiftes ud?
6. **REST-design:** URL'er, metoder og statuskoder ud fra et konkret endpoint. Hvordan afspejler API'et domænemodellen?
7. **API-kontrakten:** Hvem er "kunderne" (Tableau, en fremtidig butiksapp)? Hvordan sikres det, at kontrakt og kode stemmer overens?
8. **Docker Compose:** Hvad sker der ved `docker compose up`? Opstartsrækkefølge? Hvad sker der med data ved nedlukning?
9. **Live data:** Hvordan sikrer collectoren løbende data, og hvad sker der, når Salling er nede?
10. **Ejerskab:** Én beslutning, AI'en foreslog, som I ændrede eller beholdt. Den største svaghed i produktion?
