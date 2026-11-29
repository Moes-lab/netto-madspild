# Status og plan

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Analysen af processen (AS-IS, SIPOC, 5 Whys og interview) er færdig. Data indsamles, og de ligger både som filer, som CSV til Tableau og i en PostgreSQL-database. Det, der mangler, er forbedringsdelen (TO-BE), forretningsmodellerne, det færdige dashboard og arkitekturdokumentationen.
>
> Projektet er nu et **øveprojekt**: fagets metoder øves på en proces, vi kender indefra. Selve eksamensprojektet laves i gruppen på en anden case.

---

## Tidslinje

| Dato | Hvad skete der |
|---|---|
| 10/11 | Projektet startet. API-nøgle til Salling Group oprettet og lagt i `.env` |
| 11/11 | Git-repo og privat GitHub-repo. Første rigtige data hentet med curl. MySQL i Docker med volume |
| 16/11 | BPMN AS-IS tegnet (Camunda og FigJam). Lean-markering og problemerne P1–P5. `hent.sh` lavet. Første version af præsentationen |
| 17/11 | 5 Whys på P1 og P4 (RC1, RC4). Interviewguide og interview med souschef. RACI. Data gemmes i `data/` pr. dag. Nyt MySQL-skema med `measured_at`. Camunda-filen opdateret |
| 18.–19/11 | Flere målinger |
| 20/11 | Møde med Netto (Senior Operations Development Manager). Grafer opdateret med 12 målinger |
| 27/11 | CSV til Tableau og første graf. PostgreSQL med Drizzle (1.032 rækker). Første SQL med `JOIN`. 5 Whys på P5 (RC5). SIPOC. Samlet dokumentation i `docs/`. BPMN TO-BE i Camunda. SWOT og TOWS i FigJam og `docs/`. BMC færdig. ER-diagram i FigJam |
| 28/11 | Fuldt REST-API (20 adresser), TO-BE-radar i SQL og login med to roller. 13 test bestået |
| 29/11 | Dokument om AS-IS til TO-BE med argumentation. Brugerrejse (del 11) i `docs/` og FigJam |

---

## Færdigt

| Område | Leverance | Dokument |
|---|---|---|
| Proces | BPMN AS-IS med 3 lanes, Too Good To Go og Lean-farver | [AS-IS-analysen](../analyse/as-is-analyse.md) |
| Proces | Problemerne P1–P5 | [Problemer og rodårsager](../analyse/problemer-og-rodaarsager.md) |
| Proces | 5 Whys på P1, P4 og P5 → RC1, RC4, RC5 | [AS-IS-analysen](../analyse/as-is-analyse.md) |
| Proces | RACI | [AS-IS-analysen](../analyse/as-is-analyse.md) |
| Proces | SIPOC med waste | [SIPOC](../analyse/sipoc.md) |
| Empiri | Interviewguide og interview med souschef | [Interview](../empiri/interview-souschef-2026-11-17.md) |
| Empiri | Møde med Netto og præsentation | [Præsentation](../praesentation/slides-moede-netto-2026-11-20.md) |
| Forretning | BMC, AS-IS og TO-BE | [BMC](../analyse/bmc.md) |
| Data | `hent.sh` og 13 målinger (plus 4 testkørsler) | [Målinger og fund](../data/maalinger-og-fund.md) |
| Data | Datamodel i MySQL og PostgreSQL | [Datamodel](../data/datamodel.md) |
| Data | CSV til Tableau og første graf | [Tableau](../teknik/tableau.md) |

---

## Plan: de 12 dele

| # | Del | Status |
|---|---|---|
| 1 | 5 Whys på P5 | ✅ Færdig 27/11 (RC5) |
| 2 | SIPOC med waste | ✅ Færdig 27/11 |
| 3 | BPMN TO-BE | ✅ Færdig 27/11 ([TO-BE](../analyse/to-be-analyse.md)) |
| 4 | SWOT og TOWS | ✅ Færdig 27/11 ([SWOT og TOWS](../analyse/swot-tows.md), FigJam-siden *SWOT og TOWS*) |
| 5 | BMC, AS-IS og TO-BE | ✅ Færdig 27/11 ([BMC](../analyse/bmc.md)) |
| 6 | ER-diagram og datamodel | ✅ Færdig 27/11 ([Datamodel](../data/datamodel.md), FigJam-siden *ER-diagram*) |
| 7 | Dashboard med grafer | ✅ Færdig 27/11: eget dashboard i Next.js i stedet for Tableau ([Dashboard](../teknik/dashboard.md)) |
| 8 | Løsningsmodel for dataindhentning (dataflow) | ✅ Færdig 27/11 ([Dataflow](../data/dataflow.md), FigJam-siden *Dataflow*) |
| 9 | Arkitektur: 3 lag, decisions, boundaries og conventions | ✅ Færdig 27/11 ([Arkitektur](../teknik/arkitektur.md), FigJam-siden *Arkitektur*) |
| 10 | Databasevalg og OpenAPI | ✅ Færdig 27/11 ([Databasevalg og API](../data/databasevalg-og-api.md)). Plus Docker Compose og læsebruger |
| 11 | Brugerrejse | ✅ Færdig 29/11 ([Brugerrejse](../analyse/brugerrejse.md), FigJam-siden *Brugerrejse*) |
| 12 | Spec Kit og samlet øve-rapport | ⬜ Næste |

## Teknisk backlog

- [x] Kør målingerne automatisk hver time (Windows Opgavestyring, `opdater.sh`)
- [x] Dashboard direkte på PostgreSQL (Next.js i `dashboard/`)
- [x] Collector i Docker, der henter data og skriver i databasen
- [x] `GET /api/oversigt` beskrevet i OpenAPI (Swagger UI på /api-docs)
- [x] Fuldt REST-API: 17 adresser og 27 operationer (nu 20 og 30 med login), inkl. TO-BE-radaren (dagens liste, ikke-sælger, anbefalinger, salg, rabatregler). 11 test bestået 28/11
- [x] Login med to roller: medarbejder og souschef (401/403/429). 13 test bestået 28/11 (B14)
- [ ] README i `postgres-drizzle/` holdes opdateret

---

## Åbne spørgsmål

| Spørgsmål | Hvorfor det betyder noget |
|---|---|
| Hvad blev resultatet af mødet med Netto 20/11? | Udfaldet er ikke dokumenteret endnu |
| Er der en regel for, hvor meget kød må sættes ned? Har man prøvet to dage før? | Bekræfter eller afkræfter led 5 i RC5 |
| Hvorfor er processen ens for alle varegrupper? | Led 5 i RC5 er en hypotese |
| Findes salgsdata for nedsatte varer centralt? | Butikken kan ikke se dem. Hvis de findes centralt, ændrer det løsningen |
| Gælder AS-IS også i andre butikker? | Al analyse er fra én butik |
| Hul i målingerne 21.–26/11 | Påvirker grafer over tid. Løses med automatisk kørsel |
