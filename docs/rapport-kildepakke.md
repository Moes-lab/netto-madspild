# Kildepakke til rapporten: Madspilds-radaren

Samlet 2026-12-01. Hver fil står i sin helhed under sin sti.


==================================================================
## FIL: context/teacher/Eksamensopgave.md
==================================================================

# Eksamensopgave, 3. semester ITAR E26

> Markdown-udgave af `Eksamensopgave.pdf` (udleveret 23/11-2026). Teksten er overført uændret. Kun opsætningen er lavet om til Markdown.

I skal finde en organisation, der har et problem, som I kan løse med de værktøjer og metoder, I har lært på 3. semester. Organisationen kan være stor eller lille, og den kan være offentlig, privat eller en forening. Det vigtigste er, at I kan få adgang til de informationer, I skal bruge hos organisationen.

## Problemet

I skal hjælpe organisationen til at udvikle sig hen mod at blive mere datadrevet og effektiv gennem digitale løsninger. Fokus er på interne processer, der kan integreres med eventuelle kundevendte systemer.

## Målgruppe

IT-løsningerne er først og fremmest til internt brug. I skal tilgodese mindst to forskellige målgrupper i jeres løsning, f.eks. ledelsen og medarbejderne eller 2 forskellige grupper af medarbejdere.

## Rapport

Omfang er maksimalt 30 normalsider (2400 anslag) ekskl. forside, indholdsfortegnelse, litteraturliste, referencer og bilag.

### Rapporten skal indeholde

- **Forside** med titel, navn og fødselsdato, holdbetegnelse og dato, link til GitHub repository
- **Indledning**
- **Problemformulering**
- **Metodeafsnit**
  I metodeafsnittet beskriver I kort de metoder, I har anvendt i jeres analyse og udarbejdelse af løsning. I skal redegøre for valg af metode, og hvad I forventer at få ud af at anvende den. I skal desuden redegøre for sammenhængen med andre metoder, I bruger. Metodeafsnittet er en slags mini-udgave af rapporten og redegør for den røde tråd mellem afsnittene. Det er også her, I redegør for jeres anvendelse af AI som værktøj til rapportskrivning og udarbejdelse af modeller og analyser (hvis I har brugt det).
- **Hovedafsnit**
  Hovedafsnittet skal dokumentere, hvordan I har arbejdet med kravene fra de forskellige fag. Husk at redegøre, analysere, vurdere og anvise løsninger i de enkelte afsnit. Husk også delkonklusioner og den røde tråd mellem fagområderne.
  Husk at indsætte modeller, eksempler og illustrationer i rapporten, hvor det er væsentligt for et godt læseflow og forståelsen. Modeller, der ikke er centrale, kan lægges i bilag. Alle illustrationer nummereres fortløbende og forsynes med billedtekst.
  Når I anvender teori, metode eller modeller, skal I referere til relevant litteratur eller andre kilder som f.eks. artikler eller hjemmesider. Se mere under "litteraturliste".
  **Vigtigt:** Se krav til projektet under "Krav til de enkelte fagområder".
- **Konklusion**
- **Litteraturliste**
  Litteraturlisten indeholder alle kilder, der er refereres til i opgaven. Alle kilder i opgaven refereres efter Havard referencestandard. Dette betyder, at henvisninger i rapporten laves i parentesform og ikke i form af fodnoter.
- **Bilag** (f.eks. jeres løsninger). Skriftlige bilag skal afleveres som en del af rapporten i PDF-format og nummereres fortløbende, evt. i en separat mappe i Wiseflow. Det er ikke tilladt at linke til f.eks. Google Docs. I kan tage et screenshot af større modeller og linke til en originalplacering, f.eks. i Figma eller Tableau. Husk at gøre eksterne systemer umiddelbart tilgængelige for bedømmere.

---

## Krav til de enkelte fagområder

### Forretningsdesign og analytics

I skal inddrage teori, metode eller modeller fra mindst to ud af tre af de emneområder, vi har beskæftiget os med i faget. I skal begrunde jeres valg i metodeafsnittet i starten af rapporten.

Emneområder, Forretningsdesign og analytics:

1. Forretningsudvikling og innovation
2. Forretningsprocesser og optimering
3. Forretningsanalyse

Eksempler på, hvordan I kan inddrage de overordnede emner:

- Kortlæg virksomhedens nuværende forretningsmodel og udarbejd et forslag til en fremtidig forretningsmodel på baggrund af en grundig analyse, hvor I inddrager SWOT/TOWS og omverdensanalyse. (Emneområde 1)
- Kortlæg de nuværende forretningsprocesser vha. SIPOC og BPMN og udarbejd løsningsforslag til fremtidige IT-understøttede processer under hensyntagen til digital modenhed og capabilities. Jeres løsningsforslag skal bygge på en analyse, f.eks. af waste. (Emneområde 2)
- Udarbejd et dashboard i Tableau, der understøtter afdelinger i organisationen i at blive mere datadrevne. Redegør for jeres valg af data og opstil en løsningsmodel for, hvordan data kunne hentes ind i systemet. Udarbejd også et dashboard, der giver jeres målgruppe et hurtigt overblik over de vigtigste data. (Emneområde 3)

Husk den røde tråd mellem dette fagområde og de andre fagområder.

Materiale tilgængeligt på Itslearning: Oversigt over metoder og teorier på faget (se også [Forretningsdesign og analytics](Forretningsdesign%20og%20analytics.md)).

### Systemudvikling

I skal udarbejde en brugerrejse for brugerne i den organisation, som I arbejder med. Find en primær problemstilling og kortlæg touchpoints. Analyser "pains" og kom med forbedringsmuligheder. I kan bruge hjemmesider, interviews og andre dataindsamlingsmetoder til underbygge jeres analyse og forslag.

I skal bruge Github spec kit (<https://github.com/github/spec-kit>) til at udvikle jeres applikation til "Softwarearkitektur" og "IT-infrastruktur". Gennemgør constitution, specify, plan, tasks, implement og converge med brug af AI. Husk at opdatere ændringer på alle niveauerne, hvis I ændrer krav, kode eller andet relevant.

Aflever brugerrejsen, som en del af rapporten (evt. figurer i bilag). Github spec kit filerne skal afleveres sammen med koden, fra de andre fag, på github.

### Softwarearkitektur og IT-infrastruktur

I skal udvikle en applikation der løser det problem den virksomhed/organisation I har valgt at samarbejde med har.

I skal lave en analyse af virksomhedens nuværende arkitektur (afgrænset til de dele i kommer i berøring med). Her skal I have specielt fokus på virksomhedens nuværende arkitekturbeslutninger (decisions), grænseflader (boundaries) og konventioner (conventions).

Som udgangspunkt forventes det at i opbygger jeres applikation ud fra en 3 lags arkitektur. Det forventes også at I arbejder med grænseflader mellem jeres systemer og eventuelt virksomhedens nuværende systemer, i form af REST API'er. De brugte API'er skal være dokumenteret.

Dog er det tilladt at jeres applikation følger en anden arkitektur, og har andre grænseflader, også andre end det vi har arbejdet med i dette semester. I skal i givet fald begrunde hvorfor I har valgt en anden tilgang.

Da det er en relativ nem opgave at udvikle en prototype, forventes det at jeres applikation er klar til produktion. Altså at den er klar til at brugerne kan tage den i brug uden at de oplever gener, fejl ved produktet, eller har sikkerhedshuller. I skal kunne dokumentere at dette er tilfældet.

Hvis jeres applikation gør brug af en database, skal jeres valg type være begrundet.

De prompts i bruger igennem projektets udvikling er vigtige for at vi forstår hvad jeres intention har været. I skal derfor inkludere et beskrivende udvalg af de væsentligste prompts i rapporten.

Jeres kildekode skal ligge på GitHub og jeres applikation skal kunne bygges og køres ved hjælp af Docker og Docker Compose.

Se også [Fokusområder til eksamensprojektet](Fokusområder%20til%20eksamensprojektet.md).

---

## Plan

I kan inde i planer på itslearning se, hvem der er tilgængelige på hvilke dage i projektet. Obligatorisk gruppevejledning vil fremgå af planerne.

## Aflevering

I skal aflevere i Wiseflow d. 16/12 kl. 12.

Rapport på max. 30 sider + bilag.


==================================================================
## FIL: context/teacher/Fokusområder til eksamensprojektet.md
==================================================================

# Fokusområder til eksamensprojektet (Softwarearkitektur og IT-infrastruktur)

> Markdown-udgave af `Fokusområder til eksamensprojektet.pdf`. Teksten er overført uændret, bortset fra at underviserens navn er erstattet med en rolle.

Her er 10 fokusområder, som I løbende kan arbejde med, mens I laver eksamensprojektet. Brug dem som tjekliste i projektperioden, når I skriver rapporten, og når I forbereder jer til den mundtlige eksamen.

Til eksamen kan I bruge dem som afsæt for, hvad I vil fortælle. I kan også blive spurgt om dem af mig (underviseren).

De er ordnet, så de går fra virksomhedens nuværende arkitektur og helheden i jeres løsning, ned i de enkelte dele og så tilbage til sammenhængen.

1. **Virksomhedens nuværende arkitektur:** Hvilke arkitekturbeslutninger (decisions), grænseflader (boundaries) og konventioner (conventions) har virksomheden i dag, i de dele af deres systemer I kommer i berøring med? Hvordan har I fundet ud af det (interviews, dokumentation, kode, jeres agent), og hvordan har I tjekket, at det passer? Hvilke af deres beslutninger har I været nødt til at rette jer efter?

2. **Kvalitetsattributter og "klar til produktion":** Hvad er vigtigst for organisationen og jeres brugere: at systemet er hurtigt, sikkert, altid kører, eller let at ændre? Vælg de to-tre vigtigste, og forklar, hvad I har valgt fra. Giv et konkret eksempel, der kan måles, fx "en medarbejder kan finde en booking på under 2 sekunder". Løsningen skal være klar til produktion: Hvordan viser I, at brugerne kan tage den i brug uden fejl eller sikkerhedshuller?

3. **Arkitekturdiagrammet og et request:** Gennemgå jeres arkitekturdiagram. Hvilke komponenter består systemet af, både jeres egne og virksomhedens, og hvordan kommunikerer de? Følg derefter én typisk handling fra en af jeres målgrupper trin for trin, fra klikket i browseren til data er gemt, og svaret er tilbage hos brugeren.

4. **Valg af arkitektur:** Har I bygget en 3-lags arkitektur eller noget andet? Hvilket ansvar har hvert lag, hvor i koden går grænserne, og overholder I reglen om, at afhængigheder kun peger nedad? Hvis I har valgt en anden arkitektur, hvad er begrundelsen, og hvad har I vundet og tabt ved det valg?

5. **Integration med virksomhedens systemer:** Hvor går grænsen mellem jeres system og virksomhedens eksisterende systemer? Hvordan udveksler I data med dem (REST API, filer, database, andet), og hvem ejer hvilke data? Hvis virksomheden skifter et af deres systemer ud, hvilke dele af jeres løsning skulle så ændres, og hvilke ville være uberørte?

6. **REST-design og API-kontrakten:** Forklar jeres valg af ressourcer, URL-struktur, HTTP-metoder og statuskoder ud fra et konkret endpoint. Hvem er "kunderne" til jeres API, og hvordan er det dokumenteret (fx OpenAPI og Swagger UI)? Hvordan sikrer I, at dokumentationen og den faktiske implementering stemmer overens, og hvordan vil I håndtere en ændring, der er breaking for en klient (versionering)?

7. **Data og valg af database:** Hvilken type database har I valgt (relationel, dokument, vektor, andet), og hvorfor passer den til jeres data og jeres brug af dem? Hvad er jeres source of truth, hvis data ligger flere steder? Hvad sker der med data, når containerne lukkes ned, og hvordan ville I tage backup eller gendanne dem?

8. **Infrastruktur, Docker og netværk:** Hvilke containere består systemet af, og hvad sker der, når man kører `docker compose up`? Hvordan finder containerne hinanden, hvilke porte er åbne udadtil, og hvordan håndterer I opstartsrækkefølge? Netværket er upålideligt: Hvad oplever brugeren, hvis databasen eller et af virksomhedens systemer ikke svarer? Og hvor skal løsningen køre i drift, on-prem eller i skyen, og hvorfor?

9. **Sikkerhed og secrets:** Hvor ligger jeres secrets (passwords, API-nøgler, tokens), og hvem kan læse dem, både i koden, i git-historikken og i compose-filen? Hvordan skelner I mellem autentificering og autorisation (`401` vs. `403`), og har jeres to målgrupper forskellige rettigheder? Hvad gør I, hvis en secret bliver lækket?

10. **AI, prompts og ejerskab:** Hvordan hænger jeres spec-kit-filer (constitution, spec, plan, tasks) sammen med de arkitekturbeslutninger, I har truffet? Udvælg de prompts, der bedst viser jeres intention, og forklar hvorfor netop de er med i rapporten. Udpeg en arkitekturbeslutning, som AI'en foreslog, og som I enten ændrede eller valgte at beholde: Hvad var begrundelsen, hvordan tjekkede I, at agenten havde ret, og hvad er den største svaghed i jeres arkitektur i dag?


==================================================================
## FIL: docs/projekt/rapport-skabelon.md
==================================================================

# Madspilds-radaren: datadrevet nedmærkning i Netto

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Sådan bruger du skabelonen**
> Hvert afsnit svarer til et **Netto-skridt** i programmet (står i parentes). Slet hjælpelinjerne (`> …`), når du har skrevet. Skriv **"Netto-skridt X klar"** i chatten og indsæt teksten. Så får du feedback som fra en censor.
> Mål: ca. 25–30 normalsider (1 normalside = 2.400 tegn).

## Indhold
1. Indledning · 2. Forretningsanalyse · 3. Procesanalyse · 4. Krav · 5. Arkitektur · 6. Infrastruktur · 7. Udvikling og test · 8. Data · 9. Diskussion og konklusion · Kilder · Bilag

---

# 1. Indledning *(skridt 4)*
## 1.1 Case
> Kort om Netto, Salling Group og madspildsmålet. Brug tal fra casemappen med kildehenvisning [x].

## 1.2 Problemformulering
> Hovedspørgsmål + 5 underspørgsmål (se projektbeskrivelsen).

## 1.3 Afgrænsning
> Fx: ingen betaling, ingen kundeapp, kun Danmark, kun de offentlige API-data.

## 1.4 Metode
> Hvilke data (API, offentlige kilder, observation, interview) og hvilke modeller (BMC, BPMN, Lean, Spec Kit …)? Hvorfor?

---

# 2. Forretningsanalyse
## 2.1 Business Model Canvas, AS-IS *(skridt 4)*

| Nøglepartnere | Nøgleaktiviteter | Værditilbud | Kunderelationer | Kundesegmenter |
|---|---|---|---|---|
| | | | | |
| | **Nøgleressourcer** | | **Kanaler** | |
| | | | | |

| Omkostningsstruktur | Indtægtsstrømme |
|---|---|
| | |

> Analyse (5–10 linjer): Hvor påvirker madspild forretningsmodellen?

## 2.2 Omverdensanalyse (PESTEL) *(skridt 5a)*

| | Faktor | Betydning for Netto |
|---|---|---|
| P | | |
| Ø | | |
| S | | |
| T | | |
| E | | |
| L | | |

## 2.3 SWOT og TOWS *(skridt 5a)*

| Styrker | Svagheder |
|---|---|
| | |
| **Muligheder** | **Trusler** |
| | |

| TOWS | Strategi |
|---|---|
| SO | |
| WO | |
| ST | |
| WT | |

## 2.4 Value Proposition Canvas *(skridt 5b)*
**Butikschef/medarbejder**

| Jobs | Pains | Gains |
|---|---|---|
| | | |

| Products & services | Pain relievers | Gain creators |
|---|---|---|
| | | |

**Kunde**
> Samme tabeller.

> Fit-vurdering (3–5 linjer).

---

# 3. Procesanalyse
## 3.1 BPMN AS-IS: nedmærkning i en Netto-butik *(skridt 6a)*
> *(indsæt billede: bpmn-as-is.png)* + beskrivelse af processen.

## 3.2 Lean-analyse *(skridt 6b)*

| Task | Værdiskabende / spild | Spildtype | Begrundelse |
|---|---|---|---|
| | | | |

## 3.3 SIPOC *(skridt 6b)*

| Suppliers | Inputs | Process | Outputs | Customers |
|---|---|---|---|---|
| | | | | |

## 3.4 Interview *(skridt 6b)*
> Hvem (anonymt, med tilladelse), hvornår, de vigtigste fund. Fuld tekst i bilag.

## 3.5 Rodårsagsanalyse (5 Whys) *(skridt 6b)*
1. Hvorfor?
2. Hvorfor?
3. Hvorfor?
4. Hvorfor?
5. Hvorfor?
> **Rodårsag:**

## 3.6 Capabilities og gap-analyse *(skridt 7a)*

| Capability | AS-IS (1–5) | TO-BE | Gap | Løsning |
|---|---|---|---|---|
| | | | | |

## 3.7 BPMN TO-BE *(skridt 7a)*
> *(indsæt billede: bpmn-to-be.png)* + hvilke spild er fjernet?

---

# 4. Krav
## 4.1 Brugerrejse *(skridt 7b)*

| Fase | Touchpoint | Handling | Pains | Gains | Fakta/antagelse |
|---|---|---|---|---|---|
| | | | | | |

## 4.2 User stories *(skridt 8a)*

| # | User story | Acceptkriterier (Givet/Når/Så) | MoSCoW |
|---|---|---|---|
| US1 | | | |
| US2 | | | |
| US3 | | | |
| US4 | | | |
| US5 | | | |
| US6 | | | |
| US7 | | | |
| US8 | | | |

**MVP:**

## 4.3 Ikke-funktionelle krav *(skridt 8a)*

| # | Krav | Målbart | Kvalitetsattribut |
|---|---|---|---|
| NFR1 | | | |
| NFR2 | | | |
| NFR3 | | | |
| NFR4 | | | |
| NFR5 | | | |

## 4.4 Domænemodel *(skridt 8b)*
```mermaid
classDiagram
    Butik "1" --> "*" Nedsaettelse : har
    Vare "1" --> "*" Nedsaettelse : nedsættes i
    Nedsaettelse "1" --> "*" Maaling : måles over tid
```
> Forklaring + antagelsen om lagerfald = salg.

---

# 5. Arkitektur
## 5.1 Kvalitetsattributter *(skridt 9)*

| Kvalitetsattribut | Hvorfor vigtig i casen | NFR |
|---|---|---|
| | | |

## 5.2 Kvalitetsattribut-scenarier *(skridt 9)*

| Del | Scenarie 1 | Scenarie 2 |
|---|---|---|
| Kilde | | |
| Stimulus | | |
| Miljø | | |
| Artefakt | | |
| Respons | | |
| Responsmål | | |

## 5.3 Trade-offs og ADR'er *(skridt 9)*
> **ADR-001:** Kontekst · Beslutning · Konsekvenser
> **ADR-002:** …

## 5.4 Komponenter og lag *(skridt 10)*
> Diagram + gennemgang af én request gennem lagene.

## 5.5 REST API og OpenAPI *(skridt 11)*

| Metode | URL | Beskrivelse | Succes | Fejl |
|---|---|---|---|---|
| | | | | |
> Uddrag af `openapi.yaml` (fuld fil i bilag) + versioneringsstrategi.

## 5.6 Dataarkitektur og sikkerhed *(skridt 13c)*
> Sandhedskilde · datakvalitet · trusler og modtræk · persondata/GDPR.

**Sikkerhedstjek 01/12 (T108).** Ingen `.env`-filer i Git (`git ls-files` viser kun `postgres-drizzle/.env.example`). `COOKIE_SECURE=0` lokalt og `1` i drift. Sessionen gælder 8 timer. Loginspærringen holder efter en genstart (HC-09, testet). Tableau forbinder nu som `dashboard_laeser` uden gemt adgangskode (B25). Detaljer i [Drift](../teknik/drift.md).

Kendte huller som risici:

| Risiko | Sandsynlighed og konsekvens | Modtræk |
|---|---|---|
| Lokalt kører alt over HTTP, så cookien kan læses, hvis porten åbnes | Lav lokalt, høj i drift | Port kun på `127.0.0.1`. I drift HTTPS i load balanceren foran `web`, og cookien får `Secure` (R15, testet) |
| Et kopieret token gælder til det udløber (højst 8 timer), selv efter log ud | Lav. Kræver adgang til en telefon eller netværket | Sæt brugeren til `aktiv = false`, som virker med det samme (K15, testet). Senere: liste over spærrede tokens |
| Standardadgangskoder til databasebrugerne og `SESSION_SECRET` bruges i drift | Middel. Giver adgang til alt | Tjekliste før drift: skift alle adgangskoder, `SESSION_SECRET` på mindst 32 tilfældige tegn |
| Testbrugere (fra 9001) er aktive i drift | Middel | Sæt `aktiv = false`, når der ikke testes |
| Backup og rådata ligger på samme computer | Middel. Mister man computeren, mister man begge | Ugentlig kopi af `data/` og backup til ekstern disk ([Drift](../teknik/drift.md)) |
| Ingen automatisk tjek af svarene mod OpenAPI-skemaet | Lav. Testene tjekker statuskoder og vigtige felter | Kontrakttest i en senere feature |
| Salget er et skøn (et fald i antal kan også være kassation) | Middel. Anbefalingerne kan være forkerte | Vises som "Skøn". Valideres med butikkens egen optælling (SC-007) |

Persondata: ingen navne nogen steder (HC-10). Brugernavne er rolle og nummer, adgangskoder kun som scrypt-hash, og loginspærringen gemmer en HMAC af brugernavnet.

---

# 6. Infrastruktur *(skridt 11)*
> Compose-diagram, `docker-compose.yml`, netværk og servicenavne, porte, volumes, `.env`.
> Drift: on-prem vs. cloud for 553 butikker. Begrund med kvalitetsattributterne.

---

# 7. Udvikling og test
## 7.1 Spec-drevet udvikling *(skridt 12)*
> Hvordan blev hvert Spec Kit-trin brugt? Hvad ændrede I efter clarify og converge? Hvordan kontrollerede I AI'ens kode?

**Metode: brugen af AI (T110).** Feature 001 er lavet med Spec Kit og to AI-agenter fra to firmaer: Claude (Opus 5.5) og Codex (GPT-6.2 Sol). Én agent skriver hvert dokument, og den anden gennemgår det med samme faste tjek-prompt (reviewer, ændrer ingen filer, svarer med strid mod docs, mangler, vage regler, teknik i spec'en og andet uklart). Prompterne står i [Spec Kit-guiden](spec-kit-guide.md).

| Trin | Prompt (formål) | Skrevet af · gennemgået af | Resultat |
|---|---|---|---|
| constitution | Principper og HC-regler for projektet ud fra docs og eksamensopgaven | Claude · Codex | v1.0.0, derefter v2.0.0 efter review |
| specify | User stories ud fra TO-BE, brugerrejse og rodårsager. "Skriv ingen teknik i spec'en. Medarbejderen godkender altid prisen, og rabatten må højst være 50 %." | Claude · Codex | Spec 001 med tre `[NEEDS CLARIFICATION]` (kød 2 dage før, rabat over 50 % i data, datoer for varer uden gul etiket). Rettet efter Codex-review runde 1 |
| clarify | Højst 5 spørgsmål om uklare krav | Claude | Svarene skrevet ind i spec'en |
| plan | Arkitektur, datamodel, kontrakter og quickstart | Claude · Codex | ADR-01–ADR-05. B15–B21 foreslået af AI'en og godkendt af gruppen (B22) |
| tasks og analyze | Opgaver pr. user story med test før kode og tjek på tværs af spec, plan og tasks | Codex · Claude | 112 opgaver i 14 faser. Analyze fandt bl.a., at Tableau forbandt som databasens ejer (B25) |
| implement | Fase for fase, test først, alle tre testpakker efter hver fase | Claude (B23) | Røde test før koden i hver fase. Resultaterne står i [Testplan](../teknik/testplan.md) |
| converge | Spec, plan og tasks mod koden. Nye fund bliver opgaver | Claude | Se nedenfor |

**Kontrol af AI'ens arbejde.** (1) Test før kode: hver ny regel fik en test, der fejlede, før koden blev skrevet. (2) Testdata i en fixtur med kendte tal, så AI'en ikke kan "bestå" mod tilfældige data (B19). (3) HC-reglerne har hver et bevis i testplanen. (4) Mennesket godkender alle beslutninger, AI'en foreslår (B22), og retter forslag, der strider mod principperne (B24). (5) AI'en må aldrig committe, ændre observerede data eller kalde Salling uden for de faste grænser.

**AI-forslag, der blev ændret eller beholdt:** service- og repository-lag fravalgt (B24), Tableau-brugeren rettet efter analyze (B25), og Claude implementerede i stedet for Codex (B23).

## 7.2 Testplan og resultater *(skridt 13b)*

| # | Testniveau | Hvad testes | Forventet | Resultat |
|---|---|---|---|---|
| T1 | Unit | | | |
| T2 | Unit | | | |
| T3 | Integration | | | |
| T4 | Integration | | | |
| T5 | Accept (US…) | | | |
| T6 | Accept (US…) | | | |

**Bevis, accepttest og målt effekt holdes adskilt (IX).** Bevis (test og særkørsler) og accepttest i headless Chrome er gennemført 30/11–01/12 ([Testplan](../teknik/testplan.md)). Målt effekt (SC-001–SC-009) er **ikke målt endnu** pr. 01/12, fordi radaren ikke er taget i brug i en butik:

| Mål | Manglende måling |
|---|---|
| SC-001 tid til datotjek | Baseline: 5 hverdage uden radaren, derefter 5 med (samme butik og ugedage) |
| SC-002 overlevering | 10 hverdage og morgenvagtens sluttid fra butikken |
| SC-003 første brug | 3 nye testpersoner med tidtagning |
| SC-004 ens anbefaling | 10 par af ens situationer i accepttesten |
| SC-005 loftet holder | Delvist: 0 forslag og 0 registreringer over 50 % pr. 01/12. Gennemgås igen før aflevering |
| SC-006 genvurdering kl. 14 | Tidtagning af en souschef med op til 20 varer |
| SC-007 udfald | Mindst 2 uger med genvurderinger. Ingen baseline findes |
| SC-008 kødpiloten | Kun hvis piloten slås til: O3 fra butikken og 2 uger før og 2 uger med |
| SC-009 feedback | Én fra Netto og 2 medarbejdere, med rolle og dato |

## 7.3 Ibrugtagning *(skridt 13b)*
> Hvordan rulles radaren ud til butikkerne?

---

# 8. Data og dashboard *(skridt 13a)*
> Screenshot af dashboardet + KPI-definitioner.
- **Deskriptiv:**
- **Diagnostisk:**
- **Prædiktiv:**
- **Præskriptiv (3 anbefalinger):**
> **Datakvalitet og begrænsninger:**

---

# 9. Diskussion og konklusion *(skridt 14)*
## 9.1 Sporbarhed

| Rodårsag | Capability | User story | Kvalitetsattribut | Komponent/endpoint | KPI |
|---|---|---|---|---|---|
| | | | | | |

## 9.2 Diskussion
> 3 begrænsninger · 2 alternative løsninger (fx dynamisk pris via elektroniske hyldeforkanter) · etik.

## 9.3 Konklusion
> Svar direkte på problemformuleringen.

---

# Kilder
> Brug nummereringen fra [Fakta og kilder](fakta-og-kilder.md).

# Bilag
- Bilag 1: Interview
- Bilag 2: Fuld `openapi.yaml`
- Bilag 3: Link til GitHub-repo
- Bilag 4: Spec Kit-filer (spec.md, plan.md, tasks.md)


==================================================================
## FIL: docs/projekt/casebeskrivelse.md
==================================================================

# Netto-projektet: Madspilds-radaren

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Du er **IT-arkitekt**. Netto (Salling Group) vil halvere sit madspild inden 2030. Butikkerne sætter allerede prisen ned på varer med kort holdbarhed, og Salling Group udstiller dem i et **offentligt API**. Men API'et viser kun **i går og i dag**. Ingen kan se, **hvad der virker**: Hvilke rabatter får varerne solgt? Hvilke kategorier kasseres alligevel? Hvornår på dagen nedmærkes der?
> Din opgave er at **analysere problemet forretningsmæssigt** og **designe og bygge en Madspilds-radar**, der indsamler de rigtige data over tid, udstiller dem i et REST API og viser indsigterne i et Tableau-dashboard.
> Projektet er bygget som **eksamen i miniformat**: alle 4 fag, én rød tråd, rigtige data.

> [!IMPORTANT]
> **Læs først**
> Status og næste skridt: [Oversigten](../README.md)
> [Kvalitetskrav](kvalitetskrav.md): de 10 regler projektet skal følge.

---

## Baggrund (fakta fra offentlige kilder)
- Netto er Danmarks første danskejede discountkæde (1981) og en del af **Salling Group**, Danmarks største detailhandelskoncern, som er 100 % ejet af Salling Fondene.
- Salling Group havde **553 Netto-butikker i Danmark** pr. 31.12.2024 og en omsætning på **83,2 mia. kr. i 2025**.
- Salling Groups madspildsprocent i Danmark er faldet fra **2,8 % (2015)** til **1,8 % (2024)**. Målet er at **halvere madspildet før 2030**.
- Netto samarbejder med **Too Good To Go** og, gennem **MadPlus**, med **FødevareBanken**.
- Salling Group har et **Anti Food Waste API**, der viser nedsatte varer pr. butik. API'et serverer kun nedsættelser, der er oprettet eller ændret **i går eller i dag**.

Alle tal og kilder: [Fakta og kilder](fakta-og-kilder.md).

---

## Problemformulering (udgangspunkt, du må gerne skærpe den)
> **Hvordan kan Netto bruge data om nedsatte varer til at gøre nedmærkningsprocessen mere effektiv og dermed bidrage til målet om at halvere madspildet inden 2030?**

1. Hvordan skaber Netto værdi i dag, og hvilken rolle spiller madspild i forretningsmodellen? *(Forretningsdesign)*
2. Hvordan foregår nedmærkningen i en Netto-butik, og hvor opstår spild? *(Forretningsdesign: BPMN, Lean)*
3. Hvilke krav skal et system opfylde for at understøtte butikschefer og medarbejdere? *(Systemudvikling)*
4. Hvilken arkitektur og infrastruktur kan levere systemet robust oven på et eksternt API? *(SWA, ITI)*
5. Hvilke indsigter viser dataene, og hvilke anbefalinger giver de? *(Tableau)*

---

## Systemkrav (faste rammer, ligesom i Hotel Kong Arthur-opgaven)
- **Collector:** En komponent, der henter data fra Salling Groups Anti Food Waste API med fast interval (fx hvert 15. minut) og gemmer **målinger over tid**.
- **Backend:** 3-lags arkitektur (presentation, application, persistence) med **REST/JSON**.
- **Kontrakt:** OpenAPI-specifikation for alle endpoints.
- **Database:** MySQL.
- **Infrastruktur:** Alt kører i **Docker-containere** og startes med `docker compose up`.
- **Sikkerhed:** API-nøglen ligger i `.env` og er **aldrig** i Git.
- **Dashboard:** Tableau med nøgletal fra jeres egne data.
- **Udvikling:** Spec-drevet med **GitHub Spec Kit**. Du skal kunne **forklare og vurdere** alt, AI'en har lavet.

## Datagrundlag
1. **Salling Group Anti Food Waste API** (rigtige live-data). Gratis nøgle på developer.sallinggroup.dev.
2. **Offentlige kilder** om Netto og Salling Group: årsrapport, pressemeddelelser, hjemmeside (se casemappen).
3. **Din egen viden** som Netto-medarbejder: observationer af processen i butikken.
4. **Interview** med en kollega eller butikschefen, **kun med tilladelse**, anonymiseret.

> [!WARNING]
> **Fortroligt materiale (vigtigt for dig som medarbejder)**
> Materiale fra Nettos/Salling Groups **interne medarbejderportal** (procedurer, interne tal, systemer) er **ikke offentligt**. Det må **ikke** bruges i en skoleopgave, som lærere og censorer læser, uden at din leder har sagt **ja skriftligt**. Det beskytter både dig og dit job.
> **Du kan sagtens få 12 uden det:** Offentlige kilder + rigtige API-data + dine egne observationer + et interview er et stærkt datagrundlag. Vil du gerne bruge noget internt, så spørg din butikschef først, og skriv i rapporten, at du har fået lov.

## Krav: Forretningsdesign og analytics
- BMC AS-IS for Netto Danmark, med fokus på madspild.
- Omverdensanalyse (PESTEL), SWOT og TOWS.
- Value Proposition Canvas for butikschef/medarbejder og for kunde.
- BPMN AS-IS for nedmærkningsprocessen + Lean-analyse (spildtyper), SIPOC og 5 Whys.
- Capability map, gap-analyse og BPMN TO-BE.
- Tableau-dashboard, der besvarer:
  - Hvor mange nedsættelser er der pr. butik og pr. dag?
  - Hvad er den gennemsnitlige rabat pr. kategori?
  - Hvor stor en andel af de nedsatte varer bliver (sandsynligvis) solgt (**sell-through**)?
  - Er der sammenhæng mellem rabat og sell-through (korrelation)?
  - Hvornår på dagen oprettes nedsættelser?
  - Find **selv** ét interessant nøgletal.

## Krav: Systemudvikling
- Nutidig og fremtidig brugerrejse.
- Mindst 8 user stories med acceptkriterier (Givet/Når/Så) og MoSCoW. Markér MVP'en.
- Mindst 5 målbare ikke-funktionelle krav.
- Domænemodel.
- Spec Kit-forløbet dokumenteret: constitution → specify → clarify → plan → tasks → implement → converge.
- Testplan og testresultater (unit, integration, accept).

## Krav: Software Arkitektur
- Mindst 4 kvalitetsattributter med begrundelse, 2 fulde scenarier og 2 trade-offs.
- Arkitekturdiagram (komponenter + lag) og mindst 2 ADR'er.
- REST API-design + OpenAPI-specifikation.
- Dataarkitektur: sandhedskilde, datakvalitet, begrænsninger.
- Sikkerhed: trusler og modtræk, hemmeligheder, ingen persondata.

## Krav: IT-Infrastruktur
- `docker-compose.yml` med db, collector og api (+ evt. healthchecks og volumes).
- Forklaring af netværk mellem containerne (servicenavne, porte).
- Driftsovervejelse: on-prem eller cloud (IaaS/PaaS/SaaS) for 553 butikker.

---

## Milepæle (følger kalenderen i studieplanen (Monster-programmet))

| # | Milepæl | Dag | Færdig når |
|---|---|---|---|
| M1 | Rigtige data hentet med curl | 2 | `data.json` indeholder nedsættelser fra 2450 |
| M2 | Database i container | 3 | Du kan lave en tabel og en række i MySQL |
| M3 | Forretningsanalyse | 4–5 | BMC, PESTEL, SWOT/TOWS og VPC er i rapporten |
| M4 | Procesanalyse | 6–7 | BPMN AS-IS/TO-BE, Lean, SIPOC, 5 Whys og gap er i rapporten |
| M5 | Krav og domæne | 7–8 | Brugerrejse, stories, NFR'er og domænemodel |
| M6 | Arkitektur | 9–11 | Kvalitetsattributter, lag, API-tabel, OpenAPI, compose-fil |
| M7 | Kørende POC | 12 | `docker compose up` → collector gemmer data → API svarer |
| M8 | Dashboard og test | 13 | 4+ grafer på egne data · testplan kørt |
| M9 | Færdig rapport | 14 | Sporbarhed, diskussion, konklusion · mundtlig øvet |

> [!TIP]
> **Start collectoren tidligt**
> Jo flere dage collectoren kører, jo bedre bliver dit dashboard. **Når POC'en kører (dag 12), så lad den køre**, også i dagene efter. Så har du en uges rigtige data til dashboardet og rapporten.

## Kan Netto blive jeres eksamenscase?

> [!NOTE]
> **Status 16/11**
> Møde fredag 20/11 med en Senior Operations Development Manager fra Netto om samarbejde. Forberedelse: [Oversigten](../README.md).
Eksamen kræver en **rigtig virksomhed**, og I skal arbejde med dens forretning, processer og systemer. Du har en fordel, fordi du kender Netto indefra. Det kræver dog, at **virksomheden er med**: Tal med din butikschef om, hvorvidt I må lave et studieprojekt med interviews i butikken. Hvis ja, har du allerede halvdelen af analysen klar. Hvis nej, er projektet her stadig perfekt eksamenstræning.

## Aflevering
Rapporten skrives i [Rapportskabelon](rapport-skabelon.md). Koden ligger i dit private GitHub-repo `netto-madspild`.


==================================================================
## FIL: docs/projekt/beslutninger.md
==================================================================

# Beslutningslog

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-29 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Her står de vigtigste valg i projektet: hvad vi besluttede, hvorfor, og hvad det betyder. En beslutning ændres ikke i stilhed. Hvis den laves om, tilføjes en ny række, der henviser til den gamle.

| Begreb | Forklaring |
|---|---|
| **Beslutningslog** | En liste over vigtige valg med begrundelse, så man senere kan se, hvorfor tingene er, som de er. |
| **ADR** (Architecture Decision Record) | Et kort notat om én arkitekturbeslutning: sammenhæng, beslutning og konsekvens. |

---

| ID | Dato | Beslutning | Begrundelse | Konsekvens |
|---|---|---|---|---|
| B1 | 16/11 | Fokus er **madspild: datotjek og nedmærkning**. Vareopfyldning og vagtplan er valgt fra | Salling Groups eget mål er at halvere madspildet. Data findes offentligt, og processen kendes indefra | Alle modeller handler om én proces |
| B2 | 10/11 | **Kun offentlige data.** Ingen interne systemer, My Netto eller medarbejderportal uden skriftlig tilladelse | Projektet må ikke afhænge af fortrolige oplysninger | Datakilden er Salling Groups Food Waste API. Salg kan ikke måles direkte |
| B3 | 10/11 | API-nøglen ligger **kun i `.env`** og sendes i `Authorization`-headeren | En nøgle i kode, Git eller URL kan læses af andre | `.env` står i `.gitignore`. Nøglen deles aldrig |
| B4 | 17/11 | **Anonymitet:** ingen personnavne, kun roller. Ingen interne tal | Souschefen gav samtykke til brug "uden navn" | Medarbejdere omtales som "medarbejdere", "souschef" osv. |
| B5 | 16/11 | BPMN tegnes i **Camunda** (fil i Git) og i **FigJam** (præsentation) | Camunda giver en standardfil. FigJam er lettere at vise og forklare | To versioner skal holdes ens. Camunda blev opdateret 17/11 |
| B6 | 17/11 | Interviewet bruger **åbne spørgsmål**, og egne gæt sammenlignes først bagefter | Ledende spørgsmål giver de svar, man selv tror på | Nogle gæt blev rettet (P2, P4, P5) |
| B7 | 17/11 | Rodårsager markeres som **hypoteser**, indtil de er bekræftet | Analysen bygger på én butik og ét interview | Hver rodårsag har en status |
| B8 | 17/11 | **Rådata gemmes uændret**, én fil pr. måling i `data/ÅÅÅÅ-MM-DD/TTMM.json`. Intet overskrives eller slettes. Fejlsvar gemmes i `data/fejl/` | API'et husker kun nuet. En samlet fil kan ødelægges ved én fejl | Mange små filer. Beregninger laves bagefter |
| B9 | 11/11 | **Data kommer ikke i Git** (`data/`, `export/`, `hent.log`) | Data er genereret og hører hjemme i en database | Repoet indeholder kun kode og dokumentation |
| B10 | 17/11 | Databasen **normaliseres** i `store`, `product` og `measurement` med `measured_at` og en UNIQUE-regel | Den første tabel havde intet tidspunkt og ville gemme dubletter | Den gamle tabel blev omdøbt til `clearance_test_dag3`, ikke slettet |
| B11 | 27/11 | **PostgreSQL med Drizzle** øves på Netto-data | Samme stak som eksamensgruppen bruger | Postgres kører på port 5434, fordi 5433 er optaget på computeren |
| B12 | 27/11 | **Tableau** er dashboardværktøjet. Først via CSV, senere direkte på databasen | Tableau er et krav i Forretningsdesign og analytics | `scripts/lav_csv.py` laver `export/maalinger.csv` |
| B13 | 27/11 | Al dokumentation samles som **Markdown i `docs/`** | Versionsstyret sammen med koden og kan læses på GitHub | Obsidian-noterne er studienoter. `docs/` er projektets kilde |
| B14 | 28/11 | **Login med to roller** (medarbejder og souschef) og eget token. GET er åben, ændringer kræver login | TO-BE har to slags brugere, og en souschef må kun ændre i sin egen butik | Adgangskoder kun som scrypt-hash. Ingen personnavne. Ikke Nettos eget login (B2) |
| B15 | 29/11 | **HC-rettelser laves i API v1** uden `/api/v2`: anbefaling over 50 % (HC-01), område som fri tekst (HC-02), ventetid fra seneste kald (HC-08) og fri tekst i kommentarer (HC-10) | En HC-regel må aldrig brydes, heller ikke i en udfasningsperiode. Kontrakten har ingen klienter uden for repoet. Versionsreglen i princip V er et casekrav (C), og eksamensopgaven stiller intet krav om versionering | Kontrakten går fra 1.0.0 til 1.1.0 med ændringslog. Alle andre ændringer er nye valgfrie felter og adresser. Senere breaking changes følger princip V (`/api/v2` og mindst 14 dages udfasning) |
| B16 | 29/11 | **Kaldlog i databasen** (`api_kald`), som collectoren skriver før og efter hvert kald (ADR-03) | HC-08 skal regnes fra seneste kald, også et fejlet, og NFR-002 skal kunne tælles | En tabel mere. Kan collectoren ikke skrive i loggen, kalder den ikke Salling i den kørsel |
| B17 | 29/11 | **Loginspærringen gemmes i databasen** (`login_forsoeg`) med brugernavnet som HMAC (ADR-04) | HC-09 skal holde efter en genstart. En spærring i hukommelsen forsvinder ved genstart | Én skrivning pr. forkert forsøg. Ingen ny service (ikke Redis) |
| B18 | 29/11 | **Skærmene læser på serveren og skriver gennem REST-API'et** (ADR-05). Ingen Server Actions | Validering og adgang ligger ét sted, og kontrakttestene dækker alle ændringer | Klient-komponenterne kalder `/api/...` med `fetch` |
| B19 | 29/11 | **Testdata i en fixtur-database** (`netto_fixtur`) i samme PostgreSQL-server med en webserver på port 3002 | Observerede data må ikke ændres (HC-05), men acceptkriterierne kræver kendte tal. Ingen mocks (VI) | Fixtur-databasen slettes og laves igen ved hver kørsel. Ingen ny service i Compose |
| B20 | 29/11 | **Collectoren er en separat service** (ADR-01). Webserveren kalder aldrig Salling. Bestillinger går gennem tabellen `indsamling` | API-nøglen ligger kun ét sted, og indsamlingen kører uafhængigt af webserveren | En bestilling starter inden for ca. 20 sekunder. Dokumenterer et valg fra prototypen |
| B21 | 29/11 | **Radarens beregninger regnes ved hver forespørgsel** (ADR-02) og gemmes ikke | Nyeste måling og regel bruges altid. Intet skal holdes i takt | Det, radaren anbefalede tidligere, gemmes ikke. Revurderes efter udløserne i princip VII. Dokumenterer et valg fra prototypen |
| B22 | 30/11 | **B15–B21 er godkendt** af projektgruppen (O4 lukket) | Rækkerne blev foreslået af AI'en under planlægningen og skulle godkendes af et menneske (IX) | Fase 2 bygges i API v1 som planlagt. ADR'erne står i [plan.md](../../specs/001-madspilds-radar/plan.md) |
| B23 | 30/11 | **Claude implementerer feature 001** i stedet for Codex. Afviger fra guidens regel "kun Codex skriver kode under implement" | Brugerens valg 30/11, da `/speckit-implement` blev startet i Claude | Stadig én agent ad gangen. Codex kan reviewe koden bagefter. Reglen i guiden gælder igen for senere features, medmindre andet besluttes |
| B24 | 01/12 | **Intet service- og repository-lag.** AI-forslaget i den første arkitekturbeskrivelse (27/11) er ændret: logikken bliver i `lib/data.ts` og `lib/radar.ts` | Princip VII tillader ikke flere lag uden en begrundelse i Complexity Tracking. To filer med SQL og regning er nemme at teste med fixturen (B19) | [Arkitektur §5](../teknik/arkitektur.md) viser forslaget som fravalgt. Revurderes, hvis en anden database eller flere klienter kommer til |
| B25 | 01/12 | **Tableau forbinder som `dashboard_laeser`**, ikke `netto`. Fundet af AI'en under `/speckit-analyze` og bevidst beholdt | Tableau må kun læse de godkendte views med en bruger, der kun kan læse dem (V, B12). `netto` ejer databasen | `tableau/*.twb` og `*.tds` er rettet. Adgangskoden skrives i Tableau og gemmes ikke i filen. Testet: `dashboard_laeser` læser de to views og får "permission denied" på `measurement` |


==================================================================
## FIL: docs/empiri/interviewguide.md
==================================================================

# Interviewguide: datotjek og nedmærkning

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Guiden blev brugt til interviewet med en souschef 17/11. Den har seks dele: indledning, processen, undtagelser, roller, problemer med 5 Whys og afslutning. Svarene står i [bilaget](interview-souschef-2026-11-17-bilag.md), og analysen står i [Interview med souschef](interview-souschef-2026-11-17.md).

| Begreb | Forklaring |
|---|---|
| **Interviewguide** | En plan for interviewet: hvad man siger, hvilke spørgsmål man stiller, og i hvilken rækkefølge. |
| **Åbent spørgsmål** | Et spørgsmål, man ikke kan svare ja eller nej til, fx "Hvad sker der så?" |
| **Ledende spørgsmål** | Et spørgsmål, der lægger svaret i munden på den anden, fx "Det tager vel lang tid, ikke?" Undgås. |
| **Samtykke** | Den interviewede siger ja til, at svarene må bruges, og på hvilken måde. |
| **Undtagelse** | Det, der sker, når noget går anderledes end normalt, fx at datoen allerede er udløbet. |
| **5 Whys** | En Lean-metode: man spørger "hvorfor?" igen og igen for at finde rodårsagen til et problem. |
| **RACI** | Hvem der udfører (Responsible), har ansvaret (Accountable), spørges (Consulted) og orienteres (Informed). |

---

## Før interviewet

Souschefen forklarer processen med sine egne ord. Jeg lytter, spørger og skriver ned. Jeg fortæller ikke mine egne gæt, før interviewet er slut.

- **Åbne spørgsmål:** Brug "Hvad sker der så?", "Hvem gør det?" og "Hvorfor?". Undgå spørgsmål, der kan besvares med ja eller nej.
- **Først det normale forløb,** derefter undtagelserne, til sidst problemerne. Det er rækkefølgen fra underviserens slides om at kortlægge en AS-IS-proces.
- **Skriv ordret.** Souschefens egne ord er bedre end mine opsummeringer.
- **Spørg igen.** Er et svar uklart, så sig: "Kan du give et eksempel?"
- **Hold problemer og løsninger adskilt.** Kommer souschefen med en idé til en løsning, så skriv den ned under del 6 og gå tilbage til processen.
- **Tid:** ca. 30 minutter. Er tiden kort, så tag del 2 og del 5.

---

## Del 1: Indledning (2 minutter)

Det her siger jeg, før vi går i gang:

> "Jeg læser IT-arkitektur og vil måske lave mit eksamensprojekt om madspild i Netto. Først vil jeg gerne forstå, hvordan datotjek og nedmærkning faktisk foregår. Der er ingen rigtige eller forkerte svar. Jeg skriver ned undervejs. Ingen navne og ingen interne tal kommer med i min rapport."

| # | Spørgsmål |
|---|---|
| 1.1 | Er det i orden, at jeg skriver ned undervejs? |
| 1.2 | Må jeg bruge dine svar i rapporten uden navn, som "souschef i en Netto-butik"? |

## Del 2: Processen fra start til slut (10 minutter)

Få souschefen til at fortælle det normale forløb, trin for trin. Spørg "Hvad sker der så?", indtil processen er slut. Tegn gerne processen som kasser og pile på et stykke papir undervejs.

| # | Spørgsmål |
|---|---|
| 2.1 | Hvornår bliver der lavet datotjek, og hvordan ved man, at det skal laves i dag? |
| 2.2 | Hvordan bliver det fordelt, hvem der tjekker hvilke varer? |
| 2.3 | Hvad er det første, man gør, når man står ved hylden? |
| 2.4 | Hvad sker der så? |
| 2.5 | Hvordan beslutter man, om en vare skal sættes ned? |
| 2.6 | Hvordan beslutter man, hvor meget den skal sættes ned? |
| 2.7 | Hvilke værktøjer bruger man undervejs? |
| 2.8 | Hvad sker der med varen, når den er sat ned? |
| 2.9 | Hvornår er man færdig, og hvordan ved man det? |
| 2.10 | Hvor lang tid tager det normalt? |

## Del 3: Når noget går anderledes (5 minutter)

Nu undtagelserne. Spørg "Hvad gør man, hvis …?"

| # | Spørgsmål |
|---|---|
| 3.1 | Hvad gør man, hvis varen allerede er sat ned? |
| 3.2 | Hvad gør man, hvis datoen allerede er udløbet? |
| 3.3 | Hvad gør man, hvis systemet ikke foreslår en pris? |
| 3.4 | Hvad sker der med en nedsat vare, der ikke bliver solgt? |
| 3.5 | Hvad sker der med de nedsatte varer i løbet af dagen og om aftenen? |
| 3.6 | Hvor ender de varer, der ikke bliver solgt? |
| 3.7 | Er der varer, der behandles på en anden måde, fx brød, kød eller grønt? |

## Del 4: Roller (3 minutter)

Spørgsmålene giver svarene til en RACI.

| # | Spørgsmål |
|---|---|
| 4.1 | Hvem laver selve datotjekket og nedmærkningen? |
| 4.2 | Hvem har ansvaret for, at det bliver gjort, og gjort rigtigt? |
| 4.3 | Hvem spørger man, hvis man er i tvivl om en pris? |
| 4.4 | Hvem får besked bagefter, fx om hvor meget der blev smidt ud? |

## Del 5: Problemer og årsager (10 minutter)

Først finder souschefen selv problemerne. Derefter spørger jeg "Hvorfor?" til de to vigtigste, indtil svaret ikke kan komme længere ned. Det er 5 Whys.

| # | Spørgsmål |
|---|---|
| 5.1 | Hvad er det sværeste eller mest tidskrævende ved datotjek og nedmærkning? |
| 5.2 | Hvor går der flest varer til spilde? |
| 5.3 | Hvad sker der tit forkert? |
| 5.4 | Hvad er konsekvensen, når det sker? |
| 5.5 | Hvordan sørger man for, at de ældste varer står forrest, når der fyldes op? |
| 5.6 | Kan man nogen steder se, hvor mange af de nedsatte varer der bliver solgt? |

Spørg, om tal findes, men skriv ingen interne tal ned. Kun det, souschefen siger med egne ord.

**5 Whys på to problemer (A og B):** Vælg de to vigtigste problemer fra 5.1–5.6. Spørg "Hvorfor sker det?" og derefter "Hvorfor?" op til fem gange.

> [!IMPORTANT]
> **Hvornår man stopper:** når svaret er "sådan er det bare", eller når det går uden for butikken. Peger svaret på en person, så spørg: "Hvad i processen gør, at det sker?"

## Del 6: Afslutning (2 minutter)

| # | Spørgsmål |
|---|---|
| 6.1 | Hvis du kunne ændre én ting ved datotjek og nedmærkning, hvad skulle det være? |
| 6.2 | Er der noget, jeg ikke har spurgt om, som jeg burde vide? |
| 6.3 | Må jeg vende tilbage, hvis jeg har flere spørgsmål? |

Skriv idéer til løsninger, som souschefen nævner undervejs, ned for sig. Sig tak, og fortæl, at du gerne viser resultatet, når det er klar.

---

## Efter interviewet

Først nu sammenlignes svarene med mine egne gæt fra 16.–17/11. Hvert gæt markeres som bekræftet, forkert eller ikke nævnt.

| Mit gæt før interviewet |
|---|
| P1: De ældste varer står ikke altid forrest, så alle varer skal tjekkes |
| P2: Der er ingen fast rabatprocent, kun en tommelfingerregel |
| P3: Datotjekket tager ca. 2–3 timer med flere medarbejdere |
| P4: Først næste dag ser man, om en nedsat vare blev solgt |
| P5: Kun brød har en ekstra kanal (Too Good To Go) |
| RC1: Opfyldningen prioriterer fart frem for FIFO, og datotjekket fanger fejlene bagefter |
| RC4: Nedmærkningen styres kun af datoen, ikke af om varen sælger |

Resultatet af sammenligningen står i [bilaget](interview-souschef-2026-11-17-bilag.md#sammenligning-med-mine-egne-gæt).

**Bagefter:**
- [x] Ret processen i FigJam-diagrammet og i AS-IS-noten
- [x] Skriv souschefens problemer og 5 Whys ind i regnearket
- [x] Tag de ubesvarede spørgsmål med til mødet med Netto fredag 20/11

> [!TIP]
> **Det lærte jeg om metoden:** To af gættene (P2 og P5) viste sig at være delvist eller helt forkerte. Havde jeg fortalt mine gæt først, havde souschefen måske bare sagt ja. Derfor kommer sammenligningen til sidst.


==================================================================
## FIL: docs/empiri/interview-souschef-2026-11-17-bilag.md
==================================================================

# Bilag: interviewnoter, souschef 17/11

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Her står alle spørgsmål og svar fra interviewet med en souschef i en Netto-butik. Svarene er skrevet ned under interviewet og gengivet så tæt på souschefens ord som muligt. Navne er fjernet. Spørgsmålene og metoden står i [interviewguiden](interviewguide.md), og analysen står i [Interview med souschef](interview-souschef-2026-11-17.md).

| | |
|---|---|
| **Dato** | 17. november 2026 |
| **Interviewet** | Souschef i en Netto-butik (anonym) |
| **Emne** | Datotjek og nedmærkning |
| **Samtykke** | Ja til noter undervejs. Ja til brug i rapporten uden navn (bekræftet efter interviewet) |
| **Markeringer** | *(afklaret bagefter)* = svar, der blev uddybet efter selve interviewet |

---

## Del 1: Indledning

| # | Spørgsmål | Svar |
|---|---|---|
| 1.1 | Er det i orden, at jeg skriver ned undervejs? | Ja. |
| 1.2 | Må jeg bruge dine svar i rapporten uden navn, som "souschef i en Netto-butik"? | Ja, bekræftet efter interviewet. |

## Del 2: Processen fra start til slut

| # | Spørgsmål | Svar |
|---|---|---|
| 2.1 | Hvornår bliver der lavet datotjek, og hvordan ved man, at det skal laves i dag? | Hver dag. Man tjekker varer med dato i dag og i morgen. |
| 2.2 | Hvordan bliver det fordelt, hvem der tjekker hvilke varer? | Det kommer an på, hvem der er på arbejde. Det er tilfældigt. |
| 2.3 | Hvad er det første, man gør, når man står ved hylden? | Man tjekker datoen. |
| 2.4 | Hvad sker der så? | Man fylder op med restvarer. |
| 2.5 | Hvordan beslutter man, om en vare skal sættes ned? | Ud fra datoen. |
| 2.6 | Hvordan beslutter man, hvor meget den skal sættes ned? | Hvis varen er tæt på udløb, sætter man den ned. Hvis den sælger dårligt, sætter man et stort vareparti ned. |
| 2.7 | Hvilke værktøjer bruger man undervejs? | PDA'en. |
| 2.8 | Hvad sker der med varen, når den er sat ned? | Den skal på hylden igen eller til Too Good To Go. |
| 2.9 | Hvornår er man færdig, og hvordan ved man det? | Når man har kigget alle varer igennem, og der ikke er flere varer. |
| 2.10 | Hvor lang tid tager det normalt? | 2–3 timer. |

## Del 3: Når noget går anderledes

| # | Spørgsmål | Svar |
|---|---|---|
| 3.1 | Hvad gør man, hvis varen allerede er sat ned? | Enten er varens dato udløbet, og så skal den smides ud. Eller også er datoen i dag, og den har gule mærker. Så sætter man den endnu længere ned. |
| 3.2 | Hvad gør man, hvis datoen allerede er udløbet? | Den smides ud. |
| 3.3 | Hvad gør man, hvis systemet ikke foreslår en pris? | Man bestemmer selv. Reglen er, at rabatten højst må være 50 %. |
| 3.4 | Hvad sker der med en nedsat vare, der ikke bliver solgt? | Hvis den ikke sælges eller doneres, skal den smides ud. |
| 3.5 | Hvad sker der med de nedsatte varer i løbet af dagen og om aftenen? | Ikke noget. Forhåbentlig bliver de solgt. |
| 3.6 | Hvor ender de varer, der ikke bliver solgt? | I skraldespanden, som madaffald. |
| 3.7 | Er der varer, der behandles på en anden måde, fx brød, kød eller grønt? | Nej. |

## Del 4: Roller

| # | Spørgsmål | Svar |
|---|---|---|
| 4.1 | Hvem laver selve datotjekket og nedmærkningen? | Tre faste medarbejdere (navne er fjernet). |
| 4.2 | Hvem har ansvaret for, at det bliver gjort, og gjort rigtigt? | De samme medarbejdere, som udfører det. |
| 4.3 | Hvem spørger man, hvis man er i tvivl om en pris? | De samme medarbejdere, som udfører det. |
| 4.4 | Hvem får besked bagefter, fx om hvor meget der blev smidt ud? | Det bliver registreret i systemet med PDA'en. |

## Del 5: Problemer og årsager

| # | Spørgsmål | Svar |
|---|---|---|
| 5.1 | Hvad er det sværeste eller mest tidskrævende ved datotjek og nedmærkning? | Det tager lang tid at kigge igennem, og der er mange varer. |
| 5.2 | Hvor går der flest varer til spilde? | Det gør der ved kød og grønt. |
| 5.3 | Hvad sker der tit forkert? | At det ikke bliver tjekket ordentligt. |
| 5.4 | Hvad er konsekvensen, når det sker? | At vi smider flere varer ud, så der bliver mere madspild. |
| 5.5 | Hvordan sørger man for, at de ældste varer står forrest, når der fyldes op? | Reglen om FIFO. |
| 5.6 | Kan man nogen steder se, hvor mange af de nedsatte varer der bliver solgt? | Nej, det kan man ikke. De ser det bare hver dag. Fx har de 10 kasser salat og skal sætte 5 kasser ned, og så kan man se det dagen efter, på dag to. *(Afklaret bagefter: salget af gul-klistrede varer kan heller ikke ses i PDA'en.)* |

### 5 Whys A: Datotjekket tager lang tid (5.1)

| Hvorfor? | Svar |
|---|---|
| A1. Hvorfor sker det? | Der er mange varer. |
| A2. Hvorfor? | Det er ikke sikkert, at folk laver FIFO rigtigt, når de fylder op. Så skal man tjekke det hele. |
| A3. Hvorfor? | Samme som A2. |
| A4. Hvorfor? | De har ikke lært det ordentligt, og dovenskab. |
| A5. Hvorfor? | Det er, fordi det ikke er den samme person, der gør det. Så er det svært at vide, hvad den anden har gjort. |

### 5 Whys B: Man reagerer først dagen efter på, om nedsatte varer bliver solgt (5.6)

| Hvorfor? | Svar |
|---|---|
| B1. Hvorfor sker det? | Man kunne godt sætte den ned igen samme dag, men det gør vi ikke. Det er vanen. |
| B2. Hvorfor? | Det er en funktion, som souschefen synes ikke giver den største mening, fordi de ser det hver dag i rutinerne. |
| B3. Hvorfor? | Hvis varen ikke bliver solgt, og man kommer tættere på udløbsdatoen, skal man sikre, at der kommer mindre madspild. |
| B4. Hvorfor? | Så bliver den smidt ud, hvis den ikke sælges. |
| B5. Hvorfor? | For at sørge for mindre madspild, og for at varer ikke når udløbsdatoen og bliver smidt ud. |

## Del 6: Afslutning

| # | Spørgsmål | Svar |
|---|---|---|
| 6.1 | Hvis du kunne ændre én ting ved datotjek og nedmærkning, hvad skulle det være? | Så skulle det være, at nedmærkningen ikke tager lang tid og sker automatisk. |
| 6.2 | Er der noget, jeg ikke har spurgt om, som jeg burde vide? | Ikke noteret. |
| 6.3 | Må jeg vende tilbage, hvis jeg har flere spørgsmål? | Ikke noteret. |

**Idéer til løsninger, som souschefen nævnte:** Nedmærkningen skal ske automatisk og ikke tage lang tid (6.1).

---

## Sammenligning med mine egne gæt

Gættene er fra 16.–17/11, før interviewet.

| Mit gæt | Resultat |
|---|---|
| P1: De ældste varer står ikke altid forrest, så alle varer skal tjekkes | **Bekræftet.** Alle varer skal kigges igennem (2.9), og FIFO bliver ikke altid lavet rigtigt (A2). |
| P2: Der er ingen fast rabatprocent, kun en tommelfingerregel | **Delvist forkert.** Der er en regel: rabatten må højst være 50 % (3.3). Foreslår systemet ingen pris, bestemmer man selv inden for reglen. |
| P3: Datotjekket tager ca. 2–3 timer med flere medarbejdere | **Bekræftet.** Det tager 2–3 timer (2.10), og der er mange varer (5.1). |
| P4: Først næste dag ser man, om en nedsat vare blev solgt | **Bekræftet.** Salget af gul-klistrede varer kan ikke ses, heller ikke i PDA'en. Man ser først dagen efter på hylden, om varen er væk (5.6). Man sætter heller ikke ned igen samme dag, fordi det er vanen (B1, B2). |
| P5: Kun brød har en ekstra kanal (Too Good To Go) | **Forkert.** *(Afklaret bagefter)* Grønt, brød og varer fra brødhuset går til Too Good To Go. |
| RC1: Opfyldningen prioriterer fart frem for FIFO, og datotjekket fanger fejlene bagefter | **Bekræftet og skarpere.** FIFO bliver ikke altid lavet ved opfyldning (A2), og det er skiftende medarbejdere, der ikke ved, hvad de andre har gjort (A5). |
| RC4: Nedmærkningen styres kun af datoen, ikke af om varen sælger | **Delvist bekræftet.** Nedmærkning sker én gang om dagen ud fra datoen. Om varen er solgt, ses kun på hylden dagen efter, ikke i et system (5.6, B1, B2). I 2.6 nævnes dog, at varer, der sælger dårligt, sættes mere ned. |

> [!NOTE]
> **Rettelse:** I det oprindelige interviewdokument stod der ved RC4, at "salget kan ses, men bruges ikke samme dag". Det er rettet her, fordi det blev afklaret, at salget af nedsatte varer ikke kan ses i systemet. Man ser kun på hylden, om varen er væk.

## Rodårsager efter interviewet

Stadig hypoteser, men nu med souschefens ord:

- **RC1 (ny version):** Opfyldning og datotjek bliver lavet af skiftende medarbejdere uden fælles oplæring og uden overlevering. Ingen kan se, hvad der allerede er tjekket, og om FIFO er overholdt. Derfor skal alt tjekkes igen.
- **RC4 (ny version):** Nedmærkning sker én gang om dagen som fast rutine ud fra datoen. Salget af nedsatte varer kan ikke ses, heller ikke i PDA'en, så man ser først dagen efter på hylden, om varen er væk.

## Nyt fra interviewet

- Mest spild sker ved kød og grønt (5.2).
- RACI: dem, der udfører datotjekket, har også selv ansvaret (4.2, 4.3). Der er ingen tydelig ansvarlig.
- Spild registreres i systemet med PDA'en (4.4).


==================================================================
## FIL: docs/analyse/as-is-analyse.md
==================================================================

# AS-IS analyse: datotjek og nedmærkning

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Sådan foregår datotjek og nedmærkning i en Netto-butik **i dag**, ud fra mine egne observationer som medarbejder. Analysen viser **10 trin**, **3 roller** og **5 problemer** (P1–P5).
> Den skal **valideres med butiksledelsen**, før den står som fakta i rapporten.

Overblik: [Oversigten](../README.md) · Diagram: [FigJam, Page 2](https://www.figma.com/board/eVVG4bzLCXEHQAdfb9Sehf/Untitled?node-id=5-103) · Rapport: [Rapportskabelon](../projekt/rapport-skabelon.md) (afsnit 3.1–3.2)

---

## Ord du skal kende

| Ord | Forklaring |
|---|---|
| **AS-IS** | Sådan som processen er i dag. |
| **TO-BE** | Sådan som processen bør være efter forbedringen. |
| **BPMN** | Et standard-tegnesprog til processer. Alle i forretning og IT kan læse det. |
| **Pool** | En aktør, fx butikken, kunden eller Salling Groups systemer. |
| **Lane** | En rolle inde i en pool, fx morgenholdet. |
| **Task** | Et trin, nogen udfører (afrundet kasse). |
| **Gateway** | En beslutning: processen deler sig (rude med X). |
| **Event** | Noget, der sker: start (tynd cirkel) eller slut (tyk cirkel). |
| **VA** | *Value adding*: værdiskabende. Kunden ville betale for det. |
| **NNVA** | *Necessary non-value adding*: nødvendigt, men skaber ikke værdi. |
| **NVA** | *Non-value adding*: spild, som bør fjernes. |
| **FIFO** | *First In, First Out*: de ældste varer skal stå forrest og sælges først. |
| **Nedmærkning** | At sætte prisen ned på en vare med kort dato (gul etiket). |
| **Nedskrivning** | At registrere en vare som spild i systemet, før den smides ud. |
| **MyStore** | Appen på PDA'en (håndscanneren), som bruges til nedmærkning og nedskrivning. |

---

## Processen trin for trin

**Start:** morgenvagten starter (dagligt eller hver 3. dag pr. område).

| ID | Trin | Hvem | Lean | ⭐ |
|---|---|---|---|---|
| PROC-01 | Fordel datotjek pr. område (kød, færdigretter, brød, pålæg, mælk, grønt) | Tilfældigt: dem, der er på arbejde (interview 17/11) | NNVA | |
| PROC-02 | Gennemgå alle varer i området, også bagerst | Morgenhold | NVA | ⭐ |
| *Beslutning* | **Hvad viser datoen?** Udløber om 1–2 dage / dato OK / udløbet | Morgenhold | | |
| *Beslutning* | **Er varen allerede nedsat?** | Morgenhold | | |
| PROC-09 | Fjern gammel gul etiket, så varen kan sættes ned igen | Morgenhold | NVA | |
| PROC-03 | Log ind i MyStore og scan varen til nedmærkning | Morgenhold | NNVA | ⭐ |
| *Beslutning* | **Foreslår systemet en pris?** | Morgenhold | | |
| PROC-04 | Vurdér rabat selv: udløber i morgen = laveste pris, overmorgen = lidt højere | Morgenhold | NVA | ⭐ |
| PROC-05 | Print gul etiket og sæt den på varen | Morgenhold | VA | ⭐ |
| PROC-06 | Fjern udløbet vare fra hylden | Morgenhold | NNVA | |
| PROC-07 | Nedskriv varen i MyStore (årsag: dato) | Morgenhold | NNVA | ⭐ |
| PROC-08 | Smid varen ud (kassation) | Morgenhold | NVA | |
| PROC-10 | Pak Too Good To Go-pose foran kunden (grønt, brød og varer fra brødhuset, ca. 1–3 poser) | Aftenhold | VA | |

**Tid:** ca. 2–3 timer med flere medarbejdere, længere alene.
**⭐** = her kan et nyt system gøre en forskel. Det er målet for TO-BE.

**Hvorfor er PROC-02 NVA og ikke NNVA?** Gennemgangen tager meget tid og er kun nødvendig, fordi FIFO ikke altid overholdes, og fordi medarbejderne ikke ved, **hvor** og **hvornår** de skal tjekke. Fjernes årsagen, forsvinder behovet.

---

## Problemerne (⚡)

| ID | Problem | Lean-spild | Hvor i processen |
|---|---|---|---|
| ⚡ P1 | FIFO overholdes ikke altid. Gamle varer kan stå bagerst, så alle varer skal tjekkes. | Søgning (motion) | PROC-02 |
| ⚡ P2 | Ingen fast procent, kun en tommelfingerregel (1 dag = størst rabat, 2 dage = mindre) og én fast regel: **rabatten må højst være 50 %**. Foreslår systemet ingen pris, vurderer medarbejderen selv, så samme vare kan stadig få forskellig pris. | Defekter | PROC-04 |
| ⚡ P3 | Datotjekket tager ca. 2–3 timer med flere medarbejdere. | Tid | Hele processen |
| ⚡ P4 | Salget af gul-klistrede varer **kan ikke ses**, heller ikke i PDA'en. Om varen blev solgt, ses først dagen efter på hylden. Så skal varen sættes ned igen eller smides ud. | Ventetid, ingen feedback, omarbejde | PROC-06 og PROC-09 |
| ⚡ P5 | Kun **grønt, brød og varer fra brødhuset** har en ekstra kanal (Too Good To Go). Andre usolgte varer, fx kød, smides ud, når datoen er udløbet. Ifølge souschefen er der mest spild ved kød og grønt. | Kassation | PROC-08 og PROC-10 |

Rodårsagerne findes med **5 Whys**. De skrives ind i regnearket og i rapporten afsnit 3.5.

---

## 5 Whys: P1 (lavet 17/11)

**Problem (P1):** FIFO overholdes ikke altid. Gamle varer kan stå bagerst, så alle varer skal tjekkes ved datotjekket.
**Det burde ske (standard):** De ældste varer står forrest, så datotjekket kun behøver at se på de forreste varer.

| # | Hvorfor? | Svar (egne observationer) |
|---|---|---|
| 1 | Hvorfor skal alle varer tjekkes, også bagerst? | Ældre varer står ikke altid forrest. |
| 2 | Hvorfor står ældre varer bagerst? | Ved opfyldning sættes nye varer foran, fordi det går hurtigere. Ikke alle kender reglen, og der er ofte lidt plads på hylden. |
| 3 | Hvorfor vælger man den hurtige måde? | Der er travlt, og det, der tæller, er at blive færdig. Den rigtige måde er besværlig (fx køl og mejeri), og det har ingen konsekvens, hvis FIFO ikke overholdes. |
| 4 | Hvorfor følger ingen op på FIFO? | **Ukendt.** Spørgsmål til souschef/butikschef eller mødet 20/11. |

> [!IMPORTANT]
> **Foreløbig rodårsag (RC1, skal valideres)**
> **Opfyldningen prioriterer at blive hurtigt færdig frem for at overholde FIFO, og der er ingen opfølgning på FIFO. I stedet fanger datotjekket fejlene bagefter.**
> Status: **hypotese**. Led 4 er ukendt.
>
> Lean-pointen: **inspektion bagefter** (datotjekket finder fejlene, når de er sket) i stedet for **kvalitet ved kilden** (fejlene undgås, når varerne sættes op). Datotjekket er et sikkerhedsnet for en fejl, der opstår ved opfyldningen.

**Tjek:** Beskriver, hvad der sker i processen, ikke et system. Giver ikke personer skylden, men peger på, hvad processen belønner. ✔

> [!TIP]
> **Valideret med souschefen (17/11)**
> Souschefens egen 5 Whys (problem A: datotjekket tager lang tid) førte til samme sted: FIFO bliver ikke altid lavet ved opfyldning, og "det er ikke den samme person, der gør det, så det er svært at vide, hvad den anden har gjort". Led 4 er dermed besvaret.
>
> **RC1 (ny version):** Opfyldning og datotjek bliver lavet af **skiftende medarbejdere uden fælles oplæring og uden overlevering**. Ingen kan se, hvad der allerede er tjekket, og om FIFO er overholdt. Derfor skal alt tjekkes igen.
> Status: **hypotese, bekræftet af én souschef**. Se [Interview med souschef (17/11)](../empiri/interview-souschef-2026-11-17.md).

---

## Rød tråd mellem rodårsagerne

| Rodårsag | Kort | Fælles tema |
|---|---|---|
| RC1 | Varerne står ikke i rækkefølge, så man skal lede | Butikken mangler **overblik over sine varer**: |
| RC4 | Man bruger ikke salget samme dag, så man venter til næste dag | **hvor** de står, og **hvordan** de sælger |
| RC5 | Kød behandles som alle andre varer, selv om det har mindst tid og ingen plan B | og **hvilke varer** der har brug for en anden regel |

---

## 5 Whys: P4 (lavet 17/11)

> [!NOTE]
> **Hvad er 5 Whys?**
> En Lean-metode til at finde den **egentlige årsag** (rodårsagen) bag et problem. Man spørger "hvorfor?" igen og igen, indtil svaret ikke kan graves dybere. Det første svar er næsten altid kun et **symptom**. Skabelonen ligger i `Forretningsdesign og analytics/Materialer/2026-09-25 - 5Whys Problem Solving.xlsx`.

**Problem (P4):** Om en nedsat vare blev solgt, ses først næste dag. Så skal den sættes ned igen (omarbejde) eller smides ud.
**Det burde ske (standard):** Butikken ved i løbet af dagen, om nedsatte varer sælger, og kan reagere i tide.

| # | Hvorfor? | Svar (egne observationer) |
|---|---|---|
| 1 | Hvorfor ses det først næste dag? | Ingen kigger på de nedsatte varer igen samme dag. |
| 2 | Hvorfor kigger ingen på dem? | Man kan ikke se, hvilke varer der er nedsat, uden at gå rundt og lede. Og det giver ikke mening at gøre noget samme dag. |
| 3 | Hvorfor giver det ikke mening at gøre noget samme dag? | Varen har stadig en dag tilbage, så man venter til næste datotjek. |
| 4 | Hvorfor venter man på næste datotjek? | Rabatten styres **kun af datoen** (udløber i morgen = størst rabat, overmorgen = mindre), ikke af om varen sælger. |
| 5 | Hvorfor styres rabatten kun af datoen? | Fordi nedmærkning handler om madspild, og madspild opstår, når datoen udløber. Processen er derfor bygget op omkring holdbarhed. **Ukendt:** om man nogen steder kan se, hvordan de nedsatte varer sælger. |

> [!IMPORTANT]
> **Foreløbig rodårsag (RC4, skal valideres)**
> **Nedmærkningen er designet ud fra holdbarhed (datoen) som eneste styring, fordi målet er at undgå spild, når datoen udløber. Salget af de nedsatte varer er ikke en del af designet, og så vidt jeg ved, kan butikken ikke se det.**
> Status: **hypotese**. Om der findes salgsdata for nedsatte varer, skal afklares på mødet fredag 20/11.
>
> Lean-pointen: processen styres af en **regel** (datoen) og ikke af det, der **faktisk sker** (om kunderne køber varen).

**Tjek: er det en rigtig rodårsag eller en løsning i forklædning?**
- Den beskriver, hvad der **mangler eller sker** i processen, ikke et system, vi vil bygge. ✔
- Den skyder ikke skylden på personer. ✔
- Den kan måles: vi kan undersøge, om salg af nedsatte varer indgår i beslutningen. ✔

> [!TIP]
> **Valideret med souschefen (17/11)**
> Salget af gul-klistrede varer **kan ikke ses**, heller ikke i PDA'en (afklaret 17/11). Man kunne godt sætte ned igen samme dag, men det gør man ikke: "det er vanen". Souschefen synes ikke, det giver den største mening, fordi de ser varerne hver dag i rutinen. Led 5 er dermed besvaret: der findes ingen salgsdata for nedsatte varer i butikken.
>
> **RC4 (ny version):** Nedmærkning sker **én gang om dagen som fast rutine ud fra datoen**. Salget af nedsatte varer kan ikke ses, heller ikke i PDA'en, så man ser først dagen efter på hylden, om varen er væk.
> Status: **hypotese, delvist bekræftet**. Se [Interview med souschef (17/11)](../empiri/interview-souschef-2026-11-17.md).

**Spørgsmål til mødet fredag:**
- I butikken kan salget af gul-klistrede varer ikke ses. Findes de tal centralt, fx om hvilken rabat der virker?
- Er det et mønster i andre butikker, at man ikke reagerer på salget samme dag?

**Sammenhæng med de andre problemer:** RC4 forklarer også P2 (rabatten følger en tommelfingerregel) og hænger sammen med P1 og P3 (man skal lede, fordi man ikke kan se, hvor varerne er). Når 5 Whys er lavet for P1–P3, ser vi, om de fører til samme rodårsag.

---

## 5 Whys: P5 (lavet 27/11)

**Problem (P5):** Kun grønt, brød og brødhuset har en ekstra kanal (Too Good To Go). Andre usolgte varer, især kød, bliver smidt ud.
**Det burde ske (standard):** Varer med kort holdbarhed og høj værdi, som kød, får en chance mere for at blive solgt, før de smides ud.

| # | Hvorfor? | Svar | Kilde |
|---|---|---|---|
| 1 | Hvorfor bliver kød smidt ud? | Nedsatte varer, der ikke sælges eller doneres, smides ud som madaffald. Kød kommer ikke med i Too Good To Go på grund af **fødevaresikkerhed** | Interview 3.4, 3.6 · Mo 27/11 |
| 2 | Hvorfor bliver kødet ikke solgt, når det er sat ned? | Kød sættes sjældent ned (4 % af de nedsatte varer, ca. 9 % når kødvarer uden kategori tælles med) og med den laveste rabat blandt fødevarerne (ca. 25 %, mod ca. 37 % for mejeri) | Egne data, 13 målinger (796 rækker), 11.–27/11 · [Målinger og fund](../data/maalinger-og-fund.md) |
| 3 | Hvorfor er der så lidt tid til at sælge det? | Kød sættes ned **dagen før** datoen. Sælges det ikke den dag, er der ingen chance mere | Mo 27/11 · interview 2.5 |
| 4 | Hvorfor får kød ikke en anden behandling end andre varer? | **Ingen varer behandles anderledes**, selv om der er mest spild ved kød og grønt | Interview 3.7, 5.2 |
| 5 | Hvorfor er processen ens for alle varer? | Nedmærkningen er bygget op omkring én fælles regel: datoen og en tommelfingerregel med højst 50 % rabat (RC4). Der er ingen regel, der tager højde for, at kød har kort holdbarhed og ingen ekstra kanal | Interview 2.5, 3.3 · hypotese |

> [!IMPORTANT]
> **Foreløbig rodårsag (RC5, skal valideres)**
> **Nedmærkning bruger samme regler for alle varegrupper. Kød har kun én dag til at blive solgt (dagen før datoen), får en lav rabat og har ingen ekstra kanal på grund af fødevaresikkerhed. Derfor bliver det smidt ud i stedet for at blive solgt.**
> Status: **hypotese**. Led 1 og 3 er bekræftet af Mo (lukkeleder). Led 5 skal bekræftes af souschef eller butikschef.
>
> Lean-pointen: **én standard for alle** passer dårligt, når varerne er forskellige. Kød har brug for en tidligere eller større rabat, fordi det ikke har en plan B.

**Sammenhæng med de andre rodårsager:** RC5 bygger på **RC4** (nedmærkning styres kun af datoen). RC4 forklarer, *hvornår* varer sættes ned, og RC5 forklarer, hvorfor kød rammes hårdest.

**Tjek: er det en rigtig rodårsag?**
- Den beskriver, hvad der sker i processen, ikke et system, vi vil bygge. ✔
- Den giver ingen personer skylden. ✔
- Den kan måles: rabat og tidspunkt for kød kan sammenlignes med andre varer i data. ✔

**Spørgsmål til næste samtale med butikken:** Er der en regel for, hvor meget kød må sættes ned? Har man prøvet at sætte kød ned to dage før?

---

## Roller (RACI) fra interviewet 17/11

| Aktivitet | R (udfører) | A (ansvarlig) | C (spørges) | I (orienteres) |
|---|---|---|---|---|
| Datotjek og nedmærkning | Medarbejderne på vagt | De samme medarbejdere | De samme medarbejdere | Systemet: spild registreres med PDA'en |

**Pointe:** R og A er de samme personer, og fordelingen er tilfældig. Der er ingen tydelig ansvarlig for, at det bliver gjort rigtigt. Det støtter RC1.

## Min idé til TO-BE (kort)

Et system, der fortæller medarbejderne **hvor og hvornår** de skal tjekke dato, og som foreslår en rabat ud fra en fast regel. Ideen rammer P1, P2, P3 og P4.

> [!IMPORTANT]
> **Først rodårsager, så løsning**
> Ideen må først stå i rapporten, når 5 Whys viser, at den rammer en **rigtig rodårsag** (regel 4 i [Kvalitetskrav](../projekt/kvalitetskrav.md)).

## Næste skridt

1. ~~5 Whys på P1 og P4~~ Lavet 17/11. P5 lavet 27/11 (RC5). Mangler kun P2 og P3, som sandsynligvis forklares af RC4 og RC1.
2. ~~RACI~~ Lavet ud fra interviewet 17/11 (se ovenfor).
3. SIPOC.
4. Capabilities, gap-analyse og BPMN TO-BE.


==================================================================
## FIL: docs/analyse/problemer-og-rodaarsager.md
==================================================================

# Problemer og rodårsager

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Datotjek og nedmærkning har fem problemer (P1–P5). De kan føres tilbage til tre rodårsager: skiftende medarbejdere uden overlevering (RC1), en fast daglig rutine ud fra datoen uden salgsdata (RC4) og ens regler for alle varegrupper (RC5). Denne side er overblikket. Selve 5 Whys-analyserne står i [AS-IS-analysen](as-is-analyse.md).

| Begreb | Forklaring |
|---|---|
| **Problem (P)** | Noget, der går galt eller tager unødig tid i processen, fx at alle varer skal tjekkes. Markeres med ⚡ i diagrammet. |
| **Rodårsag (RC)** | Den egentlige årsag bag et eller flere problemer. RC står for *root cause*. Fjernes rodårsagen, forsvinder problemet. |
| **Hypotese** | En forklaring, vi tror på, men som ikke er bevist endnu. |
| **Validering** | At få en forklaring bekræftet af en anden kilde, fx et interview, en observation eller data. |
| **Lean-spild** | Aktiviteter, der ikke skaber værdi for kunden, fx søgning, ventetid, fejl og kassation. |
| **Kassation** | At en vare bliver smidt ud. |

---

## Problemerne

| ID | Problem | Lean-spild | Procestrin i BPMN | Kilde | Status |
|---|---|---|---|---|---|
| ⚡ P1 | FIFO overholdes ikke altid. Gamle varer kan stå bagerst, så **alle varer skal tjekkes**, også bagerst | Søgning (unødig bevægelse) | PROC-02 | Egen observation · interview 2.9 og 5 Whys A | Bekræftet af souschef |
| ⚡ P2 | Ingen fast rabatprocent, kun en tommelfingerregel og én regel: **rabatten må højst være 50 %**. Foreslår systemet ingen pris, vurderer medarbejderen selv | Defekter (samme vare kan få forskellig pris) | PROC-04 | Interview 2.6 og 3.3 | Delvist rettet: der *er* en regel (højst 50 %) |
| ⚡ P3 | Datotjekket tager **2–3 timer** med flere medarbejdere | Tid | Hele processen | Interview 2.10 og 5.1 | Bekræftet af souschef |
| ⚡ P4 | **Salget af gul-klistrede varer kan ikke ses**, heller ikke i PDA'en. Om varen blev solgt, ses først dagen efter på hylden. Så skal den sættes ned igen eller smides ud | Ventetid, ingen feedback, omarbejde | PROC-06 og PROC-09 | Interview 5.6 og 5 Whys B | Bekræftet af souschef |
| ⚡ P5 | Kun grønt, brød og varer fra brødhuset har en ekstra kanal (Too Good To Go via aftenholdet). **Andre usolgte varer, fx kød, smides ud.** Mest spild er ved kød og grønt | Kassation (overproduktion) | PROC-08 og PROC-10 | Interview 3.6 og 5.2 · afklaret efter interviewet | Bekræftet af souschef |

---

## Rodårsagerne

| ID | Rodårsag | Forklarer | Status |
|---|---|---|---|
| **RC1** | Opfyldning og datotjek bliver lavet af **skiftende medarbejdere uden fælles oplæring og uden overlevering**. Ingen kan se, hvad der allerede er tjekket, og om FIFO er overholdt. Derfor skal alt tjekkes igen. | P1 og P3 | Bekræftet med souschefens egne ord (5 Whys A). Kun én butik |
| **RC4** | Nedmærkning sker **én gang om dagen som fast rutine ud fra datoen**. Salget af nedsatte varer kan ikke ses i butikken, så man ser først dagen efter på hylden, om varen er væk. Man kunne sætte ned igen samme dag, men gør det ikke ("det er vanen"). | P4 og P2 | Bekræftet med souschefens egne ord (5 Whys B). At P2 følger af RC4, er foreslået og ikke bekræftet |
| **RC5** | Nedmærkning bruger **samme regler for alle varegrupper**. Kød har kun én dag til at blive solgt (dagen før datoen), får en lav rabat og har ingen ekstra kanal på grund af fødevaresikkerhed. Derfor bliver det smidt ud i stedet for at blive solgt. | P5 | Hypotese. Led 1 og 3 er bekræftet af Mo (lukkeleder), og data støtter led 2. Led 5 mangler |

> [!TIP]
> P2 og P3 har ingen egen rodårsag. De er følger af de andre: P3 (det tager lang tid) følger af RC1, og P2 (ingen fast procent) følger af RC4. Der er ingen RC2 og RC3 i den nuværende analyse.

### Sådan hænger det sammen

```mermaid
flowchart LR
    RC1["RC1: Skiftende medarbejdere uden overlevering"] --> P1["P1: Alle varer skal tjekkes"]
    P1 --> P3["P3: Det tager 2–3 timer"]
    RC4["RC4: Fast daglig rutine ud fra datoen, uden salgsdata"] --> P4["P4: Salget ses først dagen efter"]
    RC4 -.-> P2["P2: Kun en tommelfingerregel, højst 50 %"]
    RC4 --> RC5["RC5: Samme regler for alle varegrupper"]
    RC5 --> P5["P5: Kød smides ud"]
```

Den stiplede pil betyder, at sammenhængen er foreslået, men ikke bekræftet.

### Rød tråd

| Rodårsag | Kort | Fælles tema |
|---|---|---|
| RC1 | Varerne står ikke i rækkefølge, så man skal lede | Butikken mangler **overblik over sine varer**: |
| RC4 | Man bruger ikke salget samme dag, så man venter til næste dag | **hvor** de står, **hvordan** de sælger |
| RC5 | Kød behandles som alle andre varer, selv om det har mindst tid og ingen plan B | og **hvilke varer** der har brug for en anden regel |

---

## Hvad data siger om problemerne

Tallene kommer fra 13 målinger i tre butikker (11.–27/11). Detaljer i [Målinger og fund](../data/maalinger-og-fund.md).

| Problem | Hvad data viser | Betydning |
|---|---|---|
| P5 og RC5 | Kød er 4 % af de nedsatte varer ifølge kategorien. Tæller man kødvarer uden kategori med (fx medister og hakket kød), er det ca. 9 %. Kød får i gennemsnit ca. 25 % rabat, mod ca. 37 % for mejeri og køl. Kun 1 ud af 72 kødvarer har 50 % rabat eller mere | Støtter led 2 i RC5: kød sættes sjældent og kun lidt ned |
| P5 | Frugt og grønt findes slet ikke blandt de nedsatte varer i data | Grønt sættes måske ikke ned med gul etiket i systemet, men går direkte til Too Good To Go eller skraldespanden. Skal afklares |
| P2 | 12 % af varerne har 50 % rabat eller mere, op til 71 % | Passer ikke helt med reglen om højst 50 %. Måske kommer det fra systemets prisforslag, eller fra at en vare sættes "endnu længere ned" (interview 3.1). Skal afklares |
| P4 | API'et viser kun, hvad der er sat ned lige nu, ikke hvad der er solgt | Samme hul som i butikken: ingen kan se salget af nedsatte varer |

---

## Åbne spørgsmål til validering

| Til | Spørgsmål |
|---|---|
| RC1 | Findes der en overlevering eller en tjekliste mellem vagterne i andre butikker? |
| RC4 | Findes salgsdata for nedsatte varer centralt, selv om butikken ikke kan se dem? |
| RC5 | Er der en regel for, hvor meget kød må sættes ned? Har man prøvet at sætte kød ned to dage før datoen? |
| RC5 | Hvorfor er processen ens for alle varegrupper? |
| P2 | Hvordan kan rabatter over 50 % opstå: systemets forslag, en anden nedmærkning eller en anden regel? |
| P5 | Bliver frugt og grønt sat ned med gul etiket, eller går det uden om systemet? |


==================================================================
## FIL: docs/analyse/sipoc.md
==================================================================

# SIPOC: Datotjek og nedmærkning

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> SIPOC er et overblik over hele processen på én side: hvem der leverer, hvad der skal til, hvad der sker, hvad der kommer ud, og hvem der får glæde af det. Den sætter rammen, før man går i detaljer med BPMN. To af de seks trin er spild (NVA): **gennemgangen af alle varer** og **at smide udløbne varer ud**.

Tegnet i FigJam: [SIPOC på Page 4](https://www.figma.com/board/eVVG4bzLCXEHQAdfb9Sehf/Untitled?node-id=24-219) · Detaljer: [AS-IS-analysen](as-is-analyse.md) · Projekt: [Oversigten](../README.md)

---

## Fagbegreber

| Begreb | Forklaring |
|---|---|
| **SIPOC** | Suppliers, Inputs, Process, Outputs, Customers. Et overblik over en proces fra start til slut. |
| **Supplier** | Den, der leverer det, processen skal bruge. |
| **Input** | Det, der skal til for at starte processen: ting, data og værktøjer. |
| **Output** | Det, der kommer ud af processen. |
| **Customer** | Den, der bruger outputtet. Det kan også være nogen inde i virksomheden. |
| **VA** (Value Added) | Værdiskabende: kunden får noget, den vil betale for. |
| **NNVA** (Necessary Non-Value Added) | Nødvendigt, men kunden ser det ikke. |
| **NVA** (Non-Value Added) | Spild, der kan fjernes eller gøres mindre. |
| **Waste** | Spild i en proces, fx søgning, ventetid og kassation. |

---

## SIPOC

| S – Suppliers | I – Inputs | P – Process | O – Outputs | C – Customers |
|---|---|---|---|---|
| Salling Group: MyStore, prisforslag og regler (højst 50 % rabat) | Varer på hylder og i køl, hver med en dato | 1. Fordel datotjek pr. område **(NNVA)** | Nedsatte varer med gul etiket på hylden | Kunder i butikken |
| Lager og leverandører: varerne med dato | PDA med MyStore-appen | 2. Gennemgå alle varer, også bagerst **(NVA, søgning)** | Nedskrivning (spild) registreret i MyStore | Too Good To Go-kunder |
| Souschef / butikschef: fordeler områder og vagter | Gule etiketter og printer | 3. Sæt varer med kort dato ned **(VA)** | Kasserede varer som madaffald | Butiksledelse og Salling Group (spildtal) |
| Too Good To Go: appen og bestillingerne | Tommelfingerregel for rabat (højst 50 %) | 4. Fjern og nedskriv udløbne varer **(NNVA)** | Too Good To Go-poser (grønt, brød, brødhuset) | Samfund og miljø: mindre madspild |
| | Medarbejdere på vagt (ca. 2–3 timer) | 5. Smid udløbne varer ud **(NVA, kassation)** | Nedsatte varer synlige i Salling Food Waste API | |
| | | 6. Pak Too Good To Go-poser **(VA)** | | |

---

## Waste og rodårsager

| Spild | Trin | Rodårsag |
|---|---|---|
| **Søgning:** alle varer skal tjekkes, også bagerst | 2 | **RC1:** skiftende medarbejdere uden fælles oplæring og overlevering, så FIFO ikke overholdes |
| **Kassation:** udløbne varer smides ud, især kød | 5 | **RC5:** samme regler for alle varer. Kød har kun én dag og ingen ekstra kanal |
| **Ingen feedback:** salget af nedsatte varer kan ikke ses | 3 → næste dag | **RC4:** nedmærkning sker én gang om dagen ud fra datoen |

**Kæden i eksamensopgaven:** SIPOC → BPMN AS-IS → waste → BPMN TO-BE. SIPOC'en viser *hvor* spildet er. TO-BE skal vise, hvordan det fjernes.


==================================================================
## FIL: docs/analyse/bmc.md
==================================================================

# Business Model Canvas: Netto (AS-IS og TO-BE)

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Et Business Model Canvas (BMC) viser på én side, hvordan en virksomhed skaber, leverer og tjener penge på værdi. Alle ni felter er udfyldt for Netto i dag (AS-IS). Til sidst står TO-BE: de felter, der ændrer sig med Madspilds-radaren. Begge findes i FigJam på siden *BMC* (TO-BE i sektionen til højre). ⭐ markerer de felter, hvor madspild og projektet hænger sammen.

| Begreb | Forklaring |
|---|---|
| **Business Model Canvas (BMC)** | Et skema med ni felter, der beskriver en forretningsmodel på én side. |
| **Kundesegment** | En gruppe kunder med de samme behov. |
| **Værdiforslag** | Hvorfor kunderne vælger virksomheden: det behov, den dækker, eller det problem, den løser. |
| **Kanal** | Hvordan virksomheden når kunderne, fx reklame, app og butik. |
| **Kunderelation** | Den slags forhold, virksomheden har til kunderne, fx selvbetjening. |
| **Indtægtsstrøm** | Det, virksomheden tjener penge på. |
| **Nøglepartner** | Andre virksomheder, forretningen er afhængig af, fx leverandører. |
| **Nøgleaktivitet** | Det vigtigste, virksomheden skal *gøre* for at levere værdien. |
| **Nøgleressource** | Det vigtigste, virksomheden skal *have*, fx butikker, medarbejdere og systemer. |
| **Omkostningsstruktur** | De største udgifter. |
| **Discount-model** | Lave priser, et begrænset sortiment og enkel drift. Lav avance pr. vare, men stort salg. |
| **Avance** | Forskellen mellem det, varen koster at købe ind, og det, den sælges for. |
| **Retail media** | At en butikskæde sælger reklameplads i sine butikker og apps til leverandørerne. |

---

## Overblik

| Felt | Kort | Status |
|---|---|---|
| Kundesegmenter (CS) | Prisbevidste, travle nærkunder, unge og madspildsbevidste | ✅ Udfyldt |
| Værdiforslag (VP) | Lave priser, tæt på og nemt, nedsatte varer ⭐, dansk og jordnær | ✅ Udfyldt |
| Kanaler (CH) | Tilbudsavis og reklamer, appen, butikkerne, Too Good To Go | ✅ Udfyldt |
| Kunderelationer (CR) | Selvbetjening, automatiseret service, loyalitet via pris og vane | ✅ Udfyldt |
| Indtægtsstrømme (R) | Varesalg, salg af nedsatte varer ⭐, retail media | ✅ Udfyldt |
| Nøglepartnere (KP) | Leverandører, Salling Group, Too Good To Go, FødevareBanken, VusionGroup | ✅ Udfyldt |
| Nøgleaktiviteter (KA) | Indkøb og logistik, butiksdrift med datotjek ⭐, prissætning, madspildsmåling | ✅ Udfyldt |
| Nøgleressourcer (KR) | Butikkerne, medarbejderne, IT-systemerne, brandet | ✅ Udfyldt |
| Omkostningsstruktur (C$) | Varekøb, løn ⭐, husleje og logistik, kassation ⭐, IT | ✅ Udfyldt |

---

## Kundesegmenter (CS)

| ID | Segment |
|---|---|
| CS1 | **Prisbevidste husstande:** familier og pensionister, der vil have lave priser i hverdagen. |
| CS2 | **Nærkunder med travlhed:** folk, der bor eller arbejder tæt på butikken og handler ofte og hurtigt. |
| CS3 | **Unge og studerende:** stramt budget, digitale, bruger app og Scan&Go. |
| CS4 | **Madspildsbevidste kunder:** jagter nedsatte varer og Too Good To Go-poser. |

## Værdiforslag (VP)

| ID | Værdiforslag | Til |
|---|---|---|
| VP1 | **Lave priser i hverdagen** plus spotvarer og tilbud | CS1, CS3 |
| VP2 | **Tæt på og nemt:** mange butikker, lange åbningstider, hurtig handel (Scan&Go) | CS2, CS3 |
| VP3 ⭐ | **Nedsatte varer med kort dato:** god mad billigt og mindre madspild | CS4 |
| VP4 | **Dansk og jordnær:** tillid til et kendt, dansk brand og venligt personale | Alle |

## Kanaler (CH)

| ID | Kanal | Fase |
|---|---|---|
| CH1 | Tilbudsavis, reklamer og sociale medier | Opmærksomhed |
| CH2 | Netto+-appen | Overvejelse og personlige tilbud |
| CH3 | Fysiske butikker: 553 i Danmark | Køb og levering |
| CH4 | Too Good To Go-appen | Køb af overskudsmad |

## Kunderelationer (CR)

| ID | Relation |
|---|---|
| CR1 | **Selvbetjening:** kunden finder selv varerne. Personalet hjælper kort på gulvet og ved kassen. |
| CR2 | **Automatiseret personlig service:** Netto+ giver personlige tilbud og digitale kvitteringer. |
| CR3 | **Loyalitet via pris og vane:** kunderne kommer igen, fordi det er billigt og tæt på. |

## Indtægtsstrømme (R)

| ID | Indtægt |
|---|---|
| R1 | **Varesalg:** lav avance pr. vare, men stor volumen. Det er kernen i en discount-model. |
| R2 ⭐ | **Salg af nedsatte varer:** en lavere pris, men bedre end 0 kr. for en vare, der ellers bliver smidt ud. |
| R3 | **Retail media:** Netto sælger reklameplads til leverandører på over 2.000 skærme i 300 butikker. |

Kilder til tallene (553 butikker, 2.000 skærme) står i [Fakta og kilder](../projekt/fakta-og-kilder.md).

---

## Nøglepartnere (KP)

| ID | Partner | Kilde |
|---|---|---|
| KP1 | **Leverandører** af friske varer (mejeri, kød, brød) | Vurdering |
| KP2 | **Salling Group:** fælles indkøb, lager, IT (MyStore) og central styring | [1] |
| KP3 | **Too Good To Go:** salg af overskudsmad | [8] |
| KP4 | **FødevareBanken via MadPlus:** henter overskudsmad | [10] |
| KP5 | **VusionGroup:** elektroniske hyldeforkanter | [14] |

## Nøgleaktiviteter (KA)

| ID | Aktivitet | Kilde |
|---|---|---|
| KA1 | **Indkøb og logistik** i stor skala | Vurdering |
| KA2 ⭐ | **Butiksdrift:** opfyldning, datotjek og nedmærkning | [AS-IS-analysen](as-is-analyse.md) |
| KA3 | **Prissætning og tilbud** (tilbudsavis, Netto+) | [12] |
| KA4 | **Måling og rapportering af madspild** | [6] |

## Nøgleressourcer (KR)

| ID | Ressource | Kilde |
|---|---|---|
| KR1 | **553 butikker** i Danmark | [2] |
| KR2 | **Medarbejdere** i butikkerne (morgenhold, aftenhold, souschef) | Egen observation |
| KR3 | **IT:** MyStore på PDA'en, Netto+, elektroniske hyldeforkanter, Food Waste API | [12] [14] [17] |
| KR4 | **Brandet:** Danmarks første discountkæde | [1] |

## Omkostningsstruktur (C$)

| ID | Omkostning | Kilde |
|---|---|---|
| C1 | **Varekøb:** den største post i en discount-model | Vurdering |
| C2 ⭐ | **Løn i butikkerne:** datotjekket tager 2–3 timer hver dag | Interview 2.10 |
| C3 | **Husleje, drift og logistik** | Vurdering |
| C4 ⭐ | **Kassation:** varer, der smides ud, er en ren udgift | Interview 3.6 |
| C5 | **IT og ombygning** (Netto 4.0, hyldeforkanter) | [5] [14] |

Felter med "vurdering" har ingen kilde. Tal for Nettos omkostninger er ikke offentlige pr. kæde, så de er ikke med.

---

## Hvor projektet rammer modellen

Projektet handler om felterne med ⭐: **VP3** (nedsatte varer giver god mad billigt og mindre spild) og **R2** (en nedsat vare, der bliver solgt, giver mere end 0 kr.).

Hvis flere nedsatte varer bliver solgt i stedet for at blive smidt ud, sker der tre ting på én gang: værdiforslaget til de madspildsbevidste kunder (CS4) bliver stærkere, indtægten fra R2 stiger, og udgiften til spild (C$) falder. Det er koblingen mellem forretningsmodellen og [problemformuleringen](../projekt/casebeskrivelse.md).

## BMC TO-BE: hvad ændrer sig med Madspilds-radaren

TO-BE bygger på den valgte strategi fra [TOWS](swot-tows.md) (SO1 + WO1 + WT2) og på [BPMN TO-BE](to-be-analyse.md). Kun de felter, der ændrer sig, er med.

| Felt | Ændring | Retning |
|---|---|---|
| KA2 | **Datadrevet nedmærkning:** daglig liste, anbefalet rabat pr. varegruppe og genvurdering kl. 14 | Ændret |
| KR5 | **Madspilds-radaren:** data om nedsatte varer over tid og skønnet salg | Ny |
| KP2 | Salling Group leverer data via det åbne **Food Waste API** | Styrket |
| VP3 ⭐ | Flere nedsatte varer bliver fundet og solgt, mindre madspild (til CS4) | Styrket |
| R2 ⭐ | Flere nedsatte varer sælges i stedet for at blive smidt ud | Op |
| C2 ⭐ | Datotjekket tager under 1 time i stedet for 2–3 timer (mål, skal måles) | Ned |
| C4 ⭐ | Mindre kassation, især af kød (sættes ned 2 dage før datoen) | Ned |
| C6 | Drift af radaren (server og vedligehold) | Ny, lille |
| CH2 | Vis nedsatte varer i Netto+-appen (TOWS WO3) | Idé, ikke i TO-BE |

> [!IMPORTANT]
> Ændringerne i R2, C2 og C4 er forventninger, ikke målte resultater. De skal måles før og efter, fx tiden for datotjekket og antal kasserede kødvarer pr. dag.

---

**Kilde:** Overført fra FigJam-boardet, siden *BMC* (27/11). Venstre side og TO-BE er lavet 27/11. Et eksempel på et bestemt lokalområde er fjernet fra CS2.


==================================================================
## FIL: docs/analyse/swot-tows.md
==================================================================

# SWOT og TOWS: Netto, nedmærkning og madspild

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> SWOT viser Nettos styrker og svagheder (indefra) og muligheder og trusler (udefra), afgrænset til nedmærkning og madspild. TOWS kobler punkterne til strategier. Den valgte strategi er en datadrevet nedmærkning, hvor medarbejderen stadig bestemmer prisen. Det er præcis det, [TO-BE](to-be-analyse.md) viser. Modellen findes også i FigJam på siden *SWOT og TOWS*.

| Begreb | Forklaring |
|---|---|
| **SWOT** | En analyse med fire felter: Strengths (styrker), Weaknesses (svagheder), Opportunities (muligheder) og Threats (trusler). |
| **Intern / ekstern** | Styrker og svagheder er inde i virksomheden. Muligheder og trusler kommer udefra. |
| **TOWS** | Bruger SWOT til at lave strategier ved at kombinere felterne: SO, ST, WO og WT. |
| **SO-strategi** | Brug en styrke til at udnytte en mulighed. |
| **ST-strategi** | Brug en styrke til at modvirke en trussel. |
| **WO-strategi** | Udnyt en mulighed til at rette en svaghed. |
| **WT-strategi** | Mindsk en svaghed, så en trussel ikke rammer så hårdt. |
| **Fakta / vurdering** | *Fakta* har en kilde. *Vurdering* er vores egen konklusion ud fra fakta. |

Kildenumre i [ ] henviser til [Fakta og kilder](../projekt/fakta-og-kilder.md). "Interview" er [interviewet med souschefen](../empiri/interview-souschef-2026-11-17-bilag.md), og "data" er [Målinger og fund](../data/maalinger-og-fund.md).

---

## SWOT

### Styrker (S)

| ID | Styrke | Belæg |
|---|---|---|
| S1 | **Stor skala og central styring:** 553 butikker i Danmark, styret centralt. En ny standard kan rulles ud i alle butikker | Fakta [1] [2] |
| S2 | **Troværdigt madspildsarbejde:** først i Danmark med at offentliggøre madspildstal (2016). Spildet er faldet fra 2,8 % til 1,8 % | Fakta [6] |
| S3 | **Kanaler til overskudsmad:** Too Good To Go (1 mio. poser i 2023) og MadPlus med FødevareBanken | Fakta [9] [10] [11] |
| S4 | **Digitale værktøjer findes allerede:** MyStore på PDA'en, Netto+-appen, elektroniske hyldeforkanter i ca. 550 butikker og et åbent Food Waste API | Fakta [12] [14] [17], egen observation |

### Svagheder (W)

| ID | Svaghed | Belæg |
|---|---|---|
| W1 | **Datotjekket tager 2–3 timer,** fordi alle varer skal tjekkes, når FIFO ikke overholdes (P1, P3) | Interview 2.10, 5.1, 5 Whys A |
| W2 | **Salget af nedsatte varer kan ikke ses** i butikken, heller ikke i PDA'en (P4) | Interview 5.6 |
| W3 | **Samme rabatregler for alle varegrupper:** tommelfingerregel og højst 50 %. Kød sættes sjældent og kun lidt ned (ca. 25 % i gennemsnit) (P2, P5) | Interview 3.3, data |
| W4 | **Uklart ansvar og ingen overlevering:** fordelingen er tilfældig, og den, der udfører, har også ansvaret (RC1) | Interview 2.2, 4.2, 5 Whys A |

### Muligheder (O)

| ID | Mulighed | Belæg |
|---|---|---|
| O1 | **Halveringsmålet for 2030** (ca. 1,4 %) og aftalen "Danmark mod Madspild" giver opbakning til nye tiltag | Fakta [6] [7] |
| O2 | **Salling har et åbent API** med data om nedsatte varer i alle butikker | Fakta [17] [18], egne målinger |
| O3 | **Elektroniske hyldeforkanter** gør det muligt at ændre priser centralt og hurtigt | Fakta [14] |
| O4 | **Kunder, der jagter nedsatte varer:** Too Good To Go vokser, og Netto+ kan sende personlige tilbud | Fakta [9] [12] |
| O5 | **"Fremtidens Netto"** rulles ud i alle danske butikker fra september 2026. Nye butikskoncepter er en god anledning til nye rutiner | Fakta [5], vurdering |

### Trusler (T)

| ID | Trussel | Belæg |
|---|---|---|
| T1 | **De sidste procentpoint er de sværeste:** de lette tiltag er gjort, og der mangler ca. 0,4 procentpoint til målet | Fakta [6], vurdering |
| T2 | **Fødevaresikkerhed:** kød kan ikke gå til Too Good To Go, så usolgt kød smides ud (RC5) | Interview 3.4, 3.6, egen erfaring |
| T3 | **Kundetillid:** fejlpriser eller priser, der skifter for tit, kan skade tilliden til et discountbrand | Vurdering (fakta [14] om centrale priser) |
| T4 | **Travlt med vækst:** købet af Rimi Baltic, 33 butikker fra Coop og ombygningen til Netto 4.0 kræver ledelsens fokus | Fakta [2] [3] [5], vurdering |

---

## TOWS

Hver strategi viser, hvilke SWOT-punkter den bygger på.

| ID | Strategi | Bygger på | I TO-BE? |
|---|---|---|---|
| **SO1** | **Datadrevet nedmærkning:** brug data fra API'et til en daglig liste og en anbefalet rabat pr. varegruppe (Madspilds-radaren) | S4 + O2 | ✅ Radaren og TO-BE-02, 05 |
| **SO2** | **Én fælles standard for genvurdering** samme dag, rullet ud centralt for at nå 2030-målet | S1 + O1 | ✅ TO-BE-10, 11 |
| **ST1** | **Brug målingerne til at finde de sidste procentpoint:** sæt ind dér, hvor spildet er størst (kød og grønt), i stedet for brede tiltag | S2 + T1 | ✅ Regel pr. varegruppe |
| **ST2** | **Undersøg, om MadPlus kan tage kød,** der fryses ned før datoen | S3 + T2 | ⬜ Skal undersøges |
| **WO1** | **Luk hullet om salget:** radaren skønner salget af nedsatte varer ud fra faldet i antal mellem to målinger | W2 + O2 | ✅ Radaren, TO-BE-10 |
| **WO2** | **Faste ansvarlige og kvittering på PDA'en,** indført sammen med ombygningen til Fremtidens Netto | W1 + W4 + O5 | ✅ TO-BE-01, 09 |
| **WO3** | **Vis nedsatte varer i Netto+-appen,** så flere kunder finder dem | W2 + O4 | ⬜ Idé til senere |
| **WT1** | **Kød sættes ned 2 dage før datoen,** inden for reglen om højst 50 % | W3 + T2 | ✅ TO-BE-05 |
| **WT2** | **Anbefaling, ikke automatik:** medarbejderen godkender prisen. Elektroniske hyldeforkanter kommer først, når anbefalingerne har vist sig at være rigtige | W3 + T3 | ✅ TO-BE-05 |
| **WT3** | **Lille og billig start:** løsningen bruger offentlige data og rører ikke Nettos systemer, så den ikke tager fokus fra vækstprojekterne | W2 + T4 | ✅ Radaren er uden for Nettos systemer |

---

## Valgt strategi

Projektet går videre med **SO1 + WO1 + WT2**: en datadrevet nedmærkning, hvor radaren laver listen og anbefalingen, og medarbejderen bestemmer. Det løser de svagheder, interviewet viste (W1–W4), med en mulighed, der allerede findes (O2), og uden at sætte kundetilliden på spil (T3).

**Rød tråd:**

```mermaid
flowchart LR
    I["Interview og data<br/>W1–W4"] --> S["SWOT"]
    K["Fakta og kilder<br/>S1–S4, O1–O5, T1–T4"] --> S
    S --> T["TOWS<br/>SO1, WO1, WT2"]
    T --> B["BPMN TO-BE<br/>Madspilds-radaren"]
    B --> A["Arkitektur og dashboard<br/>(del 7–10)"]
```

> [!TIP]
> Til eksamen: Nævn altid, hvilke SWOT-punkter en strategi bygger på (fx "SO1 bygger på S4 og O2"). Det var feedbacken på Ønskeskyen-casen.

## Begrænsninger

- Svaghederne bygger på én butik og ét interview.
- Trusler og muligheder uden kilde er markeret som vurdering.
- Konkurrenternes madspildsløsninger er ikke undersøgt endnu. Det hører til omverdensanalysen (PESTEL/BME).


==================================================================
## FIL: docs/analyse/to-be-analyse.md
==================================================================

# TO-BE: datotjek og nedmærkning med Madspilds-radaren

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> TO-BE er forslaget til, hvordan processen kan blive. Madspilds-radaren henter de offentlige data hvert 15. minut, skønner salget og laver en daglig liste. Butikken tjekker kun varerne på listen, bruger en rabat-regel pr. varegruppe, kvitterer for hvert område og sætter varer, der ikke sælger, ned igen samme dag kl. 14. Diagrammet ligger i [`docs/bpmn/TO-BE_Nedmaerkning.bpmn`](../bpmn/TO-BE_Nedmaerkning.bpmn) og åbnes i Camunda Modeler.

| Begreb | Forklaring |
|---|---|
| **TO-BE** | Den fremtidige proces: sådan skal det foregå, når forbedringerne er lavet. |
| **Service task** | En opgave, som et system laver af sig selv, uden et menneske. Tandhjul i BPMN. |
| **Timer-start** | En proces, der starter på et fast tidspunkt, fx hvert 15. minut eller kl. 14. |
| **Overlevering** | At den ene vagt giver den næste besked om, hvad der er gjort. |
| **Antagelse** | Noget, løsningen bygger på, men som ikke er bevist endnu. |

---

## Hvad er ændret fra AS-IS

| AS-IS | TO-BE | Løser |
|---|---|---|
| PROC-01: områder fordeles tilfældigt | TO-BE-01: en **fast ansvarlig pr. område** ud fra dagens liste | RC1 |
| PROC-02: alle varer gennemgås, også bagerst | TO-BE-02 og 03: **kun varerne på listen** (dato i dag og i morgen) | P1, P3 |
| PROC-04: rabatten vurderes selv | TO-BE-05: **anbefalet rabat pr. varegruppe**, stadig højst 50 % | P2, RC5 |
| Kød sættes ned dagen før datoen | Kød sættes ned **2 dage før** datoen | RC5, P5 |
| Ingen kvittering | TO-BE-09: **området kvitteres som tjekket** på PDA'en | RC1 |
| Salget ses først dagen efter på hylden | TO-BE-10 og 11: kl. 14 vises varer, **der ikke sælger**, og de sættes ned igen samme dag | RC4, P4 |
| PROC-09: fjern gammel etiket næste dag | Udgår som fast trin: genvurderingen sker samme dag | P4 |
| Ingen system | Ny pool: **Madspilds-radaren** (henter, gemmer, skønner salg, laver liste) | Souschefens ønske (6.1) |

## Deltagere i diagrammet

| Pool / lane | Rolle |
|---|---|
| Kunde og Too Good To Go | Som i AS-IS |
| Netto-butik: Aftenhold | Pakker Too Good To Go-poser (TO-BE-12) |
| Netto-butik: Souschef/butikschef | Tildeler områder om morgenen og laver genvurderingen kl. 14 |
| Netto-butik: Morgenhold | Faste ansvarlige pr. område: tjekker listen, nedmærker, kvitterer |
| Madspilds-radaren | Ny løsning: 5 service tasks, starter hvert 15. minut |
| Salling Group | MyStore registrerer nedmærkningen, og Food Waste API'et viser den |

## Opgaverne

| ID | Opgave | Lane | Lean |
|---|---|---|---|
| TO-BE-01 | Tildel en fast ansvarlig pr. område ud fra dagens liste | Souschef | NNVA |
| TO-BE-02 | Åbn dagens liste på PDA'en | Morgenhold | NNVA |
| TO-BE-03 | Tjek kun varerne på listen | Morgenhold | NNVA |
| TO-BE-04 | Scan varen i MyStore | Morgenhold | NNVA |
| TO-BE-05 | Sæt den anbefalede rabat (regel pr. varegruppe, højst 50 %) | Morgenhold | NNVA |
| TO-BE-06 | Print gul etiket og sæt den på varen | Morgenhold | VA |
| TO-BE-07 | Fjern udløbet vare og nedskriv den i MyStore | Morgenhold | NNVA |
| TO-BE-08 | Smid varen ud (kassation) | Morgenhold | NVA |
| TO-BE-09 | Kvittér området som tjekket på PDA'en | Morgenhold | NNVA |
| TO-BE-10 | Se de nedsatte varer, der ikke sælger (kl. 14) | Souschef | NNVA |
| TO-BE-11 | Sæt varen ned igen samme dag | Souschef | VA |
| TO-BE-12 | Pak Too Good To Go-pose foran kunden | Aftenhold | VA |

**Radaren:** Hent nedsatte varer fra Food Waste API → Gem målingen med tidspunkt → Skøn salget (fald i antal siden sidste måling) → Opdatér dagens liste og anbefalet rabat → Markér varer, der ikke sælger.

Sammenligning: AS-IS havde 2 VA, 4 NNVA og 4 NVA ud af 10 opgaver. TO-BE har 3 VA, 8 NNVA og 1 NVA ud af 12. Spildet (NVA) er flyttet til nødvendige trin, og den eneste NVA, der er tilbage, er kassation.

---

## Antagelser og risici

| Antagelse | Hvorfor den er usikker | Sådan tjekkes den |
|---|---|---|
| Salget kan skønnes ud fra faldet i `stock` | Et fald kan også være kassation eller flytning | Sammenlign med butikkens egen optælling et par dage |
| Butikken kan se en liste på PDA'en | PDA'en er Nettos system. Prototypen vil være et dashboard ved siden af | Spørg butikken, hvad der er realistisk |
| Kød kan sættes ned 2 dage før | Der kan være en regel, vi ikke kender (fødevaresikkerhed) | Åbent spørgsmål til butikken (RC5) |
| Under 1 time til datotjekket | Ikke målt | Mål tiden før og efter |
| Nye varer, der kommer ind i dag, er ikke på listen | API'et viser kun varer, der allerede er sat ned | Listen skal bygge på datoer, som radaren ikke har i dag. Skal afklares (se nedenfor) |

> [!WARNING]
> **Vigtigste hul:** Food Waste API'et viser kun varer, der *allerede* er sat ned. Radaren kan derfor ikke selv vide, hvilke andre varer der har dato i dag eller i morgen. I TO-BE er "dagens liste" en kombination af varerne fra radaren og butikkens egen datoliste. Hvor den datoliste skal komme fra, skal afklares med butikken. Det er et godt spørgsmål til næste samtale og til arkitekturdelen (grænseflader).

## Næste skridt

- Tegn TO-BE i FigJam med Lean-farver, så den kan stå ved siden af AS-IS.
- Brug TO-BE i BMC TO-BE (del 5) og i arkitekturen (del 9).


==================================================================
## FIL: docs/analyse/brugerrejse.md
==================================================================

# Brugerrejse: datotjek og nedmærkning

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-29 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Brugerrejsen følger **medarbejderen på morgenholdet** gennem datotjek og nedmærkning, fra vagten starter, til man næste dag ser, om varerne blev solgt. Rejsen har **7 faser** og **6 touchpoints**. De største pains er at lede efter varerne (fase 2) og at smide varer ud (fase 5). Begge kan føres tilbage til rodårsagerne RC1, RC4 og RC5. **Souschefen** er sekundær bruger og har en kortere rejse. TO-BE-rejsen viser, hvordan Madspilds-radaren ændrer hver fase.
> Diagrammet findes i FigJam på siden [*Brugerrejse*](https://www.figma.com/board/eVVG4bzLCXEHQAdfb9Sehf/Untitled?node-id=45-258).

Overblik: [AS-IS](as-is-analyse.md) · [Problemer og rodårsager](problemer-og-rodaarsager.md) · [TO-BE](to-be-analyse.md) · [Interview](../empiri/interview-souschef-2026-11-17-bilag.md) · [Databasevalg og API](../data/databasevalg-og-api.md)

---

## Ord du skal kende

| Begreb | Forklaring |
|---|---|
| **Brugerrejse** | En beskrivelse af alt, hvad en bruger gør, tænker og føler, mens hun løser en opgave, fase for fase. På engelsk *user journey* eller *customer journey*. |
| **Fase** | Et afsnit af rejsen med et eget delmål, fx "find varerne". |
| **Touchpoint** | Et sted, hvor brugeren møder processen: et menneske, et værktøj, et system eller en fysisk ting, fx PDA'en eller hylden. |
| **Pain** | Noget, der er besværligt, tager tid eller går galt for brugeren. |
| **Gain / mulighed** | En forbedring, der fjerner en pain eller gør fasen lettere. |
| **Følelseskurve** | En kurve, der viser, hvordan brugeren har det i hver fase, fra −2 (meget dårligt) til +2 (meget godt). |
| **Persona** | En beskrivelse af en typisk bruger. Her bruger vi roller i stedet for navne. |
| **Primær problemstilling** | Det ene problem, som rejsen især skal belyse. |

---

## 1. Hvem, hvad og hvorfor

| | |
|---|---|
| **Primær bruger** | Medarbejder på morgenholdet. Laver datotjek og nedmærkning ved vagtens start. Bruger PDA'en med MyStore. Er ikke altid den samme fra dag til dag (interview 2.2, A5) |
| **Sekundær bruger** | Souschefen. Fordeler arbejdet, svarer på spørgsmål og har ansvaret for, at butikken smider så lidt ud som muligt |
| **Scenarie** | En almindelig hverdagsmorgen. Varer med dato i dag og i morgen skal tjekkes, nedsættes eller smides ud (interview 2.1) |
| **Brugerens mål** | At blive færdig med datotjekket, så hylderne er i orden, og så der smides så lidt ud som muligt |
| **Primær problemstilling** | Medarbejderen **ved ikke, hvilke varer der skal tjekkes, eller hvad der allerede er tjekket**, og kan **ikke se, om de nedsatte varer sælger**. Derfor tager datotjekket 2–3 timer, og varer bliver smidt ud |
| **Datagrundlag** | Egne observationer som medarbejder · interview med en souschef 17/11 · 13 målinger fra Salling Groups Food Waste API |

> [!IMPORTANT]
> **Om følelserne:** Interviewet siger, hvad der sker, og hvad der er svært, men ikke hvordan medarbejderen har det. Følelsesscoren er derfor **vores egen vurdering** ud fra observationer og citater. Den skal valideres med medarbejdere på morgenholdet, fx med 2–3 korte interviews.

---

## 2. AS-IS: medarbejderen på morgenholdet

| | **1. Få et område** | **2. Find varerne** | **3. Beslut rabat** | **4. Mærk varen** | **5. Udløbne varer** | **6. Afslut** | **7. Resten af dagen** |
|---|---|---|---|---|---|---|---|
| **Handlinger** | Ser, hvem der er på arbejde. Får et område, fx mejeri eller kød | Går hele området igennem, også bagerst. Fylder op med restvarer | Scanner varen i MyStore. Foreslår systemet ingen pris, bestemmer medarbejderen selv | Printer gul etiket og sætter den på. Fjerner en gammel etiket, hvis varen allerede er nedsat | Nedskriver varen i MyStore og smider den ud | Stopper, når der ikke er flere varer | Intet. Ser næste morgen på hylden, om varen er væk |
| **Touchpoints** | Kolleger og souschef | Hylder og køl | PDA med MyStore | Etiketprinter, varen | PDA, skraldespand | (ingen) | Hylden næste dag |
| **Tanker** | "Hvem har tjekket i går, og hvad nåede de?" | "Der er mange varer" (5.1) | "Hvor meget skal den ned?" Reglen: højst 50 % (3.3) | "Den skal på hylden igen eller til Too Good To Go" (2.8) | "I skraldespanden, som madaffald" (3.6) | "Har jeg fået det hele?" | "Ikke noget. Forhåbentlig bliver de solgt" (3.5) |
| **Følelse** | 0 | −2 | −1 | 0 | −2 | −1 | −1 |
| **Pains** | Fordelingen er tilfældig, og der er ingen overlevering (2.2, A5) | Alle varer skal tjekkes, fordi FIFO ikke altid holdes. Det tager 2–3 timer (2.9, 2.10, A2) | Ingen fast regel ud over højst 50 %. Samme vare kan få forskellig pris (3.3) | En vare kan skulle sættes ned igen næste dag (3.1) | Mest spild ved kød og grønt. Ingen varer behandles anderledes (5.2, 3.7) | Ingen kan se, hvad der er tjekket. "Det bliver ikke tjekket ordentligt" (5.3) | Salget af nedsatte varer kan ikke ses, heller ikke i PDA'en (5.6) |
| **Problem / rodårsag** | RC1 | P1, P3 · RC1 | P2 · RC4 | P4 | P5 · RC5 | RC1 | P4 · RC4 |

**Følelseskurve (vurdering):**

```mermaid
xychart-beta
    title "Følelseskurve, medarbejder på morgenholdet (−2 til +2)"
    x-axis ["1 Område", "2 Find", "3 Rabat", "4 Mærk", "5 Udløbet", "6 Afslut", "7 Dagen"]
    y-axis "Følelse" -2 --> 2
    line [0, -2, -1, 0, -2, -1, -1]
    line [1, 1, 1, 0, -1, 1, 1]
```

Den nederste linje er AS-IS, den øverste er TO-BE (afsnit 4).

### Moments of truth

To faser afgør, om rejsen bliver god eller dårlig:

1. **Fase 2, find varerne.** Her bruges det meste af de 2–3 timer. Det er her, medarbejderen mister overblikket, og det er her, en vare kan blive overset (5.3, 5.4).
2. **Fase 5, udløbne varer.** Her bliver madspildet synligt. En vare, der ender her, er en vare, der ikke blev solgt i tide.

---

## 3. AS-IS: souschefen (sekundær bruger)

| | **A. Fordel arbejdet** | **B. Følg op** | **C. I løbet af dagen** | **D. Næste dag** |
|---|---|---|---|---|
| **Handlinger** | Fordeler områder efter, hvem der er på arbejde | Svarer på spørgsmål om priser, hvis nogen spørger | Gør ikke noget med de nedsatte varer | Ser på hylden, om de nedsatte varer er væk |
| **Touchpoints** | Holdet | Holdet, PDA | (ingen) | Hylden, PDA (spild registreres) |
| **Citat** | "Det kommer an på, hvem der er på arbejde" (2.2) | "De samme medarbejdere, som udfører det" (4.3) | "Man kunne godt sætte den ned igen samme dag, men det gør vi ikke. Det er vanen" (B1) | "Man kan se det dagen efter, på dag to" (5.6) |
| **Pains** | Ingen fast ansvarlig. R og A er de samme (4.2) | Ingen overblik over, hvad der er tjekket | Ingen data om, hvad der sælger | Reagerer for sent. Varen er tættere på datoen |
| **Rodårsag** | RC1 | RC1 | RC4 | RC4 |

Souschefens eget ønske: "at nedmærkningen ikke tager lang tid og sker automatisk" (6.1).

---

## 4. TO-BE: medarbejderen på morgenholdet med Madspilds-radaren

| | **1. Få et område** | **2. Find varerne** | **3. Beslut rabat** | **4. Mærk varen** | **5. Udløbne varer** | **6. Afslut** | **7. Resten af dagen** |
|---|---|---|---|---|---|---|---|
| **Handlinger** | Logger ind. Har et fast område | Åbner dagens liste og tjekker kun varerne på den | Ser den anbefalede rabat for varegruppen og godkender den | Som i dag | Færre varer når hertil. Kød sættes ned 2 dage før | Kvitterer for området | Souschefen genvurderer kl. 14 |
| **Nye touchpoints** | Login (rolle: medarbejder) | Dagens liste | Anbefalet rabat | (uændret) | Rabatregel for kød | Kvittering | Liste over varer, der ikke sælger |
| **Endpoint** | `POST /api/login` | `GET /api/dagens-liste` | `GET /api/anbefalinger` | – | `GET /api/rabatregler` | `POST /api/kvitteringer` | `GET /api/ikke-saelger` |
| **Følelse (forventet)** | +1 | +1 | +1 | 0 | −1 | +1 | +1 |
| **Pain, der fjernes** | Tilfældig fordeling | At lede efter varerne | At gætte rabatten | – | Kød har kun én dag | "Har jeg fået det hele?" | At vente til næste dag |
| **Løser** | RC1 | P1, P3 | P2 | – | P5, RC5 | RC1 | P4, RC4 |

Fase 4 er uændret. Det er den eneste fase, der skaber værdi direkte for kunden (VA), og den skal ikke gøres anderledes. Fase 5 bliver aldrig god: kassation er stadig spild. Men færre varer bør nå dertil.

### TO-BE: souschefen

| | **A. Fordel arbejdet** | **B. Følg op** | **C. Kl. 14** | **D. Regler** |
|---|---|---|---|---|
| **Handling** | Giver hvert område en fast ansvarlig ud fra dagens liste | Ser på dashboardet, hvilke områder er kvitteret | Ser varer, hvor antallet ikke er faldet i 3 timer, og sætter dem ned igen | Justerer rabatreglen for en varegruppe |
| **Endpoint** | `GET /api/dagens-liste` | `GET /api/kvitteringer` | `GET /api/ikke-saelger`, `POST /api/genvurderinger` | `PUT /api/rabatregler/{kategori}` |
| **Løser** | RC1 | RC1 | RC4, P4 | RC5 |

---

## 5. Touchpoints før og efter

| Touchpoint | AS-IS | TO-BE | Type |
|---|---|---|---|
| Kolleger og souschef | Mundtlig, tilfældig fordeling | Fast ansvarlig pr. område | Menneske |
| Hylder og køl | Hele området gennemgås | Kun varerne på listen | Fysisk |
| PDA med MyStore | Scan, nedmærk, nedskriv | Uændret (Nettos system) | System |
| Etiketprinter | Gul etiket | Uændret | Fysisk |
| Skraldespand | Udløbne varer | Færre varer | Fysisk |
| Hylden næste dag | Eneste måde at se salget på | Erstattes af listen kl. 14 | Fysisk |
| **Dagens liste** | – | Ny | Madspilds-radaren |
| **Anbefalet rabat** | – | Ny | Madspilds-radaren |
| **Kvittering** | – | Ny | Madspilds-radaren |
| **Varer, der ikke sælger** | – | Ny (souschef) | Madspilds-radaren |

Radaren tilføjer fire touchpoints, men de erstatter den lange gennemgang og ventetiden til næste dag. PDA'en og MyStore er uændrede: radaren skriver aldrig til Nettos systemer (B2).

---

## 6. Forbedringsmuligheder, prioriteret

| # | Mulighed | Pain | Effekt | Indsats | Status |
|---|---|---|---|---|---|
| 1 | Dagens liste: kun varer, der skal tjekkes | Fase 2 (P1, P3) | Stor: den største tidsrøver | Mellem | Bygget (`/api/dagens-liste`). Kender kun nedsatte varer |
| 2 | Genvurdering kl. 14 af varer, der ikke sælger | Fase 7 (P4) | Stor: reagerer samme dag | Lille | Bygget (`/api/ikke-saelger`, `/api/genvurderinger`) |
| 3 | Rabatregel pr. varegruppe, kød 2 dage før | Fase 3 og 5 (P2, P5) | Mellem | Lille | Bygget (`/api/anbefalinger`, `/api/rabatregler`) |
| 4 | Fast ansvarlig og kvittering pr. område | Fase 1 og 6 (RC1) | Mellem | Lille: mest en ny rutine | Bygget (`/api/kvitteringer`) |
| 5 | Listen direkte på PDA'en i MyStore | Fase 2 | Stor | Stor: kræver Nettos system | Idé. Uden for projektet |
| 6 | Nedsatte varer i Netto+-appen | Fase 7 | Ukendt | Stor | Idé (TOWS WO3) |

---

## 7. Begrænsninger og næste skridt

- **Følelserne er vurderet, ikke målt.** Næste skridt er 2–3 korte interviews med medarbejdere på morgenholdet om fase 2, 5 og 6.
- **Én butik og ét interview.** Rejsen kan se anderledes ud i andre butikker.
- **TO-BE-følelserne er forventninger.** De kan først måles, når radaren er afprøvet i en butik.
- **Dagens liste kender kun nedsatte varer** (se [TO-BE](to-be-analyse.md)). I drift skal den bruge butikkens egne datoer.

**Rød tråd:** Brugerrejsen bygger på [AS-IS](as-is-analyse.md) og [rodårsagerne](problemer-og-rodaarsager.md), bruger TO-BE-processen og viser, hvor hvert [endpoint](../data/databasevalg-og-api.md) gør en forskel for brugeren.


==================================================================
## FIL: docs/data/datakilde-salling-api.md
==================================================================

# Datakilde: Salling Group Food Waste API

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Al data i projektet kommer fra Salling Groups offentlige Food Waste API. Det viser, hvilke varer der er sat ned med gul etiket i butikkerne **lige nu**: pris før og efter, rabat og hvor mange der er tilbage. Det viser **ikke**, hvad der bliver solgt, og det husker ikke tidligere målinger. Derfor gemmer `hent.sh` hver måling som sin egen fil.

| Begreb | Forklaring |
|---|---|
| **API** | En fast måde, programmer kan hente data fra et andet system på. Man sender en forespørgsel og får et svar tilbage. |
| **Endpoint** | Den adresse i API'et, man spørger på, fx `/v1/food-waste/`. |
| **API-nøgle (token)** | En hemmelig kode, der viser API'et, hvem der spørger. Den ligger i `.env`. |
| **Header** | Ekstra oplysninger, der sendes med forespørgslen. Nøglen sendes i headeren `Authorization`. |
| **JSON** | Et tekstformat til data med felter og værdier, fx `"newPrice": 10`. |
| **Statuskode** | Et tal i svaret, der fortæller, om det gik godt. `200` betyder OK, `401` betyder, at nøglen mangler eller er forkert. |
| **EAN** | Stregkoden på en vare: 8 eller 13 cifre. |
| **UTC** | Verdenstid. Dansk tid er UTC + 1 time om vinteren og UTC + 2 timer om sommeren. |
| **Øjebliksbillede** | Data, der kun viser, hvordan det ser ud i det øjeblik, man spørger (på engelsk *snapshot*). |

---

## Sådan hentes data

| | |
|---|---|
| **Adresse** | `https://api.sallinggroup.com/v1/food-waste/?zip=2450` |
| **Metode** | `GET` (hent) |
| **Nøgle** | `Authorization: Bearer <SALLING_TOKEN>` i headeren. Nøglen læses fra `.env` |
| **Område** | Postnummer 2450 (København SV). Svaret indeholder de butikker i postnummeret, der har nedsatte varer: i vores målinger tre Netto-butikker |
| **Script** | `hent.sh`, se [Teknisk opsætning](../teknik/teknisk-opsaetning.md) |
| **Resultat** | Én fil pr. måling: `data/ÅÅÅÅ-MM-DD/TTMM.json`. Fejlsvar gemmes i `data/fejl/` |

> [!CAUTION]
> Nøglen må aldrig stå i koden, i Git, i en URL eller i en chat. Den ligger kun i `.env`, og `.env` står i `.gitignore`. Er nøglen kommet ud ved en fejl, så lav en ny i Salling Groups udviklerportal, og slet den gamle.

---

## Hvad svaret indeholder

Svaret er en liste med én post pr. butik. Hver post har to dele: butikken (`store`) og de nedsatte varer (`clearances`). Hver nedsat vare har et tilbud (`offer`) og en vare (`product`).

```text
[                               én post pr. butik
  {
    "store":      { ... },      butikken
    "clearances": [             de nedsatte varer i butikken
      {
        "offer":   { ... },     tilbuddet på den gule etiket
        "product": { ... }      selve varen
      }
    ]
  }
]
```

### `store`: butikken

| Felt | Betydning |
|---|---|
| `id` | Salling Groups eget id for butikken (36 tegn) |
| `name` | Butikkens navn, fx `Netto Vestre Teglgade` |
| `brand` | Kæden, fx `netto` |
| `address` | Adressen: `street`, `zip`, `city`, `country` og `extra` |
| `coordinates` | Butikkens placering på et kort |
| `hours` | Åbningstider |
| `type` | Teknisk felt til placeringen (værdien er `Point`) |

### `offer`: tilbuddet på den gule etiket

| Felt | Betydning | Eksempel |
|---|---|---|
| `ean` | Stregkoden på den gule etiket | |
| `originalPrice` | Pris før rabat (kr.) | `17.95` |
| `newPrice` | Pris efter rabat (kr.) | `10` |
| `discount` | Rabat i kroner | `7.95` |
| `percentDiscount` | Rabat i procent | `44.29` |
| `stock` | Hvor mange nedsatte varer der er tilbage | `8` |
| `stockUnit` | Enhed: `each` (stk.) eller `kg` | `each` |
| `startTime` | Hvornår tilbuddet startede (UTC) | `2026-11-26T07:41:36.000Z` |
| `endTime` | Hvornår tilbuddet slutter (UTC) | `2026-11-30T22:59:59.000Z` |
| `lastUpdate` | Hvornår tilbuddet sidst blev ændret (UTC) | |
| `currency` | Valuta | `DKK` |

### `product`: varen

| Felt | Betydning | Eksempel |
|---|---|---|
| `ean` | Varens egen stregkode | `5700426102818` |
| `description` | Varenavnet | `TYKMÆLK 1KG KLØVER` |
| `categories` | Kategorien på dansk (`da`) og engelsk (`en`), fra bred til smal, adskilt af `>` | `Mejeri & køl>Mejeri>Yoghurt & syrnede mælkeprodukter>A38, tykmælk & ymer` |
| `image` | Link til et billede af varen | |

> [!TIP]
> **To stregkoder:** `product.ean` er varens egen stregkode. `offer.ean` er stregkoden på den gule etiket. Den samme vare kan have flere gule etiketter på én gang, fx med forskellig dato. Derfor bruges `offer.ean` til at kende et tilbud fra et andet.

---

## Det giver API'et ikke

| Mangler | Betydning for projektet |
|---|---|
| **Salg** | Vi kan ikke se, hvor mange nedsatte varer der bliver solgt. Falder `stock` mellem to målinger, kan det være salg, men også at varen er fjernet eller smidt ud |
| **Historik** | API'et viser kun nu. Derfor gemmer vi hver måling, se [beslutning B8](../projekt/beslutninger.md) |
| **Kassation** | Varer, der bliver smidt ud uden at være sat ned, er ikke med |
| **Grunden** | Vi kan ikke se, hvorfor en vare er sat ned, fx dato eller skade |
| **Kategori for alle varer** | Nogle varer mangler kategori. De står som "Ukendt" i CSV-filen. Mange af dem er kødvarer, se [Målinger og fund](maalinger-og-fund.md) |

---

## Fra API til projektets data

| API-felt | CSV-kolonne (`export/maalinger.csv`) | Database (`measurement` m.fl.) |
|---|---|---|
| mappe og filnavn i `data/` | `measured_at`, `dato`, `ugedag`, `time` | `measurement.measured_at` |
| `store.id` | (ikke med) | `store.store_id` |
| `store.name` | `store` | `store.name` |
| `product.categories.da` | `category` (første del), `subcategory` (anden del) | `product.category` (hele stien) |
| `product.description` | `product` | `product.description` |
| `product.ean` | `product_ean` | `product.ean`, `measurement.product_ean` |
| `offer.ean` | `offer_ean` | `measurement.offer_ean` |
| `offer.originalPrice` | `original_price` | `original_price` |
| `offer.newPrice` | `new_price` | `new_price` |
| `offer.discount` | `discount_kr` | `discount` |
| `offer.percentDiscount` | `percent_discount` og `rabat_niveau` | `percent_discount` |
| `offer.stock` | `stock` | `stock` |
| `offer.stockUnit` | `stock_unit` | `stock_unit` |
| `offer.startTime` | `offer_start` | `offer_start` |
| `offer.endTime` | `offer_end` | `offer_end` |
| `offer.lastUpdate` | (ikke med) | `last_update` (kun MySQL) |
| (filens sti) | `kilde_fil` | (ikke med) |

`rabat_niveau` er beregnet af `scripts/lav_csv.py`: "Under 30 %", "30-49 %" eller "50 % og mere".

### Tidszoner

| Sted | Tid | Eksempel |
|---|---|---|
| Mappe og filnavn (`data/2026-11-11/1022.json`) | Dansk tid | kl. 10:22 |
| CSV: `measured_at` | Dansk tid | `2026-11-11 10:22` |
| CSV: `offer_start`, `offer_end` | UTC, som i API'et | `2026-11-11T22:59:59.000Z` = kl. 23:59:59 dansk tid |
| PostgreSQL: alle tidspunkter | UTC | Se [Datamodel](datamodel.md#tidszoner-i-postgresql) |

> [!WARNING]
> Sammenlign aldrig `measured_at` og `offer_end` direkte i CSV-filen uden at regne om. Der er 1 time imellem om vinteren.

---

## Regler for brug

- Kun offentlige data fra API'et. Ingen interne systemer.
- Nøglen deles aldrig og ligger kun i `.env`.
- Vi henter med rimelige mellemrum: hver måling er ét kald. Idéen i præsentationen er højst hvert 15. minut.
- Rådata gemmes uændret og bliver ikke slettet eller overskrevet.


==================================================================
## FIL: docs/data/maalinger-og-fund.md
==================================================================

# Målinger og fund

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Fra 11/11 til 27/11 er der lavet 13 målinger af de nedsatte varer i tre Netto-butikker i 2450 (og 4 testkørsler). Det giver 796 nedsatte varer. Seks ud af ti er mejeri og køl. Kød er under 10 % og får den laveste rabat af fødevarerne. Frugt og grønt findes slet ikke i data. Det er en stikprøve, ikke en konklusion.

| Begreb | Forklaring |
|---|---|
| **Måling** | Én kørsel af `hent.sh`: et øjebliksbillede af alle nedsatte varer i de tre butikker. |
| **Række** | Én nedsat vare i én butik ved én måling. Den samme vare kan tælle med i flere målinger. |
| **Testkørsel (dublet)** | En måling, der blev kørt flere gange lige efter hinanden for at teste scriptet. Svaret er det samme, så den tæller ikke med i analysen. |
| **Gennemsnit** | Summen delt med antallet. |
| **Median** | Den midterste værdi, når alle værdier står i rækkefølge. Påvirkes mindre af meget store eller små værdier. |
| **Stikprøve** | Et lille udsnit. Det kan vise et mønster, men ikke bevise det. |

---

## Alle målinger

Butikkerne er de tre Netto-butikker, API'et viser for postnummer 2450.

| Dato | Ugedag | Kl. | Støberiet | Tranehavevej | Vestre Teglgade | I alt | Gns. rabat | Bemærkning |
|---|---|---|---|---|---|---|---|---|
| 11/11 | onsdag | 10:22 | 21 | 16 | 15 | 52 | 36,2 % | Første måling (curl) |
| 16/11 | mandag | 12:57 | 19 | 8 | 12 | 39 | 35,7 % | |
| 16/11 | mandag | 17:33 | 20 | 9 | 15 | 44 | 38,0 % | |
| 16/11 | mandag | 17:35 | 20 | 9 | 15 | 44 | 38,0 % | Testkørsel |
| 16/11 | mandag | 17:37 | 20 | 9 | 15 | 44 | 38,0 % | Testkørsel |
| 16/11 | mandag | 18:24 | 20 | 8 | 16 | 44 | 38,2 % | |
| 16/11 | mandag | 22:35 | 16 | 9 | 17 | 42 | 38,2 % | |
| 17/11 | tirsdag | 08:47 | 20 | 8 | 10 | 38 | 39,4 % | |
| 17/11 | tirsdag | 09:59 | 19 | 8 | 9 | 36 | 38,0 % | |
| 17/11 | tirsdag | 21:18 | 14 | 23 | 37 | 74 | 35,6 % | |
| 17/11 | tirsdag | 21:42 | 14 | 23 | 37 | 74 | 35,6 % | Testkørsel |
| 17/11 | tirsdag | 21:55 | 14 | 23 | 37 | 74 | 35,6 % | Testkørsel |
| 18/11 | onsdag | 08:57 | 11 | 19 | 34 | 64 | 35,4 % | |
| 18/11 | onsdag | 14:17 | 15 | 18 | 27 | 60 | 35,0 % | |
| 19/11 | torsdag | 08:47 | 42 | 7 | 23 | 72 | 32,7 % | |
| 20/11 | fredag | 10:06 | 61 | 37 | 12 | 110 | 32,1 % | Dagen for mødet med Netto |
| 27/11 | fredag | 15:09 | 60 | 31 | 30 | 121 | 32,8 % | |

Fra 27/11 kl. 18:35 kører målingerne automatisk hver time (se [Tableau](../teknik/tableau.md#live-forbindelse-til-postgresql-opdaterer-selv)). Kørslerne 27/11 kl. 18:38 og 18:40 var test af opgaven og er markeret som testkørsler i databasen (`testkoersel`). Tabellen og tallene herunder dækker 11/11–27/11 kl. 15:09.

**I alt:** 17 filer, 1.032 rækker. Uden de 4 testkørsler: **13 målinger og 796 rækker**. Alle tal herunder er regnet uden testkørslerne.

> [!WARNING]
> Der er et hul fra 21/11 til 26/11, hvor der ikke er målt. Målingerne er lavet på forskellige tidspunkter af dagen. Det gør det svært at sammenligne dage og tidspunkter.

---

## Kategorier

| Kategori | Antal | Andel | Gns. rabat | Median | Andel med 50 % eller mere |
|---|---|---|---|---|---|
| Mejeri & køl | 481 | 60,4 % | 36,5 % | 35,5 % | 15 % |
| Brød & kager | 214 | 26,9 % | 35,5 % | 38,0 % | 7 % |
| Ukendt (ingen kategori) | 51 | 6,4 % | 28,9 % | 21,4 % | 14 % |
| Kød & fisk | 34 | 4,3 % | 25,9 % | 23,2 % | 3 % |
| Personlig pleje | 10 | 1,3 % | 20,0 % | 20,0 % | 0 % |
| Drikkevarer | 5 | 0,6 % | 35,3 % | 33,3 % | 0 % |
| Kolonial | 1 | 0,1 % | 56,4 % | 56,4 % | 100 % |
| **I alt** | **796** | **100 %** | **35,1 %** | **34,2 %** | **12 %** |

## Rabat

| | |
|---|---|
| Laveste rabat | 6,7 % |
| Højeste rabat | 71,3 % |
| Gennemsnit | 35,1 % |
| Median | 34,2 % |

| Rabatniveau | Antal | Andel |
|---|---|---|
| Under 30 % | 350 | 44 % |
| 30–49 % | 349 | 44 % |
| 50 % og mere | 97 | 12 % |

## Butikker, varer og tilbud

| | |
|---|---|
| Rækker pr. butik | Støberiet 338, Vestre Teglgade 257, Tranehavevej 201 |
| Forskellige varer (`product_ean`) | 276 |
| Forskellige tilbud (gul etiket i én butik) | 452 |
| Tilbud set i kun én måling | 309 |
| Tilbud set i to eller flere målinger | 143 (højst 9 gange) |
| Enhed | Alle varer er opgjort i stk. (`each`) |

---

## Fund

### Fund 1: Mejeri og køl fylder mest

Seks ud af ti nedsatte varer er mejeri og køl, og knap tre ud af ti er brød og kager. Det passer med, at det er varer med kort holdbarhed, der sættes ned.

### Fund 2: Kød sættes sjældent og kun lidt ned

Kategorien "Kød & fisk" er kun 4,3 % af varerne. Men 38 af de 51 varer uden kategori er kødvarer, når man ser på varenavnet, fx medister, hakket kød og flæsk.

| | Antal | Andel | Gns. rabat | Median | 50 % eller mere |
|---|---|---|---|---|---|
| Kød med kategori | 34 | 4,3 % | 25,9 % | 23,2 % | 1 |
| Kød uden kategori (ud fra varenavnet) | 38 | 4,8 % | 24,2 % | 20,4 % | 0 |
| **Kød i alt** | **72** | **9,0 %** | **25,0 %** | **23,2 %** | **1** |

Kød får i gennemsnit ca. 25 % rabat, mod ca. 37 % for mejeri og køl. Kun 1 ud af 72 kødvarer har 50 % rabat eller mere. Souschefen siger, at der er mest spild ved kød og grønt (interview 5.2). Data støtter derfor [RC5](../analyse/problemer-og-rodaarsager.md): kød får kort tid og lav rabat og bliver smidt ud i stedet for at blive solgt.

> [!NOTE]
> Opdelingen "ud fra varenavnet" er lavet af os og er ikke en officiel kategori. Den bør tjekkes, hvis tallet skal bruges i rapporten.

### Fund 3: Frugt og grønt findes ikke i data

Ingen af de 796 nedsatte varer er frugt og grønt, selv om souschefen siger, at der er meget spild ved grønt. Det kan betyde, at grønt ikke sættes ned med gul etiket i systemet, men går direkte til Too Good To Go eller skraldespanden. Det er et spørgsmål til næste samtale med butikken.

### Fund 4: Nogle varer har mere end 50 % rabat

12 % af varerne har 50 % rabat eller mere, op til 71 %. Souschefen siger, at rabatten højst må være 50 %, når man selv bestemmer (interview 3.3). Forskellen kan komme fra systemets prisforslag, eller fra at en vare med gule mærker sættes "endnu længere ned" (interview 3.1). Det skal afklares.

### Fund 5: Antallet svinger meget

Antallet af nedsatte varer svinger fra 36 til 121 pr. måling og er højest i de seneste målinger (20/11 og 27/11). Der er for få målinger til at sige, om det skyldes ugedagen, tidspunktet eller noget tredje, fx julevarer som medister.

---

## Begrænsninger

| Begrænsning | Betydning |
|---|---|
| Ingen salgsdata | Vi kan ikke se, hvad der bliver solgt, kun hvad der er sat ned |
| Øjebliksbilleder | Hver måling viser kun det øjeblik, den blev lavet |
| Tre butikker i ét postnummer | Kan ikke uden videre bruges om andre butikker |
| 13 målinger på uens tidspunkter | Kan vise mønstre, men ikke bevise dem |
| Manglende kategorier | 6,4 % af varerne har ingen kategori |
| Samme vare i flere målinger | Et tilbud kan tælle med op til 9 gange. Tallene er "nedsatte varer set", ikke forskellige varer |

---

## Sådan er tallene regnet

1. `scripts/lav_csv.py` laver alle filer i `data/` om til `export/maalinger.csv` (1.032 rækker).
2. De fire testkørsler fjernes: `2026-11-16/1735.json`, `2026-11-16/1737.json`, `2026-11-17/2142.json` og `2026-11-17/2155.json` (kolonnen `kilde_fil`).
3. Tallene er regnet i Python på de 796 rækker, der er tilbage. Filerne slettes ikke: de filtreres kun fra i analysen.

Samme tal i PostgreSQL (tiderne er gemt i UTC og regnes om til dansk tid først, se [Datamodel](datamodel.md#tidszoner-i-postgresql)):

```sql
WITH m AS (
  SELECT *,
         (measured_at AT TIME ZONE 'UTC') AT TIME ZONE 'Europe/Copenhagen' AS dansk_tid
  FROM measurement
)
SELECT COALESCE(NULLIF(split_part(p.category, '>', 1), ''), 'Ukendt') AS kategori,
       COUNT(*)                            AS antal,
       ROUND(AVG(m.percent_discount), 1)   AS gns_rabat
FROM m
JOIN product p ON p.ean = m.product_ean
WHERE m.dansk_tid NOT IN ('2026-11-16 17:35', '2026-11-16 17:37',
                          '2026-11-17 21:42', '2026-11-17 21:55')
GROUP BY kategori
ORDER BY antal DESC;
```


==================================================================
## FIL: docs/data/datamodel.md
==================================================================

# Datamodel

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-12-01 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Målingerne gemmes i tre tabeller: `store` (butikker), `product` (varer) og `measurement` (én række pr. nedsat vare pr. måling). Butikkens egne data (kvitteringer, genvurderinger, regler, brugere og bestillinger) og driftsdata ligger i otte tabeller mere, se længere nede. Samme model findes i MySQL ([`docs/sql/schema.sql`](../sql/schema.sql)) og i PostgreSQL med Drizzle ([`postgres-drizzle/src/db/schema.ts`](../../postgres-drizzle/src/db/schema.ts)). PostgreSQL er den, der bruges nu, og den har alle målingerne.

| Begreb | Forklaring |
|---|---|
| **Entitet** | En "ting", vi gemmer data om, fx en butik. Bliver til en tabel. |
| **Attribut** | En oplysning om entiteten, fx butikkens navn. Bliver til en kolonne. |
| **Primærnøgle (PK)** | Den kolonne, der gør hver række unik, fx `store_id`. |
| **Fremmednøgle (FK)** | En kolonne, der peger på en række i en anden tabel, fx `measurement.store_id` → `store.store_id`. |
| **Normalisering** | At dele data op i flere tabeller, så den samme oplysning kun står ét sted. |
| **UNIQUE** | En regel om, at en kombination af værdier kun må findes én gang. |
| **ER-diagram** | En tegning af entiteterne og forbindelserne mellem dem. |
| **Kardinalitet** | Hvor mange der hører sammen, fx "én butik har mange målinger". |
| **ORM** | Et værktøj, der lader koden arbejde med databasen som objekter. Drizzle er en ORM. |
| **Migration / push** | At sende skemaet fra koden ud i databasen. `drizzle-kit push` gør det direkte. |

---

## ER-diagram

```mermaid
erDiagram
    STORE ||--o{ MEASUREMENT : "har"
    PRODUCT ||--o{ MEASUREMENT : "bliver målt i"
    STORE {
        char36 store_id PK
        varchar name
        varchar street
        varchar zip
        varchar city
    }
    PRODUCT {
        varchar ean PK
        varchar description
        varchar category
    }
    MEASUREMENT {
        int measurement_id PK
        timestamp measured_at
        char36 store_id FK
        varchar product_ean FK
        varchar offer_ean
        decimal original_price
        decimal new_price
        decimal discount
        decimal percent_discount
        decimal stock
        varchar stock_unit
        timestamp offer_start
        timestamp offer_end
    }
```

**Sådan læses det:** Én butik har mange målinger, og én vare kan blive målt mange gange. Hver måling hører til præcis én butik og én vare.

---

## Tabellerne

### `store`: én række pr. butik

| Kolonne | Type | Betydning |
|---|---|---|
| `store_id` | `CHAR(36)`, PK | Salling Groups eget id for butikken |
| `name` | `VARCHAR(100)` | Butikkens navn |
| `street`, `zip`, `city` | `VARCHAR` | Adressen |

### `product`: én række pr. vare

| Kolonne | Type | Betydning |
|---|---|---|
| `ean` | `VARCHAR(20)`, PK | Varens stregkode (`product.ean`) |
| `description` | `VARCHAR(200)` | Varenavnet |
| `category` | `VARCHAR(200)` | Hele kategoristien på dansk, fx `Mejeri & køl>Mejeri>…`. Tom, hvis API'et ikke har en kategori |

### `measurement`: én række pr. nedsat vare pr. måling

| Kolonne | Type | Betydning |
|---|---|---|
| `measurement_id` | Tal, PK | Løbenummer |
| `measured_at` | Tidspunkt | Hvornår `hent.sh` hentede data (fra mappe og filnavn) |
| `store_id` | FK → `store` | Hvilken butik |
| `product_ean` | FK → `product` | Hvilken vare |
| `offer_ean` | `VARCHAR(20)` | Stregkoden på den gule etiket |
| `original_price`, `new_price` | Decimal | Pris før og efter rabat |
| `discount` | Decimal | Rabat i kroner |
| `percent_discount` | Decimal | Rabat i procent |
| `stock` | Decimal | Antal tilbage. Decimal, fordi nogle varer sælges pr. kg |
| `stock_unit` | `VARCHAR(10)` | `each` eller `kg` |
| `offer_start`, `offer_end` | Tidspunkt | Hvornår tilbuddet startede og slutter |
| `last_update` | Tidspunkt | Kun i MySQL: hvornår tilbuddet sidst blev ændret |

**Regel:** `UNIQUE (measured_at, store_id, offer_ean)`. Den samme gule etiket i den samme butik kan kun gemmes én gang pr. måling. Derfor kan `seed` køres igen uden at lave dubletter.

---

### Butikkens egne tabeller og driftstabeller (feature 001, 01/12)

De laves af SQL-filerne i `postgres-drizzle/sql/` (`api_tabeller.sql` og `aendringer_001.sql`), som collectoren kører ved start. Den fulde beskrivelse med alle regler står i [data-model.md](../../specs/001-madspilds-radar/data-model.md).

| Tabel | Slags | Én række er | Vigtige regler |
|---|---|---|---|
| `kvittering` | Registreret | Et område, et hold har kvitteret som tjekket (TO-BE-09) | FK til `store`. UNIQUE (butik, område, dato). `omraade` skal være et af butikkens områder (trigger). `rolle` kun morgenhold, aftenhold, souschef eller butikschef. `bemaerkning` kun udsolgt, flyttet, beskadiget eller andet. `oprettet_af` → `bruger` (vises ikke) |
| `genvurdering` | Registreret | En nedsat vare på souschefens liste kl. 14 (TO-BE-10 og 11) | FK til `store`. UNIQUE (butik, gul etiket, dato). `status` afventer, sat_ned, solgt eller kasseret. `ny_rabat` over 0 og højst 50. `bemaerkning` som på kvittering |
| `rabatregel` | Registreret | Reglen for én varegruppe eller Standard | `dage_foer` 1–7. `start_rabat` og `maks_rabat` over 0 og højst 50, start højst lig loftet. `pilot` vises ved reglen. Standard er altid aktiv, aldrig pilot og kan ikke slettes eller omdøbes (trigger) |
| `bruger` | Registreret | En medarbejder eller souschef i én butik | `brugernavn` kun `medarbejder-N` eller `souschef-N`, og første del skal være rollen (HC-10). Adgangskoden som scrypt-hash. `aktiv = false` giver 401 med det samme |
| `indsamling` | Registreret | Souschefens bestilling af en måling nu | `status` afventer, koerer, faerdig eller fejl. Collectoren udfører den |
| `api_kald` | Observeret | Ét kald til Salling, planlagt eller bestilt | `art` planlagt eller manuel (manuel har altid `indsamling_id`). `resultat` koerer, ok eller fejl. `ok` kræver status 200, fil og måletidspunkt |
| `login_forsoeg` | Driftsdata | Forkerte login for ét brugernavn i et vindue på 15 minutter | `noegle` er en HMAC af brugernavnet, aldrig navnet selv. Genskabes ikke ved gendannelse |
| `skemaaendring` | Driftsdata | En skemaændring, der er kørt | Fx `aendringer_001`. Collectoren kører hver ændring én gang |

```mermaid
erDiagram
    STORE ||--o{ KVITTERING : "får"
    STORE ||--o{ GENVURDERING : "får"
    STORE ||--o{ BRUGER : "har"
    BRUGER |o--o{ KVITTERING : "oprettede"
    BRUGER |o--o{ GENVURDERING : "oprettede"
    INDSAMLING |o--o| API_KALD : "udløser"
    KVITTERING {
        int id PK
        char36 store_id FK
        varchar omraade
        date dato
        varchar rolle
        varchar bemaerkning
        int oprettet_af FK
    }
    GENVURDERING {
        int id PK
        char36 store_id FK
        varchar offer_ean
        date dato
        varchar status
        decimal ny_rabat
        varchar bemaerkning
        int oprettet_af FK
    }
    RABATREGEL {
        varchar kategori PK
        int dage_foer
        decimal start_rabat
        decimal maks_rabat
        boolean aktiv
        boolean pilot
    }
    BRUGER {
        int id PK
        varchar brugernavn UK
        varchar rolle
        char36 store_id FK
        boolean aktiv
    }
    INDSAMLING {
        int id PK
        varchar status
        timestamptz anmodet
    }
    API_KALD {
        int id PK
        varchar art
        int indsamling_id FK
        timestamptz startet
        varchar resultat
        varchar fil
    }
```

Views oven på tabellerne: `tableau_maalinger` og `tableau_dashboard` (dansk tid, kategori, uden testkørsler) og `radar_omraader` (butikkens områder de seneste 7 dage).

## Hvorfor modellen ser sådan ud

| Valg | Hvorfor |
|---|---|
| Tre tabeller i stedet for én | Butikkens navn og varens navn står kun ét sted (normalisering). Den første testtabel fra dag 3 havde alt i én tabel |
| `measured_at` | API'et husker ikke tidligere målinger. Uden tidspunkt kan man ikke se udviklingen over tid |
| `offer_ean` ud over `product_ean` | Den samme vare kan have flere gule etiketter på én gang |
| UNIQUE-reglen | Samme måling må ikke kunne gemmes to gange |
| Decimaltal til priser og lager | Priser har øre, og nogle varer sælges pr. kg |

Se også [beslutning B10](../projekt/beslutninger.md).

---

## MySQL og PostgreSQL

| | MySQL | PostgreSQL |
|---|---|---|
| Container | `netto-db` | `netto-postgres` |
| Port på computeren | 3307 | 5434 |
| Volume (hvor data gemmes) | `netto-data` | `postgres-drizzle_netto-pgdata` |
| Skemaet laves med | SQL-filen `docs/sql/schema.sql` | Collectoren kører SQL-filerne i `postgres-drizzle/sql/` ved start. **Ikke** `npm run db:push` (G14) |
| Data | Skemaet er oprettet 17/11 | Alle målinger indlæst med `seed` (5.375 rækker, 01/12) |
| Startes med | `docker start netto-db` | `docker compose up -d` i projektets rod |

> [!CAUTION]
> Data ligger i Docker-volumes. Kør aldrig `docker volume prune`, `docker system prune --volumes` eller `docker compose down -v`. Så slettes databaserne.

---

## Tidszoner i PostgreSQL

Drizzle laver tidspunkter om til UTC, før de gemmes. Kolonnerne er af typen `timestamp` uden tidszone, så det, der står i databasen, er UTC-tid. En måling fra filen `data/2026-11-11/1022.json` (kl. 10:22 dansk tid) står derfor som `09:22` i psql og Tableau om vinteren. Tiderne fra API'et (`offer_start`, `offer_end`) er også UTC, så alle tider i databasen passer sammen.

Sådan tjekker du det selv:

```sql
SELECT DISTINCT measured_at FROM measurement ORDER BY measured_at LIMIT 3;
```

Sådan får du dansk tid:

```sql
SELECT (measured_at AT TIME ZONE 'UTC') AT TIME ZONE 'Europe/Copenhagen' AS dansk_tid
FROM measurement
LIMIT 3;
```

Viser den første forespørgsel `10:22` og ikke `09:22`, er tiderne gemt som dansk tid. Så skal `AT TIME ZONE` ikke bruges.

---

## Eksempler på SQL

Antal nedsatte varer pr. butik ved hver måling:

```sql
SELECT m.measured_at, s.name, COUNT(*) AS antal
FROM measurement m
JOIN store s ON s.store_id = m.store_id
GROUP BY m.measured_at, s.name
ORDER BY m.measured_at, s.name;
```

Kød sammenlignet med andre kategorier:

```sql
SELECT COALESCE(NULLIF(split_part(p.category, '>', 1), ''), 'Ukendt') AS kategori,
       COUNT(*)                          AS antal,
       ROUND(AVG(m.percent_discount), 1) AS gns_rabat,
       MAX(m.percent_discount)           AS hoejeste_rabat
FROM measurement m
JOIN product p ON p.ean = m.product_ean
GROUP BY kategori
ORDER BY gns_rabat;
```

`split_part(tekst, '>', 1)` tager den første del af kategoristien, fx `Mejeri & køl`. `COALESCE(NULLIF(…, ''), 'Ukendt')` skriver "Ukendt", når varen ikke har en kategori. Forespørgslerne her tæller testkørslerne med. Se [Målinger og fund](maalinger-og-fund.md#sådan-er-tallene-regnet) for, hvordan de filtreres fra.

---

## ER-diagrammet i FigJam

ER-diagrammet er også tegnet i FigJam på siden *ER-diagram* (27/11). Det viser de tre tabeller med kolonner, nøgler (PK, FK, UK) og kardinaliteter med krage-fod-notation, plus fire noter om kardinalitet, UNIQUE-reglen, de to stregkoder og tidszoner.

| Symbol | Betyder |
|---|---|
| To streger (‖) ved `store` og `product` | Præcis én |
| Cirkel og krage-fod (o<) ved `measurement` | Nul eller mange |
| UK på tre kolonner i `measurement` | De tre kolonner er unikke sammen, ikke hver for sig |

## Næste skridt

- Forbind Tableau direkte til PostgreSQL, se [Tableau](../teknik/tableau.md).
- Dashboardet er del 7 af [planen](../projekt/status-og-plan.md).


==================================================================
## FIL: docs/data/dataflow.md
==================================================================

# Dataflow: løsningsmodel for dataindhentning

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Hver time fra kl. 7 til 22 henter collectoren (containeren `netto-collector`) de nedsatte varer fra Salling Groups Food Waste API. Svaret gemmes uændret som en fil, lægges ind i PostgreSQL og vises i dashboardet. Det er projektets svar på eksamensopgavens krav: "opstil en løsningsmodel for, hvordan data kunne hentes ind i systemet". Diagrammet findes også i FigJam på siden *Dataflow*.

| Begreb | Forklaring |
|---|---|
| **Dataflow** | Vejen data tager fra kilden, gennem systemet, til den, der bruger dem. |
| **Løsningsmodel** | En beskrivelse af, hvordan en løsning skal virke: trin, ansvar, hvor tit og hvad der sker ved fejl. |
| **Rådata** | Data præcis som de kom fra kilden, uden ændringer. |
| **ETL** | Extract, Transform, Load: hent data, lav dem om, og læg dem i en database. Her: `hent.sh` (E), view og SQL (T), `seed` (L). |
| **Idempotent** | Kan køres flere gange med samme resultat. `seed` springer rækker over, der allerede findes. |
| **Planlagt opgave** | Et program, Windows starter af sig selv på faste tidspunkter (Opgavestyring). |
| **View** | En gemt SQL-forespørgsel, der kan bruges som en tabel. |

---

## Diagrammet

```mermaid
flowchart LR
    subgraph salling["Salling Group"]
        myStore["MyStore: butikken registrerer nedmærkningen"]
        foodApi["Food Waste API<br/>GET /v1/food-waste/?zip=2450"]
    end
    subgraph computer["Projektets computer"]
        task["Collector-container<br/>loop.sh, hver time kl. 7–22"]
        opdater["indsaml.sh"]
        hent["hent.sh<br/>curl med API-nøgle fra .env"]
        raw["data/ÅÅÅÅ-MM-DD/TTMM.json<br/>rådata, overskrives aldrig"]
        fejl["data/fejl/<br/>svar uden status 200"]
        seed["npm run seed (Drizzle)<br/>springer dubletter over"]
        db[("PostgreSQL<br/>store, product, measurement")]
        view["View tableau_dashboard<br/>dansk tid, kategori, rabatniveau"]
        nextServer["Next.js-server<br/>lib/data.ts"]
        csv["lav_csv.py<br/>export/maalinger.csv"]
    end
    bruger["Souschef og driftsudvikling<br/>i browseren"]
    myStore --> foodApi
    task --> opdater --> hent
    foodApi -->|JSON| hent
    hent -->|status 200| raw
    hent -->|fejl| fejl
    opdater --> seed
    raw --> seed --> db --> view --> nextServer
    nextServer -->|dashboard og GET /api/oversigt| bruger
    raw --> csv
```

## Trin for trin

| # | Trin | Hvem eller hvad | Ud | Ved fejl |
|---|---|---|---|---|
| 1 | Butikken sætter en vare ned i MyStore | Morgenholdet (PROC-05 i BPMN) | Nedmærkningen bliver synlig i API'et | |
| 2 | `loop.sh` starter `indsaml.sh` | Containeren `netto-collector`, lige efter hver hele time 7–22 | | Containeren genstarter selv. Er computeren slukket, springes de timer over |
| 3 | `hent.sh` kalder API'et | `curl` med nøglen fra `.env` i headeren | JSON-svar | |
| 4 | Svaret gemmes som fil | `hent.sh` | `data/ÅÅÅÅ-MM-DD/TTMM.json` | Uden status 200: `data/fejl/`, og `hent.log` markerer `FEJL` |
| 5 | Filerne lægges i databasen | `npm run seed` (Drizzle) | Nye rækker i `store`, `product`, `measurement` | Kører databasen ikke, springes trinnet over. Filen kommer med næste gang |
| 6 | View'erne opdateres | `postgres-drizzle/sql/tableau_maalinger.sql` | `tableau_maalinger`, `tableau_dashboard` | |
| 7 | Dashboardet henter tallene | Next.js (`lib/data.ts`), ved hvert besøg og hvert 5. minut | Grafer og `GET /api/oversigt` | Siden viser "Databasen svarer ikke" |
| 8 | (Valgfrit) CSV til andre værktøjer | `scripts/lav_csv.py` | `export/maalinger.csv` | |

## Hvorfor sådan

| Valg | Begrundelse | Se også |
|---|---|---|
| Rådata gemmes først, databasen bagefter | API'et husker ikke tidligere målinger. Filerne er sandheden, og databasen kan altid bygges igen fra dem | [B8](../projekt/beslutninger.md) |
| Hver time kl. 7–22 | Butikkernes åbningstid. 16 kald om dagen er skånsomt for API'ets kvote og nok til at se udviklingen | |
| `seed` er idempotent | Kan køres efter hver måling, uden at der opstår dubletter (UNIQUE-reglen) | [Datamodel](datamodel.md) |
| Regning i SQL (view) | Dashboardet får færdige tal. Samme regler (dansk tid, kategori, testkørsler) bruges alle steder | [Dashboard](../teknik/dashboard.md) |
| Nøgler kun i `.env` | API-nøgle og databasens adgangskode må aldrig i Git | [B3](../projekt/beslutninger.md) |

## Datakvalitet

| Problem | Håndtering |
|---|---|
| Testkørsler (samme svar flere gange i træk) | Markeret som `testkoersel` i view'en og filtreret fra |
| Varer uden kategori | Står som "Ukendt". Kødvarer findes ud fra varenavnet (`er_koed`) |
| Tidszoner (API'et bruger UTC) | Regnes om til dansk tid i view'en |
| Hul i målingerne (21.–26/11) | Løst fremover med den planlagte opgave |

## Begrænsninger og næste skridt

- **Intet salg i data.** API'et viser kun, hvad der er sat ned lige nu. Salget kan kun skønnes ud fra fald i antal mellem to målinger, og et fald kan også være kassation.
- **Kører på én computer.** Er den slukket, eller kører Docker ikke, hentes der ikke data. Indsamlingen kører nu i en container (27/11), så hele systemet kan flyttes til en server med `docker compose up`.
- **Kun postnummer 2450.** Flere butikker kræver flere kald eller `geo`-søgning i API'et.


==================================================================
## FIL: docs/data/databasevalg-og-api.md
==================================================================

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


==================================================================
## FIL: docs/teknik/arkitektur.md
==================================================================

# Arkitektur

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-12-01 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Først analyseres Nettos nuværende arkitektur i de dele, projektet rører: beslutninger, grænseflader og konventioner. Derefter beskrives vores egen løsning i tre lag: præsentation (dashboardet i browseren), logik (Next.js-serveren og collectoren) og data (PostgreSQL og rådatafiler). Til sidst kommer kvalitetsattributter, et request trin for trin og de svagheder, der skal løses i TO-BE. Diagrammerne findes også i FigJam på siden *Arkitektur*.

| Begreb | Forklaring |
|---|---|
| **Arkitektur** | Systemets overordnede opbygning: hvilke dele der findes, hvad de har ansvar for, og hvordan de taler sammen. |
| **Decision (beslutning)** | Et valg, der former systemet og er dyrt at lave om, fx "alle data styres centralt". |
| **Boundary (grænseflade)** | Stedet, hvor to systemer eller lag mødes, og reglerne for, hvad der må gå over grænsen. |
| **Convention (konvention)** | En fast måde at gøre tingene på, fx at alle tider er i UTC. |
| **3-lags arkitektur** | Opdeling i præsentation, logik og data. Hvert lag må kun bruge laget under sig. |
| **Kvalitetsattribut** | En egenskab, systemet skal have, fx sikkerhed, ydeevne eller pålidelighed. |
| **Request** | Én forespørgsel fra en klient til en server og svaret tilbage. |
| **Collector** | Den del, der henter data fra kilden og gemmer dem. Her `opdater.sh`, `hent.sh` og `seed`. |
| **Superbruger** | En databasebruger, der må alt, også slette tabeller. |

---

## 1. Nettos nuværende arkitektur

Afgrænset til de dele, projektet kommer i berøring med. Kilderne er offentlige ([Fakta og kilder](../projekt/fakta-og-kilder.md)) og egne observationer i butikken. Interne systemer er ikke undersøgt.

### Beslutninger (decisions)

| Beslutning | Kilde | Betydning for os |
|---|---|---|
| Kæderne og deres systemer styres centralt af Salling Group. Butikken bruger MyStore på en PDA | [1], egen observation | Vi kan ikke ændre butikkens systemer. Løsningen må ligge ved siden af |
| Udvalgte data deles som offentlige REST-API'er. Andre API'er er kun for medarbejdere og partnere | [17] | Vi bruger kun Food Waste API |
| Kun HTTPS (TLS 1.2+) og API-nøgle som Bearer-token | [17] | `hent.sh` sender nøglen i headeren og aldrig i URL'en |
| Kvote og spike protection på API'et | [17] | Vi henter højst én gang i timen |
| Food Waste API viser kun nedsættelser fra i går og i dag | [18] | Vi gemmer selv hver måling (rådata og database) |
| Priser kan sættes centralt via elektroniske hyldeforkanter | [14] | Mulig senere integration. Ikke brugt (TOWS WT2: anbefaling, ikke automatik) |

### Grænseflader (boundaries)

| Grænse | Hvad må gå over | Hvordan vi fandt ud af det |
|---|---|---|
| Butik ↔ centrale systemer | PDA'en sender nedmærkninger og nedskrivninger til MyStore og får prisforslag tilbage | Egen observation og interview |
| Salling Group ↔ offentligheden | Kun læsning af nedsatte varer via Food Waste API | API-dokumentationen [17] [18] og egne kald |
| Salgsdata og interne systemer | Intet. De er bag grænsen | Interview 5.6: salget kan ikke ses, heller ikke i butikken |
| Vores system → Netto | Intet. Vi skriver aldrig tilbage | Vores eget valg (B2) |

### Konventioner (conventions) og hvad vi retter os efter

| Nettos konvention | Hvad vi gør |
|---|---|
| Versioneret URL: `/v1/food-waste/` | Vi bruger præcis v1. Ændrer Salling versionen, skal kun `hent.sh` rettes |
| JSON med camelCase (`newPrice`, `percentDiscount`) | Oversættes til snake_case i databasen (`new_price`, `percent_discount`) |
| Tider i UTC med `Z` | Regnes om til dansk tid i view'en |
| EAN-stregkoder | Gemmes som tekst (`VARCHAR`), ikke som tal |
| Kategorier som sti med `>` | Deles med `split_part` i SQL |

**Tjekket sådan:** Feltnavne og formater er læst direkte i vores egne JSON-filer, ikke kun i dokumentationen ([Datakilde](../data/datakilde-salling-api.md)).

---

## 2. Vores løsning i tre lag

```mermaid
flowchart LR
    subgraph praes["Præsentationslag: browseren"]
        side["Dashboard-siden<br/>filtre, nøgletal, grafer, varetabel"]
        andre["Andre systemer"]
    end
    subgraph logik["Logiklag: Next.js-server :3001"]
        pageS["app/page.tsx"]
        api["REST-API /api/*<br/>GET, POST, PUT, PATCH, DELETE"]
        data["lib/data.ts<br/>tjekker filtre, SQL, omregning"]
        collector["Collector<br/>opdater.sh, hent.sh, seed"]
    end
    subgraph datalag["Datalag"]
        views["Views<br/>tableau_maalinger, tableau_dashboard"]
        db[("PostgreSQL i Docker")]
        filer["Rådata data/*.json"]
    end
    subgraph salling["Salling Group"]
        foodApi["Food Waste API"]
    end
    side -->|GET /?butik=...| pageS
    andre -->|HTTP + JSON| api
    pageS --> data
    api --> data
    data -->|SELECT| views --> db
    collector -.->|HTTPS GET| foodApi
    collector -->|gemmer| filer
    collector -->|seed: INSERT| db
```

| Lag | Komponenter | Ansvar | Må bruge |
|---|---|---|---|
| **Præsentation** | Dashboard-siden og graferne (React, Recharts) i browseren | Vise tal, tage imod filtervalg | Kun logiklaget via HTTP |
| **Logik** | `app/page.tsx`, `app/api/*/route.ts`, `lib/data.ts`, `lib/radar.ts` (dagens liste, ikke-sælger, anbefalinger, salg), collectoren | Tjekke input, hente og regne tal, hente nye målinger | Kun datalaget |
| **Data** | PostgreSQL (tabeller og views), rådatafiler i `data/` | Gemme data og levere dem | Intet |

**Afhængigheder peger kun nedad.** Browseren kender ikke databasen, og databasen kender ikke Next.js. Graferne får færdige tal fra serveren.

### Komponenter og drift

| Komponent | Kører hvor | Startes af |
|---|---|---|
| PostgreSQL 17 | Container `netto-postgres`, port 5434 | `docker compose up -d` (genstarter selv) |
| Next.js-server | Container `netto-web`, port 3001. Logger ind som `dashboard_app` (kan ikke røre målingerne) | `docker compose up -d` |
| Collector | Container `netto-collector`. Kører lige efter hver hele time kl. 7–22 | `docker compose up -d` |
| Food Waste API | Salling Groups servere | (ekstern) |

---

## 3. Ét request trin for trin

En souschef vil se sin egen butik:

| # | Hvad sker der | Lag |
|---|---|---|
| 1 | Souschefen vælger "Tranehavevej" i filteret. Browseren går til `/?butik=Netto%20Tranehavevej` | Præsentation |
| 2 | Next.js-serveren modtager `GET /` og kører `app/page.tsx` | Logik |
| 3 | `hentValg()` henter de gyldige butikker, og `rensFilter()` tjekker, at "Netto Tranehavevej" findes. Ukendte værdier smides væk | Logik |
| 4 | `hentDashboard()` sender seks SELECT-forespørgsler med butikken som parameter (aldrig som tekst i SQL'en) | Logik → data |
| 5 | PostgreSQL læser view'en `tableau_dashboard`, som regner dansk tid og kategori og fjerner testkørsler | Data |
| 6 | Serveren laver rækkerne om til det format, graferne skal bruge, og bygger HTML'en | Logik |
| 7 | Browseren viser siden. Recharts tegner graferne ud fra tallene. Hvert 5. minut gentages trin 2–7 | Præsentation |

Målt 27/11 lokalt: siden svarede på ca. 25 ms og API'et på ca. 23 ms (5 kald hver).

---

## 4. Kvalitetsattributter

| Attribut | Hvorfor vigtig | Konkret mål | Status |
|---|---|---|---|
| **Pålidelighed** (data kommer ind) | Uden målinger kan man ikke se udviklingen eller skønne salget | Mindst 107 af 112 planlagte kørsler om ugen lykkes (NFR-002). Tjekkes i `api_kald` | 12 af 12 planlagte kald OK fra 30/11 kl. 18 til 01/12 kl. 17. Kørsler, mens computeren var slukket, mangler (under en uge målt) |
| **Sikkerhed** | Nøgler og databaseadgang må ikke slippe ud | Ingen hemmeligheder i Git. Alle filtre tjekkes, og SQL bruger parametre | Opfyldt, men se svagheder |
| **Ændringsvenlighed** | Nye grafer eller en ny datakilde skal kunne tilføjes uden at ændre det hele | En ny graf kræver kun en ny forespørgsel i `lib/data.ts` og en komponent | Opfyldt (views samler reglerne ét sted) |

**Fravalgt:** Skalerbarhed. Tre butikker og 16 målinger om dagen kræver ikke mere end én server. Ydeevne er heller ikke et problem (25 ms).

---

## 5. Svagheder og TO-BE

| Svaghed | Risiko | TO-BE |
|---|---|---|
| ~~Dashboardet logger ind som databasens superbruger~~ | | ✅ Løst: dashboardet bruger `dashboard_app`, der kun må ændre API'ets egne tabeller og ikke målingerne |
| ~~Ingen login~~ | | ✅ Løst 01/12: login med to roller (medarbejder og souschef), bundet til én butik. Se adgangsmatricen nedenfor |
| ~~Next.js og collector kører ikke i Docker~~ | | ✅ Løst 27/11: `docker-compose.yml` i roden starter `db`, `collector` og `web` |
| ~~`GET /api/oversigt` er ikke dokumenteret~~ | | ✅ Løst 27/11: OpenAPI og Swagger UI, se [Databasevalg og API](../data/databasevalg-og-api.md) |
| ~~Spærringen ved forkerte login lå i serverens hukommelse~~ | | ✅ Løst 01/12: gemt i tabellen `login_forsoeg`, så den holder efter en genstart (HC-09) |
| Lokalt kører alt over HTTP | Cookien kan læses på netværket, hvis porten åbnes | I drift afsluttes HTTPS foran `web`, og cookien får `Secure` ([Drift](drift.md)) |
| Salget kan kun skønnes | Anbefalingerne kan være forkerte | Valider skønnet med butikkens egen optælling |

**Fravalgt:** Et service-lag og et repository-lag oven på `lib/data.ts` og `lib/radar.ts`. Princip VII i constitution tillader ikke flere lag uden en begrundelse i Complexity Tracking, og to filer med SQL og regning er nemme at teste med fixturen.

### Adgangsmatrix

Fra constitution, princip IV. Rollen og butikken tjekkes på serveren ved hvert kald.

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

En deaktiveret bruger får 401 ved næste kald, også med en gyldig cookie (K15).

Se også [Dataflow](../data/dataflow.md), [Dashboard](dashboard.md) og [Beslutningslog](../projekt/beslutninger.md).


==================================================================
## FIL: docs/teknik/dashboard.md
==================================================================

# Dashboard: Madspilds-radaren

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Projektets eget dashboard er en lille Next.js-app i mappen `dashboard/`. Den læser live fra PostgreSQL og viser fire nøgletal og fire grafer. Den afløser Tableau i Netto-projektet. Data opdateres hver time af `opdater.sh`, og siden henter nye tal hvert 5. minut. Åbn den på <http://localhost:3001>.

| Begreb | Forklaring |
|---|---|
| **Next.js** | Et framework til webapps med React. Siden bygges på serveren, så databasen aldrig er synlig i browseren. |
| **React** | Et JavaScript-bibliotek til at bygge brugerflader af komponenter. |
| **Recharts** | Et React-bibliotek til grafer (linje, søjle osv.). |
| **Server component** | En del af siden, der kører på serveren og må tale med databasen. |
| **Client component** | En del af siden, der kører i browseren, fx graferne og den automatiske opdatering. |
| **REST-endpoint** | En adresse, der giver data som JSON, her `GET /api/oversigt?butik=…&kategori=…&fra=…&til=…`. |
| **View** | En gemt SQL-forespørgsel, der kan bruges som en tabel. Dashboardet bruger `tableau_dashboard`. |

---

## Hvad dashboardet viser

| Del | Viser | Spørgsmål, den besvarer |
|---|---|---|
| Filtre | Butik, kategori og periode. Valget står i adresselinjen, så et udsnit kan gemmes som bogmærke | Hvordan ser det ud i min butik? |
| Nøgletal | Nedsatte varer i seneste måling, gennemsnitlig rabat, rabat på kød mod andre varer, antal målinger | Hvordan ser det ud lige nu? |
| Nedsatte varer over tid | Én linje pr. butik, ét punkt pr. måling. Klik i forklaringen for at skjule en butik | Svinger antallet med dag og tidspunkt? |
| Hvad bliver sat ned? | Antal pr. kategori. Orange = lav rabat (under 28 %). Klik på en søjle for at filtrere | Hvilke varegrupper sættes ned, og hvor meget? |
| Rabatniveau pr. kategori | Under 30 %, 30–49 % og 50 % eller mere, stablet | Hvem får de store rabatter? (P2) |
| Kød mod andre varer | Gennemsnitlig rabat | Støtter data RC5? |
| Varer i seneste måling | De konkrete varer med laveste rabat først (højst 25) | Hvilke varer skal sættes ned igen i dag? (TO-BE-10) |

Målgruppe: souschef og butikschef (overblik i butikken) og driftsudvikling i Netto (mønstre på tværs). Testkørsler er fjernet i view'en.

## Sådan hænger det sammen

```mermaid
flowchart LR
    API["Salling Food Waste API"] --> O["opdater.sh<br/>hver time 7–22"]
    O --> DB[("PostgreSQL<br/>netto-postgres:5434")]
    DB --> V["view tableau_dashboard"]
    V --> S["Next.js-server<br/>lib/data.ts (SQL)"]
    S --> P["Siden /<br/>grafer i browseren"]
    S --> R["GET /api/oversigt<br/>JSON"]
```

Det er de tre lag fra faget: **præsentation** (siden og graferne), **logik** (`lib/data.ts`, der regner tallene i SQL) og **data** (PostgreSQL). Graferne får kun færdige tal.

## Filer

| Fil | Indhold |
|---|---|
| `dashboard/app/page.tsx` | Selve siden med nøgletal og grafer |
| `dashboard/components/Grafer.tsx` | De fire grafer (Recharts) |
| `dashboard/components/Filtre.tsx` | Filtrene øverst (skriver valget i adresselinjen) |
| `dashboard/components/AutoOpdater.tsx` | Henter nye tal hvert 5. minut |
| `dashboard/lib/data.ts` | SQL-forespørgslerne mod view'en |
| `dashboard/lib/db.ts` | Forbindelsen til PostgreSQL |
| `dashboard/app/api/oversigt/route.ts` | REST-endpoint med de samme tal som JSON |
| `dashboard/.env.local` | `DATABASE_URL` (kopieret fra `postgres-drizzle/.env`, ikke i Git) |
| `postgres-drizzle/sql/tableau_maalinger.sql` | View'erne `tableau_maalinger` og `tableau_dashboard` |

## Start og stop

Kør i mappen `dashboard/` (i PowerShell: `npm.cmd`):

| Hvad | Kommando |
|---|---|
| Første gang | `npm install` og opret `.env.local` med linjen `DATABASE_URL=…` fra `postgres-drizzle/.env` |
| Udvikling (genindlæser ved ændringer) | `npm run dev` |
| Byg og kør | `npm run build` og derefter `npm run start` |
| Åbn | <http://localhost:3001> |

I drift kører dashboardet i containeren `netto-web` (`docker compose up -d` i projektmappen) og logger ind som `dashboard_laeser`, der kun må læse. `npm run dev` bruges kun til udvikling. API-dokumentation: <http://localhost:3001/api-docs>.

> [!NOTE]
> Eksamensopgaven nævner Tableau som et eksempel under forretningsanalyse. I Netto-projektet bruger vi vores eget dashboard. Gruppens eksamenscase kan stadig kræve Tableau. Filerne i `tableau/` er ikke færdige og bruges ikke.


==================================================================
## FIL: .specify/memory/constitution.md
==================================================================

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


==================================================================
## FIL: specs/001-madspilds-radar/spec.md
==================================================================

# Feature Specification: Madspilds-radaren – datotjek og nedmærkning

**Feature Branch**: ingen egen branch (arbejdet ligger på `main`). Feature-mappe: `specs/001-madspilds-radar`

**Created**: 2026-11-29

**Status**: Draft (rettet efter review 2026-11-29)

**Input**: Brugerens beskrivelse:

> Madspilds-radaren: en Netto-butik skal bruge mindre tid på datotjek og smide færre nedsatte varer ud.
>
> Brugere: medarbejder på morgenholdet og souschef. Byg spec'en på docs/analyse/to-be-analyse.md, docs/analyse/brugerrejse.md og docs/analyse/problemer-og-rodaarsager.md.
>
> User stories:
>
> - Som medarbejder vil jeg se dagens liste over varer, der skal tjekkes, delt på områder, så jeg ikke skal gennemgå alle varer.
> - Som medarbejder vil jeg se en anbefalet rabat for varen, så samme vare får samme pris.
> - Som medarbejder vil jeg kvittere for mit område, så næste vagt kan se, hvad der er tjekket.
> - Som souschef vil jeg kl. 14 se nedsatte varer, der ikke sælger, og sætte dem ned igen samme dag.
> - Som souschef vil jeg ændre rabatreglen for en varegruppe, fx kød 2 dage før.
> - Som souschef vil jeg se et overblik over nedsatte varer, rabat og skønnet salg pr. kategori.
>
> Skriv ingen teknik i spec'en. Medarbejderen godkender altid prisen, og rabatten må højst være 50 %. Markér med [NEEDS CLARIFICATION], hvor noget er uklart: kød 2 dage før, rabatter over 50 % i data, og hvor dagens liste får datoer fra varer, der ikke er nedsat endnu.

---

> [!NOTE]
> **Kort fortalt**
> Ifølge souschefen tager datotjekket 2–3 timer, fordi alle varer gennemgås, og ingen kan se, hvad der allerede er tjekket, eller om de nedsatte varer sælger (P1–P5). Madspilds-radaren giver morgenholdet en liste over de nedsatte varer (gul etiket), der skal tjekkes, delt på områder, med en anbefalet rabat og en kvittering pr. område. Varer uden gul etiket tjekkes stadig som i dag. Kl. 14 ser souschefen de nedsatte varer, der ikke sælger, og sætter dem ned igen samme dag. Radaren anbefaler kun. Et menneske godkender altid prisen og sætter den i Nettos eget system, og radaren foreslår aldrig over 50 %. Kortere datotjek og ens priser er forventede effekter, som skal måles.
>
> Spec'en bygger på [TO-BE-analysen](../../docs/analyse/to-be-analyse.md), [brugerrejsen](../../docs/analyse/brugerrejse.md) og [problemer og rodårsager](../../docs/analyse/problemer-og-rodaarsager.md) og følger [constitution](../../.specify/memory/constitution.md) v2.0.0.

## Clarifications

### Session 2026-11-29 (beslutninger efter review)

- Q: Hvor får dagens liste datoer fra for varer, der ikke er sat ned endnu? → A: Ingen andre steder i MVP. Listen dækker kun varer med gul etiket fra den offentlige kilde. Medarbejderen laver de øvrige datotjek og kassationen manuelt som i dag, og listen viser sin dækning (FR-003, SC-001).
- Q: Hvad gør radaren med en målt rabat over 50 %? → A: Den vises uændret som observation med "kræver manuel vurdering" og uden rabatforslag. Radaren foreslår aldrig over 50 %. Særtilfældet gælder før de andre rabatregler (FR-005).
- Q: Må kød sættes ned 2 dage før? → A: Det er en betinget pilot, indtil butikken har afklaret både tjekdato og nedmærkningsdato. 30 % er en foreslået startværdi (FR-025).
- Q: Fritekst i kommentarer? → A: Nej. Faste valg (udsolgt, flyttet, beskadiget, andet), så der aldrig kan stå navne (FR-012, HC-10).

### Session 2026-11-29 (/speckit-clarify)

- Q: Hvilke områder skal medarbejderen kunne kvittere for, når et område også må kvitteres uden varer på dagens liste? → A: De øverste varegrupper, som butikken har haft nedsatte varer i inden for de seneste 7 dage, plus "Uden kategori" (FR-001, FR-010).
- Q: Hvad skal radaren anbefale, når en vares nuværende rabat allerede er over regelens loft (men højst 50 %), og varen ikke sælger? → A: Den nuværende rabat med grunden "over regelens loft". En anbefaling er aldrig lavere end den nuværende rabat (FR-006).

## User Scenarios & Testing *(mandatory)*

### Prioritet og MVP

Prioriteten følger MoSCoW (Must, Should, Could, Won't), så den ikke forveksles med problemerne P1–P5. Historierne står i prioriteret rækkefølge. **MVP** er de fire Must-historier. De dækker de to prioriterede brugerflows nedenfor, ét for hver målgruppe. Won't står under [Bevidst udeladt](#bevidst-udeladt-wont).

| ID | Historie | Rolle | Prioritet | MVP |
| --- | --- | --- | --- | --- |
| US1 | Dagens liste delt på områder | Medarbejder | Must | ✅ |
| US2 | Anbefalet rabat for varen | Medarbejder | Must | ✅ |
| US3 | Kvittering for et område | Medarbejder | Must | ✅ |
| US4 | Genvurdering kl. 14 af varer, der ikke sælger | Souschef | Must | ✅ |
| US5 | Rabatregel pr. varegruppe | Souschef | Should | |
| US6 | Overblik over nedsatte varer, rabat og skønnet salg pr. kategori | Souschef | Should | |
| US7 | Opfølgning på kvitteringer | Souschef | Should | |
| US8 | Udfaldet af genvurderingen | Souschef | Should | |
| US9 | Fordeling af områder om morgenen | Souschef | Could | |
| US10 | Bestil en ekstra måling | Souschef | Could | |

### Prioriterede brugerflows (Must)

#### Flow A – Medarbejderen: morgenens datotjek (US1, US2, US3)

1. Medarbejderen logger ind med sin bruger i egen butik.
2. Medarbejderen åbner dagens liste. Listen viser sin dækning: at den kun rummer varer med gul etiket fra den offentlige kilde, og hvornår de er målt. For hvert område ser medarbejderen antal varer, reglen og om området er kvitteret.
3. Medarbejderen tjekker varerne på listen i sit område.
4. For hver vare ser medarbejderen den anbefalede rabat og grunden. Medarbejderen godkender rabatten eller vælger en anden (højst 50 %) og sætter prisen i Nettos eget system som i dag (scanner, printer gul etiket).
5. Medarbejderen laver de øvrige datotjek i området manuelt som i dag: varer uden gul etiket med dato i dag eller i morgen og kassation af udløbne varer.
6. Medarbejderen kvitterer for området. Næste vagt kan se kvitteringen.

**Acceptkriterier**:

1. **Givet** en medarbejder er logget ind i Netto Støberiet, **når** medarbejderen åbner dagens liste, **så** ser medarbejderen butikkens områder med antal varer, regel og kvitteringsstatus, tidspunktet for den måling, listen bygger på, og teksten om, at listen kun rummer varer med gul etiket, og at øvrige datotjek og kassation laves manuelt.
2. **Givet** medarbejderen har tjekket varerne på listen og lavet de manuelle datotjek i området "Mejeri & køl", **når** medarbejderen kvitterer som morgenhold, **så** står området som kvitteret med "morgenhold" og klokkeslæt, og aftenholdet ser det samme på sin liste.
3. **Givet** hele flowet er gennemført, **når** man ser, hvad radaren har gemt, **så** er den eneste registrering kvitteringen for området, og radaren har hverken sat eller sendt en pris.

#### Flow B – Souschefen: genvurdering kl. 14 (US4)

Flowet kan gennemføres uden US8 og US10. Ekstra måling (US10) og registrering af udfaldet (US8) er udvidelser.

1. Souschefen logger ind med sin bruger i egen butik.
2. Souschefen åbner listen over nedsatte varer, der ikke sælger, og ser, hvor gamle tallene er.
3. For hver vare ser souschefen rabat, antal nu og ved sammenligningsmålingen, tidspunktet for sammenligningsmålingen og en anbefalet ny rabat.
4. Souschefen sætter de valgte varer på dagens genvurderingsliste med en ny rabat (højst 50 %). Status er "afventer".
5. Souschefen (eller en medarbejder) sætter prisen i Nettos eget system. Når nedmærkningen er bekræftet, sætter souschefen status til "sat ned".

**Udvidelser:** Før trin 2 kan souschefen bestille en ny måling (US10). Efter trin 5 kan souschefen registrere, om varen blev solgt eller kasseret (US8).

**Acceptkriterier**:

1. **Givet** souschefen er logget ind i Netto Støberiet kl. 14, og en nedsat vare har 6 stk. både i seneste måling og i seneste måling mindst 3 timer før, **når** souschefen åbner listen over varer, der ikke sælger, **så** står varen der med en anbefalet ny rabat og grunden "antallet er ikke faldet i 3 timer".
2. **Givet** souschefen sætter varen på genvurderingslisten med 45 %, **når** genvurderingen gemmes, **så** har den status "afventer", og listen over varer, der ikke sælger, viser, at varen er på genvurderingslisten.
3. **Givet** prisen er sat i Nettos system, **når** souschefen bekræfter nedmærkningen, **så** skifter status fra "afventer" til "sat ned". Uden en persons bekræftelse forbliver status "afventer".

### Tværgående acceptkriterier

1. **Første opstart uden data:** **Givet** radaren har endnu ingen målinger, **når** dagens liste, listen kl. 14 eller overblikket åbnes, **så** står der "ingen data endnu", og ingen visning ser ud som en tom liste.
2. **Nul relevante varer:** **Givet** der findes en måling fra i dag, men ingen nedsatte varer har dato inden for reglernes dage, **når** dagens liste åbnes, **så** står der "ingen varer med gul etiket på listen i dag" sammen med målingens tidspunkt.
3. **Offentlig læseadgang:** **Givet** en person er ikke logget ind, **når** personen åbner dagens liste, listen kl. 14, kvitteringerne, reglerne eller overblikket, **så** kan personen se dem, men hvert forsøg på at ændre noget afvises med en besked om at logge ind.
4. **Deaktiveret bruger:** **Givet** en souschef er logget ind, og administratoren deaktiverer brugeren, **når** souschefen derefter prøver at gemme en genvurdering, **så** afvises det med en besked om manglende adgang, og intet gemmes.
5. **Loginspærring:** **Givet** der er tastet forkert adgangskode 5 gange for samme brugernavn inden for 15 minutter, **når** der prøves en sjette gang, også med den rigtige adgangskode, **så** afvises login med en besked om, hvor mange minutter der skal ventes.

---

### User Story 1 – Dagens liste delt på områder (Prioritet: Must · MVP)

**US1:** Som medarbejder vil jeg se dagens liste over varer, der skal tjekkes, delt på områder, så jeg ikke skal gennemgå alle varer.

**Bygger på:** P1, P3 · RC1 · TO-BE-02, TO-BE-03 · brugerrejsen fase 2 ("find varerne", vurderet følelse −2)

**Hvorfor denne prioritet**: Ifølge souschefen bruges det meste af tiden på at kigge varerne igennem (interview 5.1), og i brugerrejsen er fase 2 et moment of truth. Alle varer gennemgås, også bagerst, fordi FIFO ikke altid holdes (interview 2.9, 5 Whys A2). I MVP dækker listen kun varer med gul etiket. Det er en forventet, ikke målt, lettelse.

**Selvstændig test**: Kan testes alene ved at åbne dagens liste for en butik med kendte målinger og tjekke, at de rigtige varer står i de rigtige områder.

**Acceptkriterier**:

1. **Givet** den seneste måling for Netto Støberiet har tre nedsatte mejerivarer med dato i dag eller i morgen og én med dato om 4 dage, **når** medarbejderen åbner dagens liste, **så** står de tre varer under området "Mejeri & køl", og varen med dato om 4 dage står ikke på listen.
2. **Givet** kødpiloten er slået til med 2 dage før datoen, **når** listen åbnes, **så** står en nedsat kødvare med dato i overmorgen på listen og er markeret "pilot". Uden piloten (standardreglen, 1 dag) står den ikke der.
3. **Givet** en nedsat vare har ingen varegruppe i datakilden, **når** listen åbnes, **så** står varen under "Uden kategori" og følger standardreglen.
4. **Givet** listen vises, **når** medarbejderen ser et område, **så** viser området antal varer, reglen (dage før datoen, startrabat og loft) og om det er kvitteret i dag.
5. **Givet** klokken er mellem 7 og 22, og den nyeste vellykkede måling er over 2 timer gammel, **når** listen åbnes, **så** viser listen målingens tidspunkt og en tydelig markering af, at tallene er forældede.

---

### User Story 2 – Anbefalet rabat for varen (Prioritet: Must · MVP)

**US2:** Som medarbejder vil jeg se en anbefalet rabat for varen, så samme vare får samme pris.

**Bygger på:** P2 · RC4, RC5 · TO-BE-05 · brugerrejsen fase 3 ("Hvor meget skal den ned?")

**Hvorfor denne prioritet**: I dag er der ingen fast regel ud over højst 50 %, så samme vare kan få forskellig pris afhængigt af, hvem der står ved hylden (interview 3.3). En fælles anbefaling forventes at gøre prisen ens og beslutningen hurtigere. Effekten er ikke målt.

**Selvstændig test**: Kan testes alene med varer i kendte situationer (over 50 %, sælger, sælger ikke, under startrabatten, for få målinger) og en kendt regel. Det forventede resultat kan regnes i hånden.

**Acceptkriterier**:

1. **Givet** en mejerivare har 20 % rabat, antallet er faldet siden sammenligningsmålingen, og reglen for mejeri har startrabat 25 %, **når** medarbejderen ser varen, **så** er den anbefalede rabat 25 % med grunden "rabatten er under regelens startrabat".
2. **Givet** en vare har 30 % rabat, antallet er ikke faldet i 3 timer, og regelens loft er 50 %, **når** medarbejderen ser varen, **så** er den anbefalede rabat 45 % med grunden "antallet er ikke faldet i 3 timer".
3. **Givet** en vare har 40 % rabat, og antallet er ikke faldet i 3 timer, **når** medarbejderen ser varen, **så** er den anbefalede rabat 50 % (loftet), ikke 55 %.
4. **Givet** en vare har 45 % rabat, antallet er ikke faldet i 3 timer, og regelens loft er 40 %, **når** medarbejderen ser varen, **så** er den anbefalede rabat 45 % med grunden "over regelens loft", ikke 40 %.
5. **Givet** en vare har ingen måling mindst 3 timer før den seneste, og rabatten er på eller over startrabatten og højst 50 %, **når** medarbejderen ser varen, **så** anbefales den nuværende rabat med grunden "for få målinger til at se salget".
6. **Givet** en vare har en målt rabat på 60 %, **når** medarbejderen ser varen, **så** vises 60 % uændret som observation med "kræver manuel vurdering", og der vises ingen anbefalet rabat, uanset om varen sælger.
7. **Givet** to medarbejdere i hver sin butik ser hver sin vare fra samme varegruppe med samme rabat og samme antal ved de to målinger, **når** de ser anbefalingen på samme tid, **så** får de samme anbefalede rabat.
8. **Givet** medarbejderen ser en anbefaling, **når** medarbejderen godkender den eller vælger en anden rabat, **så** ændrer radaren intet i Nettos systemer. Prisen sættes af medarbejderen i Nettos eget system.

---

### User Story 3 – Kvittering for et område (Prioritet: Must · MVP)

**US3:** Som medarbejder vil jeg kvittere for mit område, så næste vagt kan se, hvad der er tjekket.

**Bygger på:** P3 · RC1 · TO-BE-09 · brugerrejsen fase 6 ("Har jeg fået det hele?") · HC-02, HC-10

**Hvorfor denne prioritet**: Skiftende medarbejdere uden overlevering er rodårsagen til, at alt tjekkes igen (5 Whys A5). En kvittering pr. område er den mindste ændring, der giver en overlevering.

**Selvstændig test**: Kan testes alene ved at kvittere for et område og se kvitteringen som en anden bruger.

**Acceptkriterier**:

1. **Givet** medarbejderen er logget ind som morgenhold i egen butik, **når** medarbejderen kvitterer for "Mejeri & køl", **så** står området som kvitteret med hold og klokkeslæt, og alle kan se det med det samme.
2. **Givet** området er kvitteret i dag, **når** nogen prøver at kvittere for det igen, **så** afvises det med en besked om, hvornår og af hvilket hold området allerede er kvitteret.
3. **Givet** to medarbejdere kvitterer for samme område på samme tid, **når** begge sender kvitteringen, **så** gemmes kun én, og den anden får beskeden fra kriterium 2.
4. **Givet** en medarbejder er ikke logget ind, **når** medarbejderen prøver at kvittere, **så** bedes medarbejderen logge ind, og intet gemmes.
5. **Givet** en medarbejder hører til Netto Støberiet, **når** medarbejderen prøver at kvittere i Netto Tranehavevej, **så** afvises det med en besked om manglende adgang.
6. **Givet** en medarbejder har kvitteret for det forkerte område, **når** medarbejderen fortryder kvitteringen samme dag, **så** står området igen som ikke kvitteret.
7. **Givet** det er en ny dag, **når** listen åbnes, **så** står alle områder som ikke kvitteret, og gårsdagens kvitteringer kan stadig ses for gårsdagen.
8. **Givet** medarbejderen vil tilføje en bemærkning til kvitteringen, **når** medarbejderen vælger en, **så** kan der kun vælges mellem udsolgt, flyttet, beskadiget og andet. Der findes intet felt til fri tekst, og en anden værdi afvises.

---

### User Story 4 – Genvurdering kl. 14 af varer, der ikke sælger (Prioritet: Must · MVP)

**US4:** Som souschef vil jeg kl. 14 se nedsatte varer, der ikke sælger, og sætte dem ned igen samme dag, så færre nedsatte varer ender i skraldespanden.

**Bygger på:** P4 · RC4 · TO-BE-10, TO-BE-11 · brugerrejsen fase 7 og souschefens fase C · HC-01

**Hvorfor denne prioritet**: I dag ser butikken først dagen efter på hylden, om en nedsat vare blev solgt, og så er varen tættere på datoen (interview 5.6). Souschefen siger selv, at man godt kunne sætte ned igen samme dag, men at det ikke sker, fordi "det er vanen" (5 Whys B1).

**Selvstændig test**: Kan testes alene med målinger af samme vare med kendte tidspunkter og en souschef, der sætter varen på genvurderingslisten.

**Acceptkriterier**:

1. **Givet** en nedsat vare har 6 stk. kl. 10:05, 8 stk. kl. 12:05 og 6 stk. kl. 14:05, **når** souschefen åbner listen kl. 14:10, **så** står varen som "sælger ikke", fordi antallet kl. 14:05 sammenlignes med kl. 10:05 (seneste måling mindst 3 timer før), og målingen kl. 12:05 tæller ikke.
2. **Givet** en vares antal er faldet fra 6 kl. 11:00 til 4 kl. 14:05, **når** listen åbnes, **så** står varen ikke på listen.
3. **Givet** en vare blev målt første gang kl. 12:05 og igen kl. 14:05, **når** listen åbnes, **så** står varen ikke som "sælger ikke", men med "for få målinger", fordi der ikke findes en måling mindst 3 timer før.
4. **Givet** en vare har samme antal kl. 11:05 og kl. 14:05, præcis 3 timer efter, **når** listen åbnes, **så** bruges målingen kl. 11:05 som sammenligning, og varen står som "sælger ikke".
5. **Givet** souschefen sætter en vare på genvurderingslisten med ny rabat 45 %, **når** genvurderingen gemmes, **så** står varen med 45 % og status "afventer" på dagens genvurderingsliste.
6. **Givet** souschefen skriver en ny rabat på 55 %, **når** souschefen gemmer, **så** afvises det med en besked om, at rabatten højst må være 50 %, og intet gemmes.
7. **Givet** varen allerede står på dagens genvurderingsliste, **når** souschefen prøver at sætte den på igen, **så** afvises det, og den eksisterende genvurdering kan ændres i stedet.
8. **Givet** en medarbejder er logget ind, **når** medarbejderen prøver at sætte en vare på genvurderingslisten, **så** afvises det med en besked om, at kun souschefen må.
9. **Givet** souschefen vælger 2 timer i stedet for 3, **når** listen åbnes, **så** sammenlignes med seneste måling mindst 2 timer før.

---

### User Story 5 – Rabatregel pr. varegruppe (Prioritet: Should)

**US5:** Som souschef vil jeg ændre rabatreglen for en varegruppe, fx kød 2 dage før, så varegrupper med kort tid til salg får en regel, der passer til dem.

**Bygger på:** P5 · RC5 (hypotese) · TO-BE-05 · brugerrejsen fase 5 og souschefens fase D · HC-01, HC-03

**Hvorfor denne prioritet**: RC5 er en hypotese om, at ens regler for alle varegrupper får kød til at blive smidt ud. Data peger i samme retning: kød får i gennemsnit ca. 25 % rabat mod ca. 37 % for mejeri og køl, men det er en stikprøve. Radaren virker med standardreglerne, så det er Should.

**Selvstændig test**: Kan testes alene ved at ændre en regel og se, at dagens liste og anbefalingerne følger den nye regel ved næste visning.

**Acceptkriterier**:

1. **Givet** souschefen er logget ind, **når** souschefen slår kødpiloten til med 2 dage før datoen, startrabat 30 % og loft 50 %, **så** står nedsatte kødvarer med dato i overmorgen på dagens liste i alle butikker ved næste visning, markeret "pilot", og anbefalingerne for kød bruger startrabatten 30 %.
2. **Givet** souschefen skriver startrabat 40 % og loft 30 %, **når** reglen gemmes, **så** afvises den med en besked ved hvert felt, der er forkert.
3. **Givet** souschefen skriver et loft på 60 % eller et antal dage uden for 1–7, **når** reglen gemmes, **så** afvises den med en besked ved feltet.
4. **Givet** varegruppen "Kød & fisk" har sin egen regel, **når** souschefen sletter den eller slår den fra, **så** gælder standardreglen for kød.
5. **Givet** souschefen prøver at slette standardreglen eller slå den fra, **når** ændringen sendes, **så** afvises den med begrundelsen, at radaren ikke kan regne uden standardreglen, og standardreglen er uændret og aktiv.
6. **Givet** en medarbejder er logget ind, **når** medarbejderen prøver at ændre en regel, **så** afvises det med en besked om manglende adgang.

---

### User Story 6 – Overblik pr. kategori (Prioritet: Should)

**US6:** Som souschef vil jeg se et overblik over nedsatte varer, rabat og skønnet salg pr. kategori, så jeg kan se, hvilke varegrupper der har brug for en anden regel.

**Bygger på:** P2, P4, P5 · RC4, RC5 · TO-BE (radarens skøn af salget)

**Hvorfor denne prioritet**: Overblikket viser, om en regelændring ser ud til at virke (US5), og er grundlaget for at måle effekt (princip IX). Det hjælper ikke selve datotjekket, så det er Should.

**Selvstændig test**: Kan testes alene på et kendt sæt målinger, hvor tallene pr. kategori er regnet i hånden på forhånd.

**Acceptkriterier**:

1. **Givet** der er målinger for Netto Støberiet de seneste 7 dage, **når** souschefen åbner overblikket for butikken og perioden, **så** ser souschefen pr. kategori antal nedsatte varer, gennemsnitlig rabat, fordelingen på rabatniveauer, skønnet antal solgt og skønnet andel solgt, og de skønnede tal er markeret som skøn.
2. **Regneeksempel:** **Givet** kategorien har to gule etiketter: A målt 8 → 5 → 2 stk. og B målt 4 → 4 → 6 → 3 stk., **når** overblikket regnes, **så** er skønnet solgt 9 stk. (A: 3 + 3, B: 3, stigningen fra 4 til 6 tæller ikke), nævneren er 14 stk. (højeste antal: A 8, B 6), og skønnet andel solgt er 9 / 14 = 64,3 %.
3. **Givet** en vare forsvandt helt mellem to målinger, **når** overblikket regnes, **så** tæller den som forsvundet, og det sidste fald før den forsvandt tæller ikke som salg.
4. **Givet** souschefen vælger kategorien "Kød & fisk", **når** overblikket vises, **så** vises kun kød.
5. **Givet** målte rabatter på 29,9 %, 30 %, 49,9 % og 50 %, **når** de fordeles på rabatniveauer, **så** havner de i hhv. "rabat < 30 %", "30 % ≤ rabat < 50 %", "30 % ≤ rabat < 50 %" og "rabat ≥ 50 %". En målt rabat over 50 % tæller uændret med i det sidste niveau.

---

### User Story 7 – Opfølgning på kvitteringer (Prioritet: Should)

**US7:** Som souschef vil jeg se, hvilke områder der er kvitteret i dag, og hvilke der mangler, så jeg kan følge op, før vagten slutter.

**Bygger på:** RC1 · TO-BE-09 · souschefens fase B ("Ingen overblik over, hvad der er tjekket")

**Hvorfor denne prioritet**: Kvitteringen (US3) giver først fuld værdi, når nogen følger op på de områder, der mangler. Kræver US3.

**Selvstændig test**: Kan testes ved at kvittere for to af tre områder og se, at opfølgningen viser de to som kvitteret og det tredje som manglende.

**Acceptkriterier**:

1. **Givet** dagens liste har tre områder, og to er kvitteret, **når** souschefen åbner opfølgningen, **så** ser souschefen de to kvitterede områder med hold og klokkeslæt og det tredje som ikke kvitteret.
2. **Givet** en kvittering er fortrudt, **når** opfølgningen åbnes, **så** står området som ikke kvitteret.

---

### User Story 8 – Udfaldet af genvurderingen (Prioritet: Should)

**US8:** Som souschef vil jeg markere, om en genvurderet vare blev solgt eller kasseret, så vi kan se, om genvurderingen kl. 14 mindsker spildet.

**Bygger på:** P4, P5 · TO-BE-11 · princip IX (målt effekt)

**Hvorfor denne prioritet**: Uden udfaldet kan effekten af genvurderingen ikke måles. Det er en udvidelse af Flow B og ikke nødvendigt for selve arbejdet kl. 14.

**Selvstændig test**: Kan testes ved at ændre status på en genvurdering og se tallet pr. status i overblikket.

**Acceptkriterier**:

1. **Givet** en vare står på genvurderingslisten med status "sat ned", **når** souschefen næste morgen registrerer, at den blev solgt, **så** står varen som solgt.
2. **Givet** en genvurderet vare forsvinder fra målingerne, og ingen har registreret et udfald, **når** genvurderingen ses næste dag, **så** er status uændret. Radaren sætter aldrig selv "solgt" eller "kasseret".
3. **Givet** der er genvurderinger i en periode, **når** souschefen åbner overblikket for perioden, **så** ser souschefen antal genvurderede varer pr. status (afventer, sat ned, solgt, kasseret).
4. **Givet** souschefen vælger en status, der ikke findes, **når** ændringen gemmes, **så** afvises den med en besked.

---

### User Story 9 – Fordeling af områder om morgenen (Prioritet: Could)

**US9:** Som souschef vil jeg om morgenen se, hvor mange varer hvert område har på dagens liste, så jeg kan give hvert område en fast ansvarlig.

**Bygger på:** RC1 · TO-BE-01 · souschefens fase A ("Det kommer an på, hvem der er på arbejde", interview 2.2)

**Hvorfor denne prioritet**: Den faste ansvarlige er mest en ny rutine. Radaren støtter den kun med antal varer pr. område, som dagens liste allerede viser (US1).

**Selvstændig test**: Kan testes ved at åbne dagens liste og tjekke antal varer pr. område mod målingen.

**Acceptkriterier**:

1. **Givet** dagens liste har 12 varer i "Mejeri & køl", 5 i "Brød & kager" og 3 i "Kød & fisk", **når** souschefen åbner listen om morgenen, **så** ser souschefen antallet ved hvert område.
2. **Givet** souschefen har fordelt områderne, **når** man ser, hvad radaren har gemt, **så** er der intet gemt om, hvem der har fået hvilket område.

---

### User Story 10 – Bestil en ekstra måling (Prioritet: Could)

**US10:** Som souschef vil jeg kunne bestille en ny måling før genvurderingen, så listen kl. 14 bygger på de nyeste tal.

**Bygger på:** RC4 · TO-BE-10 · HC-08

**Hvorfor denne prioritet**: Der måles i forvejen hver hele time. En ekstra måling er en udvidelse af Flow B, når souschefen vil have tal fra lige nu.

**Selvstændig test**: Kan testes ved at bestille en måling, følge dens status til "færdig" og se, at listerne viser det nye tidspunkt.

**Acceptkriterier**:

1. **Givet** det seneste kald til datakilden er 40 minutter gammelt, **når** souschefen bestiller en måling, **så** får souschefen besked om, at målingen er bestilt, og kan følge status (afventer, kører, færdig, fejl). Når den er færdig, viser listerne det nye tidspunkt.
2. **Givet** den seneste vellykkede måling er 50 minutter gammel, og et kald for 10 minutter siden fejlede, **når** souschefen bestiller en måling, **så** afvises det, og beskeden viser begge dele: at de viste tal er 50 minutter gamle, og at der kan bestilles igen om 5 minutter, fordi ventetiden regnes fra seneste kald, også et fejlet.
3. **Givet** målingen fejler, **når** souschefen ser status, **så** står der "fejl", listerne bygger fortsat på den seneste vellykkede måling og viser dens tidspunkt, og der prøves ikke igen før næste planlagte måling.
4. **Givet** en medarbejder er logget ind, **når** medarbejderen prøver at bestille en måling, **så** afvises det med en besked om manglende adgang.

---

### Edge Cases

- **Ingen data endnu** (første opstart): Visningerne siger "ingen data endnu". Det er noget andet end en måling uden relevante varer, hvor listen siger "ingen varer med gul etiket på listen i dag" og viser målingens tidspunkt.
- **Ingen måling endnu i dag** (før kl. 7, eller fordi målingen fejlede): Listerne bygger på den seneste vellykkede måling og viser dens tidspunkt. Kl. 7–22 markeres tallene som forældede, når målingen er over 2 timer gammel.
- **Datakilden svarer ikke eller afviser kaldet:** Der kommer ingen nye tal. Listerne viser fortsat den seneste vellykkede måling og dens tidspunkt.
- **Vare uden varegruppe:** Står under "Uden kategori" og får standardreglen, også når det er kød. I stikprøven er 38 af de 51 varer uden kategori kød, hvis man ser på varenavnet ([Målinger og fund](../../docs/data/maalinger-og-fund.md), fund 2).
- **Samme vare med flere gule etiketter:** Hver etiket står på sin egen linje og vurderes for sig.
- **Ingen måling mindst 3 timer før:** Varen kan ikke vurderes som "sælger ikke". Grunden siger "for få målinger til at se salget".
- **Antallet går op og ned:** Kun seneste måling og seneste måling mindst 3 timer før sammenlignes. Er antallet nu det samme eller højere, regnes varen som en vare, der ikke sælger.
- **Varen forsvinder mellem to målinger** (udsolgt, kasseret, etiketten fjernet, eller datakilden viser den ikke længere): Tæller ikke som solgt. Overblikket viser den som forsvundet. En genvurdering af varen beholder sin status.
- **Varen er ved loftet og sælger stadig ikke:** Den anbefalede rabat er loftet med grunden "ved loftet". Souschefen beslutter, hvad der skal ske (fx Too Good To Go for brød eller kassation, når datoen er nået).
- **Målt rabat over 50 %:** Vises uændret med "kræver manuel vurdering" og uden rabatforslag (FR-005).
- **Kvittering for et område uden varer på listen:** Er tilladt, fordi listen kun dækker varer med gul etiket, og medarbejderen også laver manuelle datotjek i området. Et område, butikken ikke har haft nedsatte varer i de seneste 7 dage, findes ikke på listen og kan ikke kvitteres.
- **Kvittering eller genvurdering i en anden butik:** Afvises med en besked om manglende adgang. Rabatregler og ekstra målinger er fælles og ikke bundet til en butik.
- **Medarbejder prøver at ændre en regel, en genvurdering eller at bestille en måling:** Afvises med en besked om, at kun souschefen må.
- **En bruger prøver at ændre en butik, en vare eller en måling:** Afvises altid, også for souschefen, fordi de er observeret i datakilden (HC-05).
- **Reglen ændres midt på dagen:** Den nye regel bruges ved næste visning. Gemte kvitteringer og genvurderinger ændres ikke.
- **5 forkerte login-forsøg inden for 15 minutter:** Brugernavnet spærres i resten af perioden, og beskeden siger, hvor længe der skal ventes (HC-09).
- **Bruger deaktiveres af administratoren:** Brugeren mister adgangen med det samme, også midt i en vagt.
- **Nedsat vare, som datakilden holder op med at vise:** Datakilden viser kun varer, der er sat ned eller har ændret antal i går eller i dag. En vare, der blev sat ned for mere end to dage siden og ikke har solgt siden, forsvinder derfor fra listerne, selv om den stadig står på hylden. Det kan ramme kødpiloten.

## Requirements *(mandatory)*

### Functional Requirements

#### Dagens liste og områder (US1, US9)

- **FR-001**: Systemet MUST for en valgt butik vise dagens liste: de nedsatte varer, der skal tjekkes i dag, delt på områder. Et område er det øverste niveau af varegruppen i datakilden (fx Mejeri & køl, Brød & kager, Kød & fisk). Varer uden varegruppe står under "Uden kategori". Butikkens områder er de øverste varegrupper, som butikken har haft nedsatte varer i inden for de seneste 7 dage, plus "Uden kategori". Alle butikkens områder vises, også dem uden varer på listen i dag (med 0 varer). *(US1 · TO-BE-02, TO-BE-03)*
- **FR-002**: En nedsat vare MUST stå på dagens liste, når der er fra 0 til N dage til dens dato, hvor N er "dage før datoen" i varegruppens regel. Standardreglen har N = 1 (dato i dag eller i morgen). For en nedsat vare er datoen tilbuddets slutning i datakilden. *(US1 · TO-BE-03)*
- **FR-003**: I MVP MUST dagens liste kun rumme varer med gul etiket fra den offentlige datakilde. Listen MUST vise sin dækning tydeligt: at varer uden gul etiket ikke er med, og at medarbejderen laver de øvrige datotjek og kassationen manuelt som i dag. *(US1 · TO-BE-analysens "vigtigste hul" · princip I · B2)*
- **FR-004**: For hver vare MUST listen vise varenavn, ny pris, rabat i procent, antal tilbage, datoen og den anbefalede rabat eller "kræver manuel vurdering" (FR-005). For hvert område MUST listen vise antal varer, den regel, der gælder (dage før datoen, startrabat, loft og evt. "pilot"), og om området er kvitteret i dag, med hold og klokkeslæt. *(US1, US3, US9 · TO-BE-01)*

#### Anbefalet rabat (US2)

- **FR-005**: Særtilfælde, der gælder før de andre rabatregler: Er en vares målte rabat over 50 %, MUST rabatten vises uændret som observation med "kræver manuel vurdering", og systemet MUST NOT vise et rabatforslag for varen. *(US2 · princip III · HC-01 · fund 4)*
- **FR-006**: For alle andre nedsatte varer på dagens liste og på listen kl. 14 MUST systemet vise en anbefalet rabat og grunden til den, efter varegruppens regel i denne rækkefølge: (1) sælger varen ikke (FR-015): den nuværende rabat plus 15 procentpoint, dog højst regelens loft; (2) ellers, er rabatten under regelens startrabat: startrabatten; (3) ellers: den nuværende rabat. Anbefalingen MUST aldrig være lavere end den nuværende rabat. Er den nuværende rabat over regelens loft, anbefales den nuværende rabat med grunden "over regelens loft". Findes der ingen sammenligningsmåling (FR-015), MUST grunden sige "for få målinger til at se salget". *(US2 · TO-BE-05 · P2)*
- **FR-007**: Systemet MUST aldrig foreslå en rabat over 50 % (HC-01). *(US2 · interview 3.3)*
- **FR-008**: Anbefalingen MUST kun afhænge af varegruppens regel, varens rabat og varens antal ved de to målinger, der sammenlignes. Samme situation MUST give samme anbefaling, uanset hvem der ser den, og i hvilken butik. *(US2 · P2)*
- **FR-009**: Systemet MUST NOT sætte, ændre eller sende en pris til Nettos systemer (HC-04). Den anbefalede rabat er et forslag. Medarbejderen godkender altid prisen selv eller vælger en anden rabat (højst 50 %) og sætter den i Nettos eget system. Ved genvurderingen kl. 14 er det souschefen, der godkender. *(US2, US4 · princip II · B2)*

#### Kvittering (US3, US7)

- **FR-010**: En medarbejder, der kvitterer som morgenhold eller aftenhold, og en souschef MUST kunne kvittere for et af butikkens områder (FR-001) i egen butik, også når området ingen varer har på dagens liste (HC-06, HC-07). En kvittering for et område, der ikke er et af butikkens områder, MUST afvises. *(US3 · TO-BE-09)*
- **FR-011**: Et område MUST højst kunne kvitteres én gang pr. butik pr. dag, også når to kvitterer på samme tid (HC-02). Et nyt forsøg MUST afvises med en besked om, hvornår og af hvilket hold området allerede er kvitteret. *(US3)*
- **FR-012**: En kvittering MUST indeholde område, dato, klokkeslæt og hold eller rolle som en fast værdi (morgenhold, aftenhold, souschef eller butikschef). Kvitteringer og genvurderinger MAY have én bemærkning valgt blandt de faste værdier udsolgt, flyttet, beskadiget og andet. Der MUST NOT være fri tekst, så der aldrig kan stå navne (HC-10). *(US3, US4 · B4)*
- **FR-013**: En kvittering MUST kunne ses af alle, også næste vagt, så snart den er gemt. Den, der må kvittere, MUST kunne rette eller fortryde en kvittering i egen butik. *(US3)*
- **FR-014**: Souschefen MUST kunne se, hvilke områder der er kvitteret i dag, med hold og klokkeslæt, og hvilke der mangler. *(US7 · souschefens fase B)*

#### Genvurdering kl. 14 (US4, US8)

- **FR-015**: En nedsat vare "sælger ikke", når antallet ved seneste måling er det samme eller højere end ved seneste måling, der ligger mindst 3 timer før (sammenligningsmålingen). En måling præcis 3 timer før tæller med. Målinger imellem de to tæller ikke. Findes der ingen måling mindst 3 timer før, er resultatet "for få målinger", og varen står ikke som "sælger ikke". Souschefen MUST kunne vælge et andet tidsrum fra 1 til 24 timer. *(US4 · TO-BE-10)*
- **FR-016**: Systemet MUST vise en liste over nedsatte varer i en butik, der ikke sælger. For hver vare MUST listen vise rabat, antal nu og ved sammenligningsmålingen, sammenligningsmålingens tidspunkt, datoen, den anbefalede rabat eller "kræver manuel vurdering" (FR-005, FR-006) og om varen allerede står på dagens genvurderingsliste. *(US4 · TO-BE-10)*
- **FR-017**: Souschefen MUST kunne sætte en vare på dagens genvurderingsliste med en ny rabat (over 0 og højst 50 %, HC-01) og en bemærkning (FR-012). En vare MUST højst stå én gang pr. butik pr. dag på listen. *(US4 · TO-BE-11)*
- **FR-018**: En genvurdering MUST starte med status "afventer". Status MUST kun blive "sat ned", når en person har bekræftet, at nedmærkningen er sat i Nettos system. "Solgt" og "kasseret" MUST registreres af en person. Systemet MUST NOT ændre status af sig selv. Er udfaldet ukendt, forbliver status, som den er, og en genvurdering, som ingen har bekræftet, forbliver "afventer". Souschefen MUST kunne ændre status, ny rabat og bemærkning, også efter dagen er gået, og fjerne en vare fra listen. *(US4, US8)*
- **FR-019**: Kun en souschef MUST kunne oprette, ændre og fjerne genvurderinger, og kun i egen butik (HC-06, HC-07). *(US4)*
- **FR-020**: Overblikket MUST kunne vise antal genvurderede varer pr. status for en valgt butik og periode. *(US8 · princip IX)*

#### Rabatregler (US5)

- **FR-021**: Systemet MUST have én standardregel og MAY have én regel pr. varegruppe. En regel angiver antal dage før datoen, varen kommer på dagens liste (1–7), en startrabat og et loft (begge over 0 og højst 50 %, og startrabatten højst lig med loftet) og om reglen er slået til. *(US5 · TO-BE-05 · HC-01)*
- **FR-022**: Har en varegruppe ingen regel, der er slået til, MUST standardreglen gælde. *(US5)*
- **FR-023**: Kun en souschef MUST kunne oprette, ændre og slette regler. En regel gælder varegruppen i alle butikker (princip IV). En regel, der bryder grænserne i FR-021, MUST afvises med en besked ved hvert forkert felt. *(US5 · HC-07)*
- **FR-024**: Standardreglen MUST altid være slået til og MUST NOT kunne slettes eller slås fra (HC-03). Et forsøg MUST afvises med en begrundelse. *(US5)*
- **FR-025**: En regel for Kød & fisk med 2 dage før datoen er en betinget pilot, indtil butikken har afklaret både tjekdatoen (hvornår kød skal på listen) og nedmærkningsdatoen (hvornår det skal sættes ned). Piloten MUST kun gælde, når en souschef har slået den til, og MUST være markeret "pilot", hvor reglen eller dens varer vises. Indtil da gælder standardreglen for kød. 30 % er en foreslået startrabat. *(US5 · RC5 · TO-BE-analysen)*
- **FR-026**: En ændret regel MUST bruges på dagens liste og i anbefalingerne, næste gang de vises. Gemte kvitteringer og genvurderinger ændres ikke. *(US5)*

#### Overblik (US6)

- **FR-027**: Overblikket MUST pr. varegruppe vise antal nedsatte varer, gennemsnitlig rabat, fordelingen på rabatniveauerne rabat < 30 %, 30 % ≤ rabat < 50 % og rabat ≥ 50 %, skønnet antal solgt, skønnet andel solgt og antal varer, der forsvandt mellem to målinger. Det MUST kunne filtreres på butik, varegruppe og periode. *(US6 · P2, P5)*
- **FR-028**: Skønnet antal solgt (tælleren) MUST være summen af alle fald i stk. mellem to på hinanden følgende målinger af samme gule etiket. Stigninger tæller ikke. Nævneren MUST være det højeste antal stk., hver gul etiket har haft i perioden, lagt sammen for etiketterne. Skønnet andel solgt er tæller divideret med nævner. En vare, der forsvinder helt mellem to målinger, MUST NOT tælles som solgt, men MUST tælles som forsvundet. *(US6 · P4)*

#### Ekstra måling (US10)

- **FR-029**: Souschefen MUST kunne bestille en ekstra måling og følge dens status (afventer, kører, færdig, fejl). Bestillingen MUST afvises, hvis det seneste kald til datakilden er under 15 minutter gammelt, uanset om det var planlagt eller bestilt, og om det lykkedes (HC-08). En måling dækker alle butikker i postnummeret. *(US10)*
- **FR-030**: Systemet MUST skelne mellem to tider og vise dem hver for sig: hvor gamle de viste tal er (seneste vellykkede måling), og hvornår der kan bestilles igen (regnet fra seneste kald, også et fejlet). Fejler en måling, MUST listerne fortsat bygge på den seneste vellykkede måling. *(US10 · HC-08)*

#### Tværgående

- **FR-031**: En bruger MUST logge ind med et brugernavn af formen rolle og nummer (fx souschef-1) og en adgangskode. Hver bruger har rollen medarbejder eller souschef og hører til én butik. Kun administratoren opretter brugere, og en deaktiveret bruger MUST miste adgangen med det samme. *(princip IV · B14 · HC-10)*
- **FR-032**: Alle MUST kunne se dagens liste, listen kl. 14, kvitteringer, genvurderinger, regler og overblikket uden at logge ind. Alle ændringer MUST kræve login og følge adgangsmatrixen i constitution, princip IV. Et afvist forsøg MUST give en besked, der siger, om brugeren mangler at logge ind eller mangler adgang. *(HC-06, HC-07 · B14)*
- **FR-033**: Butikker, varer og målinger MUST NOT kunne ændres af nogen bruger (HC-05). *(princip II)*
- **FR-034**: Hver visning, der bygger på målinger, MUST vise tidspunktet for den måling, den bygger på, og markere tallene som forældede efter grænsen i NFR-001. Findes der ingen målinger, MUST visningen sige "ingen data endnu", og det MUST kunne skelnes fra en måling uden relevante varer. *(princip VII)*
- **FR-035**: Skøn og antagelser MUST være markeret, hvor de vises, så de ikke kan forveksles med målte tal. Slagsen for hver vist værdi står i tabellen "Viste værdier og deres slags". *(princip I)*
- **FR-036**: En indtastning, der bryder en regel, MUST afvises med en besked på dansk ved hvert forkert felt, og intet fra indtastningen MUST gemmes. *(alle ændrende historier)*

### Non-Functional Requirements

| ID | Krav | Begrundelse for tallet |
| --- | --- | --- |
| **NFR-001** | **Datafriskhed:** Hver visning, der bygger på målinger, viser målingens tidspunkt. Kl. 7–22 markeres tallene som forældede, når den nyeste vellykkede måling er over 2 timer gammel. | Der måles hver hele time. Med 2 timer kan én måling udeblive uden advarsel, men ikke to i træk (princip VII). |
| **NFR-002** | **Indsamling:** Mindst 95 % af de planlagte målinger i hver uge lykkes. | 16 planlagte målinger om dagen giver 112 om ugen. 95 % tillader højst 5 udeblevne (princip VII). |
| **NFR-003** | **Besked ved afvist bestilling:** Afvises en bestilt måling, viser beskeden i hele minutter både, hvor gamle de viste tal er, og hvornår der kan bestilles igen. | Souschefen skal kunne afgøre, om det er værd at vente. De to tider kan være forskellige, når et kald er fejlet (FR-030). Selve kaldgrænserne (HC-08) står i planen. |
| **NFR-004** | **Ventetid:** Mål: dagens liste, listen kl. 14 og overblikket vises på højst 2 sekunder i mindst 95 % af visningerne på en telefon i butikken. Målet skal afprøves i butikken. | Medarbejderen står ved hylden med varer i hånden og skal ikke vente. 2 sekunder er projektets grænse (antagelse). Hvordan der måles, står i planen. |
| **NFR-005** | **Adgang:** 100 % af ændringer uden login eller med forkert rolle afvises efter adgangsmatrixen (princip IV, HC-07). Kravet om egen butik gælder kun kvitteringer og genvurderinger (HC-06): ændringer i en anden butik afvises 100 %. Rabatregler og ekstra målinger er fælles for alle butikker og testes særskilt for rolle uden butikskrav. | Eksamensopgaven kræver en løsning uden sikkerhedshuller, og en souschef må kun ændre butiksbundne data i sin egen butik (B14). |
| **NFR-006** | **Loginspærring:** Højst 5 forkerte login-forsøg pr. brugernavn pr. 15 minutter. I drift holder spærringen også, når systemet genstartes (HC-09). | 5 forsøg giver plads til tastefejl. 15 minutter begrænser gæt til højst 480 pr. brugernavn pr. døgn. |
| **NFR-007** | **Anonymitet:** 0 personnavne i data og visninger. Brugernavne er rolle og nummer, og hold, roller og bemærkninger har faste værdier (HC-10). | Souschefen gav samtykke "uden navn" (B4), og casen kræver ingen persondata. Uden fri tekst kan et navn ikke skrives ind. |
| **NFR-008** | **Brug ved hylden:** Dagens liste, den anbefalede rabat og kvitteringen kan bruges på en telefonskærm, der er 360 punkter bred (antagelse), uden at rulle til siden. En kvittering kræver højst 2 handlinger fra dagens liste (vælg område, bekræft). | PDA'en er Nettos system, så radaren bruges på en telefon ved siden af (TO-BE-analysen, antagelser). Kvitteringen må ikke gøre datotjekket længere (P3). |
| **NFR-009** | **Genskabelse:** Alle målinger kan genskabes fuldt ud fra de gemte svar fra datakilden. Registrerede data (kvitteringer, genvurderinger, regler og brugere) kan genskabes fra en sikkerhedskopi. Begge dele er afprøvet før aflevering (princip VIII, HC-11). | Datakilden viser kun i går og i dag ([fakta og kilder](../../docs/projekt/fakta-og-kilder.md) [18]), så historikken findes kun i radarens egne kopier. |

### Key Entities *(include if feature involves data)*

- **Butik**: En Netto-butik i datakilden med navn og adresse. Hver bruger, kvittering og genvurdering hører til én butik.
- **Vare**: En vare med stregkode, navn og varegruppe. Varegruppen kan mangle.
- **Nedsættelse (gul etiket)**: Én nedsat vare i én butik med normalpris, ny pris, rabat, antal tilbage og tilbuddets start og slut. Samme vare kan have flere gule etiketter på én gang.
- **Måling**: Et øjebliksbillede af alle nedsættelser i postnummerets butikker på ét tidspunkt. Hver måling gemmes uændret (princip VIII).
- **Kald til datakilden**: Hvert forsøg på at hente en måling, planlagt eller bestilt, med tidspunkt og om det lykkedes. Ventetiden for en ny bestilling regnes fra det seneste kald.
- **Område**: Øverste niveau af en varegruppe, som butikken har haft nedsatte varer i inden for de seneste 7 dage, eller "Uden kategori". Det er det, en kvittering gælder for.
- **Rabatregel**: Gælder én varegruppe i alle butikker: dage før datoen, startrabat, loft, om den er slået til og om den er en pilot. Standardreglen findes altid og er altid slået til.
- **Dagens liste, anbefaling, "sælger ikke" og skønnet salg**: Beregnes af radaren ud fra målingerne og reglerne og følger altid de nyeste målinger.
- **Kvittering**: Et område, der er tjekket i en butik på en dag, med hold eller rolle, klokkeslæt og en eventuel fast bemærkning.
- **Genvurdering**: En nedsat vare på souschefens liste for en dag med status (afventer, sat ned, solgt, kasseret), ny rabat og en eventuel fast bemærkning.
- **Bestilt måling**: Souschefens anmodning om en måling nu med tidspunkt og status.
- **Bruger**: Brugernavn (rolle og nummer), rolle (medarbejder eller souschef), butik og om brugeren er aktiv. Aldrig et personnavn.

### Viste værdier og deres slags

Princip I deler alle værdier i fire slags: **observeret** (målt i datakilden), **registreret** (indtastet af en bruger), **skøn** (beregnet af radaren) og **antagelse** (sat af projektet uden måling).

| Værdi | Vises i | Slags | Bemærkning |
| --- | --- | --- | --- |
| Butikkens navn og adresse | Alle visninger | Observeret | |
| Varenavn og varegruppe | Dagens liste, listen kl. 14, overblik | Observeret | "Uden kategori" sættes af radaren, når datakilden ingen varegruppe har |
| Normalpris, ny pris og rabat (kr. og %) | Dagens liste, listen kl. 14 | Observeret | Vises uændret, også over 50 % ("kræver manuel vurdering") |
| Antal tilbage | Dagens liste, listen kl. 14 | Observeret | |
| Tilbuddets slutning | Dagens liste, listen kl. 14 | Observeret | At den bruges som varens dato, er en antagelse |
| Målingens tidspunkt | Alle visninger, der bygger på målinger | Observeret | |
| Gennemsnitlig rabat og rabatniveau pr. varegruppe | Overblik | Observeret | Regnet direkte af de målte rabatter |
| Hvornår der kan bestilles igen | Souschefens visning | Skøn | Regnet fra seneste kald |
| Hvilke varer der står på dagens liste | Dagens liste | Skøn | Ud fra datoen og reglen |
| "Sælger ikke" og sammenligningsmåling | Listen kl. 14 | Skøn | Grænsen på 3 timer er en antagelse |
| Anbefalet rabat og grund | Dagens liste, listen kl. 14 | Skøn | Trinnet på 15 procentpoint er en antagelse |
| Skønnet antal solgt og skønnet andel solgt | Overblik | Skøn | At et fald i antal er salg, er en antagelse |
| Forsvundne varer | Overblik | Skøn | Årsagen kendes ikke |
| Kvittering (område, hold, klokkeslæt, bemærkning) | Dagens liste, opfølgning | Registreret | |
| Genvurdering (status, ny rabat, bemærkning) | Listen kl. 14, overblik | Registreret | |
| Rabatregel (dage før, startrabat, loft, slået til, pilot) | Dagens liste, reglerne | Registreret | Startværdierne er antagelser fra projektet, indtil souschefen ændrer dem |
| Bestilt måling (status) | Souschefens visning | Registreret | |
| Brugerens rolle og butik | Efter login | Registreret | Sat af administratoren |

## Success Criteria *(mandatory)*

### Measurable Outcomes

Kortere datotjek, ens priser og mindre spild er **forventede effekter**. De er ikke målt endnu, og der findes ingen sammenlignelig målt baseline for kassation.

- **SC-001**: **Tid til datotjek.** Median-tiden for morgenholdets datotjek er mindst 20 % kortere i 5 hverdage med radaren end i 5 hverdage uden. **Målemetode:** Start = første vare i første område tjekkes. Slut = sidste område er kvitteret, eller den sidste vare er håndteret, hvis der måles uden radaren. Samme butik, samme ugedage og samme opgaveomfang før og efter: alle områder, inklusive de manuelle datotjek af varer uden gul etiket og kassation. Antal nedsatte varer pr. dag skrives ned, fordi det svinger meget (36–121 pr. måling i stikprøven). **Begrundelse:** Souschefen skønner 2–3 timer i dag (interview 2.10). Det er ikke målt. MVP dækker kun varer med gul etiket, så TO-BE-analysens mål om under 1 time forventes ikke. Under 20 % kan forskellen skyldes dagenes forskellige antal varer (antagelse).
- **SC-002**: **Overlevering.** På mindst 9 af 10 hverdage er alle områder kvitteret, før morgenvagten slutter. **Målemetode:** Nævner = hverdage i afprøvningen. Tæller = dage, hvor hvert område, butikken har fordelt den dag, er kvitteret før morgenvagtens sluttid, som butikken oplyser før afprøvningen (RC1).
- **SC-003**: **Første brug.** Mindst 3 af 3 testpersoner, der ikke har brugt radaren før, finder deres område på dagens liste og kvitterer for det uden hjælp på under 2 minutter. **Målemetode:** Tidtagning fra listen åbnes, til kvitteringen er gemt.
- **SC-004**: **Ens anbefaling.** 100 % ens anbefalinger i mindst 10 par af ens situationer i accepttesten, på tværs af brugere og butikker. **Målemetode:** Hvert par har samme regel, samme rabat og samme antal ved de to målinger, der sammenlignes. Om butikken faktisk sætter ens priser, er en forventet effekt, som kun kan ses i Nettos eget system.
- **SC-005**: **Loftet holder.** 0 rabatforslag og 0 registrerede rabatter over 50 % (HC-01). **Målemetode:** Accepttest med varer over 50 %, på 50 % og ved loftet og en gennemgang af alle registrerede genvurderinger og regler før aflevering.
- **SC-006**: **Genvurdering kl. 14.** Souschefen gennemgår listen og registrerer sine beslutninger på under 15 minutter, når listen har op til 20 varer. **Målemetode:** Tidtagning fra listen åbnes, til den sidste vare har en beslutning (på genvurderingslisten eller bevidst sprunget over). 15 minutter og 20 varer er antagelser: det skal kunne passe ind i en almindelig eftermiddag.
- **SC-007**: **Udfald af genvurderingen.** Mindst 50 % af de genvurderede varer med kendt udfald ender som solgt, opgjort over mindst 2 uger. **Målemetode:** Nævner = genvurderinger med status solgt eller kasseret. Afventer og sat ned tælles og vises for sig og indgår ikke. Der findes ingen baseline, fordi butikken i dag ikke sætter ned igen samme dag (interview, 5 Whys B1). Målet er en antagelse.
- **SC-008**: **Kødpiloten** (kun hvis piloten slås til). Skønnet andel solgt for Kød & fisk (FR-028) er mindst 5 procentpoint højere i 2 uger med piloten end i de 2 uger før, i de samme butikker. **Målemetode:** Samme definition af tæller og nævner i begge perioder, og antal kødetiketter skrives ned. 5 procentpoint er en antagelse om, hvad der skal til, før forskellen ikke kan skyldes de få kødvarer (72 kødvarer i stikprøven). RC5 er en hypotese, som piloten skal støtte eller afkræfte.
- **SC-009**: **Feedback.** Mindst én person fra Netto (butiks- eller distriktschef) og mindst 2 medarbejdere på morgenholdet har vurderet radaren, og vurderingen er skrevet ned med rolle og dato, uden navn (princip IX).

## Assumptions

- **Datakilde:** Salling Groups offentlige data om nedsatte varer er den eneste eksterne kilde (princip I). De viser kun varer med gul etiket, som er sat ned eller har ændret antal i går eller i dag ([fakta og kilder](../../docs/projekt/fakta-og-kilder.md) [18]), og de har ingen salgstal.
- **Dækning i MVP:** Dagens liste dækker kun varer med gul etiket. Varer uden gul etiket og kassationen håndteres manuelt som i dag (beslutning 2026-11-29). Nettos egne datoer kræver skriftlig tilladelse (B2).
- **Målinger:** Der måles hver hele time kl. 7–22 (16 målinger om dagen) for de tre Netto-butikker i postnummer 2450. Kaldgrænserne (HC-08) står i planen.
- **Varens dato:** For en nedsat vare bruges tilbuddets slutning som varens dato (antagelse).
- **Områder:** Et område er det øverste niveau af en varegruppe fra datakilden, og grænsen på 7 dage er en antagelse (beslutning 2026-11-29). Butikkens fysiske områder, fx reoler, kendes ikke.
- **Salg:** Et fald i antal mellem to målinger regnes som salg, selv om det også kan være kassation eller flytning (antagelse fra TO-BE-analysen).
- **"Sælger ikke":** Sammenligning med seneste måling mindst 3 timer før (brugerrejsen, souschefens fase C). De 3 timer er en antagelse.
- **Trin på 15 procentpoint:** Projektets antagelse, ikke fra butikken.
- **Startregler:** Projektets forslag, indtil souschefen ændrer dem (antagelse): Standard 1 dag, startrabat 25 %, loft 50 % · Mejeri & køl 1 dag, 25 %, 50 % · Brød & kager 1 dag, 30 %, 50 % · Kød & fisk som pilot: 2 dage, foreslået startrabat 30 %, loft 50 %.
- **Kødpiloten:** Indtil butikken har afklaret tjekdato og nedmærkningsdato, styrer "2 dage før" både, hvornår kød kommer på listen, og hvornår det får en anbefaling. Om de to datoer skal være forskellige, er et åbent spørgsmål til butikken (RC5).
- **Godkendelse af prisen:** Medarbejderen godkender prisen ved selv at sætte den i Nettos system. Radaren registrerer ikke den enkelte pris om morgenen, kun kvitteringen for området. Souschefens nye rabat kl. 14 registreres i genvurderingen.
- **Udstyr:** Radaren ses på en telefon eller pc ved siden af PDA'en, ikke på PDA'en (TO-BE-analysen).
- **Tider:** Alle tider vises i dansk tid.
- **Brugere:** Administratoren opretter brugerne. Hver bruger hører til én butik og har rollen medarbejder eller souschef.
- **Fælles regler:** En rabatregel gælder i alle butikker (projektvalg, princip IV).
- **Analysen til rapporten:** Dashboardet til faget Forretningsdesign og analytics (B12) bruger de samme data, men er ikke en brugerfunktion i denne spec.
- **Ikke målt endnu:** Tid, følelser og effekt er ikke målt. Målene under Success Criteria er forventede effekter og antagelser, indtil de er målt.

### Kendte forskelle mellem spec og prototype (2026-11-29)

Prototypen blev bygget før spec'en. Forskellene herunder er kendte nu og skal blive til opgaver i `tasks.md`. Converge bruges bagefter til at efterprøve, at de er lukket, og til at finde flere. Den udskyder dem ikke.

| # | Spec | Prototypen i dag | Krav |
| --- | --- | --- | --- |
| D1 | Målt rabat over 50 %: "kræver manuel vurdering" og intet forslag | Foreslår at beholde rabatten (fx 60 %), når varen sælger, eller loftet, når den ikke sælger | FR-005, FR-007 · HC-01 |
| D2 | Bemærkninger er faste valg (udsolgt, flyttet, beskadiget, andet) | Fri tekst på op til 300 tegn på kvitteringer og genvurderinger | FR-012 · HC-10 |
| D3 | Ventetid for bestilling regnes fra seneste kald, også et fejlet, og vises adskilt fra dataenes alder | Ventetiden regnes fra seneste vellykkede måling, og de to tider vises ikke hver for sig | FR-029, FR-030, NFR-003 · HC-08 |
| D4 | Hver visning viser målingens tidspunkt og markerer forældede tal | Dagens liste viser ikke målingens tidspunkt, og intet markeres som forældet | FR-034, NFR-001 |
| D5 | "Ingen data endnu" skelnes fra "ingen varer på listen i dag" | Begge giver en tom liste | FR-034 |
| D6 | Dagens liste viser sin dækning (kun gul etiket, resten manuelt) | Ingen tekst om dækning | FR-003 |
| D7 | Kødreglen er en betinget pilot, som souschefen slår til, og er markeret "pilot" | Kødreglen med 2 dage er slået til fra start og ikke markeret | FR-025 |
| D8 | Varer uden varegruppe står under "Uden kategori" | Står under "Ukendt" | FR-001 |
| D9 | Der kan kun kvitteres for butikkens områder: de øverste varegrupper med nedsatte varer i de seneste 7 dage og "Uden kategori" | En kvittering kan gælde en vilkårlig tekst som område | FR-001, FR-010 |
| D10 | Standardreglen kan hverken slettes eller slås fra, og det håndhæves to steder | Afvises kun ét sted (HC-03 står som hul) | FR-024 · HC-03 |
| D11 | Loginspærringen holder efter en genstart i drift | Spærringen nulstilles ved genstart (HC-09 står som hul) | NFR-006 · HC-09 |
| D12 | Anbefalingen er aldrig lavere end den nuværende rabat. Over regelens loft anbefales den nuværende rabat ("over regelens loft") | Anbefaler loftet, når varen ikke sælger, også når det er lavere end den nuværende rabat | FR-006 |

**Skal efterprøves** (ikke tjekket mod prototypen endnu): opfølgningen på kvitteringer (FR-014), antal genvurderinger pr. status i overblikket (FR-020), rabatniveauernes grænser (FR-027), beskeden ved loginspærring og brug på en telefonskærm (NFR-008).

## Kendte begrænsninger

Sådan oplever brugerne begrænsningerne:

- **Salget er et skøn.** Radaren ser kun, at antallet falder. Et fald kan også være kassation eller flytning, og en vare, der forsvinder helt mellem to målinger, tælles ikke som solgt.
- **Dagens liste kender kun varer med gul etiket.** Varer, der endnu ikke er sat ned, og kassationen håndteres manuelt som i dag.
- **Tallene er højst så friske som den seneste vellykkede måling**, normalt under en time, mere hvis en måling fejler.
- **Varer uden varegruppe får standardreglen**, også når det er kød.
- **Varer kan forsvinde fra listerne**, når datakilden holder op med at vise dem: en vare, der blev sat ned for mere end to dage siden og ikke har solgt siden, vises ikke længere.
- **Frugt og grønt er ikke med i stikprøven** fra de tre butikker ([Målinger og fund](../../docs/data/maalinger-og-fund.md), fund 3), selv om souschefen siger, at der er meget spild ved grønt (interview 5.2). Det vides ikke, om grønt slet ikke sættes ned med gul etiket.
- **Rabatter på 50 % eller mere findes i data:** 12 % af rækkerne i stikprøven (97 af 796), højest 71,3 %. Over 50 % vises de uændret med "kræver manuel vurdering", selv om butikkens regel er højst 50 %.
- **Data dækker tre butikker i ét postnummer.** Andre butikker kan se anderledes ud.
- **Radaren kan ikke se kassation.** Den registreres i Nettos eget system. Radaren kender kun de udfald af genvurderinger, som en person registrerer.

## Bevidst udeladt (Won't)

| Udeladt | Begrundelse |
| --- | --- |
| At radaren sætter eller sender priser til Nettos systemer (automatisk nedmærkning, elektroniske hyldeforkanter) | Anbefaling, ikke automatik (princip II, HC-04, TOWS WT2). Salget er kun et skøn, så ansvaret for prisen skal blive i butikken |
| Datoer for varer uden gul etiket i MVP | Den offentlige kilde har dem ikke. Medarbejderen tjekker dem manuelt som i dag (beslutning 2026-11-29) |
| Adgang til PDA'en, MyStore og andre interne Netto-systemer | Kræver skriftlig tilladelse fra lederen (B2, princip I) |
| Fri tekst i kvitteringer og genvurderinger | Der må aldrig kunne stå navne (HC-10, B4). Faste bemærkninger rækker |
| Registrering af, hvilken person der er ansvarlig for et område | Ingen personnavne (HC-10, B4). Fordelingen er en rutine, og kvitteringen viser holdet |
| Rabatregler pr. butik | Fælles regler er et projektvalg (princip IV). Adgangsmatrixen og HC-06 skal ændres først |
| Oprettelse af brugere i løsningen | Kun administratoren opretter brugere (princip IV) |
| Kundeapp eller nedsatte varer i Netto+-appen | Stor indsats og ukendt effekt (brugerrejsen, mulighed 6, og TOWS WO3) |
| Integration med Too Good To Go | Aftenholdets proces er uændret (TO-BE-12) |
| Registrering af spild og kassation for alle varer | Sker i Nettos system med PDA'en (interview 4.4). Radaren registrerer kun udfaldet af genvurderinger |
| Flere postnumre og alle ca. 550 Netto-butikker | Beskrives som en driftsovervejelse i planen, men bygges ikke (princip VII) |
| Salgsprognoser | For få dage med målinger, og enkelhed (princip VII) |
| Frugt og grønt | Ikke med i stikprøven (fund 3). Skal afklares med butikken |

## Sporbarhed

| User story | Problem og rodårsag | TO-BE | Krav | HC og beslutninger | Succes |
| --- | --- | --- | --- | --- | --- |
| US1 Dagens liste | P1, P3 · RC1 | TO-BE-02, TO-BE-03 | FR-001–FR-004, FR-034 | B2 | SC-001, SC-003 |
| US2 Anbefalet rabat | P2 · RC4, RC5 | TO-BE-05 | FR-005–FR-009 | HC-01, HC-04 · B2 | SC-004, SC-005 |
| US3 Kvittering | P3 · RC1 | TO-BE-09 | FR-010–FR-013 | HC-02, HC-06, HC-07, HC-10 · B4, B14 | SC-002, SC-003 |
| US4 Genvurdering kl. 14 | P4 · RC4 | TO-BE-10, TO-BE-11 | FR-015–FR-019 | HC-01, HC-06, HC-07 | SC-005, SC-006 |
| US5 Rabatregel | P5 · RC5 (hypotese) | TO-BE-05 | FR-021–FR-026 | HC-01, HC-03, HC-07 | SC-008 |
| US6 Overblik | P2, P4, P5 · RC4, RC5 | Radarens skøn af salget | FR-027, FR-028, FR-035 | Princip I | SC-008 |
| US7 Opfølgning på kvitteringer | RC1 | TO-BE-09 | FR-014 | HC-02 | SC-002 |
| US8 Udfaldet af genvurderingen | P4, P5 | TO-BE-11 | FR-018, FR-020 | HC-07 | SC-007 |
| US9 Fordeling af områder | RC1 | TO-BE-01 | FR-004 | HC-10 · B4 | SC-002 |
| US10 Ekstra måling | RC4 | TO-BE-10 | FR-029, FR-030 | HC-08 | NFR-001, NFR-003 |
| Tværgående | – | – | FR-031–FR-036 | HC-05, HC-06, HC-07, HC-09, HC-10 · B14 | NFR-001–NFR-009 |


==================================================================
## FIL: specs/001-madspilds-radar/plan.md
==================================================================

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
| O4 | B15–B21 er skrevet i beslutningsloggen af AI'en | Planen bygger på dem | **Lukket 30/11:** godkendt af projektgruppen (B22) |
