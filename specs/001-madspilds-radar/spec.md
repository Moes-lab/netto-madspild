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
