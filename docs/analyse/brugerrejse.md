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
