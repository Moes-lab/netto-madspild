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
