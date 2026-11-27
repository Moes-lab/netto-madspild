# Netto-projektet: Madspilds-radaren

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Du er **IT-arkitekt**. Netto (Salling Group) vil halvere sit madspild inden 2030. Butikkerne sætter allerede prisen ned på varer med kort holdbarhed, og Salling Group udstiller dem i et **offentligt API**. Men API'et viser kun **i går og i dag**. Ingen kan se, **hvad der virker**: Hvilke rabatter får varerne solgt? Hvilke kategorier kasseres alligevel? Hvornår på dagen nedmærkes der?
> Din opgave er at **analysere problemet forretningsmæssigt** og **designe og bygge en Madspilds-radar**, der indsamler de rigtige data over tid, udstiller dem i et REST API og viser indsigterne i et Tableau-dashboard.
> Projektet er bygget som **eksamen i miniformat**: alle 4 fag, én rød tråd, rigtige data.

> [!IMPORTANT]
> **Læs først**
> Status og næste skridt: [Oversigten](../README.md)
> [Kvalitetskrav](kvalitetskrav.md): de 10 regler projektet skal følge.

---

## Baggrund (fakta fra offentlige kilder)
- Netto er Danmarks første danskejede discountkæde (1981) og en del af **Salling Group**, Danmarks største detailhandelskoncern, som er 100 % ejet af Salling Fondene.
- Salling Group havde **553 Netto-butikker i Danmark** pr. 31.12.2024 og en omsætning på **83,2 mia. kr. i 2025**.
- Salling Groups madspildsprocent i Danmark er faldet fra **2,8 % (2015)** til **1,8 % (2024)**. Målet er at **halvere madspildet før 2030**.
- Netto samarbejder med **Too Good To Go** og, gennem **MadPlus**, med **FødevareBanken**.
- Salling Group har et **Anti Food Waste API**, der viser nedsatte varer pr. butik. API'et serverer kun nedsættelser, der er oprettet eller ændret **i går eller i dag**.

Alle tal og kilder: [Fakta og kilder](fakta-og-kilder.md).

---

## Problemformulering (udgangspunkt, du må gerne skærpe den)
> **Hvordan kan Netto bruge data om nedsatte varer til at gøre nedmærkningsprocessen mere effektiv og dermed bidrage til målet om at halvere madspildet inden 2030?**

1. Hvordan skaber Netto værdi i dag, og hvilken rolle spiller madspild i forretningsmodellen? *(Forretningsdesign)*
2. Hvordan foregår nedmærkningen i en Netto-butik, og hvor opstår spild? *(Forretningsdesign: BPMN, Lean)*
3. Hvilke krav skal et system opfylde for at understøtte butikschefer og medarbejdere? *(Systemudvikling)*
4. Hvilken arkitektur og infrastruktur kan levere systemet robust oven på et eksternt API? *(SWA, ITI)*
5. Hvilke indsigter viser dataene, og hvilke anbefalinger giver de? *(Tableau)*

---

## Systemkrav (faste rammer, ligesom i Hotel Kong Arthur-opgaven)
- **Collector:** En komponent, der henter data fra Salling Groups Anti Food Waste API med fast interval (fx hvert 15. minut) og gemmer **målinger over tid**.
- **Backend:** 3-lags arkitektur (presentation, application, persistence) med **REST/JSON**.
- **Kontrakt:** OpenAPI-specifikation for alle endpoints.
- **Database:** MySQL.
- **Infrastruktur:** Alt kører i **Docker-containere** og startes med `docker compose up`.
- **Sikkerhed:** API-nøglen ligger i `.env` og er **aldrig** i Git.
- **Dashboard:** Tableau med nøgletal fra jeres egne data.
- **Udvikling:** Spec-drevet med **GitHub Spec Kit**. Du skal kunne **forklare og vurdere** alt, AI'en har lavet.

## Datagrundlag
1. **Salling Group Anti Food Waste API** (rigtige live-data). Gratis nøgle på developer.sallinggroup.dev.
2. **Offentlige kilder** om Netto og Salling Group: årsrapport, pressemeddelelser, hjemmeside (se casemappen).
3. **Din egen viden** som Netto-medarbejder: observationer af processen i butikken.
4. **Interview** med en kollega eller butikschefen, **kun med tilladelse**, anonymiseret.

> [!WARNING]
> **Fortroligt materiale (vigtigt for dig som medarbejder)**
> Materiale fra Nettos/Salling Groups **interne medarbejderportal** (procedurer, interne tal, systemer) er **ikke offentligt**. Det må **ikke** bruges i en skoleopgave, som lærere og censorer læser, uden at din leder har sagt **ja skriftligt**. Det beskytter både dig og dit job.
> **Du kan sagtens få 12 uden det:** Offentlige kilder + rigtige API-data + dine egne observationer + et interview er et stærkt datagrundlag. Vil du gerne bruge noget internt, så spørg din butikschef først, og skriv i rapporten, at du har fået lov.

## Krav: Forretningsdesign og analytics
- BMC AS-IS for Netto Danmark, med fokus på madspild.
- Omverdensanalyse (PESTEL), SWOT og TOWS.
- Value Proposition Canvas for butikschef/medarbejder og for kunde.
- BPMN AS-IS for nedmærkningsprocessen + Lean-analyse (spildtyper), SIPOC og 5 Whys.
- Capability map, gap-analyse og BPMN TO-BE.
- Tableau-dashboard, der besvarer:
  - Hvor mange nedsættelser er der pr. butik og pr. dag?
  - Hvad er den gennemsnitlige rabat pr. kategori?
  - Hvor stor en andel af de nedsatte varer bliver (sandsynligvis) solgt (**sell-through**)?
  - Er der sammenhæng mellem rabat og sell-through (korrelation)?
  - Hvornår på dagen oprettes nedsættelser?
  - Find **selv** ét interessant nøgletal.

## Krav: Systemudvikling
- Nutidig og fremtidig brugerrejse.
- Mindst 8 user stories med acceptkriterier (Givet/Når/Så) og MoSCoW. Markér MVP'en.
- Mindst 5 målbare ikke-funktionelle krav.
- Domænemodel.
- Spec Kit-forløbet dokumenteret: constitution → specify → clarify → plan → tasks → implement → converge.
- Testplan og testresultater (unit, integration, accept).

## Krav: Software Arkitektur
- Mindst 4 kvalitetsattributter med begrundelse, 2 fulde scenarier og 2 trade-offs.
- Arkitekturdiagram (komponenter + lag) og mindst 2 ADR'er.
- REST API-design + OpenAPI-specifikation.
- Dataarkitektur: sandhedskilde, datakvalitet, begrænsninger.
- Sikkerhed: trusler og modtræk, hemmeligheder, ingen persondata.

## Krav: IT-Infrastruktur
- `docker-compose.yml` med db, collector og api (+ evt. healthchecks og volumes).
- Forklaring af netværk mellem containerne (servicenavne, porte).
- Driftsovervejelse: on-prem eller cloud (IaaS/PaaS/SaaS) for 553 butikker.

---

## Milepæle (følger kalenderen i studieplanen (Monster-programmet))

| # | Milepæl | Dag | Færdig når |
|---|---|---|---|
| M1 | Rigtige data hentet med curl | 2 | `data.json` indeholder nedsættelser fra 2450 |
| M2 | Database i container | 3 | Du kan lave en tabel og en række i MySQL |
| M3 | Forretningsanalyse | 4–5 | BMC, PESTEL, SWOT/TOWS og VPC er i rapporten |
| M4 | Procesanalyse | 6–7 | BPMN AS-IS/TO-BE, Lean, SIPOC, 5 Whys og gap er i rapporten |
| M5 | Krav og domæne | 7–8 | Brugerrejse, stories, NFR'er og domænemodel |
| M6 | Arkitektur | 9–11 | Kvalitetsattributter, lag, API-tabel, OpenAPI, compose-fil |
| M7 | Kørende POC | 12 | `docker compose up` → collector gemmer data → API svarer |
| M8 | Dashboard og test | 13 | 4+ grafer på egne data · testplan kørt |
| M9 | Færdig rapport | 14 | Sporbarhed, diskussion, konklusion · mundtlig øvet |

> [!TIP]
> **Start collectoren tidligt**
> Jo flere dage collectoren kører, jo bedre bliver dit dashboard. **Når POC'en kører (dag 12), så lad den køre**, også i dagene efter. Så har du en uges rigtige data til dashboardet og rapporten.

## Kan Netto blive jeres eksamenscase?

> [!NOTE]
> **Status 16/11**
> Møde fredag 20/11 med en Senior Operations Development Manager fra Netto om samarbejde. Forberedelse: [Oversigten](../README.md).
Eksamen kræver en **rigtig virksomhed**, og I skal arbejde med dens forretning, processer og systemer. Du har en fordel, fordi du kender Netto indefra. Det kræver dog, at **virksomheden er med**: Tal med din butikschef om, hvorvidt I må lave et studieprojekt med interviews i butikken. Hvis ja, har du allerede halvdelen af analysen klar. Hvis nej, er projektet her stadig perfekt eksamenstræning.

## Aflevering
Rapporten skrives i [Rapportskabelon](rapport-skabelon.md). Koden ligger i dit private GitHub-repo `netto-madspild`.
