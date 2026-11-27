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
