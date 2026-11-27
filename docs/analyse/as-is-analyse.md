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
