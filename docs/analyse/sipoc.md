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
