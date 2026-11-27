# Casemappe: Netto og madspild (rigtige data og kilder)

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Alt i denne note kommer fra **offentlige kilder** og er indsamlet 9/11-2026. Brug tallene i rapporten, og **henvis til kilden** (nummeret i firkantet parentes). Tal ændrer sig, så tjek de vigtigste igen, før du afleverer.

---

## 1. Virksomheden

| Fakta | Kilde |
|---|---|
| Netto blev åbnet i 1981 af Dansk Supermarked som **den første danskejede discountkæde**. | [1] |
| Netto er en del af **Salling Group**, som er **100 % ejet af Salling Fondene**. En del af overskuddet går til samfundet via fondene. | [9] |
| Salling Group ejer bl.a. Netto, føtex, Bilka, Salling stormagasiner og BR. Hovedkontoret ligger i Brabrand ved Aarhus. | [1] [2] |
| Kæderne **styres centralt**. Butikkerne ledes af **ansatte butikschefer**, der refererer til hovedkontoret. | [1] |
| Salling Group har **over 56.000 ansatte** og **over 2.000 butikker**. | [1] |

**Butikker pr. 31.12.2024** [2]

| Kæde | Antal |
|---|---|
| Netto Danmark | **553** |
| Netto Tyskland | 341 |
| Netto Polen | 676 |

## 2. Økonomi og strategi

| Fakta | Kilde |
|---|---|
| Omsætning **2024: 72,2 mia. kr.** (rekord). EBIT 2,7 mia. kr. Årets resultat 1,7 mia. kr. | [2] |
| Omsætning **2025: 83,2 mia. kr.** (+15,2 %), drevet af købet af **Rimi Baltic**, international vækst og øgede markedsandele i Danmark. | [4] |
| Rimi Baltic: **314 butikker** og over **11.000 ansatte** i Estland, Letland og Litauen. Den største aftale i Salling Groups historie. | [3] |
| Ambition: **100 mia. kr. i omsætning i 2028**. Strategien hedder **Aspire '28**. | [2] [3] |
| Alle danske Netto-butikker konverteres til det nyeste butikskoncept. "Fremtidens Netto" (Netto 4.0) rulles ud fra september 2026. | [2] [5] |
| Salling Group overtager **33 butikker fra Coop** i Danmark, som genåbner som Netto eller føtex. | [2] |

## 3. Madspild (projektets kerne)

| Fakta | Kilde |
|---|---|
| I Danmark smides der **næsten 2.200 ton mad ud om dagen**. | [6] |
| Salling Group var i 2016 **den første detailvirksomhed i Danmark**, der offentliggjorde sine madspildstal. | [6] |
| Madspildsprocent i de danske forretninger: **2,8 % i 2015** (baseline) → **1,8 % i 2024**. | [6] |
| Mål: **halvere madspildet før 2030** (i tråd med FN's verdensmål 12.3 og aftalen "Danmark mod Madspild"). | [6] [7] |
| **Too Good To Go:** landsdækkende samarbejde. Mål ved start: 840.000 "lykkeposer" om året (ca. 4,5 pr. butik pr. dag). 1 million poser rundet i september 2023. | [8] [9] |
| **MadPlus** (med FødevareBanken) fra januar 2025: hver butik får en fast partner, der henter overskudsmad. Mål: fra ca. 1.300 ton til **4.000 ton reddet mad om året i 2027**. | [10] |
| I 2025 reddede Salling Groups samlede madspildsindsats **1.804 ton**. 520 Netto-, føtex- og Bilka-butikker var med i MadPlus. | [11] |

> [!NOTE]
> **Regn selv (godt til rapporten)**
> Målet "halvér fra 2,8 %" betyder **ca. 1,4 % i 2030**. Fra 1,8 % (2024) mangler der altså ca. **0,4 procentpoint**. De sidste procentpoint er de sværeste, fordi de lette tiltag allerede er gjort. Det er et stærkt argument for **datadrevet** nedmærkning.

## 4. Digitalisering i Netto (bruges i TO-BE og omverdensanalysen)

| Fakta | Kilde |
|---|---|
| **Netto+**-appen: digitalt kundekort, kvitteringer, personlige tilbud, **Scan&Go** (scan varerne på telefonen og betal uden kø) og digital refusion af fejlvarer. | [12] [13] |
| **Elektroniske hyldeforkanter** (VusionGroup/SES-imagotag) i Nettos **ca. 550 butikker** fra 3. kvartal 2024 til 2. kvartal 2025. Priser kan opdateres centralt og eksternt. | [14] |
| **Retail media:** over 2.000 skærme i 300 Netto-butikker. | [15] |
| Salling Group indgik i juli 2026 et samarbejde med **Google** om "agentic commerce", hvor AI-agenten Gemini foreslår varer fra **BR, Salling og Bilka online**. Det gælder (endnu) ikke Netto, men det viser koncernens retning. | [16] |

> [!TIP]
> **Idé til TO-BE og diskussion**
> Elektroniske hyldeforkanter + data om, hvilke rabatter virker = **dynamisk nedmærkning**, hvor prisen på hylden kunne sættes automatisk. Det er en stærk "alternativ løsning" i diskussionen, med trade-offs (kontrol, fejlpriser, kundetillid).

## 5. Salling Group Developer API (din datakilde)

| Fakta | Kilde |
|---|---|
| Alle API'er ligger under `https://api.sallinggroup.com`. Kun HTTPS (TLS 1.2+). | [17] |
| Offentlige API'er: **Anti Food Waste**, Product Suggestions, **Stores**, Holidays, Jobs. Flere API'er findes kun for medarbejdere og betroede partnere. | [17] |
| Gratis tilmelding på **developer.sallinggroup.dev**. Nøglen sendes som `Authorization: Bearer <nøgle>`. | [17] [19] |
| Anti Food Waste API dækker Netto, føtex, Bilka og Basalt i Danmark. | [18] [19] |
| Endpoints: `GET /v1/food-waste/?zip=2450` · `GET /v1/food-waste/?geo=lat,lon&radius=km` · `GET /v1/food-waste/{storeId}` | [18] [19] |
| Svaret: en liste af butikker med `clearances` (nedsatte varer) og `store`. Hver clearance har `offer` (rabat, priser, lager, gyldighedstid) og `product` (beskrivelse, EAN, evt. billede). | [18] |
| **Vigtig begrænsning:** API'et serverer **kun** nedsættelser, der er oprettet eller fik ændret lagerantal **i går eller i dag**. Der er altså ingen historik. | [18] |
| API'et har en **kvote** og **spike protection**: kald ikke for tit. | [17] |

> [!WARNING]
> **Tjek feltnavnene selv**
> Feltnavnene ovenfor (fx `offer.newPrice`, `offer.percentDiscount`, `offer.stock`) er, som de fremgår af dokumentationen og eksempler. Åbn din egen `data.json`, og brug **de navne, der faktisk står der**. Det er også god arkitekturpraksis: verificér, stol ikke blindt på dokumentationen.

## 6. Din egen viden (skriv kun det, du selv har set)

Udfyldt 16/11. Hele processen: [AS-IS-analysen](../analyse/as-is-analyse.md).

| Spørgsmål | Dine observationer |
|---|---|
| Hvornår på dagen nedmærkes der? | Om morgenen, når morgenholdet laver datotjek (dagligt eller hver 3. dag pr. område). |
| Hvem gør det? | Souschefen fordeler områderne. Morgenholdet tjekker og nedmærker. Aftenholdet pakker Too Good To Go-poser. |
| Hvilke værktøjer bruges (scanner, mærkater …)? | PDA med MyStore-appen og en printer til gule etiketter. |
| Hvilke varer nedmærkes oftest? | Pålæg og mælk (mange små varer). Data fra API'et viser også mejeri og køl som største kategori. |
| Hvad sker der med varer, der ikke bliver solgt? | De sættes ned igen næste dag. Er datoen udløbet, nedskrives de i MyStore og smides ud. Brød kan gå til Too Good To Go. |
| Hvad er besværligt ved processen? | Alle varer skal tjekkes, fordi FIFO ikke altid overholdes. Det tager ca. 2–3 timer med flere medarbejdere. |

> Ingen interne tal, ingen navne og intet fra medarbejderportalen uden skriftlig tilladelse.

---

## Kilder
*Alle links er testet 9/11-2026.*

1. Lex.dk: *Salling Group*. https://lex.dk/Salling_Group
2. Salling Group (via Ritzau), 28/4-2025: *Salling Group styrker sin markedsposition i historisk 2024*. https://via.ritzau.dk/pressemeddelelse/14373911/salling-group-styrker-sin-markedsposition-i-historisk-2024
3. Salling Group (via Ritzau), 5/3-2025: *Salling Group køber Rimi Baltic*. https://via.ritzau.dk/pressemeddelelse/14292051/salling-group-kober-rimi-baltic
4. FreshPlaza: *Salling Group posts 15% jump in full-year revenue* (2025-tal). https://www.freshplaza.com/europe/article/9834395/casino-group-s-total-revenue-falls-by-2-7/
5. Salling Group (via Ritzau), 8/9-2026: *Nu åbner Høng dørene til fremtidens Netto*. https://via.ritzau.dk/pressemeddelelse/15144249/klar-til-naeste-rul-nu-abner-hong-dorene-til-fremtidens-netto
6. Salling Group: *Food waste*. https://sallinggroup.com/en/sustainability/climate/food-waste
7. Landbrugsavisen: *Arla og Danish Crown skal halvere madspild i ny aftale* (Danmark mod Madspild). https://landbrugsavisen.dk/arla-og-danish-crown-skal-halvere-madspild-i-ny-aftale-167591
8. Too Good To Go: *Nyt landsdækkende samarbejde mellem Netto og Too Good To Go*. https://toogoodtogo.com/da/press/nyt-landsdaekkende-samarbejde-mellem-netto-og-too-good-to-go
9. Salling Group (via Ritzau), 29/9-2023: *Netto og Too Good To Go når milepæl med 1. mio. madspildsposer*. https://via.ritzau.dk/pressemeddelelse/13729061/netto-og-too-good-to-go-nar-milepael-med-1-mio-madspildsposer
10. Salling Group: *MadPlus*. https://sallinggroup.com/en/sustainability/partnerships/madplus
11. FødevareBanken og Salling Group (via Ritzau): *MadPlus som ny national standard mod madspild*. https://via.ritzau.dk/pressemeddelelse/14940828/fodevarebanken-og-salling-group-gor-succesfuld-model-til-ny-national-standard-mod-madspild
12. Trade Magazin: *First Lidl+, now Netto+*. https://trademagazin.hu/en/a-lidl-utan-itt-a-netto
13. Retail Sector: *The Salling Group Story: what it takes to drive customer loyalty*. https://www.retailsector.co.uk/?p=631992
14. VusionGroup: *Netto Denmark selects VusionGroup to digitalize its 550 stores*. https://www.vusion.com/newsroom/netto-denmark-selects-vusiongroup-to-digitalize-its-550-stores/
15. Adhese: *Salling Group accelerates retail media rollout*. https://adhese.eu/news/salling-group-accelerates-retail-media-rollout/
16. ESM Magazine, 6/7-2026: *Salling Group and Google launch AI-driven commerce*. https://www.esmmagazine.com/technology/salling-group-and-google-launch-ai-driven-commerce-315820
17. Salling Group Developer Portal: *API Reference*. https://developer.sallinggroup.dev/apireference
18. Salling Group Developer Portal: *Anti Food Waste API* (kræver gratis login for at se hele dokumentationen). https://developer.sallinggroup.dev/apireference/food-waste
19. GitHub, larsdpeder: *Salling Group Food Waste Finder* (eksempel på brug af API'et, med endpoints). https://github.com/larsdpeder/Salling-Group-Food-Waste-Finder
