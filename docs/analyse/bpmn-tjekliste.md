# BPMN-tjekliste: AS-IS nedmærkning

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Tjeklisten bruges til at kontrollere, at AS-IS-diagrammet bruger de rigtige BPMN-symboler og følger underviserens seks guidelines. Den lå først i et regneark (16.–17/11). Her er den opdateret, så den passer med den nuværende BPMN-fil: [`docs/bpmn/AS-IS_Nedmaerkning.bpmn`](../bpmn/AS-IS_Nedmaerkning.bpmn).

| Begreb | Forklaring |
|---|---|
| **BPMN** | Business Process Model and Notation: en standard for at tegne forretningsprocesser med faste symboler. |
| **Pool** | En stor ramme for én deltager, fx butikken eller kunden. |
| **Lane** | En række inde i en pool, fx én rolle eller ét hold. |
| **Task (opgave)** | Én opgave, tegnet som en afrundet kasse. *User task* laves i et system, *manual task* laves med hænderne. |
| **Gateway** | En rude ◇, hvor flowet deler sig. *Exclusive*: kun én vej vælges. *Parallel* (+): alle veje på én gang. |
| **Event (hændelse)** | En cirkel. *Start* og *end* viser, hvor processen begynder og slutter. Et ur betyder *timer*, en kuvert betyder *message* (besked). |
| **Sequence flow** | Fuld pil: rækkefølgen inde i en pool. |
| **Message flow** | Stiplet pil: en besked mellem to pools. |
| **Association** | Prikket linje, der forbinder en note med et symbol. |
| **Data object** | Et ark med knækket hjørne: et dokument eller en ting, der bliver lavet, fx den gule etiket. |
| **Text annotation** | En note i diagrammet. Bruges her til problemerne ⚡ og RACI. |
| **VA, NNVA, NVA** | Lean-mærker: *value adding* (værdiskabende), *necessary non-value adding* (nødvendig, men ikke værdiskabende) og *non-value adding* (spild). |

---

## Symboler

| Byggeklods | Symbol | Status | I modellen nu | Ændret siden regnearket |
|---|---|---|---|---|
| Pool | Stor ramme | ✅ På plads | 4 pools: Too Good To Go (app), Kunde, Netto-butik (datotjek og nedmærkning) og Salling Group centrale systemer (MyStore) | Too Good To Go er ny. MyStore er nu en pool i stedet for en database |
| Lane | Rækker inde i poolen | ✅ På plads | 3 lanes i butikken: Aftenhold, Souschef/butikschef og Morgenhold (medarbejdere) | Aftenhold er ny |
| Task | Afrundet kasse | ✅ På plads | 10 opgaver: PROC-01 til PROC-10 (2 user tasks i MyStore og 8 manuelle) | PROC-09 og PROC-10 er nye |
| Exclusive gateway | Rude ◇ | ✅ På plads | 4 beslutninger: "Hvad viser datoen?", "Allerede nedsat?", "Foreslår systemet en pris?" og "Flere varer i området?". Plus 2 gateways uden navn, der samler vejene igen | "Allerede nedsat?" er ny |
| Parallel gateway | Rude med + | ➖ Ikke brugt | Intet i processen sker samtidig | |
| Start event (timer) | Cirkel med ur | ✅ På plads | "Morgenvagt starter (dagligt / hver 3. dag pr. område)" | Hvor tit er tilføjet |
| Start event (message) | Cirkel med kuvert | 🆕 Tilføjet | "Kunde viser Too Good To Go-kvittering" (aftenholdet) | Ny |
| End event | Tyk cirkel | ✅ På plads | "Datotjek afsluttet" og "Pose udleveret" | "Pose udleveret" er ny |
| Sequence flow | Fuld pil | ✅ På plads | Rækkefølgen af opgaverne | |
| Message flow | Stiplet pil | ✅ På plads | 7 beskeder (M1–M7), se tabellen herunder | Flere beskeder |
| Association | Prikket linje | ✅ På plads | Forbinder noterne med opgaverne | |
| Database | Tønde | ➖ Ikke brugt mere | MyStore vises nu som en pool med beskeder | Ændret |
| Data object | Ark med knækket hjørne | ✅ På plads | Gul etiket, som PROC-05 laver | |
| Problem-markør ⚡ | Lyn (underviserens egen markør, slide 34) | ✅ På plads | P1–P5 som noter | P5 er ny |

### Opgaverne

| ID | Opgave | Lane | Type | Lean | ⭐ |
|---|---|---|---|---|---|
| PROC-01 | Fordel datotjek pr. område. I praksis tilfældigt: dem, der er på arbejde | Souschef/butikschef | Manuel | NNVA | |
| PROC-02 | Gennemgå alle varer i området, også bagerst | Morgenhold | Manuel | NVA | ⭐ |
| PROC-03 | Log ind i MyStore på PDA og scan varen til nedmærkning | Morgenhold | User task | NNVA | ⭐ |
| PROC-04 | Vurdér rabat selv ud fra datoen (højst 50 %) | Morgenhold | Manuel | NVA | ⭐ |
| PROC-05 | Print gul etiket og sæt den på varen | Morgenhold | Manuel | VA | ⭐ |
| PROC-06 | Fjern udløbet vare fra hylden | Morgenhold | Manuel | NNVA | |
| PROC-07 | Nedskriv varen i MyStore (scan, årsag: dato) | Morgenhold | User task | NNVA | ⭐ |
| PROC-08 | Smid varen ud (kassation) | Morgenhold | Manuel | NVA | |
| PROC-09 | Fjern gammel gul etiket, så varen kan sættes ned igen | Morgenhold | Manuel | NVA | |
| PROC-10 | Pak Too Good To Go-pose foran kunden (grønt, brød og brødhuset, ca. 1–3 poser) | Aftenhold | Manuel | VA | |

⭐ = et sted, hvor projektets løsning kan hjælpe.

### Beskederne

| ID | Besked | Fra | Til |
|---|---|---|---|
| M1 | Nedsat vare med gul etiket på hylden | PROC-05 | Kunde |
| M2 | Nedmærkning registreres (vises i Food Waste API) | PROC-05 | Salling Group |
| M3 | Nedskrivning (årsag: dato) registreres | PROC-07 | Salling Group |
| M4 | Viser kvittering | Kunde | Aftenhold (start) |
| M5 | Too Good To Go-pose | PROC-10 | Kunde |
| M6 | Kvittering i appen | Too Good To Go | Kunde |
| M7 | Prisforslag | Salling Group | PROC-03 |

> [!TIP]
> M2 er koblingen til projektets data: når en vare sættes ned, bliver det registreret centralt, og det er det, [Food Waste API'et](../data/datakilde-salling-api.md) viser.

---

## Guidelines

Underviserens seks guidelines for et godt procesdiagram (slide 31).

| Nr | Guideline | Status | Kommentar |
|---|---|---|---|
| 1 | Kronologi fra venstre mod højre | ✅ Opfyldt | |
| 2 | Defineret start og slut | ✅ Opfyldt | To starthændelser (timer og besked) og to sluthændelser |
| 3 | Definerede roller (RACI) | ✅ Opfyldt | Fra interviewet 17/11: de medarbejdere, der udfører datotjekket, har også selv ansvaret (R = A). Fordelingen er tilfældig. Tabellen står i [AS-IS-analysen](as-is-analyse.md) |
| 4 | Artefakter, hvis nødvendigt | ✅ Opfyldt | Gul etiket (data object). MyStore vises som pool |
| 5 | Standardiseret sprog | ✅ Opfyldt | Alle opgaver er udsagnsord + navneord, fx "Print gul etiket" |
| 6 | Let forståeligt | ✅ Opfyldt | 10 opgaver og 4 beslutninger (før 8 og 3) |

---

## Problemerne i diagrammet

Problemerne P1–P5 står som noter i diagrammet. Beskrivelse, Lean-spild, procestrin og rodårsager står samlet i [Problemer og rodårsager](problemer-og-rodaarsager.md).

**Kilde:** Regnearket "AS-IS Nedmærkning – BPMN-tjekliste" (revision 10) og BPMN-filen fra 17/11. Kolonnen "I modellen nu" er læst direkte fra BPMN-filen.
