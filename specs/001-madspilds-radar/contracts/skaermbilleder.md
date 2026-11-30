# Skærmkontrakt: Madspilds-radaren

> Fase 1 i `/speckit-plan` · 2026-11-29 · hører til [plan.md](../plan.md) (ADR-05) og [spec.md](../spec.md) (Flow A og B, NFR-004 og NFR-008)

> [!NOTE]
> **Kort fortalt**
> Der kommer fire nye skærme: `/login`, `/liste` (Flow A), `/kl14` (Flow B) og `/regler`. Overblikket (`/`) bliver udvidet. Kontrakten siger, hvad hver skærm viser, hvor tallene kommer fra i API'et, hvad brugeren kan gøre, og hvordan skærmen opfører sig, når der ingen data er, når data er forældede, eller når noget fejler. Alle skærme skal kunne bruges på en telefon, der er 360 punkter bred.

## Fælles regler

1. **Telefon først:**
   - Alle skærme virker fra 360 punkter bredde uden vandret rulning (NFR-008).
   - Tryk-flader er mindst 44 × 44 punkter.
   - Tekst i indtastningsfelter er mindst 16 px, så telefonen ikke zoomer.
2. **Sprog og tid:** Alt er på dansk. Tider er dansk tid. Datoer vises som `30/11`, klokkeslæt som `07:42`, og priser som `9,75 kr`.
3. **Datastatus:** Hver skærm, der bygger på målinger, har øverst en linje fra `GET /api/datastatus` (K08), fx "Målt kl. 09:00 (for 23 min siden)" (FR-034, NFR-001).
4. **Slags af værdier** (FR-035):
   - Den anbefalede rabat og det skønnede salg har mærket **Skøn**.
   - En regel, der er en pilot, har mærket **Pilot** ved reglen og ved dens varer (FR-025).
   - Målte tal har intet mærke.
   - En vare med en målt rabat over 50 % viser "Kræver manuel vurdering" og intet forslag (FR-005).
5. **Login og knapper:**
   - Alle kan se alle skærme uden login (FR-032).
   - Knapper, der ændrer noget, vises kun for dem, adgangsmatrixen tillader det. Andre ser "Log ind for at kvittere" eller tilsvarende.
   - API'et afgør altid. Et afslag (403) vises som besked.
6. **Når der gemmes:** Knappen viser "Gemmer …" og kan ikke trykkes igen, før svaret er kommet. Efter et svar henter siden data igen (ADR-05).
7. **Fejl:**

   | Svar | Hvad skærmen viser |
   | --- | --- |
   | 400 | Beskeden fra `felter` ved det felt, den gælder (FR-036) |
   | 401 | "Du skal logge ind" med et link til `/login`, eller "Brugeren er deaktiveret" (K15) |
   | 403 | "Du har ikke adgang til dette" |
   | 409 og 429 | Beskeden fra API'et, fx hold og klokkeslæt (K11) eller de to tider (K03) |
   | 503 | "Databasen svarer ikke lige nu. Prøv igen om lidt." |
   | Ingen forbindelse | "Ingen forbindelse. Prøv igen." |

8. **Tilgængelighed:**
   - Hvert felt har en synlig label.
   - Status vises med tekst og ikke kun med farve.
   - Fokus kan ses.
   - Knapper har tekst, ikke kun ikoner.
9. **Navigation:**
   - En bjælke øverst har punkterne Dagens liste · Kl. 14 · Regler · Overblik og enten "Log ind" eller brugernavnet med "Log ud".
   - Butikken står i adressen som `?butik=<navn>`, ligesom filtrene i overblikket. Så kan en side deles og måles.
   - Uden `butik` i adressen ser en bruger, der er logget ind, sin egen butik. Andre vælger en butik, og browseren husker valget.

## Tilstande

| Tilstand | Hvornår (fra API'et) | Hvad skærmen viser |
| --- | --- | --- |
| Ingen data endnu | `status: "ingen_data"` | "Ingen data endnu. Første måling kommer ved næste hele time kl. 7–22." Ingen tomme tabeller |
| Nul varer | `status: "ok"` og 0 varer | "Ingen nedsatte varer i målingen kl. 09:00." På `/liste` vises områderne stadig, med 0 varer, så de kan kvitteres |
| Forældet | `status: "foraeldet"` | En gul bjælke: "Tallene er fra kl. 09:00 og over 2 timer gamle." Tallene vises stadig, med tidspunktet |
| Fejl | 503 eller ingen forbindelse | Fejlbeskeden og knappen "Prøv igen" |
| Afvist | 400, 401, 403, 409 eller 429 | Beskeden fra API'et ved knappen eller feltet |

## /login

- **Felter:** Brugernavn (fx `souschef-1`), Adgangskode og knappen "Log ind".
- **Svar:**
  - 400 viser feltfejl.
  - 401 viser altid "Forkert brugernavn eller adgangskode". Beskeden afslører ikke, om brugernavnet findes.
  - 429 viser "For mange forkerte forsøg. Prøv igen om 12 minutter." (K14).
- **Efter login:** En medarbejder kommer til `/liste` og en souschef til `/kl14`.
- **Log ud:** "Log ud" kalder `POST /api/logout` og går til `/liste`.

## /liste: dagens liste (Flow A)

**Data:** `GET /api/dagens-liste?butik=` (K05), `GET /api/datastatus` (K08) og `GET /api/mig`.

```text
┌────────────────────────────────────┐
│ Madspilds-radaren   medarbejder-1 ▾│
│ Liste · Kl. 14 · Regler · Overblik │
├────────────────────────────────────┤
│ Netto (eksempel)            [skift]│
│ Målt kl. 07:00 (for 12 min siden)  │
│ Kun varer med gul etiket. Andre    │
│ varer tjekkes som i dag.           │
├────────────────────────────────────┤
│ ▾ Mejeri & køl · 3 varer           │
│   1 dag før · start 25 % · loft 50 │
│   ┌──────────────────────────────┐ │
│   │ Skyr 1 kg                    │ │
│   │ 9,75 kr · 25 % · 6 stk       │ │
│   │ Dato 30/11                   │ │
│   │ Anbefalet 25 %  [Skøn]       │ │
│   │ For få målinger til at se    │ │
│   │ salget                       │ │
│   └──────────────────────────────┘ │
│   [ Kvittér for Mejeri & køl ]     │
├────────────────────────────────────┤
│ ▸ Kød & fisk · 0 varer  [Pilot]    │
│   ✓ Kvitteret 07:42 · Morgenhold   │
│   [Ret]  [Fortryd]                 │
└────────────────────────────────────┘
```

**Hvad der vises:**

- **For hvert område** (FR-001, FR-004):
  - navn, antal varer og den regel, der gælder (dage før, startrabat, loft og evt. **Pilot**)
  - om området er kvitteret i dag, med hold og klokkeslæt
- **For hver vare** (FR-004):
  - varenavn, ny pris, rabat, antal tilbage og dato
  - den anbefalede rabat med **Skøn** og grunden, eller "Kræver manuel vurdering"
- **Dækningen** (FR-003): "Kun varer med gul etiket …"
- **Rækkefølge:**
  - Områder med varer står først, med flest varer øverst. Derefter kommer områder uden varer, og "Uden kategori" står altid sidst.
  - Varerne sorteres efter dato, den nærmeste først.

**Handlinger:**

| Handling | Hvem | Hvordan | API |
| --- | --- | --- | --- |
| Kvittér (2 tryk, NFR-008) | Medarbejder som hold og souschef i egen butik | Tryk 1: "Kvittér for <område>" åbner et panel i området. Holdet er valgt på forhånd: morgenhold før kl. 14 og aftenhold fra kl. 14 for en medarbejder, souschef for en souschef. En bemærkning kan vælges (Ingen, Udsolgt, Flyttet, Beskadiget, Andet). Det er frivilligt og tæller ikke som et tryk. Tryk 2: "Bekræft" | `POST /api/kvitteringer` |
| Ret | Samme | "Ret" åbner panelet med de gemte værdier. Tryk på "Gem" | `PUT /api/kvitteringer/{id}` |
| Fortryd | Samme | "Fortryd" og så "Ja, fortryd" i en bekræftelse | `DELETE /api/kvitteringer/{id}` |

**Svar:**

- 201 viser "✓ Kvitteret 07:42 · Morgenhold" i området.
- 409 viser "Området er allerede kvitteret i dag kl. 07:42 af Morgenhold." og henter listen igen (FR-011).

**Hvem af O1:** Ret og Fortryd følger adgangsmatrixen, indtil O1 er afklaret ([plan.md](../plan.md#åbne-punkter)).

**Krav:** US1 (FR-001–FR-004), US2 (FR-005–FR-008), US3 (FR-010–FR-013), US9 (pilot). Tværgående: ingen data, nul varer og åben læsning.

## /kl14: listen kl. 14 (Flow B)

**Data:**

- `GET /api/ikke-saelger?butik=&timer=` (K06)
- `GET /api/genvurderinger?butikId=&dato=` (i dag, eller dagen fra `?dato=`)
- `GET /api/datastatus` (K08)
- `GET /api/dagens-liste?butik=` til linjen om kvitteringer (FR-014)

```text
┌────────────────────────────────────┐
│ Netto (eksempel)                   │
│ Målt kl. 14:00 (for 6 min siden)   │
│ [ Bestil ny måling ]               │
│ Kvitteret i dag: 5 af 7 områder ›  │
│ Sammenlign med: [ 3 timer ▾ ]      │
├────────────────────────────────────┤
│ Sælger ikke (4)                    │
│ ┌────────────────────────────────┐ │
│ │ Hakket oksekød 500 g  [Pilot]  │ │
│ │ 30 % · 8 stk nu · 8 stk kl. 11 │ │
│ │ Dato 29/11                     │ │
│ │ Anbefalet 45 %  [Skøn]         │ │
│ │ Antallet er ikke faldet i 3 t  │ │
│ │ [ Sæt på listen ]              │ │
│ └────────────────────────────────┘ │
├────────────────────────────────────┤
│ Dagens genvurderingsliste (2)      │
│ Skyr 1 kg · 40 % · Afventer        │
│ [Bekræft nedsat] [Solgt]           │
│ [Kasseret] [Ret] [Fjern]           │
└────────────────────────────────────┘
```

**Hvad der vises:**

- **For hver vare, der ikke sælger** (FR-016):
  - rabat, antal nu og ved sammenligningsmålingen og sammenligningsmålingens tidspunkt
  - datoen
  - den anbefalede rabat med **Skøn** og grunden, eller "Kræver manuel vurdering"
  - mærket "På listen", hvis varen allerede står på dagens genvurderingsliste
- **Varer med for få målinger** står ikke på listen (FR-015).
- **"Kvitteret i dag: 5 af 7 områder"** er et link til `/liste`, hvor hvert område vises med hold og klokkeslæt (FR-014, US7).
- **Dagens genvurderingsliste:** vare, ny rabat, status og bemærkning.
- **En tidligere dag** (US8, FR-018): Over genvurderingslisten står feltet "Vis dag" (standard i dag, alle tidligere datoer kan vælges, men ikke datoer efter i dag, FR-018). Valget giver `/kl14?dato=ÅÅÅÅ-MM-DD`, og listen viser den dags genvurderinger. For en tidligere dag vises "Sælger ikke" og "Sæt på listen" ikke, fordi en genvurdering altid oprettes på dags dato. Solgt, Kasseret, Ret og Fjern virker som for i dag. Der er ingen ny adresse i API'et.

**Handlinger** (kun souschefen i egen butik, FR-019):

| Handling | Hvordan | API |
| --- | --- | --- |
| Vælg tidsrum | Vælg 1–24 timer (standard 3). Siden hentes igen | `?timer=` |
| Vis dag | Vælg i dag eller en tidligere dato (standard i dag). Siden hentes igen | `?dato=` |
| Sæt på listen | Panel med Ny rabat (tal fra 1 til 50, udfyldt med den anbefalede rabat eller tomt ved manuel vurdering) og Bemærkning (frivillig). "Gem" | `POST /api/genvurderinger` (K10) |
| Bekræft nedsat | Kun ved status Afventer. Sætter status til Sat ned, når prisen er sat i Nettos system (FR-018) | `PATCH /api/genvurderinger/{id}` |
| Solgt eller Kasseret | Sætter udfaldet | `PATCH /api/genvurderinger/{id}` |
| Ret | Ændrer ny rabat, bemærkning eller status, også for en tidligere dag | `PATCH /api/genvurderinger/{id}` |
| Fjern | "Fjern" og så "Ja, fjern" | `DELETE /api/genvurderinger/{id}` |
| Bestil ny måling | Se herunder | `POST /api/indsamlinger` |

**Svar på genvurderinger:**

- 400 for en rabat over 50 viser "Højst 50 %" ved feltet (HC-01).
- 409 viser "Varen står allerede på genvurderingslisten i dag." og markerer varen "På listen".

**Bestil ny måling** (US10):

- **Hvem:** Kun souschefen ser knappen.
- **Før bestillingen:** Er `kanBestillesOmMinutter` over 0, står der under knappen "Kan bestilles om 5 min". API'et afgør stadig.
- **202:** "Måling bestilt". Skærmen viser status (afventer, kører, færdig, fejl) fra `GET /api/indsamlinger/{id}` hvert 5. sekund og henter siden igen, når status er færdig eller fejl (FR-029).
- **429:** viser begge tider, fx "Tallene er 70 minutter gamle. Du kan bestille igen om 5 minutter." (NFR-003).
- **409:** "Der venter allerede en måling."

**Krav:** US4 (FR-015–FR-019), US7 (FR-014), US10 (FR-029, FR-030, NFR-003).

## /regler

**Data:** `GET /api/rabatregler` (K12). Til nye regler bruges listen over varegrupper fra `GET /api/omraader` for hver butik.

| Kolonne | Indhold |
| --- | --- |
| Varegruppe | `Standard` eller en øverste varegruppe |
| Dage før | 1–7 |
| Startrabat og loft | 1–50 %, og startrabatten er højst lig loftet |
| Aktiv | Standard viser "Altid aktiv" uden knap |
| Pilot | **Pilot** eller tom. Standard kan ikke være pilot |

**Handlinger** (kun souschefen):

| Handling | API | Bemærkning |
| --- | --- | --- |
| Ret en regel | `PUT /api/rabatregler/{kategori}` | Fejl vises ved hvert forkert felt (FR-023) |
| Ny regel | `PUT /api/rabatregler/{kategori}` (201) | Varegruppen vælges på en liste, ikke som fri tekst |
| Slet en regel | `DELETE /api/rabatregler/{kategori}` | Ikke for Standard. Der er ingen knap, og API'et svarer 409 (FR-024) |

**Tekster på skærmen:**

- "En regel gælder varegruppen i alle butikker." (princip IV)
- "En ændret regel bruges, næste gang listerne vises. Gemte kvitteringer og genvurderinger ændres ikke." (FR-026)

**Krav:** US5 (FR-021–FR-026).

## / (overblik)

**Data:** `GET /api/oversigt` (K13), `GET /api/salg?gruppe=kategori` og `GET /api/genvurderinger/opsummering` (K09). Filtrene for butik, varegruppe og periode er uændrede (FR-027).

| Pr. varegruppe | Kilde | Mærke |
| --- | --- | --- |
| Nedsatte varer (antal gule etiketter) | `kategorier[].etiketter` | – |
| Gennemsnitlig rabat | `kategorier[].gnsRabat` | – |
| Fordeling: rabat < 30 %, 30 % ≤ rabat < 50 %, rabat ≥ 50 % (tæller målinger) | `rabatNiveau` | – |
| Skønnet antal solgt og skønnet andel solgt | `/api/salg` | **Skøn** |
| Forsvundet mellem to målinger | `/api/salg` | **Skøn** |

**Genvurderinger pr. status** (FR-020) vises for den valgte butik og periode. Andelen solgt er solgt divideret med solgt plus kasseret (SC-007). Under tallet står: "Afventer og sat ned tælles for sig."

**Krav:** US6 (FR-027, FR-028), US8 (FR-020).

## Faste tekster

Visningsnavnene ligger ét sted (`dashboard/lib/tekster.ts`). Data og API bruger værdierne i venstre kolonne.

| Værdi i data og API | Vises som |
| --- | --- |
| `Ukendt` (område) | Uden kategori |
| `morgenhold`, `aftenhold`, `souschef`, `butikschef` | Morgenhold, Aftenhold, Souschef, Butikschef |
| `afventer`, `sat_ned`, `solgt`, `kasseret` | Afventer, Sat ned, Solgt, Kasseret |
| `udsolgt`, `flyttet`, `beskadiget`, `andet` | Udsolgt, Flyttet, Beskadiget, Andet |
| `sæt ned`, `ved loftet`, `behold`, `manuel vurdering` | Sæt ned, Ved loftet, Behold, Kræver manuel vurdering |
| `planlagt`, `manuel` (kald) | Planlagt, Bestilt |
| `Under 30 %`, `30-49 %`, `50 % og mere` | rabat < 30 %, 30 % ≤ rabat < 50 %, rabat ≥ 50 % |

## Måling af skærmene

NFR-004 (højst 2 sekunder på en telefon) og NFR-008 (360 punkter og 2 tryk) måles som beskrevet i [research.md](../research.md) R18 og [quickstart.md](../quickstart.md#8-målinger-af-nfr).
