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

---

# 6. Infrastruktur *(skridt 11)*
> Compose-diagram, `docker-compose.yml`, netværk og servicenavne, porte, volumes, `.env`.
> Drift: on-prem vs. cloud for 553 butikker. Begrund med kvalitetsattributterne.

---

# 7. Udvikling og test
## 7.1 Spec-drevet udvikling *(skridt 12)*
> Hvordan blev hvert Spec Kit-trin brugt? Hvad ændrede I efter clarify og converge? Hvordan kontrollerede I AI'ens kode?

## 7.2 Testplan og resultater *(skridt 13b)*

| # | Testniveau | Hvad testes | Forventet | Resultat |
|---|---|---|---|---|
| T1 | Unit | | | |
| T2 | Unit | | | |
| T3 | Integration | | | |
| T4 | Integration | | | |
| T5 | Accept (US…) | | | |
| T6 | Accept (US…) | | | |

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
