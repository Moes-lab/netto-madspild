# Madspilds-radaren: datadrevet nedmærkning i en Netto-butik

**Eksamensrapport – 3. semester, IT-arkitektur (KEA/EK)**  
**Forfatter:** [MANGLER: studerende/gruppeoplysninger efter afleveringsformatet]  
**Dato:** [MANGLER: afleveringsdato]

## Indholdsfortegnelse

1. Indledning
2. Problemformulering og afgrænsning
3. Metode og kildegrundlag
4. Forretningsdesign og analytics
5. Systemudvikling
6. Softwarearkitektur
7. IT-infrastruktur
8. Konklusion
9. Perspektivering
10. Litteratur
11. Bilag

**Foreløbigt omfang:** Brødteksten skal holdes under 72.000 anslag, svarende til 30 normalsider à 2.400 anslag. Forside, indholdsfortegnelse, litteratur og bilag indgår ikke i grænsen. Anslag pr. kapitel opgøres efter den samlede redigering.

**Anslag pr. kapitel** (inkl. kapiteloverskrift, mellemrum og tegnsætning; litteratur og bilag er ikke medregnet):

| Kapitel | Anslag |
|---|---:|
| 1. Indledning | 4.531 |
| 2. Problemformulering og afgrænsning | 3.246 |
| 3. Metode og kildegrundlag | 6.318 |
| 4. Forretningsdesign og analytics | 18.679 |
| 5. Systemudvikling | 12.074 |
| 6. Softwarearkitektur | 12.307 |
| 7. IT-infrastruktur | 10.958 |
| 8. Konklusion | 2.336 |
| 9. Perspektivering | 1.526 |
| **Brødtekst i alt** | **71.975** |

Det svarer til cirka 30 normalsider à 2.400 anslag.

# Kapitel 1 – Indledning

## 1.1 Case og baggrund

Rapporten undersøger en datadrevet støtte til nedmærkning og håndtering af varer med kort holdbarhed i en Netto-butik. Salling Group har offentliggjort, at madspildsprocenten i de danske forretninger faldt fra 2,8 % i 2015 til 1,8 % i 2024. Koncernens mål er at halvere madspildet før 2030. Tallene er virksomhedens offentliggjorte tal og ikke målinger fra den undersøgte butik (fakta-og-kilder.md, kilde [6]).

Salling Groups Food Waste API viser nedsatte varer, men kun varer, der er oprettet eller har fået ændret lagerantal i går eller i dag. API'et har derfor ikke historik. Projektet undersøger, om egne tidsstemplede målinger kan skabe et bedre grundlag for overblik og beslutningsstøtte (fakta-og-kilder.md, kilder [17]–[18]; datakilde-salling-api.md).

Souschefen har i interviewet skønnet, at datotjekket tager 2–3 timer med flere medarbejdere. Det er et interviewudsagn, ikke en tidtagning. De beskrevne observationer og interviewet gælder en Netto-butik og kan ikke uden videre generaliseres til alle butikker (interview 2.10; interview-souschef-2026-11-17.md).

## 1.2 Caseafklaring

Kildepakken rummer en uafklaret forskel: casebeskrivelsen præsenterer Netto som projektcase, mens statusdokumentet beskriver Netto-materialet som øvelse og angiver, at eksamensgruppen skal bruge en anden case. Rapportens casegrundlag skal derfor afklares før aflevering.

[MANGLER: Bekræft, at Netto-casen må bruges som eksamenscase, eller tilpas rapporten til gruppens godkendte case.] (casebeskrivelse.md; status-og-plan.md)

## 1.3 Afgrænsning

Rapporten behandler forretningsprocessen omkring datotjek og nedmærkning, en prototype til dataindsamling og visning samt dens arkitektur og infrastruktur. Løsningen dækker kun varer, der findes i API'ets data. Øvrige varer skal fortsat tjekkes manuelt.

Projektet har ikke adgang til butikkens interne salgsdata. Et fald i registreret antal kan derfor skyldes salg, kassation eller flytning. Rapporten behandler derfor salgsudfald som et skøn, ikke som et dokumenteret salg. Interne virksomhedsoplysninger, der ikke findes i kildepakken, bruges ikke (interview 5.6; arkitektur.md; spec.md).

## 1.4 Læsevejledning

Kapitel 2 fastlægger problemformulering og underspørgsmål. Kapitel 3 beskriver metode og kilder. Kapitel 4–7 følger de fire fagområder fra proces og forretningsbehov til software og drift. Kapitel 8 svarer på problemformuleringen. Kapitel 9 beskriver nødvendige næste skridt.

## 1.5 Samfunds- og virksomhedsramme

Madspildsmålet er et strategisk mål på Salling Groups niveau. Den offentliggjorte madspildsprocent for de danske forretninger er faldet fra 2,8 % i 2015 til 1,8 % i 2024. Projektets kildenote beregner, at en halvering af 2015-niveauet svarer til cirka 1,4 %. Forskellen mellem 1,8 % og dette niveau er cirka 0,4 procentpoint. Beregningen er en afledning af de offentliggjorte tal, ikke et særskilt offentliggjort mål for den undersøgte butik (fakta-og-kilder.md, kilde [6]).

Det nationale mål viser, hvorfor emnet er relevant for virksomheden. Det dokumenterer ikke, at en lokal prototype kan levere en bestemt andel af reduktionen. En sådan konklusion ville kræve en målt forbindelse mellem løsningens brug og butikkens kassation. Den forbindelse foreligger ikke i kilderne.

## 1.6 Problemets informationsgrundlag

Food Waste API'et giver et udsnit af nedsættelser, ikke et fuldt billede af butikkens varer eller deres salgsforløb. API'et viser tilbud, der er oprettet eller har ændret lagerantal i går eller i dag. Uden egne målinger ville ældre ændringer ikke kunne sammenlignes på samme måde. Projektets collector gemmer derfor svarene som tidsstemplede datafiler og indlæser dem i databasen (datakilde-salling-api.md; databasevalg-og-api.md).

Denne løsning tilfører historik til de observationer, API'et leverer. Den tilfører ikke oplysninger, som kilden ikke indeholder. Den kan derfor ikke se varer, der aldrig er blevet nedsat, og den kan ikke direkte dokumentere salg, kassation eller flytning. Det er en central afgrænsning for både forretningsanalysen og den tekniske udformning.

Rapportens faktagrundlag har dermed forskellige niveauer. Offentlige kilder beskriver koncernens madspildsmål og API. Egen observation og ét interview beskriver processen i en Netto-butik. API-målingerne beskriver nedsatte varer på bestemte tidspunkter. Specifikation, kode og testplan beskriver prototypens tekniske funktioner. De fire typer kilder kan supplere hinanden, men de kan ikke erstatte hinanden.

# Kapitel 2 – Problemformulering og afgrænsning

## 2.1 Problemformulering

Rapporten tager udgangspunkt i følgende spørgsmål:

> Hvordan kan Netto bruge data om nedsatte varer til at gøre nedmærkningsprocessen mere effektiv og dermed bidrage til målet om at halvere madspildet inden 2030?

Spørgsmålet undersøges gennem fem underspørgsmål:

1. Hvordan skaber Netto værdi i dag, og hvilken rolle spiller madspild i forretningsmodellen?
2. Hvordan foregår nedmærkningen i en Netto-butik, og hvor opstår spild?
3. Hvilke krav skal et system opfylde for at understøtte butikschefer og medarbejdere?
4. Hvilken arkitektur og infrastruktur kan levere systemet robust oven på et eksternt API?
5. Hvilke indsigter viser dataene, og hvilke anbefalinger kan de give?

Problemformuleringen og underspørgsmålene stammer fra projektets casebeskrivelse (casebeskrivelse.md).

## 2.2 Begreber og resultatstatus

Rapporten skelner mellem tre slags udsagn:

- **Dokumenteret eller målt faktum:** tal, tests eller tekniske forhold, som fremgår af projektets kilder.
- **Interviewudsagn:** souschefens beskrivelse eller skøn. Det er ikke automatisk en måling.
- **Hypotese eller antagelse:** mulig forklaring eller forventet effekt, som endnu skal afprøves.

Succeskriterierne SC-001–SC-009 er **ikke målt endnu**. Kildepakken indeholder tekniske tests og delvis evidens for enkelte kriterier, men ikke en butikspilot, der dokumenterer den samlede effekt (spec.md; testplan.md).

## 2.3 Afgrænsning af anbefalingerne

Radarens forslag er beslutningsstøtte. Projektet ændrer ikke priser i butikkens systemer. Kødregler er en pilotmulighed og ikke en dokumenteret effekt. Salgsskøn og forventninger om mindre madspild skal valideres med data fra en butik, før de kan omtales som resultater (beslutninger.md; spec.md; arkitektur.md).

## 2.4 Operationel betydning af effektivitet

I rapporten betyder effektivitet ikke alene, at en side indlæses hurtigt. Forretningsmæssig effektivitet handler her om, hvorvidt datotjekket bliver kortere eller lettere at overlevere, uden at det nødvendige arbejde med varer uden gul etiket eller kassation forsvinder. Det følger af SC-001, hvor opgaven skal være sammenlignelig før og efter, og omfatte alle områder.

Ensartethed betyder i systemdelen, at ens situationer giver samme forslag. Det dokumenteres gennem accepttestens sammenlignelige tilfælde og SC-004. Det siger ikke, at butikken faktisk sætter samme pris hver gang. Brugerens beslutning ligger fortsat i butikkens system.

Bidrag til mindre madspild er endnu et særskilt spørgsmål. SC-007 og SC-008 handler om registrerede udfald eller skønnet salg over perioder. De forudsætter brug i en butik. Rapporten skelner derfor mellem teknisk korrekt funktion, forventet procesforbedring og faktisk effekt på spild.

## 2.5 Sammenhæng mellem underspørgsmål og fag

Første underspørgsmål behandles gennem BMC og offentlige madspildsfakta; det andet gennem BPMN, Lean, SIPOC og 5 Whys. Systemudviklingen omsætter procesfund til brugerrejse, krav og tests. Arkitektur og infrastruktur beskriver, hvordan løsningen kan levere disse funktioner over et eksternt API. Dataanalysen vurderer til sidst, hvilke indsigter stikprøven faktisk understøtter. Det er rapportens røde tråd.

# Kapitel 3 – Metode og kildegrundlag

## 3.1 Undersøgelsesdesign

Arbejdet kombinerer procesanalyse, interview, observationer, målinger fra et offentligt API og teknisk dokumentation. Formålet er at forbinde den nuværende proces med brugerbehov og en prototype. Materialet beskriver én Netto-butik og en begrænset stikprøve. Resultaterne kan derfor ikke uden videre generaliseres til hele kæden (casebeskrivelse.md; as-is-analyse.md; maalinger-og-fund.md).

## 3.2 Empiri og databegrænsninger

Interviewet med souschefen er anonymiseret og henvises til med interviewets nummerering, eksempelvis interview 2.10 og 5.6. Interviewudsagn bruges til at beskrive praksis og oplevede problemer. De behandles ikke som målte tider eller som repræsentative udsagn for alle medarbejdere (interview-souschef-2026-11-17.md; interview-souschef-2026-11-17-bilag.md).

Dataanalysen bygger på 13 målinger fra tre Netto-butikker i postnummer 2450. Fire gentagne testkørsler er taget ud af analysen, som derefter omfatter 796 observationer. Målingerne er ikke en komplet, ubrudt tidsserie. Der er blandt andet et hul fra 21. til 26. november. Gentagelser og svingende antal varer begrænser sammenligninger over tid (maalinger-og-fund.md).

## 3.3 Analysemetoder

Forretningsdelen bruger Business Model Canvas, BPMN, Lean, SIPOC, 5 Whys samt SWOT/TOWS. Modellerne strukturerer kildernes beskrivelse af processen. Klassifikationer som værdiskabende og ikke-værdiskabende aktiviteter er analytiske vurderinger, ikke tidsmålinger.

Systemdelen bruger brugerrejse, user stories, acceptkriterier og Spec Kit-materialet. Arkitektur- og infrastrukturdelen bygger på projektets OpenAPI-fil, arkitekturbeskrivelse, databasevalg, Docker-konfiguration, rettighedsscripts og driftsdokumentation.

## 3.4 Brug af AI

AI-værktøjer, herunder Claude og Codex, blev brugt som støtte til specifikation, analyse og implementering. Projektmaterialet beskriver Spec Kit-forløbet og beslutnings- og reviewtrin. AI-output er ikke i sig selv empiri. Det skal vurderes mod krav, kode og kilder (spec-kit-guide.md; beslutninger.md; spec.md; plan.md; tasks.md).

[MANGLER: Indsæt de væsentlige prompts, formål, AI-resultater og menneskelige ændringer eller godkendelser fra projektets dokumentation, så AI-brugen kan efterprøves konkret.]

## 3.5 Metodiske begrænsninger

Interviewgrundlaget omfatter én souschef. Datagrundlaget består af stikprøvemålinger og giver ikke en sikker salgs- eller kassationsstatus. Følelser i brugerrejsen er vurderet, ikke målt. Der foreligger ikke en baseline for succeskriteriernes forretningsmæssige effekter (brugerrejse.md; maalinger-og-fund.md; testplan.md).

## 3.6 Kildernes rolle og triangulering

| Kildetype | Hvad den bruges til | Hvad den ikke dokumenterer |
|---|---|---|
| Offentlige virksomheds- og API-kilder | Koncernens offentliggjorte madspildstal, mål og API'ets adgang og begrænsninger | Forhold i en bestemt butiks interne systemer |
| Egen procesobservation | Trin, roller og anvendte værktøjer i den beskrevne proces | At samme praksis gælder alle butikker |
| Interview med souschef | Udsagn om tidsforbrug, overlevering, rabatregler og synlighed af salg | En uafhængig tidtagning eller statistisk repræsentativhed |
| API-målinger | Nedsatte varer, priser, antal, kategorier og måletidspunkter | Om varer blev solgt, kasseret eller flyttet |
| Specifikation og kode | Systemets tilsigtede adfærd og tekniske grænser | At butiksbrugere oplever en forbedring |
| Testplan og driftsnoter | Hvilke tekniske tests og driftsprøver der er gennemført | Forretningsmæssig effekt, som kræver en pilot |

Når flere kilder peger samme vej, styrker det beskrivelsen af et problem, men gør ikke alle led i årsagsforklaringen sikre. Interview og observationer er afgrænset til én butik; API-data kan ikke vise, hvor meget der er kasseret.

## 3.7 Konstruktion af datagrundlaget

Måleperioden går fra 11. til 27. november. Filerne indeholder 17 målinger med 1.032 rækker. Fire gentagne testkørsler er filtreret fra, så analysen bygger på 13 målinger og 796 rækker. Filerne er bevaret i rådata, men fjernet fra analysegrundlaget (maalinger-og-fund.md).

En række svarer til en nedsat vare i en bestemt butik ved en bestemt måling; samme vare kan derfor optræde flere gange. De 796 rækker er ikke 796 unikke varer. Analysen omfatter 276 forskellige produkt-EAN og 452 tilbud. 309 tilbud ses kun én gang, mens 143 ses i mindst to målinger (maalinger-og-fund.md).

Der mangler målinger fra 21. til 26. november, og tidspunkterne varierer. Antallet pr. måling spænder fra 36 til 121. Der er ikke regelmæssige data til at afgøre, om forskellene skyldes tidspunkt, ugedag eller varesammensætning.

## 3.8 Beregninger og datakvalitet

En række er en vareobservation i styk, ikke nødvendigvis en unik vare. Gentagne tilbud indgår flere gange. 51 rækker mangler kategori; klassifikation af 38 som kød ud fra varenavn er en manuel fortolkning, ikke en officiel kategori. Fraværet af frugt og grønt viser kun, at de ikke forekommer i denne stikprøve af nedsatte varer (maalinger-og-fund.md).

## 3.9 Valg af analysemetoder

Metoderne har forskellige roller: BMC beskriver værdiskabelse; BPMN og SIPOC afgrænser proces og aktører; Lean klassificerer aktiviteter; 5 Whys strukturerer mulige årsager; SWOT/TOWS kobler fund til strategier. Brugerrejse og Givet/Når/Så-krav forbinder procesfund med testbar systemadfærd. Ingen af modellerne beviser alene en årsag eller en forretningsmæssig effekt.

## 3.10 AI, fagligt ansvar og anonymitet

Spec Kit dokumenterer et forløb, hvor krav og plan er behandlet før opgaverne. Beslutningsloggen viser reviewbeslutninger. AI-output er hjælpemiddel og ikke selvstændig evidens. Faktapåstande i rapporten skal kunne føres tilbage til kildefil, interviewnummer, API-data eller testplan. Tekniske testresultater må ikke omskrives til bruger- eller forretningseffekt.

Personer omtales kun med roller, og butikken omtales som en Netto-butik. Kildepakken indeholder interviewnoter med rollebaseret henvisning. Før bilaget vedlægges, skal den endelige kopi kontrolleres for personnavne og andre oplysninger, som kan identificere den interviewede.

[FIGUR 1: Sammenhæng mellem empiri, analyser, krav, prototype og måling af effekt]  
*Figur 1. Rapportens metode og røde tråd fra kilder til evaluering.*

# Kapitel 4 – Forretningsdesign og analytics

## 4.1 Redegørelse: værdiskabelse og AS-IS

Business Model Canvas beskriver Netto på kædeniveau med fokus på madspild. Nedsatte varer kan ifølge projektets analyse skabe kundeværdi og indtægt, mens tidsforbrug og kassation indgår i omkostningssiden. Kildepakken indeholder ikke interne omkostningstal for butikken, så sammenhængen mellem flere solgte nedsatte varer, indtægt og mindre spild er en forventning (bmc.md).

Den beskrevne AS-IS-proces omfatter datotjek, beslutning om nedmærkning, udskrivning og placering af gul etiket samt håndtering af varer, der ikke sælges. Souschefen fordeler områder; medarbejdere på morgenholdet udfører datotjekket. Kilden beskriver brug af PDA og MyStore, men rapporten udleder ikke interne systemdetaljer, der ikke er undersøgt (as-is-analyse.md; interview 5.1).

BMC'en rummer ni felter. Kundesegmenter omfatter prisbevidste og madspildsbevidste kunder; værdiforslagene lave priser, nem handel og nedsatte varer; kanaler butikker, app og Too Good To Go; relationerne selvbetjening og loyalitet via pris og vane. Øvrige felter omfatter varesalg og retail media, partnere, indkøb og butiksdrift, butikker og it-systemer samt varekøb, løn, drift, kassation og it. Flere forhold er vurderinger, fordi interne omkostningstal mangler (bmc.md; fakta-og-kilder.md).

Den centrale BMC-kobling er, at flere solgte nedsatte varer kan styrke værdiforslaget, give større indtægt end kassation og mindske spildudgiften. Det er en forventet sammenhæng, ikke et målt resultat fra butikkens salgs- eller kassationstal (bmc.md).

[FIGUR 2: BPMN AS-IS fra fordeling af områder til nedmærkning og håndtering af varer]  
*Figur 2. Den beskrevne nuværende proces i en Netto-butik.*

Procesbeskrivelsen deler arbejdet mellem souschef, morgenhold og aftenhold. Souschefen fordeler områder blandt dem, der er på arbejde. Morgenholdet gennemgår varer, scanner i MyStore, vurderer pris, printer etiketter og håndterer udløbne varer. Aftenholdet pakker Too Good To Go-poser med de varetyper, processen angiver. Det betyder, at den daglige proces både rummer forebyggelse gennem nedmærkning og efterfølgende registrering og kassation (as-is-analyse.md; sipoc.md).

| Procesdel | Beskrevet handling | Rolle | Analytisk betydning |
|---|---|---|---|
| Fordeling | Områder fordeles blandt medarbejdere på vagten | Souschef og morgenhold | Kilden beskriver ikke en fast ansvarlig eller overlevering |
| Søgning | Varer gennemgås i området, også bagerst | Morgenhold | Alle varer kontrolleres, fordi FIFO ikke altid overholdes |
| Vurdering | Dato, eksisterende mærkning og eventuelt prisforslag vurderes | Morgenhold | Medarbejderen træffer beslutning, hvis systemet ikke foreslår pris |
| Mærkning | Gul etiket printes og placeres | Morgenhold | Direkte handling, der gør nedsættelsen synlig for kunden |
| Udløb | Varen fjernes, nedskrives og kasseres | Morgenhold | Udfald registreres i butikkens system, ikke i radarens datagrundlag |
| Overskudsmad | Bestemte varetyper kan indgå i Too Good To Go | Aftenhold | En separat kanal, som ikke omfatter alle varetyper |

Interviewet angiver, at datotjekket udføres dagligt eller med forskellig frekvens pr. område, og at arbejdet fordeles efter, hvem der er på arbejde. Disse oplysninger er interviewbeskrivelse for én butik. Rapporten bruger dem ikke som en fast kædeprocedure (interview 2.1, 2.2 og 4.2; as-is-analyse.md).

## 4.2 Analyse: Lean, SIPOC og rodårsager

Lean-analysen klassificerer ti aktiviteter: to værdiskabende, fire nødvendige men ikke-værdiskabende og fire ikke-værdiskabende. Klassifikationen er en analyse af processen. Den dokumenterer ikke, hvor mange minutter hver aktivitet tager (as-is-analyse.md).

De to værdiskabende aktiviteter er at sætte en brugbar vare ned og at pakke de angivne Too Good To Go-poser. De fire nødvendige, men ikke direkte værdiskabende aktiviteter omfatter fordeling, scanning, håndtering af udløbne varer og nedskrivning. De fire NVA-aktiviteter omfatter den fulde søgning, manuel prisvurdering når der ikke er forslag, fjernelse af en gammel etiket og kassation. Klassifikationen følger analysens præmis om, hvorvidt kunden betaler direkte for aktiviteten, og om aktiviteten kan fjernes, hvis årsagen til den forsvinder.

At en aktivitet betegnes NVA, betyder ikke, at medarbejderens arbejde er overflødigt i den nuværende proces. Det betyder, at selve aktiviteten ikke leverer kundeværdi og bør undersøges som muligt spild. Eksempelvis kan kassation ikke blot fjernes uden et alternativt udfald. Tilsvarende er gennemgang af alle varer nødvendig under de beskrevne forhold, men analysen vurderer, at den omfattende søgning hænger sammen med manglende FIFO og overlevering. Kategorierne er derfor et redskab til at undersøge arbejdets design, ikke en vurdering af den enkelte medarbejders indsats (as-is-analyse.md; sipoc.md).

SIPOC-modellen samler leverandører, input, proces, output og modtagere. Den synliggør blandt andet søgning efter varer og kassation som områder, der ikke skaber direkte kundeværdi. BPMN, SIPOC og interview bruges sammen, så processens trin kobles til roller og oplevede problemer (sipoc.md; bpmn-tjekliste.md).

| SIPOC-led | Indhold i den beskrevne proces | Afgrænsning |
|---|---|---|
| Leverandører | Salling Group leverer MyStore, prisforslag og regler; lager og leverandører leverer varer; souschef fordeler arbejde; Too Good To Go leverer en overskudsmadskanal | Leverandørfeltet viser afhængigheder, ikke kontraktlige forhold |
| Input | Varer og datoer, PDA med MyStore, gul etiketter og printer, tommelfingerregel for rabat samt medarbejdertid | Datoer og lagerstatus er ikke alle tilgængelige for radaren |
| Proces | Fordeling, gennemgang, nedsættelse, fjernelse/nedskrivning, kassation og pakning af overskudsmad | Processen har både morgen- og aftenaktiviteter |
| Output | Nedsatte varer på hylden, nedskrivninger, kassation og Too Good To Go-poser | API'et afspejler kun visse nedsatte varer |
| Modtagere | Kunder, Too Good To Go-kunder, butiksledelse, Salling Group og samfund/miljø | Modtagerværdi er ikke målt i projektet |

SIPOC'en afgrænser således rapportens analyseenhed: den handler om den proces, der fører fra en vare med kort dato til en nedsættelse, et registreret spild eller en overskudsmadspose. Den omfatter ikke vareindkøb eller kundernes faktiske købshistorik.

[FIGUR 3: SIPOC for datotjek og nedmærkning]  
*Figur 3. Afgrænsning af proces, input, output og modtagere.*

Rodårsagsanalysen peger på RC1, RC4 og RC5 med forskellig evidensstatus. RC1 er bekræftet af souschefen i én butik. RC4 er bekræftet for den daglige rutine og manglende lokal salgsindsigt; forbindelsen til P2 om rabatvalg er foreslået, men ikke bekræftet. RC5 er fortsat en hypotese, som målingerne kun støtter delvist (problemer-og-rodaarsager.md; interview 5.6).

Den færdiggjorte rodårsagsanalyse præciserer evidensstatus. RC1 forbinder skiftende medarbejdere, manglende fælles oplæring og manglende overlevering med behovet for at kontrollere alle varer. Souschefen bekræftede forklaringen i den beskrevne butik. RC4 forbinder den daglige rutine omkring dato med, at salget af gul-etiketterede varer ikke kan ses i butikken; souschefen bekræftede også dette. At RC4 forklarer den enkelte medarbejders valg af rabat er foreslået, men ikke bekræftet (problemer-og-rodaarsager.md; interview 5.6).

RC5 er en anden type forklaring. Hypotesen siger, at fælles regler for alle varegrupper giver kød kort tid til salg og ingen ekstra kanal. Interviewet og målingerne støtter nogle led: kød beskrives som en varegruppe med spild, og de registrerede kødvarer har lavere gennemsnitlig rabat end mejeri og køl. Kilden angiver dog selv, at et led i forklaringen mangler. Analysen kan derfor ikke fastslå, at den foreslåede kødregel vil reducere kassation.

P2, P3 og P4 har forskellig evidens. P3 om et skønnet tidsforbrug på 2–3 timer er bekræftet af souschefen, men tiden er ikke målt. P4 om manglende salgsindsigt er bekræftet i den lokale kontekst. P2 om variation i rabat er delvist korrigeret: interviewet siger, at der findes et loft på 50 %, selv om medarbejderen selv vurderer pris, når systemet ikke foreslår en. Det justerer den oprindelige påstand om, at der slet ingen regel findes.

[FIGUR 4: 5 Whys med rodårsager RC1, RC4 og RC5 samt deres evidensstatus]  
*Figur 4. Rodårsager skal læses med deres forskellige evidensniveauer.*

## 4.3 Vurdering: SWOT og TOWS

SWOT-modellen fremhæver kædens centrale styring, offentliggjort madspildsarbejde, kanaler til overskudsmad og eksisterende digitale værktøjer. De lokale svagheder er langvarigt datotjek, manglende salgsindsigt, manuel rabatvurdering og uklar overlevering. Mulighederne omfatter det offentlige API, 2030-målet og elektroniske hyldeforkanter. Truslerne omfatter fødevaresikkerhed, kundetillid ved prisændringer og samtidige vækst- og ombygningsaktiviteter. Flere punkter er vurderinger, og de lokale svagheder kan ikke generaliseres til alle butikker (swot-tows.md; fakta-og-kilder.md; interview-souschef-2026-11-17-bilag.md).

TOWS tilbyder både valgte og fravalgte retninger. SO1 bruger API-data til en daglig liste; SO2 og WO2 foreslår fælles standard og fast ansvar; ST1 retter målinger mod varegrupper; WO1 skønner salg; WT1 foreslår en kødregel; WT2 fastholder menneskelig godkendelse. WO3 om Netto+-appen og ST2 om en ekstra kanal for kød er ikke en del af løsningen (swot-tows.md).

SO1, WO1 og WT2 er valgt, fordi de kan afprøves med offentlige data uden at skrive til butikkens systemer. Det er en afgrænset pilotretning. Den løser ikke manglen på faktiske salgsdata; WO1 leverer et skøn. WT2 mindsker risikoen for, at et uprøvet forslag ændrer en pris automatisk, men betyder også, at processen fortsat kræver en medarbejderbeslutning.

Elektroniske hyldeforkanter er derfor en mulig senere integration, ikke en del af denne løsning. Den bør først vurderes, når anbefalingerne er valideret (swot-tows.md; beslutninger.md).

[FIGUR 5: SWOT og de valgte strategier SO1, WO1 og WT2]  
*Figur 5. Strategierne forbinder analysen med den foreslåede løsning.*

## 4.4 TO-BE og dataanalyse

TO-BE-processen foreslår en liste over varer med gul etiket, anbefalinger og kvittering for gennemgåede områder. Den ændrer ikke butikkens pris automatisk. Varer uden gul etiket tjekkes fortsat manuelt. Den analytiske Lean-fordeling ændres fra 2/4/4 til 3/8/1. Dette er et teoretisk procesforslag, ikke en målt forbedring (to-be-analyse.md; spec.md).

TO-BE flytter opgaver, men fjerner ikke hele datotjekket. Souschefen skal tildele et fast ansvarligt område, morgenholdet skal åbne listen, kontrollere de varer på den og gennemføre de relevante handlinger i MyStore. Prisen skal fortsat sættes i butikkens system. Ved dagens afslutning registrerer medarbejderen en kvittering for området. Kl. 14 foreslår processen, at souschefen gennemgår varer, hvis antal ikke er faldet i den valgte periode, og registrerer en genvurdering. Aftenholdets Too Good To Go-aktivitet er uændret (to-be-analyse.md; spec.md).

Den foreslåede proces har tolv opgaver mod ti i AS-IS. VA-tallet ændres fra to til tre, NNVA fra fire til otte, og NVA fra fire til én. Det kan umiddelbart se ud som mindre spild, men kategorierne er en modelvurdering. TO-BE tilfører systemopgaver, kvittering og opfølgning, og lader kassation stå som NVA. Det er ikke en tidsmåling eller et bevis for, at samlet arbejdstid falder. En ny rutine kan også medføre ekstra registreringsarbejde, som skal vurderes i en pilot.

Et vigtigt designhul er, at Food Waste API'et kun viser varer, der allerede er nedsat. Det kan ikke kende alle varer med dato i dag eller i morgen. Projektets TO-BE forudsætter derfor en kombination af API-varerne og butikkens egen datoliste, men den integration er ikke afklaret. Den byggede MVP begrænser sig til varer med gul etiket, mens resten fortsat skal håndteres manuelt. Det er en væsentlig forskel mellem den bredere procesidé og løsningens faktiske datadækning (to-be-analyse.md; spec.md).

[FIGUR 6: BPMN TO-BE med dagens liste, menneskelig vurdering og kvittering]  
*Figur 6. Foreslået proces med radarens afgrænsede støtte.*

I de 796 analyserede observationer udgør mejeri og køl 60,4 %, brød 26,9 % og kategorien kød 4,3 %. Manuel klassifikation af 38 af 51 observationer uden kategori giver samlet 72 kødobservationer. Den klassifikation er ikke en officiel API-kategori. Gennemsnitlig rabat er opgjort til cirka 25 % for kød og 37 % for mejeri. Cirka 12 % af observationerne har mindst 50 % rabat; den højeste registrerede rabat er 71,3 % (maalinger-og-fund.md).

På alle kategorier samlet er den gennemsnitlige rabat 35,1 %, og medianen er 34,2 %. De største kategorier er mejeri og køl med 481 rækker samt brød og kager med 214. Der er 51 rækker uden kategori. Personlig pleje, drikkevarer og kolonial fylder kun en lille del af stikprøven. De små kategorier bør ikke bruges som grundlag for stærke konklusioner om hele sortimentet (maalinger-og-fund.md).

For kød viser den officielle kategori 34 rækker, 4,3 % af stikprøven og gennemsnitlig rabat 25,9 %. Når 38 rækker uden kategori klassificeres efter varenavn, bliver det samlede kødudsnit 72 rækker, 9,0 % af stikprøven og gennemsnitlig rabat 25,0 %. Kun én af disse 72 rækker har mindst 50 % rabat. Kilden vurderer, at data støtter et led i RC5 om lavere rabat på kød. Den understreger også, at den manuelle omklassifikation ikke er officiel, og at sammenhæng med kassation ikke kan ses i API-data (maalinger-og-fund.md; interview 5.2).

Rabatfordelingen omfatter 350 rækker under 30 %, 349 rækker mellem 30 og 49 % og 97 rækker på mindst 50 %. Den maksimale observerede rabat på 71,3 % står i kontrast til interviewudsagnet om et loft på 50 % ved medarbejderens egen vurdering. Projektkilden foreslår mulige forklaringer såsom systemets prisforslag eller en senere yderligere nedsættelse, men angiver, at forskellen skal afklares. Rapporten vælger derfor ikke mellem disse forklaringer.

## 4.5 Analytics: hvad kan et dashboard svare på?

Casebeskrivelsen efterspørger antal nedsættelser pr. butik og dag, gennemsnitlig rabat pr. kategori, et skøn over sell-through, sammenhæng mellem rabat og sell-through, tidspunkter for nedsættelser samt et selvvalgt nøgletal. De indsamlede data kan beskrive antal observerede rækker, rabatniveauer og kategorier. De kan ikke måle faktisk salg eller kassation, så sell-through og rabat-salg-sammenhæng kan højst præsenteres som skøn eller kan slet ikke udledes sikkert i den nuværende stikprøve (casebeskrivelse.md; maalinger-og-fund.md).

| Analysespørgsmål | Muligt grundlag | Fortolkning og begrænsning |
|---|---|---|
| Antal nedsættelser pr. butik og dag | Målinger med butik og tidspunkt | En måling viser et øjebliksbillede; uens tidspunkter påvirker sammenligning |
| Gennemsnitlig rabat pr. kategori | Observeret rabat og produktkategori | Rækker uden kategori og gentagne tilbud påvirker fortolkningen |
| Sell-through | Ændring i antal mellem målinger | Skøn; fald kan skyldes salg, kassation eller flytning |
| Rabat og sell-through | Rabat koblet til skønnet ændring i antal | Kan ikke påvise årsag eller faktisk salg med de tilgængelige data |
| Tidspunkt for nedsættelser | Tidspunkt hvor tilbud ses i API'et | Viser observationstidspunkt, ikke nødvendigvis præcist tidspunkt for medarbejderens handling |
| Ekstra nøgletal | Fx andel rækker i rabatintervaller | Beskrivende for stikprøven, ikke en måling af mindre madspild |

Dashboardets nøgletal skal derfor navngives efter det, de faktisk tæller. Antal rækker bør ikke kaldes antal unikke varer. Fald i antal bør mærkes som skønnet salg eller forsvundne varer afhængigt af definitionen, ikke som verificeret salg. Tidsstempel og datastatus er nødvendige for at vise, hvor aktuelle tallene er. Manglende kategorier skal kunne ses i stedet for at blive fordelt uden belæg.

## 4.6 Vurdering af forretningsløsningen

Løsningen matcher det analyserede informationsbehov ved at samle historiske snapshots og gøre observationer synlige. Den svarer delvist på RC1 ved at vise varer på en liste og give mulighed for kvittering. Den svarer delvist på RC4 ved at gøre målinger sammenlignelige i løbet af dagen. Den afhjælper ikke direkte årsagen til dårlig FIFO, da den ikke ændrer opfyldningsrutiner, og den dokumenterer ikke, at fast områdeansvar reducerer dobbeltarbejde.

Databaserede rabatregler adresserer et ønske om ensartethed og kan undersøges for varegrupper. Men en fast regel er kun rimelig, hvis data og driftssikkerhed er tilstrækkelige. Kødreglen er derfor en hypotese/pilot. Den bør være slået fra, indtil butiksspecifikke betingelser om tjekdato og nedmærkning er afklaret. Fødevaresikkerhed er en ramme for beslutningen, men kilderne indeholder ikke en intern sikkerhedsregel, som rapporten kan gengive.

## 4.7 Anbefalinger fra forretningsanalysen

1. Afprøv først den afgrænsede MVP for varer med gul etiket, og skriv tydeligt, hvilke varer den ikke omfatter.
2. Registrer baseline for datotjek med samme opgaveomfang og ugedage som efter indførelse.
3. Sammenhold radarens ændringer i antal med butikkens registreringer, hvis der gives tilladelse. Undgå at kalde et fald for salg uden den kontrol.
4. Valider RC1 og RC4 med flere relevante medarbejdere og roller, før procesforslaget generaliseres.
5. Hold kødpiloten adskilt fra standardfunktionen, indtil datoer og driftsregler er afklaret.
6. Afklar Tableau-kravet. Projektets nuværende Next.js-dashboard skal ikke beskrives som et Tableau-dashboard.

Interviewet omtaler en maksimal rabat på 50 %. Forskellen mellem interviewudsagnet og de observerede API-data er ikke forklaret i kilderne. Målingerne viser ikke, om en vare blev solgt eller kasseret. De dokumenterer derfor hverken en sammenhæng mellem rabat og salg eller en effekt på madspild (maalinger-og-fund.md; interview 3.3).

Projektets dashboard er bygget i Next.js. Tableau-materialet er ikke færdiggjort eller anvendt. Det afviger fra det oprindelige Tableau-krav og skal afklares før aflevering (dashboard.md; status-og-plan.md).

[FIGUR 7: Dashboardets datavisninger og tydelig markering af salg som skøn]  
*Figur 7. Oversigt over de data, prototypen viser.*

[MANGLER: Afklar, hvordan kravet om Tableau opfyldes, eller få godkendt den dokumenterede afvigelse.]

### Delkonklusion

Analysen viser, hvordan en dataliste kan støtte dele af datotjekket, men den målte procesforbedring og effekt på madspild mangler. Dataene kan ikke skelne sikkert mellem salg, kassation og flytning. Det næste faglige spørgsmål er derfor, hvilke krav og brugerforløb løsningen skal understøtte uden at fremstille forventet effekt som resultat.

# Kapitel 5 – Systemudvikling

## 5.1 Redegørelse: brugerrejse og krav

Brugerrejsen har medarbejderen på morgenholdet som primær bruger og souschefen som sekundær bruger. Den beskriver opgaver og mulige berøringspunkter før og efter indførelsen af radaren. Følelserne i modellen er vurderinger og ikke resultat af en måling (brugerrejse.md).

I AS-IS-forløbet får medarbejderen et område, leder efter varer i hylder og køl, vurderer dato og rabat, sætter gul etiket på, håndterer udløbne varer og afslutter uden et fælles overblik over, hvad der allerede er tjekket. Senere ser medarbejderen eller souschefen på hylden, om varen er væk. Interviewet angiver, at salget af gul-etiketterede varer ikke kan ses i PDA'en. Brugerrejsen markerer især søgningen efter varer og håndtering af udløbne varer som belastende faser. Følelsesscorerne er forfatternes vurdering ud fra observationer og interview og kræver validering blandt medarbejdere (brugerrejse.md; interview 2.9, 2.10 og 5.6).

I TO-BE-forløbet åbner medarbejderen en liste, ser varer med forslag, bruger fortsat MyStore og printer etiketter som før, og kvitterer derefter for området. Souschefen kan følge kvitteringer og se varer, der ikke har ændret antal i en valgt periode. De forventede positive følelser i rejsen er ikke målt. Løsningen tilfører nye touchpoints, så den kan ikke antages at gøre alle trin enklere alene ved at blive taget i brug (brugerrejse.md).

[FIGUR 8: AS-IS- og TO-BE-brugerrejse for medarbejder og souschef]  
*Figur 8. Brugerforløb og steder, hvor løsningen foreslår støtte.*

Specifikationen indeholder ti user stories med prioritering efter MoSCoW. US1–US4 er Must og udgør MVP. US5–US8 er Should, mens US9–US10 er Could. Acceptkriterier er formuleret som Givet/Når/Så (spec.md).

| Story | Prioritet | Brugerbehov og formål |
|---|---|---|
| US1 – Dagens liste | Must / MVP | Medarbejderen vil se varer til tjek opdelt efter områder |
| US2 – Anbefalet rabat | Must / MVP | Medarbejderen vil have en ensartet anbefaling til en vare |
| US3 – Kvittering | Must / MVP | Medarbejderen vil vise næste vagt, at området er gennemgået |
| US4 – Genvurdering kl. 14 | Must / MVP | Souschefen vil kunne se nedsatte varer, der ikke sælger, og registrere en beslutning |
| US5 – Rabatregel pr. varegruppe | Should | Souschefen vil kunne ændre regler for en varegruppe |
| US6 – Overblik pr. kategori | Should | Souschefen vil se rabat og skønnet salg pr. kategori |
| US7 – Opfølgning på kvitteringer | Should | Souschefen vil se områder, der er og ikke er kvitteret |
| US8 – Udfald | Should | Souschefen vil registrere, om en genvurderet vare blev solgt eller kasseret |
| US9 – Fordeling af områder | Could | Souschefen vil se antal varer pr. område ved fordeling |
| US10 – Ekstra måling | Could | Souschefen vil kunne bestille en ny måling før genvurdering |

Prioriteringen afgrænser første version. De fire Must-stories følger morgenens liste og souschefens genvurdering. Story US4 kan gennemføres uden US8 og US10; de to stories udvider processen, men er ikke nødvendige for grundflowet. Denne rækkefølge begrænser den første løsning til handlinger, som bygger på de tilgængelige målinger (spec.md).

Kravene omfatter en liste over varer med gul etiket, rabatanbefalinger, kvittering for områder og en senere genvurdering. Forslag må højst være 50 % og må ikke sænke rabatten i forhold til den målte rabat. Brugeren godkender selv. Projektet skriver ikke priser tilbage til butikkens systemer (spec.md; beslutninger.md).

De funktionelle krav skelner mellem observerede og registrerede oplysninger. Dagens liste beregnes ud fra de seneste målinger, gældende regler og datoantagelser. Kvitteringen registrerer område, rolle/hold, tidspunkt og eventuelt en fast bemærkning. Genvurderingen registrerer status, ny rabat og bemærkning. Rabatregler beskriver dage før dato, startrabat, loft, aktivitet og pilotstatus. De beregnede lister og forslag gemmes ikke som historiske snapshots; de regnes ud fra de nyeste målinger og regler (spec.md; data-model.md).

Et vigtigt acceptprincip er, at løsningen ikke foretager prissætning i butikkens system. Den viser forslag og en begrundelse, og medarbejderen udfører selve prisændringen i MyStore. For varer med målt rabat over 50 % skal systemet vise den observerede rabat uændret og kræve manuel vurdering i stedet for at foreslå en højere eller lavere rabat. Det beskytter mod at forveksle den eksisterende måling med en godkendt ændring (spec.md; plan.md).

Specifikationen fastlægger også en begrænsning for områdelisten. Områder udledes fra de øverste varegrupper med nedsatte varer i en periode på syv dage eller vises som “Uden kategori”. Denne tekniske struktur svarer ikke nødvendigvis til butikkens fysiske reoler. Kilden markerer derfor butiksområder som en antagelse, der skal afklares, før fordelingen bruges som en faktisk arbejdsplan (spec.md; brugerrejse.md).

## 5.2 Analyse: Spec Kit og sporbarhed

Spec Kit er brugt på et brownfield-projekt med eksisterende kode og data. Forløbet omfatter constitution, specify, clarify, plan, tasks og implement. Beslutningsloggen beskriver godkendelser og ændringer undervejs. Feature 001 blev implementeret med AI-støtte, mens krav og tekniske valg blev reviewet i projektet (spec-kit-guide.md; beslutninger.md; spec.md; plan.md; tasks.md).

Constitution fastlægger projektets overordnede regler: offentlige data, anbefaling frem for automatik, rettighedsstyring og anonymitet, tre lag og dokumenteret API, test, enkelhed samt rådata som sandhedskilde. Specify omsætter problem og brugerbehov til stories, regler, ikke-funktionelle krav, succeskriterier og begrænsninger. Clarify registrerer beslutninger om åbne spørgsmål. Plan beskriver teknisk kontekst, kvalitetsattributter, arkitektur, databasevalg, sikkerhed og drift. Tasks opdeler implementeringen i kontrollerbare arbejdsopgaver. Implement dokumenterer udførelsen. Converge bruges som efterprøvning af resterende arbejde. Forløbet er relevant, fordi prototypen eksisterede før den samlede specifikation (spec-kit-guide.md; constitution.md; spec.md; plan.md; tasks.md).

Specifikationens kendte forskelle fra den tidligere prototype viser værdien af denne proces. De omfattede blandt andet behandling af rabatter over 50 %, fritekstbemærkninger, visning af datastatus, håndtering af varer uden kategori, begrænsning af kvitteringsområder og persistens af loginspærring. De er ikke blot kosmetiske forskelle; de påvirker datakvalitet, anonymitet, sikkerhed og om brugeren får et korrekt billede af målingens alder (spec.md, “Kendte forskelle mellem spec og prototype”).

[FIGUR 9: Sporbarhed fra brugerbehov over krav og opgaver til test]  
*Figur 9. Spec Kit-materialets forbindelse mellem behov, implementering og kontrol.*

## 5.3 Vurdering: test og succeskriterier

Testplanen beskriver acceptkørsler i headless Chrome ved 360 × 740 pixels. De dækkede blandt andet de centrale brugerflows. En fysisk telefon i en butik er ikke testet. Teknisk testbevis og accepttest er ikke det samme som målt forretningseffekt (testplan.md).

Testplanen skelner mellem enhedstests, fixturetests mod en testdatabase, acceptflows i headless Chrome og særskilte driftsprøver. Den seneste samlede kørsel i kildepakken er opgjort til 22 beståede og 3 sprunget over; fixturetesten er opgjort til 18 beståede. De tre oversprungne dele omfattede blandt andet særlige kørsler, som skulle foretages separat. Nogle databasebaserede tests blev kørt med en ændret databaseforbindelse, fordi TEST_DATABASE_URL manglede i den lokale konfiguration. Testplanen beskriver dermed også betingelserne for resultaterne (databasevalg-og-api.md; testplan.md).

Flow A afprøver login, dagsliste, datastatus, varer med anbefalinger, kvittering, dubletforsøg, visning efter logout og fortrydelse. Flow B afprøver listen kl. 14, varevalg, ny rabat, statusændring og opsummering. Senere acceptkørsler dækker også opfølgning på kvitteringer, fordeling af områder og bestilling af en ekstra måling mod fixture. De dokumenterede flows er browserbaserede. Kilden mangler stadig gennemgang på en fysisk telefon og en rigtig bestilling, som kalder datakilden (testplan.md).

## 5.4 Ikke-funktionelle krav

| Krav | Tærskel eller hensigt | Status i testplanen |
|---|---|---|
| NFR-001 – Datafriskhed | Målingstidspunkt vises; tal markeres forældede efter 2 timer kl. 7–22 | Afprøvet i visninger og fixture |
| NFR-002 – Indsamling | Mindst 95 % af 112 planlagte målinger om ugen lykkes | Ikke målt endnu; perioden var under en uge |
| NFR-003 – Afvist bestilling | Beskeden viser dataenes alder og ventetid i hele minutter | Afprøvet med fixture |
| NFR-004 – Ventetid | Højst 2 sekunder i mindst 95 % af visninger på en telefon i butikken | Delvist; målt fra pc, fysisk telefon mangler |
| NFR-005 – Adgang | Uautoriserede ændringer afvises efter adgangsmatrixen | Afprøvet gennem tests, men driftsbrug er ikke evalueret |
| NFR-006 – Loginspærring | Højst 5 fejl pr. brugernavn pr. 15 minutter; spærring består genstart | Afprøvet i særskilt driftskørsel |
| NFR-007 – Anonymitet | Ingen personnavne; faste roller og bemærkninger | Kræver fortsat kontrol af alle bilag og driftsdata |
| NFR-008 – Brug ved hylden | 360 punkters bredde, ingen vandret rulning, højst 2 handlinger for kvittering | Afprøvet i headless Chrome; fysisk telefon mangler |
| NFR-009 – Genskabelse | Målinger fra rådata og registreringer fra backup | To gendannelser oplyses afprøvet |

NFR-målingerne er teknisk bevis for afgrænsede egenskaber. De ændrer ikke status for SC-001–SC-009, som alle er **ikke målt endnu** som forretningseffekt. NFR-005 og NFR-007 kræver også løbende kontrol af roller, konfiguration og anonymiserede materialer, ikke kun en enkelt test (spec.md; testplan.md; drift.md).

| Succeskriterium | Status |
|---|---|
| SC-001 – Tid til datotjek | Ikke målt endnu |
| SC-002 – Overlevering | Ikke målt endnu |
| SC-003 – Første brug | Ikke målt endnu |
| SC-004 – Ens anbefaling | Ikke målt endnu |
| SC-005 – Rabatloft | Ikke målt endnu |
| SC-006 – Genvurdering kl. 14 | Ikke målt endnu |
| SC-007 – Udfald af genvurdering | Ikke målt endnu |
| SC-008 – Kødpilot | Ikke målt endnu |
| SC-009 – Feedback | Ikke målt endnu |

For SC-005 findes delvis teknisk evidens i testplanen, men den afsluttende gennemgang mangler. Derfor står også dette succeskriterium som ikke målt endnu (testplan.md).

## 5.5 Vurdering og anbefalinger til systemudvikling

Den stærkeste del af kravarbejdet er sporbarheden fra procesproblem til story, krav og test. Samtidig indeholder kravene antagelser om dato, varegruppe, sammenligningsperiode, rabattrin og den fysiske brug ved hylden. Det er nødvendigt, at sådanne valg vises til brugeren som skøn eller antagelser, så de ikke ligner målte butiksregler.

Før brugertest bør testpersoner kende opgaven, men ikke få hjælp under SC-003. Målingen skal stoppe ved gemt kvittering. SC-006 skal måle listen med op til 20 varer og afsluttes, når alle varer er besluttet eller bevidst sprunget over. SC-001 skal omfatte samme opgaveomfang før og efter. De definitioner findes i specifikationen og bør beholdes, så resultater kan sammenlignes.

En realistisk næste iteration bør lukke de åbne acceptpunkter, gennemføre fysisk telefonafprøvning, kontrollere anonymisering af bilag og gennemføre den rene checkout. Nye stories bør ikke tilføjes, før godkendelse af casen og Tableau-afvigelsen er afklaret. Det holder løsningens omfang i tråd med den godkendte opgave og de tilgængelige data.

SC-001–SC-009 er **ikke målt endnu**. SC-005 har delvis teknisk evidens: testplanen oplyser nul forslag over 50 % i de udførte tests og nul registrerede genvurderinger, men angiver også en kontrol før aflevering. Ingen af disse oplysninger dokumenterer samlet effekt i en butik (spec.md; testplan.md).

### Delkonklusion

Spec Kit forbinder brugerbehov med krav, opgaver og tests. Prototypen har teknisk testdækning, men den fysiske brug og alle succeskriterier mangler måling. Det fører videre til softwarearkitekturens grænser, API-kontrakt og håndtering af data.

# Kapitel 6 – Softwarearkitektur

## 6.1 Redegørelse: arkitektur og afgrænsning

Arkitekturen beskriver projektets egen løsning og de dele af Salling Groups systemer, som den berører. De interne systemer i Salling Group er ikke undersøgt. Ifølge dokumentationen styres systemerne centralt, og butikken anvender PDA og MyStore. Projektet kan derfor ikke ændre butikkens systemer (arkitektur.md).

Løsningen er opdelt i tre lag:

1. **Præsentation:** Dashboardet i browseren viser filtre, nøgletal, grafer og varelister.
2. **Logik:** Next.js-serveren kontrollerer input, udfører beregninger og leverer data. Collectoren henter målinger.
3. **Data:** PostgreSQL indeholder tabeller og views. Rådata gemmes også som JSON-filer.

Browseren bruger serveren via HTTP og har ikke direkte adgang til databasen. Collectoren henter data fra Food Waste API via HTTPS (arkitektur.md; docker-compose.yml).

Arkitekturdokumentationen skelner mellem decisions, boundaries og conventions. Beslutninger fastlægger valg, der er dyre at ændre, grænser definerer, hvad der må passere mellem systemer, og konventioner sikrer ens håndtering af data. I den beskrevne Netto-arkitektur kan PDA'en sende nedmærkning og nedskrivning til MyStore og modtage prisforslag. Projektet har ikke undersøgt de interne protokoller. Den offentlige grænse giver kun læseadgang til Food Waste API'et. Projektet holder sin egen skrivevej på den anden side af denne grænse (arkitektur.md).

| Arkitekturbeslutning | Dokumenteret betydning for projektet |
|---|---|
| Centrale systemer styres af Salling Group | Prototypen lægges ved siden af butikkens systemer |
| Eksterne API-kald bruger HTTPS og API-nøgle | Nøglen sendes i Bearer-header og opbevares uden for Git |
| API'et har kvote og spike protection | Projektet begrænser kald og bruger en collector |
| API-historikken omfatter kun i går og i dag | Projektet bevarer rå JSON og indlæser snapshots |
| Elektroniske hyldeforkanter kan opdatere priser centralt | Mulig senere integration; ikke del af prototypen |

Konventionerne reducerer oversættelsesfejl mellem ekstern kilde og database. Salling-felter som newPrice og percentDiscount er camelCase; databasen bruger snake_case. Tidsstempler kommer i UTC med Z og vises i dansk tid. EAN behandles som tekst, så formater bevares. Kategorier leveres som stier med tegnet > og opdeles i SQL. Kilden oplyser, at disse felter også er kontrolleret i egne JSON-svar og ikke alene antaget ud fra API-dokumentation (arkitektur.md; datakilde-salling-api.md).

[FIGUR 10: Tre-lags arkitektur med browser, Next.js-server, collector, PostgreSQL, rådatafiler og Food Waste API]  
*Figur 10. Projektets lag og forbindelser til datakilden.*

Projektet bruger det offentlige Food Waste API. API-nøglen sendes som Bearer-token over HTTPS og placeres ikke i URL'en. Projektet henter højst én gang i timen. API'et viser kun varer oprettet eller ændret i går og i dag, så projektet gemmer selv målingerne (arkitektur.md; fakta-og-kilder.md, kilder [17]–[18]).

Grænsen til butikkens interne salgsdata er lukket. Interview 5.6 angiver, at salget ikke kan ses i butikkens systemer. Projektet skriver heller ikke tilbage til Netto. Et fald i vareantal kan skyldes salg, kassation eller flytning (arkitektur.md; interview 5.6).

Komponenterne følger lagdelingen. Browseren indeholder sidevisning og grafer. Next.js-serveren leverer sider og API-ruter. Funktioner i logiklaget renser filtre, afvikler SQL og beregner radarens liste og anbefalinger. PostgreSQL leverer tabeller og views. Collectoren er en separat container, som står for eksterne kald og indlæsning. De beskrevne afhængigheder peger nedad: browseren kender ikke databasen, og databasen afhænger ikke af Next.js (arkitektur.md).

Et request til dashboardet kan følges gennem lagene. Browseren sender et butikfilter. Serveren kontrollerer værdien mod listen over gyldige butikker. Serverlaget sender parametre til sine SELECT-forespørgsler i stedet for at sætte brugerinput direkte ind i SQL-teksten. PostgreSQL læser view-data, som omregner tid og kategori og udelader markerede testkørsler. Serveren former svaret til visningen, og browseren tegner graferne. Dette flow viser, hvor inputvalidering, dataomregning og visning ligger (arkitektur.md).

## 6.2 Analyse: REST-API og OpenAPI

Projektets REST-API beskrives som 23 adresser og 33 operationer. OpenAPI-filen er angivet som OpenAPI 3.1, version 1.1.0. Den omfatter blandt andet oversigt, målinger, login, kvitteringer, genvurderinger og bestilling af ekstra målinger. API'et bruger JSON og beskriver svar, fejl og statuskoder. Swagger UI gør kontrakten mulig at afprøve lokalt (databasevalg-og-api.md; dashboard/public/openapi.yaml).

| Ressourcegruppe | Eksempel på metode | Funktion i processen |
|---|---|---|
| Login og session | POST login, POST logout, GET mig | Identificerer rolle og aktuel bruger |
| Målinger og oversigt | GET oversigt, butikker og målinger | Leverer filtrerede observationer og aggregeringer |
| Dagens liste | GET dagens-liste og GET områder | Viser dækningslisten og kvitteringsstatus |
| Kvitteringer | POST, PUT og DELETE | Registrerer eller fortryder et tjek af et område |
| Genvurderinger | POST, PATCH, PUT og DELETE | Registrerer souschefens beslutning og status |
| Regler | GET, PUT og DELETE | Læser og ændrer regler for varegrupper |
| Bestilt indsamling | POST og GET indsamlinger | Anmoder om en måling og følger dens status |
| Datastatus og beregninger | GET datastatus, ikke-sælger, anbefalinger og salg | Viser alder, skøn og forslag |

HTTP-statuskoder er del af kontrakten. POST af en ny kvittering kan returnere 201 og Location; sletning returnerer 204. 400 beskriver ugyldigt input, 401 manglende eller ugyldigt login, 403 en rolle- eller butikskonflikt, 404 en manglende ressource, 409 en konflikt som en allerede kvitteret dag, 415 forkert medietype, 429 en kaldgrænse og 503 en utilgængelig database. Kontrakten standardiserer dermed fejlkommunikation på tværs af brugerfladen og klienter (databasevalg-og-api.md; dashboard/public/openapi.yaml).

API'ets læseoperationer er åbne ifølge dokumentationen, fordi de viser offentlige tilbudsdata og ikke personnavne. Ændringer kræver login og korrekt rolle. Medarbejdere kan kvittere for egen butik, men ikke ændre regler eller foretage souschefhandlinger. Souschefer kan ændre genvurderinger for egen butik; regler og ekstra måling er fælles funktioner. Administratoren opretter brugere uden om API'et (databasevalg-og-api.md; arkitektur.md).

API-kontrakten beskriver også datatyper og forretningsregler. Bemærkninger bruger faste værdier. Rabatloftet er 50 %, og den observerede pris adskilles fra forslaget. En bestilt måling returnerer accepteret status, fordi collectoren arbejder efterfølgende; en ventende bestilling giver konflikt. Kontrakten kobler dermed HTTP-svar til arbejdsprocessen.

API'et har både læse- og skriveoperationer, men webrollen må kun ændre projektets registreringer. Målinger og produktdata kan ikke ændres gennem webapplikationen. Dokumentationen beskriver adgangskontrol med roller og butikstilknytning samt blandt andet 401- og 403-svar (databasevalg-og-api.md; arkitektur.md).

[FIGUR 11: Request fra browser gennem Next.js til PostgreSQL og tilbage]  
*Figur 11. Dataflow for en forespørgsel fra brugerfladen.*

OpenAPI-kontrakten synliggør ressourcer og forventede svar. Projektets dokumentation angiver, at API'et testes mod serveren og særskilt mod en fixture-database (databasevalg-og-api.md; testplan.md).

## 6.3 Vurdering og anbefalinger

Tre-lags opdelingen tydeliggør ansvaret mellem visning, logik og data. En yderligere service- og repository-opdeling er fravalgt. Begrundelsen er, at SQL og beregninger er samlet i få filer, og at projektets konstitution ikke tillader ekstra lag uden særskilt begrundelse (arkitektur.md).

Arkitekturdokumentationen oplyser en lokal måling den 27. november på cirka 25 ms for siden og cirka 23 ms for API'et ved fem kald af hver. Det er ikke en belastningstest og dokumenterer ikke ydeevne i drift. Succeskriterierne er **ikke målt endnu** (arkitektur.md).

Projektets plan grupperer kvalitetsattributterne i seks områder. QA1 er korrekthed og ensartethed, fordi samme situation ellers kan få forskellige priser. QA2 er sikkerhed gennem rolle- og butikskontrol. QA3 er pålidelighed og datafriskhed ved afhængighed af eksternt API. QA4 er brugbarhed ved hylden. QA5 er genskabelighed, fordi datakilden ikke gemmer historik. QA6 er ændringsvenlighed, så regler og kontrakt kan ændres uden at sprede beregningerne (plan.md).

To kvalitetsscenarier konkretiserer kravene. I S1 svarer Salling ikke ved en planlagt måling. Collectoren registrerer fejlen og genforsøger ikke. Visninger fortsætter med den seneste vellykkede måling, viser dens tidspunkt og markerer data som forældede, når de passerer grænsen. En manuel bestilling skal stadig respektere kaldgrænserne. Scenariet gør afvejningen synlig mellem friske data og hensynet til ekstern kvote (plan.md, S1).

I S2 foretages seks forkerte loginforsøg med genstart af webserveren mellem forsøgene. Første fem afvises med 401, og næste forsøg afvises med 429. Spærringen ligger i databasen og bevares efter genstart; brugernavnet gemmes som HMAC frem for klartekst. Scenariet viser, at sikkerhedskravet om loginspærring afhænger af både applikationskode og vedvarende data (plan.md, S2).

| Trade-off | Valg og fordel | Omkostning eller begrænsning |
|---|---|---|
| T1: kaldkvote mod friskhed | Begrænsede kald beskytter API-grænsen og giver kontrolleret indsamling | Data kan være op til cirka en time gamle; en ekstra måling kan afvises |
| T2: beregning ved visning mod gemte resultater | Nyeste måling og regel bruges uden at holde materialiserede resultater ajour | Historik over tidligere forslag mangler, og større datamængder kan øge databasearbejde |
| T3: åben læsning mod login til alle visninger | Vagtens læseliste kan åbnes uden login | Kvitteringer og genvurderinger kan læses af enhver med adressen; projektet vurderer det acceptabelt ud fra offentlige data og ingen personnavne |

Disse trade-offs bør læses med deres forudsætninger. Eksempelvis bygger T3 på, at faste værdier og anonymisering faktisk håndhæves. Hvis løsningen senere indeholder flere følsomme oplysninger, skal åben læsning vurderes igen. T1 bliver også anderledes, hvis flere butikker eller et andet interval kræves; projektets nuværende belastningsvurdering gælder tre butikker, ikke hele kæden (plan.md; arkitektur.md).

Lokalt kører løsningen over HTTP. Driftsdokumentationen beskriver HTTPS foran webserveren og cookieindstillingen Secure som forudsætninger for drift. Salget kan fortsat kun skønnes. En anbefaling er at fastholde læsegrænsen og validere salgsskønnet med butikkens egne optællinger, før anbefalingernes effekt vurderes (arkitektur.md; drift.md).

Et valgt alternativ er at beregne dagens liste, “ikke-sælger”, rabatforslag og salg ved hver forespørgsel frem for at gemme færdige resultater. Fordelen er, at resultatet følger de seneste regler og målinger. Ulempen er, at der ikke findes historik over, hvilket forslag systemet viste tidligere. Den historik kunne ellers være nødvendig for senere at undersøge, hvilken anbefaling medarbejderen så. Projektet har bevidst valgt enkel beregning og har ikke dermed dokumenteret historiske beslutninger (plan.md, ADR-02).

Et separat API- og logiklag begrænser forskellige skriveveje. Skærmene læser via serverfunktioner og ændrer data gennem REST-API'et. Projektplanen fravælger server actions, fordi de ville skabe en alternativ skrivevej uden om kontrakt og kontrakttest. Den valgte løsning kræver klientkode til fetch og fejlbeskeder, og siden skal genindlæses for at vise ændringer. Det er et konkret trade-off mellem ensartet adgangskontrol og mindre klientkode (plan.md, ADR-05).

[FIGUR 12: OpenAPI-kontrakten mellem klient, server, roller og svarformater]  
*Figur 12. API-kontrakten beskriver ressourcer, adgang og svar.*

### Delkonklusion

Arkitekturen adskiller præsentation, logik og data og begrænser løsningen til eksterne målinger og egne registreringer. OpenAPI beskriver grænsefladen. Lokal HTTP og manglende salgsdata er fortsat begrænsninger. Grænser og dataansvar skal understøttes af infrastrukturens adgangsstyring, backup og overvågning.

# Kapitel 7 – IT-infrastruktur

## 7.1 Redegørelse: containere og datalagring

Docker Compose starter PostgreSQL 17, collectoren og webapplikationen. Databasen bruger en persistent Docker-volumen. Collectoren har adgang til rådata, en skrivebeskyttet API-nøgle samt mapper til logs og backup. Webapplikationen forbinder til databasen som dashboard_app (docker-compose.yml).

Compose-filen beskriver forbindelsen mellem tjenester med serviceadresser på Docker-netværket. Web og collector afhænger af databasens healthcheck, før de starter. Databasen eksponeres på localhost-port 5434 på værtsmaskinen, mens webapplikationen publiceres på port 3001. Collectorens rådata monteres fra projektmappen, mens databasefilerne ligger i named volume. Compose-konfigurationen sætter restart-politik for tjenesterne, men det gør ikke en slukket vært tilgængelig; indsamlingen afhænger stadig af, at maskine og Docker kører (docker-compose.yml; drift.md).

Collectoren udfører planlagte målinger efter hele timer mellem kl. 7 og 22 og kan behandle bestillinger fra webapplikationen. Indsamlingen afhænger af, at computeren og Docker kører (collector/loop.sh; drift.md).

Collectorens startsekvens er del af driftsdesignet. Den venter på PostgreSQL, opretter eller kontrollerer observerede tabeller, views og API-tabeller, tager backup før en ny skemaændring, kører migreringen i en transaktion og sætter rettigheder. Efter genstart markerer den hængende kald og bestillinger som fejl. Derefter behandler den ventende målebestillinger og starter planlagte indsamlinger efter hele timer mellem 7 og 22. Denne sekvens gør skemastyring og jobkørsel til en del af samme service, men indebærer også, at fejl i collectorens opstart kan forhindre målinger (collector/loop.sh; drift.md).

Rådatafilerne er source of truth for observerede API-målinger. Databasen kan bygges igen fra rådata. Butikkens registreringer, herunder kvitteringer, genvurderinger, rabatregler og brugere, kræver databasebackup for at kunne gendannes (databasevalg-og-api.md).

Databasedokumentationen sammenligner en relationel database med dokumentdatabase og rene filer. Relationel struktur passer til faste felter som pris, rabat, antal og tidspunkt samt relationerne mellem butik, produkt og måling. Unikke regler kan forhindre, at samme måling indlæses to gange, og SQL passer til gruppering efter butik, kategori og tid. Dokumentdatabaser kan også lagre JSON, men projektets analyse kræver egne aggregater. Rå filer kan bevare svarene, men giver ikke i sig selv relationer, adgangsroller eller forespørgsler til dashboardet (databasevalg-og-api.md).

Datamodellen skelner mellem observerede, registrerede, beregnede og driftsmæssige data. Store, product og measurement beskriver den eksterne kilde. Kvittering, genvurdering, rabatregel, indsamling og bruger beskriver projektets egne registreringer. Loginforsøg og skemaaendring bruges til driftsstyring. Beregnede anbefalinger gemmes ikke; de udledes fra målinger og regler, når de vises (datamodel.md; plan.md).

| Dataklasse | Eksempler | Håndtering |
|---|---|---|
| Observeret | Butik, produkt, måling og råt API-svar | Gemmes uændret og kan genopbygges fra rådata |
| Registreret | Kvittering, genvurdering, rabatregel, bruger og bestilling | Gemmes i databasen og kræver backup |
| Skøn | Dagens liste, ikke-sælger, anbefaling og salg | Beregnes ved visning og mærkes som skøn |
| Driftsdata | Kaldlog, loginforsøg og skemaversion | Bruges til overvågning, adgangsbeskyttelse og migrering |

Tabeller med fremmednøgler sikrer, at målinger hænger sammen med butikker og produkter. En unik kombination af måletid, butik og tilbuds-EAN begrænser dubletter. Et EAN-felt lagres som tekst, da det er en identifikator og ikke en størrelse, der skal summeres. Views samler tidszone, kategori og filtrering af testkørsler til de forespørgsler, dashboardet bruger (datamodel.md; arkitektur.md).

[FIGUR 13: Docker Compose med database, collector, webapplikation, volumen, rådata og backup]  
*Figur 13. Infrastrukturens komponenter og dataforbindelser.*

## 7.2 Analyse: database, roller og rettigheder

PostgreSQL er valgt, fordi data har faste felter og forbindelser mellem butik, vare og måling. SQL bruges til at gruppere målinger efter kategori, butik og tid. Databasedokumentationen fremhæver fremmednøgler, unikke regler og brugerrettigheder som relevante egenskaber (databasevalg-og-api.md).

| Databasebruger | Formål og rettigheder |
|---|---|
| netto | Collector og administration. Har ejerskab og kan udføre skemaændringer. |
| dashboard_app | Webserveren. Kan læse godkendte views og butikstabellen samt ændre projektets egne registreringer. Må ikke ændre målinger eller produktdata. |
| dashboard_laeser | Tableau og analyseværktøjer. Har kun læserettighed til de godkendte views. |

Rettighedsscriptet fjerner først eksisterende tabel- og sekvensrettigheder for de begrænsede roller og tildeler derefter de dokumenterede rettigheder. Dokumentationen oplyser, at læserollen er afprøvet mod measurement og får afvist adgang (databasevalg-og-api.md; postgres-drizzle/sql/rettigheder.sql).

Rollen netto bruges af collector og administration. dashboard_app læser godkendte views og ændrer projektets egne tabeller, men ikke målinger eller produkter. dashboard_laeser har kun SELECT på to Tableau-views. Brugere oprettes af administratoren uden for REST-API'et, og collectorens rettighedsscript genanvendes ved opstart (databasevalg-og-api.md; postgres-drizzle/sql/approlle.sql; laeserolle.sql; rettigheder.sql).

[FIGUR 14: Rollemodel med begrænset adgang for dashboard_app og dashboard_laeser]  
*Figur 14. Databasebrugernes forskellige adgangsniveauer.*

## 7.3 Vurdering: sikkerhed og drift

Adskilte databasebrugere begrænser webapplikationens adgang til observerede målinger. Adgangskoder opbevares i miljøfiler uden for Git; eksempelfiler i Git bruger pladsholdere. Databasen bindes lokalt til 127.0.0.1:5434, og driftsdokumentationen siger, at porten ikke må åbnes udadtil (docker-compose.yml; drift.md).

Lokalt er HTTPS ikke aktiveret. I drift beskrives HTTPS-afslutning ved en load balancer foran webserveren og cookieindstillingen Secure. Det er en driftsforudsætning, ikke dokumentation for en faktisk produktionsinstallation (drift.md).

Sikkerhedsdesignet omfatter flere konkrete modtræk. API-nøglen ligger i miljøfil uden for Git og sendes i header. Adgangskoder opbevares som scrypt-hash med salt. Sessionstoken signeres med HMAC-SHA256 og en hemmelig SESSION_SECRET; cookien er HttpOnly og SameSite=Strict. I drift skal Secure sættes bag HTTPS. Fejlede loginspærringer gemmes i login_forsoeg, hvor brugernavnet repræsenteres med HMAC, så klartekst ikke lagres. Spærren aktiveres efter fem forsøg inden for 15 minutter. Deaktiverede brugere får afslag ved næste kald (databasevalg-og-api.md; drift.md; plan.md).

Databasedokumentationen angiver også parameteriserede SQL-forespørgsler og validering af filtre. JSON kræves ved ændringer, og faste bemærkningsværdier begrænser fri tekst, hvor personnavne kunne indtastes. Disse kontroller adresserer inputfejl, uautoriserede ændringer og utilsigtet registrering af personoplysninger. Sikkerheden afhænger samtidig af, at hemmeligheder ikke kopieres ind i Git, at standardadgangskoder ændres før drift, og at driftsplatformen faktisk konfigurerer HTTPS korrekt (arkitektur.md; databasevalg-og-api.md; drift.md).

Backupstrategien omfatter databasebackup før skemaændringer, backup før aflevering og pilot samt ugentlig kopi af rådata til ekstern disk. Gendannelser er afprøvet, mens en ren checkout endnu ikke var gennemført på dokumentationstidspunktet. Disse er driftsprøver; projektets succeskriterier er **ikke målt endnu** (drift.md).

De to gendannelser har forskellige formål. Den første genopbygger observerede målinger fra rådatafiler. Kilden oplyser, at 86 filer blev indlæst på 9 sekunder til en midlertidig database; den genskabte database havde 5.375 målinger fordelt på 75 måletidspunkter, tre butikker og 335 varer. Den anden indlæste en databasebackup og kontrollerede registrerede data: nul kvitteringer, nul genvurderinger, fire rabatregler, to brugere, én bestilling, 13 kald og 5.375 målinger. Det er dokumenterede gendannelsesprøver med den status og de data, som kilden beskriver; det er ikke bevis for en fuld gendannelse på en ny produktionsplatform (drift.md).

Driftsdokumentationen advarer mod docker compose down -v, som sletter volumen, og mod npm run db:push, fordi værktøjet ikke kender alle views, triggere, rettigheder og kaldlog. Den beskrevne skemavej går gennem SQL-filer og collectorens backup før migrering. Dette er et eksempel på, at databaseændringer skal vurderes sammen med data, ikke kun som kodeændringer.

Overvågningen bruger kaldloggen til at kontrollere planlagte og manuelle kald, logs til at lede efter fejl og et datastatus-endpoint til at vise alderen på de seneste data. Driftsgrænsen beskriver mindst 107 af 112 planlagte kald pr. uge. Der er også en grænse for højst fem kald pr. time og mindst 15 minutter mellem manuelle bestillinger. De grænser beskytter den eksterne kilde og gør indsamlingen kontrollerbar. Hvis maskinen slukkes eller går i dvale, mangler målinger; restart-policy løser ikke dette forhold (drift.md; collector/loop.sh).

Ren checkout er en særskilt driftskontrol. Den skal vise, at en klon kan bygges fra committede filer med de dokumenterede trin og uden afhængighed af lokale data eller en allerede eksisterende databasevolumen. Kilden markerer kontrollen som ikke gennemført, fordi featureændringerne endnu ikke var committet på dokumentationstidspunktet. Det er derfor for tidligt at hævde, at en ny maskine kan genskabe hele driftsmiljøet ud fra repoet alene (drift.md).

## 7.4 Drift ved større udbredelse

Planen omtaler drift for 553 danske Netto-butikker, men prototypen og målingerne omfatter kun tre butikker i postnummer 2450. Kapacitet, netværk og support ved en større udrulning er ikke dokumenteret. Før en sådan vurdering kræves godkendelse, belastningsmåling og driftsplatform (plan.md; arkitektur.md; maalinger-og-fund.md).

## 7.5 Anbefalinger til infrastruktur

Før pilot og aflevering bør HTTPS og Secure-cookie konfigureres, standardadgangskoder ændres, databaseporten lukkes udadtil, og rådata kopieres ugentligt uden for projektmappen og computeren. Tag databasebackup før skemaændringer og pilot; anvend SQL-migreringerne frem for de frarådede kommandoer. Afprøv ren checkout med tom testvolumen og gentag gendannelser efter væsentlige ændringer. Vurder det ugentlige indsamlingskrav først efter en hel uge (drift.md; testplan.md).

### Delkonklusion

Infrastrukturen samler database, collector og webapplikation i Docker og fordeler databaseadgang efter rolle. Backupgendannelser er afprøvet, mens ren checkout og ugentlig målopfyldelse endnu ikke er dokumenteret. HTTPS er beskrevet som en forudsætning for drift. Konklusionen samler rapportens resultater og begrænsninger.

# Kapitel 8 – Konklusion

Problemformuleringen spørger, hvordan Netto kan bruge data om nedsatte varer til at gøre nedmærkningsprocessen mere effektiv og dermed bidrage til målet om at halvere madspildet inden 2030 (casebeskrivelse.md).

Projektet viser en mulig teknisk løsning: En collector gemmer målinger fra Salling Groups Food Waste API over tid. Et dashboard viser udviklingen, og medarbejdere kan bruge dagens liste og rabatanbefalinger som beslutningsstøtte. Løsningen omfatter desuden registrering af kvitteringer og genvurderinger. Den skriver ikke tilbage til butikkens systemer. API'et viser kun nedsatte varer, så varer uden gul etiket skal fortsat kontrolleres manuelt (spec.md; arkitektur.md; databasevalg-og-api.md).

Det besvarer, hvordan data kan understøtte processen, men ikke om processen faktisk bliver mere effektiv. Et lavere antal varer mellem målinger kan skyldes salg, kassation eller flytning. Projektet har ikke adgang til salgsdata, som kan skelne mellem disse udfald. Souschefens skøn over datotjekkets varighed er et interviewudsagn, ikke en måling (interview 2.10 og 5.6; testplan.md; arkitektur.md).

Prototypen samler brugerflade, REST-API med OpenAPI, PostgreSQL og Docker-baseret drift. Dokumentationen beskriver også rollebaserede rettigheder og backup. Det er tekniske egenskaber ved prototypen, ikke dokumentation for effekt i en Netto-butik (arkitektur.md; databasevalg-og-api.md; drift.md).

Succeskriterierne SC-001–SC-009 er **ikke målt endnu**. Testplanen indeholder delvis teknisk evidens for SC-005, men også en restkontrol før aflevering. Den dokumenterer ikke samlet målopfyldelse eller effekt i en butik (spec.md; testplan.md).

Casegodkendelsen er uafklaret. Casebeskrivelsen præsenterer Netto som projektcase, mens statusdokumentet beskriver materialet som øvelse og angiver, at eksamensgruppen skal bruge en anden case. Dette skal afklares før aflevering (casebeskrivelse.md; status-og-plan.md).

**Samlet svar:** Data om nedsatte varer kan bruges til at skabe historik, vise mønstre og give medarbejdere beslutningsstøtte. Projektet beskriver en prototype til dette formål. Kildepakken dokumenterer ikke, at prototypen har gjort arbejdet hurtigere eller reduceret madspildet. Det kræver afprøvning i en butik, målinger efter succeskriterierne og adgang til relevante udfaldsdata.

# Kapitel 9 – Perspektivering

Næste skridt er at afklare, om en Netto-butik må bruges som eksamenscase. Hvis casen godkendes, bør radaren afprøves i en butik med nødvendige tilladelser og uden interne data, som ikke må indgå i opgaven (casebeskrivelse.md; status-og-plan.md).

Før afprøvning skal der etableres en baseline. Testplanen angiver tidtagning af datotjek over fem hverdage uden radaren og derefter fem hverdage med den. Sammenligningen skal ske i samme butik og på samme ugedage. Opgavens omfang skal være sammenligneligt, også når varer uden gul etiket fortsat håndteres manuelt (spec.md, SC-001; testplan.md).

Øvrige succeskriterier kræver egne målinger. De omfatter overlevering over ti hverdage, første brug med nye testpersoner, tid på souschefens genvurdering og udfald af genvurderede varer over mindst to uger. Kødpiloten kræver særskilt datagrundlag og er betinget af, at den slås til. Feedback skal indsamles fra de roller og medarbejdere, som SC-009 beskriver. Alle kriterierne er **ikke målt endnu** (spec.md, SC-002–SC-009; testplan.md).

En teknisk afprøvning bør også omfatte en fysisk telefon i butikken; headless Chrome er ikke det samme (testplan.md).

Et senere dataarbejde bør undersøge, om butikkens egne optællinger kan validere skønnet over solgte varer. Indtil da bør fald i antal omtales som et skøn. Tableau-kravet skal afklares, fordi projektets dokumentation beskriver et Next.js-dashboard, mens Tableau-materialet ikke er færdiggjort eller anvendt (dashboard.md; status-og-plan.md).

# Kapitel 10 – Litteratur

## Projektets kilder og dokumentation

Rapportens interne analyser, interviews, målinger og tekniske beskrivelser stammer fra følgende filer i kildepakken:

- Case og projektstatus: docs/projekt/casebeskrivelse.md, docs/projekt/fakta-og-kilder.md, docs/projekt/status-og-plan.md.
- Interview og empiri: docs/empiri/interview-souschef-2026-11-17.md, docs/empiri/interview-souschef-2026-11-17-bilag.md. Interviewhenvisninger følger kildens nummerering, fx interview 2.10 og 5.6.
- Forretningsanalyse: docs/analyse/bmc.md, docs/analyse/as-is-analyse.md, docs/analyse/sipoc.md, docs/analyse/problemer-og-rodaarsager.md, docs/analyse/swot-tows.md, docs/analyse/to-be-analyse.md.
- Data: docs/data/maalinger-og-fund.md, docs/data/datamodel.md, docs/data/databasevalg-og-api.md.
- Brugerrejse og systemudvikling: docs/analyse/brugerrejse.md, specs/001-madspilds-radar/spec.md, specs/001-madspilds-radar/plan.md, specs/001-madspilds-radar/tasks.md, docs/projekt/spec-kit-guide.md, docs/projekt/beslutninger.md.
- Arkitektur og drift: docs/teknik/arkitektur.md, docs/teknik/dashboard.md, docs/teknik/testplan.md, docs/teknik/drift.md, docker-compose.yml, dashboard/public/openapi.yaml.

## Offentlige kilder, som er angivet i kildepakken

- [6] Salling Group. *Food waste*. https://sallinggroup.com/en/sustainability/climate/food-waste
- [17] Salling Group Developer Portal. *API Reference*. https://developer.sallinggroup.dev/apireference
- [18] Salling Group Developer Portal. *Anti Food Waste API*. https://developer.sallinggroup.dev/apireference/food-waste

Nummereringen [6], [17] og [18] følger docs/projekt/fakta-og-kilder.md. Der er ikke tilføjet eksterne kilder ud over dem, kildepakken selv angiver.

# Kapitel 11 – Bilag

1. **Interviewmateriale:** Interviewguide og interviewbilag. Kilder: docs/empiri/interviewguide.md og docs/empiri/interview-souschef-2026-11-17-bilag.md. Bilaget skal følge rapportens anonymiseringskrav.
2. **Procesmodeller:** AS-IS og TO-BE som BPMN-filer: docs/bpmn/AS-IS_Nedmaerkning.bpmn og docs/bpmn/TO-BE_Nedmaerkning.bpmn.
3. **Data og målinger:** Metode, stikprøve og fund fra docs/data/maalinger-og-fund.md.
4. **Systemudvikling:** Spec Kit-materiale: specs/001-madspilds-radar/spec.md, plan.md og tasks.md.
5. **API-kontrakt:** dashboard/public/openapi.yaml.
6. **Test og drift:** docs/teknik/testplan.md og docs/teknik/drift.md.

## Mangler før aflevering

- [MANGLER: Bekræftelse af, at Netto-casen er godkendt til eksamen, eller tilpasning til gruppens godkendte case.]
- [MANGLER: Afklaring af Tableau-kravet eller godkendelse af den dokumenterede afvigelse.]
- [MANGLER: Endelige figurer til erstatning for figurpladsholderne.]
- [MANGLER: Gennemgå og færdiggør anonymiserede interviewbilag før vedlægning.]
- [MANGLER: Indsæt studerende/gruppeoplysninger og afleveringsdato på forsiden.]

**Omfang:** Litteratur og bilag er ikke medregnet i sidetællingen. Brødteksten skal fortsat holdes under 72.000 anslag.
