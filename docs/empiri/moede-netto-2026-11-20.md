# Mødeforberedelse fredag 20/11

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> **Målet med mødet:** at finde ud af, om Netto vil være case i mit eksamensprojekt, og i så fald hvilket emne og hvilken kontaktperson.
> **Mødet er en succes, hvis jeg går derfra med:** (1) et ja, et nej eller et "måske, hvis …", (2) et emne, (3) en kontaktperson og (4) en dato for næste skridt.
> **Den vigtigste regel:** jeg præsenterer i ca. 8 minutter og **lytter** resten af tiden.

Overblik: [Oversigten](../README.md) · Præsentation: [Slides](https://claude.ai/artifact/EKQkwAAKL9GU262EKqrijs) · AS-IS: [FigJam](https://www.figma.com/board/eVVG4bzLCXEHQAdfb9Sehf/Untitled?node-id=5-103) · Analyse: [AS-IS-analysen](../analyse/as-is-analyse.md)

---

## 1. De 25 minutter

| Tid | Hvad | Slides |
|---|---|---|
| 0–2 min | Tak for tiden. Hvem jeg er, og hvad jeg håber på | Forside, Hvem er jeg |
| 2–8 min | Målet, udfordringen, data og ideen | Mål → Næste skridt (15 slides) |
| 8–20 min | **Dialog.** Jeg stiller spørgsmål og skriver ned | Jeres prioritet |
| 20–25 min | Konkrete aftaler: emne, kontaktperson, dato | Næste skridt |

> [!TIP]
> **Hvis tiden løber**
> Spring "Hvad Netto får ud af det" og "Tidsplan" over, og sig dem med ord. Dialogen er vigtigere end slides.

---

## 2. Slide for slide: hvad jeg siger

| # | Slide | Det vil jeg have, de husker | Det siger jeg (kort) |
|---|---|---|---|
| 1 | **Madspilds-radaren** | Hvorfor jeg er her | "Tak for de 25 minutter. Jeg bruger ca. 8 på at vise, hvad jeg har undersøgt, og resten på at høre, hvad der er vigtigst for jer." |
| 2 | **Hvem er jeg** | Jeg kender butikken indefra | "Jeg er lukkeleder i Netto og læser IT-arkitektur. I december–januar skal vi løse et rigtigt problem for en rigtig virksomhed. Jeg vil gerne, at det er Netto." |
| 3 | **Salling Groups eget mål** | Jeres mål er mit udgangspunkt | "Madspildet er faldet fra 2,8 % i 2015 til 1,8 % i 2024. Målet er en halvering inden 2030, altså ca. 1,4 %. Det er min udregning. Er det også jeres oplevelse, at det sidste stykke er det sværeste?" |
| 4 | **Udfordringen** | Vi ved ikke, hvilken rabat der virker | "Vi sætter varer ned hver dag i 553 butikker. Men min oplevelse er, at vi ikke samler viden om, hvilke rabatter der får varerne solgt. **Har I allerede den viden centralt?**" |
| 5 | **Sådan gør vi i dag (AS-IS)** | Jeg har kortlagt processen | "Her er datotjek og nedmærkning, som jeg oplever det. De røde felter er spild. Er der noget, jeg har misforstået?" |
| 6 | **Mejeri og køl fylder mest** | Data findes allerede | "Det er offentlige data fra Salling Groups eget API, tre butikker i 2450. Mejeri og køl er ca. to tredjedele. Det er en stikprøve, ikke en konklusion." |
| 7 | **Rabat fra 20 til 67 %** | Hullet: API'et husker ikke | "Rabatten ligger i gennemsnit på 36 %. Men API'et viser kun nuet. Det husker ikke, om varen blev solgt. Det er det hul, projektet vil lukke." |
| 8 | **Idéen** | Indsamle → huske → beregne → anbefale | "Et system, der henter de offentlige data hvert 15. minut, gemmer dem og kan se mønstre over tid. Kun offentlige data, ingen interne systemer." |
| 9 | **Casen** | Projektet er en rigtig skoleopgave | "Det er et tværfagligt projekt i fire fag. Netto er casevirksomheden, og opgaven starter 23/11." |
| 10 | **Hvad Netto får** | Gratis analyse udefra | "I får en procesanalyse, indsigt fra data, en prototype og en rapport, som I frit kan bruge eller lade ligge." |
| 11 | **Krav fra eksamen** | Hvad skolen kræver af os | "Vi skal lave procesanalyse, forretningsanalyse, krav og arkitektur. Derfor beder jeg om interviews og observation." |
| 12 | **Hvad vi beder om** | Lidt tid, ingen interne systemer | "En kontaktperson, 2–3 interviews, lov til at observere og ét feedbackmøde. I bestemmer, hvad der må stå i rapporten." |
| 13 | **Tidsplan** | Det tager ikke meget af jeres tid | "Opgaven starter 23/11. Interviews i uge 48–49. Feedbackmøde i uge 50–51. Eksamen i januar." |
| 14 | **Jeres prioritet** | **Her stopper jeg og lytter** | "Hvor gør det mest ondt i butikkerne i dag? Madspild er mit forslag, men vi følger gerne jeres prioritet." |
| 15 | **Næste skridt** | Konkret aftale | "Hvis I er med: I vælger emne og kontaktperson, vi aftaler første interview i uge 48, og jeg sender en kort projektbeskrivelse til godkendelse." |

### Mit ekstra kort: AS-IS i FigJam
Slide 5 viser en forenklet AS-IS. Det fulde diagram er mit stærkeste kort, så jeg har FigJam åbent i en fane.
- **Hvornår:** ved slide 5 (AS-IS), hvis de vil se detaljerne, eller i dialogen ved slide 14.
- **Hvad jeg siger:** "Jeg har tegnet, hvordan datotjek og nedmærkning foregår i min butik, ud fra mine egne observationer. **Er det sådan, det ser ud i jeres andre butikker?**"
- **Pas på:** sig, at det er **min** butik og **mine** observationer, ikke Nettos officielle proces.

### Nyt fra interviewet med souschefen (17/11)
Det her styrker min fortælling, fordi det ikke kun er mine egne observationer længere. Se [Interview med souschef (17/11)](interview-souschef-2026-11-17.md).
- **Kød og grønt giver mest spild** ifølge souschefen. Mine API-data viser flest nedsatte varer i mejeri og køl. Sig det ærligt: "Data og erfaring peger ikke helt samme vej. Det er netop derfor, det er værd at undersøge."
- **Salget af gul-klistrede varer kan ikke ses i butikken**, heller ikke i PDA'en. Man ser først dagen efter på hylden, om varen er væk. Det er mit stærkeste punkt, for det er præcis det hul, Madspilds-radaren vil lukke med de offentlige data.
- **Rabatten må højst være 50 %.**
- **Kun grønt, brød og brødhuset** har Too Good To Go. Kød, som har mest spild, har ingen ekstra kanal.
- **Pas på:** sig "en souschef i en Netto-butik", aldrig navne.

---

## 3. Tal, jeg skal kunne udenad

| Tal | Hvad | Kilde |
|---|---|---|
| **2,8 % → 1,8 %** | Madspild i Salling Groups danske butikker, 2015 → 2024 | Salling Groups hjemmeside (casemappen) |
| **~1,4 %** | Halvering i 2030. **Min egen udregning** | Halvdelen af 2,8 % |
| **553** | Netto-butikker i Danmark pr. 31.12.2024 | Salling Group, pressemeddelelse |
| **36 %** | Gennemsnitlig rabat i mine stikprøver | Egen indsamling fra API'et |
| **20–67 %** | Laveste og højeste rabat i mine stikprøver | Egen indsamling |
| **ca. 2/3** | Andel mejeri og køl af de nedsatte varer | Egen indsamling |
| **39 → 44** | Nedsatte varer i 3 butikker, tidligere på dagen → kl. 17:35, 16/11 | Egen indsamling |

> [!WARNING]
> **Opdatér torsdag**
> Torsdag har jeg flere målinger fra `hent.sh`. Graferne på slide 6 og 7 skal opdateres med dem, og så siger jeg "X målinger over 4 dage" i stedet for "to stikprøver".

---

## 4. Ord, jeg skal kunne forklare på 10 sekunder

| Ord | Sådan siger jeg det |
|---|---|
| **API** | En dør ind til data, som computere kan bruge. Salling Group har en offentlig dør til nedsatte varer. |
| **Collector** | Et lille program, der henter data fra API'et med faste mellemrum og gemmer dem. |
| **Sell-through** | Hvor stor en andel af de nedsatte varer, der bliver solgt. |
| **AS-IS / TO-BE** | Processen som den er i dag / som den kunne blive. |
| **BPMN** | Et standard-tegnesprog til processer. |
| **Lean-spild** | Arbejde, der ikke skaber værdi for kunden, fx at lede efter varer. |
| **Prototype / POC** | En første, fungerende version, der viser, at ideen kan lade sig gøre. Ikke et færdigt system. |
| **Dashboard** | En skærm med de vigtigste tal og grafer samlet ét sted. |

---

## 5. Spørgsmål, de måske stiller, og gode svar

| Spørgsmål                                                         | Mit svar                                                                                                                                                                                                                    |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| *"Hvordan kan I se, om en vare er solgt, ud fra API'et?"*         | "API'et viser lagerantallet for hver nedsat vare. Når vi måler ofte, kan vi se det falde. Men et fald kan også være kassation. Derfor har vi brug for jeres viden om processen. Det er en indikation, ikke et sikkert tal." |
| *"Har vi ikke allerede det her?"*                                 | "Det er netop det, jeg gerne vil vide. Hvis I har, kan projektet fokusere på noget andet, fx selve processen i butikken."                                                                                                   |
| *"Vi har jo elektroniske hyldeforkanter og systemer til priser."* | "Det har jeg læst offentligt om. Det er godt, så kan et projekt måske bygge videre på det. Hvad er det, de ikke løser i dag?"                                                                                               |
| *"Må I overhovedet bruge API'et?"*                                | "Ja, det er Salling Groups offentlige udvikler-API. Jeg har min egen gratis nøgle og bruger det efter vilkårene."                                                                                                           |
| *"Hvad skal I bruge fra os?"*                                     | "Tid, ikke systemer: en kontaktperson, 2–3 interviews, observation og ét feedbackmøde."                                                                                                                                     |
| *"Hvad med fortrolighed?"*                                        | "I bestemmer, hvad der må stå i rapporten. Vi skriver gerne under på en fortrolighedsaftale. Vi bruger ikke internt materiale uden skriftlig tilladelse."                                                                   |
| *"Hvem er i gruppen?"*                                            | Ærligt: "Gruppen dannes nu. Hvis I er med, vælger jeg en gruppe, der vil arbejde med Netto. Jeg kan komme med dem til et kort ekstra møde."                                                                                 |
| *"Hvad sker der med resultatet bagefter?"*                        | "Det er et studieprojekt, ikke et system, I skal tage i brug. I får rapporten og præsentationen og repoen på offentlig kan bruge dem frit."                                                                                 |
| *"Hvorfor madspild?"*                                             | "Fordi det er jeres eget mål, fordi data findes offentligt, og fordi jeg ser processen hver uge."                                                                                                                           |
| *"Hvad har du set i butikken?"*                                   | Vis FigJam. Fortæl om FIFO, at varer sættes ned to gange, og at det tager tid. **Ingen navne, ingen interne tal.**                                                                                                          |

---

## 6. Mine spørgsmål (i prioriteret rækkefølge)

1. **Hvor gør det mest ondt i butikkerne lige nu:** madspild, vareopfyldning eller noget helt tredje?
2. **I butikken kan vi ikke se, om de gul-klistrede varer bliver solgt. Har I de tal centralt, fx om hvilken rabat der virker?**
3. **Hvorfor har kød ikke en ekstra kanal som Too Good To Go, når der er mest spild der?**
4. **Er AS-IS-diagrammet sådan, det ser ud i jeres andre butikker?**
5. **Hvem ville være den rigtige kontaktperson** for et studieprojekt?
6. **Har I en standardaftale for studieprojekter**, fx om fortrolighed?
7. Må jeg bruge udvalgte oplysninger om processen, fx hvordan prisforslaget i MyStore virker? **Kan jeg få det på mail?**
8. Hvad har I allerede prøvet, som ikke virkede?

> [!TIP]
> **Skriv svarene ned ordret**
> Det, de siger, er data til rapporten (med deres tilladelse). Brug deres egne ord.

---

## 7. Det gør jeg ikke

- Jeg nævner **ingen interne tal** og intet fra **My Netto** eller medarbejderportalen.
- Jeg nævner **ingen navne** på kolleger eller ledere.
- Jeg **lover ikke** et færdigt system. Det er en prototype og en analyse.
- Jeg kritiserer ikke min egen butik. Jeg siger "processen", ikke "mine kolleger".
- Jeg kalder ikke stikprøver for konklusioner. Jeg siger "indikation".

---

## 8. Svage punkter, jeg skal kende

| Svaghed | Sådan håndterer jeg den |
|---|---|
| Data er kun stikprøver fra 3 butikker | Sig det selv, før de gør. Det er en start, ikke et bevis. |
| ~1,4 % er min egen udregning | Står allerede på sliden. Sig det højt. |
| Lagerfald ≠ salg | Sig det selv (se svaret i afsnit 5). Det viser, at jeg forstår data. |
| Gruppen er ikke på plads | Vær ærlig, og tilbyd et ekstra møde med gruppen. |
| Netto har måske allerede en løsning | Det er fint. Spørg, hvad den ikke løser. Fokus-sliden giver alternativer. |

---

## 9. Efter mødet

**Inden for 24 timer:** send en kort mail.
> Tak for mødet i dag. Som aftalt: [emne], kontaktperson [rolle], første interview i uge 48. Jeg sender en kort projektbeskrivelse senest [dato]. Venlig hilsen, Mohsen

**Mødereferat** (skriv det samme dag i en ny note):
- Dato og deltagere (roller, ikke navne)
- Hvad de sagde om emnet (ordret, hvor det er muligt)
- Hvad vi aftalte
- Hvad jeg må bruge i rapporten, og hvad jeg ikke må

---

## 10. Øveplan

| Dag | Øvelse |
|---|---|
| Onsdag | Læs denne note. Sig slide 1–12 højt med tidtagning. Mål: højst 8 minutter |
| Torsdag | Opdatér graferne. Øv igen. Svar højt på de 10 spørgsmål i afsnit 5 uden at kigge |
| Fredag morgen | Kør `./hent.sh`. Åbn præsentationen og FigJam i to faner. Læs afsnit 6 og 7 én gang til |
