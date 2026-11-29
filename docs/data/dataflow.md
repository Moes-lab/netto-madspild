# Dataflow: løsningsmodel for dataindhentning

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Hver time fra kl. 7 til 22 henter collectoren (containeren `netto-collector`) de nedsatte varer fra Salling Groups Food Waste API. Svaret gemmes uændret som en fil, lægges ind i PostgreSQL og vises i dashboardet. Det er projektets svar på eksamensopgavens krav: "opstil en løsningsmodel for, hvordan data kunne hentes ind i systemet". Diagrammet findes også i FigJam på siden *Dataflow*.

| Begreb | Forklaring |
|---|---|
| **Dataflow** | Vejen data tager fra kilden, gennem systemet, til den, der bruger dem. |
| **Løsningsmodel** | En beskrivelse af, hvordan en løsning skal virke: trin, ansvar, hvor tit og hvad der sker ved fejl. |
| **Rådata** | Data præcis som de kom fra kilden, uden ændringer. |
| **ETL** | Extract, Transform, Load: hent data, lav dem om, og læg dem i en database. Her: `hent.sh` (E), view og SQL (T), `seed` (L). |
| **Idempotent** | Kan køres flere gange med samme resultat. `seed` springer rækker over, der allerede findes. |
| **Planlagt opgave** | Et program, Windows starter af sig selv på faste tidspunkter (Opgavestyring). |
| **View** | En gemt SQL-forespørgsel, der kan bruges som en tabel. |

---

## Diagrammet

```mermaid
flowchart LR
    subgraph salling["Salling Group"]
        myStore["MyStore: butikken registrerer nedmærkningen"]
        foodApi["Food Waste API<br/>GET /v1/food-waste/?zip=2450"]
    end
    subgraph computer["Projektets computer"]
        task["Collector-container<br/>loop.sh, hver time kl. 7–22"]
        opdater["indsaml.sh"]
        hent["hent.sh<br/>curl med API-nøgle fra .env"]
        raw["data/ÅÅÅÅ-MM-DD/TTMM.json<br/>rådata, overskrives aldrig"]
        fejl["data/fejl/<br/>svar uden status 200"]
        seed["npm run seed (Drizzle)<br/>springer dubletter over"]
        db[("PostgreSQL<br/>store, product, measurement")]
        view["View tableau_dashboard<br/>dansk tid, kategori, rabatniveau"]
        nextServer["Next.js-server<br/>lib/data.ts"]
        csv["lav_csv.py<br/>export/maalinger.csv"]
    end
    bruger["Souschef og driftsudvikling<br/>i browseren"]
    myStore --> foodApi
    task --> opdater --> hent
    foodApi -->|JSON| hent
    hent -->|status 200| raw
    hent -->|fejl| fejl
    opdater --> seed
    raw --> seed --> db --> view --> nextServer
    nextServer -->|dashboard og GET /api/oversigt| bruger
    raw --> csv
```

## Trin for trin

| # | Trin | Hvem eller hvad | Ud | Ved fejl |
|---|---|---|---|---|
| 1 | Butikken sætter en vare ned i MyStore | Morgenholdet (PROC-05 i BPMN) | Nedmærkningen bliver synlig i API'et | |
| 2 | `loop.sh` starter `indsaml.sh` | Containeren `netto-collector`, lige efter hver hele time 7–22 | | Containeren genstarter selv. Er computeren slukket, springes de timer over |
| 3 | `hent.sh` kalder API'et | `curl` med nøglen fra `.env` i headeren | JSON-svar | |
| 4 | Svaret gemmes som fil | `hent.sh` | `data/ÅÅÅÅ-MM-DD/TTMM.json` | Uden status 200: `data/fejl/`, og `hent.log` markerer `FEJL` |
| 5 | Filerne lægges i databasen | `npm run seed` (Drizzle) | Nye rækker i `store`, `product`, `measurement` | Kører databasen ikke, springes trinnet over. Filen kommer med næste gang |
| 6 | View'erne opdateres | `postgres-drizzle/sql/tableau_maalinger.sql` | `tableau_maalinger`, `tableau_dashboard` | |
| 7 | Dashboardet henter tallene | Next.js (`lib/data.ts`), ved hvert besøg og hvert 5. minut | Grafer og `GET /api/oversigt` | Siden viser "Databasen svarer ikke" |
| 8 | (Valgfrit) CSV til andre værktøjer | `scripts/lav_csv.py` | `export/maalinger.csv` | |

## Hvorfor sådan

| Valg | Begrundelse | Se også |
|---|---|---|
| Rådata gemmes først, databasen bagefter | API'et husker ikke tidligere målinger. Filerne er sandheden, og databasen kan altid bygges igen fra dem | [B8](../projekt/beslutninger.md) |
| Hver time kl. 7–22 | Butikkernes åbningstid. 16 kald om dagen er skånsomt for API'ets kvote og nok til at se udviklingen | |
| `seed` er idempotent | Kan køres efter hver måling, uden at der opstår dubletter (UNIQUE-reglen) | [Datamodel](datamodel.md) |
| Regning i SQL (view) | Dashboardet får færdige tal. Samme regler (dansk tid, kategori, testkørsler) bruges alle steder | [Dashboard](../teknik/dashboard.md) |
| Nøgler kun i `.env` | API-nøgle og databasens adgangskode må aldrig i Git | [B3](../projekt/beslutninger.md) |

## Datakvalitet

| Problem | Håndtering |
|---|---|
| Testkørsler (samme svar flere gange i træk) | Markeret som `testkoersel` i view'en og filtreret fra |
| Varer uden kategori | Står som "Ukendt". Kødvarer findes ud fra varenavnet (`er_koed`) |
| Tidszoner (API'et bruger UTC) | Regnes om til dansk tid i view'en |
| Hul i målingerne (21.–26/11) | Løst fremover med den planlagte opgave |

## Begrænsninger og næste skridt

- **Intet salg i data.** API'et viser kun, hvad der er sat ned lige nu. Salget kan kun skønnes ud fra fald i antal mellem to målinger, og et fald kan også være kassation.
- **Kører på én computer.** Er den slukket, eller kører Docker ikke, hentes der ikke data. Indsamlingen kører nu i en container (27/11), så hele systemet kan flyttes til en server med `docker compose up`.
- **Kun postnummer 2450.** Flere butikker kræver flere kald eller `geo`-søgning i API'et.
