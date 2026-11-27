# Præsentation: møde med Netto 20/11

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Præsentationen blev brugt til mødet med Netto fredag 20/11. Den har 14 slides i fem dele: hvem jeg er, Nettos mål og processen i dag, hvad data viser, idéen og samarbejdet, og planen. Tallene er fra 20/11 (12 målinger, 675 nedsatte varer). De nyeste tal står i [Målinger og fund](../data/maalinger-og-fund.md). Forberedelsen til mødet står i [Mødeforberedelse](../empiri/moede-netto-2026-11-20.md).

| Begreb | Forklaring |
|---|---|
| **Slide** | Én side i en præsentation. |
| **Talernoter** | Noter til den, der præsenterer. De vises ikke for publikum. |
| **Problemformulering** | Det spørgsmål, projektet vil besvare. |
| **Afgrænsning** | Hvad projektet handler om, og hvad det ikke handler om. |
| **Prototype** | En første, fungerende udgave af en løsning, der viser, hvad der er muligt. |

Teksten er gengivet fra slides. Talernoterne er rettet for stavefejl. Arbejdsstedet er gjort anonymt. Originalen: [Slides: Madspilds-radaren](https://claude.ai/artifact/EKQkwAAKL9GU262EKqrijs).

---

## Del 1: Hvem jeg er, og hvorfor jeg kontakter Netto

### Slide 1: Madspilds-radaren

> **Hvordan kan Netto bruge data om nedsatte varer til at få flere af dem solgt og færre smidt ud?**

**Talernoter:** Hej, og tak fordi I har været åbne for en samtale og et muligt samarbejde. Jeg vil fortælle lidt om mig og projektet. Jeg viser, hvad jeg har undersøgt, og bruger resten af tiden på at høre, hvad der er vigtigst for jer, og på at finde ud af, om Netto vil være case i mit eksamensprojekt. Jeg har kaldt projektet Madspilds-radaren, og det har en problemformulering.

### Slide 2: Hvem er jeg

*Jeg kender butikken indefra og har værktøjerne til at analysere den.*

| | |
|---|---|
| **I butikken** | Lukkeleder i en Netto-butik. Jeg ser nedmærkning, opfyldning og kassation hver uge. |
| **På studiet** | IT-arkitektur på Erhvervsakademi København. I dette semester har jeg haft forretningsprocesser, systemudvikling, softwarearkitektur og data. |

**Talernoter:** Pointen her: Jeg er ikke en studerende, der har fundet Netto på Google. Jeg arbejder i butikken og kender processerne. Projektet er et gruppeprojekt på 3–5 studerende og afsluttes med en rapport og en mundtlig eksamen i januar.

---

## Del 2: Nettos eget mål, udfordringen og processen i dag

### Slide 3: Salling Groups eget mål

*Madspildet er næsten halveret. Det sidste stykke er det sværeste.*

| Tal | Betydning |
|---|---|
| **2,8 %** | Madspild i de danske butikker i 2015 (udgangspunkt) |
| **1,8 %** | Madspild i 2024 |
| **ca. 1,4 %** | Målet i 2030: en halvering i forhold til 2015 |

**Talernoter:** Alle tal her er offentlige og kommer fra Salling Groups egen hjemmeside. Sætningen om, at de sidste procentpoint er de sværeste, er min egen vurdering, ikke deres. Spørg gerne: Er det også jeres oplevelse?

Kilde: [Fakta og kilder](../projekt/fakta-og-kilder.md), kilde 6.

### Slide 4: Udfordringen

*Vi sætter varer ned hver dag i 553 butikker. Men hvilke rabatter får dem faktisk solgt?*

| | |
|---|---|
| **I dag** | Rabatten vælges ud fra dato, regler og erfaring. |
| **Det mangler** | Et billede over tid: Hvilke kategorier, rabatniveauer og tidspunkter virker, og hvilke gør ikke? |

**Talernoter:** Vær forsigtig her: Det er min hypotese ud fra det, jeg ser i butikken. Souschefen bekræfter, at salget af gul-klistrede varer ikke kan ses i butikken. Spørg direkte: Har I de tal centralt? Har I allerede den viden? Hvis ja, er det fint, så kan projektet fokusere på noget andet. Hvis nej, er det et godt sted at starte.

### Slide 5: Processen i dag (AS-IS)

*Sådan foregår nedmærkning i dag i min butik.*

| Trin | Hvad sker der |
|---|---|
| 1. Fordel | Dem, der er på arbejde, tager et område. Det er tilfældigt. |
| 2. Tjek | Alle varer gennemgås, også dem bagerst. |
| 3. Nedsæt | Scan i appen, vælg rabat, sæt gul etiket. |
| 4. Næste dag | Først nu ser man på hylden, om varen er solgt. Hvis ikke, sættes den ned igen eller smides ud. |

| Problem | Forklaring |
|---|---|
| **Tid** | Alt skal tjekkes, fordi de ældste varer ikke altid står forrest. Det tager ca. 2–3 timer i en stor butik. |
| **Rabat** | En tommelfingerregel og højst 50 % rabat. Ingen fast procent, så samme vare kan få forskellig pris. |
| **Feedback** | Salget af gul-klistrede varer kan ikke ses, heller ikke i PDA'en. Først næste dag ser vi på hylden, om varen er væk. Så er det ofte for sent. |

**Talernoter:** Sig tydeligt: Det her er min egen butik og mine egne observationer, ikke Nettos officielle proces. Vis gerne det store diagram i FigJam bagefter. Spørg: Er det sådan, det ser ud i jeres andre butikker? Hvad har jeg misforstået? De tre kasser nederst er de problemer, projektet vil undersøge: tid, uens rabat og manglende feedback. Jeg har gennemgået processen med en souschef. Nævn ingen navne. Souschefen bekræftede: salget af gul-klistrede varer kan ikke ses i butikken, heller ikke i PDA'en.

---

## Del 3: Hvad offentlige data allerede viser

### Slide 6: Seks ud af ti nedsatte varer er mejeri og køl

| Kategori | Andel |
|---|---|
| Mejeri & køl | 60 % |
| Brød & kager | 27 % |
| Kød & fisk | 4 % |
| Andet / ukendt | 9 % |

- 12 målinger på 6 dage, 11/11 til 20/11
- 675 nedsatte varer talt i alt
- Tre Netto-butikker i 2450 København SV. Samme vare kan tælle med i flere målinger. En stikprøve, ikke en konklusion.
- Men: ifølge en samtale med souschefen er der mest spild ved kød og grønt. Kød er kun 4 % af de nedsatte varer.

**Talernoter:** Jeg har hentet de offentlige data 12 gange over 6 dage. Mejeri og køl er 60 %, brød og kager 27 %. Kød er kun 4 %, selv om souschefen siger, at der er mest spild ved kød og grønt. Data peger ikke samme vej. Måske bliver kød smidt ud i stedet for at blive sat ned? Det er netop derfor, det er værd at undersøge.

> [!NOTE]
> **Efter mødet:** En del af varerne under "Andet / ukendt" er kødvarer uden kategori, fx medister og hakket kød. Tæller man dem med, er kød ca. 9 % af de nedsatte varer. Frugt og grønt findes slet ikke i data. Se [Målinger og fund](../data/maalinger-og-fund.md).

### Slide 7: Fra 36 til 110 nedsatte varer

*Antal nedsatte varer i de tre butikker ved hver måling.*

| Dato | Kl. | Antal |
|---|---|---|
| 11/11 | 10 | 52 |
| 16/11 | 13 | 39 |
| 16/11 | 17 | 44 |
| 16/11 | 18 | 44 |
| 16/11 | 22 | 42 |
| 17/11 | 08 | 38 |
| 17/11 | 10 | 36 |
| 17/11 | 21 | 74 |
| 18/11 | 09 | 64 |
| 18/11 | 14 | 60 |
| 19/11 | 09 | 72 |
| 20/11 | 10 | 110 |

**Rabat fra 7 % til 71 %, gennemsnit 36 %.**

| Rabatniveau | Andel af varerne |
|---|---|
| Under 30 % | 42 % |
| 30–49 % | 46 % |
| 50 % og mere | 12 % |

**Talernoter:** Antallet svinger meget, fra 36 til 110 nedsatte varer, og i morges var der flest. Rabatten går fra 7 til 71 %, og næsten halvdelen af varerne får under 30 %. Men hvad blev solgt? API'et viser kun, hvordan det ser ud lige nu. Det husker ikke, om varen blev solgt. Det er det hul, projektet vil lukke.

---

## Del 4: Idéen, casen, krav og hvad et samarbejde giver begge parter

### Slide 8: Idéen

*Madspilds-radaren husker det, API'et glemmer.*

| Trin | Hvad |
|---|---|
| 1. Indsamle | Henter de offentlige data om nedsatte varer hvert 15. minut. |
| 2. Huske | Gemmer hver måling, så man kan se lageret falde i løbet af dagen. |
| 3. Beregne | Hvor stor en andel bliver solgt pr. kategori, rabat og tidspunkt? |
| 4. Anbefale | Et overblik til butikken om hvilken rabat, hvornår og på hvilke varer. |

### Slide 9: Casen

*Hvad er projektet?*

> **Hvordan kan Netto bruge data om nedsatte varer til at gøre nedmærkningen mere effektiv og mindske madspildet?**

Afgrænsning: Datotjek og nedmærkning i butikken. Offentlige data fra Salling Groups API. En prototype og en rapport.

**Talernoter:** Pointen: Projektet er afgrænset og ufarligt for jer. Vi rører ikke jeres systemer. Problemformuleringen er et udkast, og jeg vil gerne have jeres ord på, hvad problemet egentlig er. Spørg: Er det det rigtige spørgsmål at stille?

### Slide 10: Hvad Netto får ud af det

*Et grundigt blik udefra på en proces, uden at det koster jer andet end lidt tid.*

| | |
|---|---|
| **Procesanalyse** | Nedmærkningen kortlagt, som den er i dag (AS-IS), med spild og rodårsager, og et forslag til, hvordan den kan blive (TO-BE). |
| **Indsigt fra data** | Mønstre i kategorier, rabatniveauer og tidspunkter på tværs af butikker. |
| **Prototype** | Et fungerende system og et dashboard, der viser, hvad der er muligt. |
| **Anbefalinger** | En rapport med konkrete forslag, som I frit kan bruge eller lade ligge. |

**Talernoter:** Vær ærlig: Det er et studieprojekt, ikke et system, Netto skal tage i brug. Men det er et grundigt stykke arbejde af 3–5 studerende over 4 uger. Rapporten og præsentationen kan deles med jer.

### Slide 11: Uddannelsens krav til casen

*Hvad eksamen kræver, og hvad det betyder for jer.*

| Krav fra uddannelsen | Det betyder for Netto |
|---|---|
| En rigtig virksomhed som case | Vi beskriver forretning, proces og IT på et overordnet niveau |
| Gruppe på 3 studerende | Én kontaktperson for hele gruppen |
| Analyse og egen løsning | Vi designer og bygger selv en prototype, uden for jeres systemer |
| Rapport på højst 30 sider | Læses af undervisere fra EK. I kan læse den først |

**Talernoter:** Det her viser, at projektet har faste rammer og en slutdato. Vær ærlig: Selve opgaven udleveres først 23/11, så detaljerne kan ændre sig. Rapporten bedømmes af undervisere fra EK (intern censur). Tilbyd, at Netto læser rapporten igennem, før den afleveres, så intet fortroligt kommer med.

> [!NOTE]
> Slide 2 og 10 siger 3–5 studerende, mens slide 11 siger 3. Ret det, hvis præsentationen bruges igen.

### Slide 12: Hvad vi beder om

*Lidt tid og et par døre, der står åbne.*

| Hvad | Omfang |
|---|---|
| En fast kontaktperson | En person, vi kan stille spørgsmål til undervejs |
| Interviews | 2–3 samtaler à 30 min, fx med en butikschef og en fra driftsudvikling |
| Observation | Lov til at følge nedmærkningen i 1–2 butikker |
| Feedback | Et kort møde, hvor vi viser løsningen og hører jeres vurdering |
| Fortrolighed | I bestemmer, hvad der må stå i rapporten. Vi bruger ikke internt materiale uden lov. |

**Talernoter:** Det vigtigste: Vi har ikke brug for adgang til interne systemer eller interne tal. Rapporten læses af lærere og en censor, og I bestemmer, hvad der må stå i den. Spørg, om de har en standardaftale for studieprojekter.

---

## Del 5: Plan, fokus og næste skridt

### Slide 13: Tidsplan

*Fire ugers projekt, eksamen i januar.*

| Hvornår | Hvad |
|---|---|
| 23/11 | Eksamensopgaven udleveres. Casen skal være på plads. |
| Uge 48–49 | Interviews og observation. Analyse af processen. |
| Uge 50–51 | Løsning, prototype og et feedbackmøde med jer. |
| Januar | Aflevering og eksamen. Rapporten kan deles med jer. |

**Talernoter:** Datoerne er fra semesterplanen: opgaven udleveres 23/11, eksamensprojektet kører i uge 48–51, og eksamen ligger i uge 1–3. Det betyder, at jeres travleste periode, juleugerne, kun berøres af ét kort feedbackmøde.

### Slide 14: Tak for tiden

**Talernoter:** Slut af med et konkret ja eller nej til de tre punkter, og aftal en dato. Send bagefter en kort mail med det, I aftalte. Hvis svaret er nej, så spørg, om der er noget andet, der ville gøre det muligt.
