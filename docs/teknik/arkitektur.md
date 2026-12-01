# Arkitektur

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-12-01 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Først analyseres Nettos nuværende arkitektur i de dele, projektet rører: beslutninger, grænseflader og konventioner. Derefter beskrives vores egen løsning i tre lag: præsentation (dashboardet i browseren), logik (Next.js-serveren og collectoren) og data (PostgreSQL og rådatafiler). Til sidst kommer kvalitetsattributter, et request trin for trin og de svagheder, der skal løses i TO-BE. Diagrammerne findes også i FigJam på siden *Arkitektur*.

| Begreb | Forklaring |
|---|---|
| **Arkitektur** | Systemets overordnede opbygning: hvilke dele der findes, hvad de har ansvar for, og hvordan de taler sammen. |
| **Decision (beslutning)** | Et valg, der former systemet og er dyrt at lave om, fx "alle data styres centralt". |
| **Boundary (grænseflade)** | Stedet, hvor to systemer eller lag mødes, og reglerne for, hvad der må gå over grænsen. |
| **Convention (konvention)** | En fast måde at gøre tingene på, fx at alle tider er i UTC. |
| **3-lags arkitektur** | Opdeling i præsentation, logik og data. Hvert lag må kun bruge laget under sig. |
| **Kvalitetsattribut** | En egenskab, systemet skal have, fx sikkerhed, ydeevne eller pålidelighed. |
| **Request** | Én forespørgsel fra en klient til en server og svaret tilbage. |
| **Collector** | Den del, der henter data fra kilden og gemmer dem. Her `opdater.sh`, `hent.sh` og `seed`. |
| **Superbruger** | En databasebruger, der må alt, også slette tabeller. |

---

## 1. Nettos nuværende arkitektur

Afgrænset til de dele, projektet kommer i berøring med. Kilderne er offentlige ([Fakta og kilder](../projekt/fakta-og-kilder.md)) og egne observationer i butikken. Interne systemer er ikke undersøgt.

### Beslutninger (decisions)

| Beslutning | Kilde | Betydning for os |
|---|---|---|
| Kæderne og deres systemer styres centralt af Salling Group. Butikken bruger MyStore på en PDA | [1], egen observation | Vi kan ikke ændre butikkens systemer. Løsningen må ligge ved siden af |
| Udvalgte data deles som offentlige REST-API'er. Andre API'er er kun for medarbejdere og partnere | [17] | Vi bruger kun Food Waste API |
| Kun HTTPS (TLS 1.2+) og API-nøgle som Bearer-token | [17] | `hent.sh` sender nøglen i headeren og aldrig i URL'en |
| Kvote og spike protection på API'et | [17] | Vi henter højst én gang i timen |
| Food Waste API viser kun nedsættelser fra i går og i dag | [18] | Vi gemmer selv hver måling (rådata og database) |
| Priser kan sættes centralt via elektroniske hyldeforkanter | [14] | Mulig senere integration. Ikke brugt (TOWS WT2: anbefaling, ikke automatik) |

### Grænseflader (boundaries)

| Grænse | Hvad må gå over | Hvordan vi fandt ud af det |
|---|---|---|
| Butik ↔ centrale systemer | PDA'en sender nedmærkninger og nedskrivninger til MyStore og får prisforslag tilbage | Egen observation og interview |
| Salling Group ↔ offentligheden | Kun læsning af nedsatte varer via Food Waste API | API-dokumentationen [17] [18] og egne kald |
| Salgsdata og interne systemer | Intet. De er bag grænsen | Interview 5.6: salget kan ikke ses, heller ikke i butikken |
| Vores system → Netto | Intet. Vi skriver aldrig tilbage | Vores eget valg (B2) |

### Konventioner (conventions) og hvad vi retter os efter

| Nettos konvention | Hvad vi gør |
|---|---|
| Versioneret URL: `/v1/food-waste/` | Vi bruger præcis v1. Ændrer Salling versionen, skal kun `hent.sh` rettes |
| JSON med camelCase (`newPrice`, `percentDiscount`) | Oversættes til snake_case i databasen (`new_price`, `percent_discount`) |
| Tider i UTC med `Z` | Regnes om til dansk tid i view'en |
| EAN-stregkoder | Gemmes som tekst (`VARCHAR`), ikke som tal |
| Kategorier som sti med `>` | Deles med `split_part` i SQL |

**Tjekket sådan:** Feltnavne og formater er læst direkte i vores egne JSON-filer, ikke kun i dokumentationen ([Datakilde](../data/datakilde-salling-api.md)).

---

## 2. Vores løsning i tre lag

```mermaid
flowchart LR
    subgraph praes["Præsentationslag: browseren"]
        side["Dashboard-siden<br/>filtre, nøgletal, grafer, varetabel"]
        andre["Andre systemer"]
    end
    subgraph logik["Logiklag: Next.js-server :3001"]
        pageS["app/page.tsx"]
        api["REST-API /api/*<br/>GET, POST, PUT, PATCH, DELETE"]
        data["lib/data.ts<br/>tjekker filtre, SQL, omregning"]
        collector["Collector<br/>opdater.sh, hent.sh, seed"]
    end
    subgraph datalag["Datalag"]
        views["Views<br/>tableau_maalinger, tableau_dashboard"]
        db[("PostgreSQL i Docker")]
        filer["Rådata data/*.json"]
    end
    subgraph salling["Salling Group"]
        foodApi["Food Waste API"]
    end
    side -->|GET /?butik=...| pageS
    andre -->|HTTP + JSON| api
    pageS --> data
    api --> data
    data -->|SELECT| views --> db
    collector -.->|HTTPS GET| foodApi
    collector -->|gemmer| filer
    collector -->|seed: INSERT| db
```

| Lag | Komponenter | Ansvar | Må bruge |
|---|---|---|---|
| **Præsentation** | Dashboard-siden og graferne (React, Recharts) i browseren | Vise tal, tage imod filtervalg | Kun logiklaget via HTTP |
| **Logik** | `app/page.tsx`, `app/api/*/route.ts`, `lib/data.ts`, `lib/radar.ts` (dagens liste, ikke-sælger, anbefalinger, salg), collectoren | Tjekke input, hente og regne tal, hente nye målinger | Kun datalaget |
| **Data** | PostgreSQL (tabeller og views), rådatafiler i `data/` | Gemme data og levere dem | Intet |

**Afhængigheder peger kun nedad.** Browseren kender ikke databasen, og databasen kender ikke Next.js. Graferne får færdige tal fra serveren.

### Komponenter og drift

| Komponent | Kører hvor | Startes af |
|---|---|---|
| PostgreSQL 17 | Container `netto-postgres`, port 5434 | `docker compose up -d` (genstarter selv) |
| Next.js-server | Container `netto-web`, port 3001. Logger ind som `dashboard_app` (kan ikke røre målingerne) | `docker compose up -d` |
| Collector | Container `netto-collector`. Kører lige efter hver hele time kl. 7–22 | `docker compose up -d` |
| Food Waste API | Salling Groups servere | (ekstern) |

---

## 3. Ét request trin for trin

En souschef vil se sin egen butik:

| # | Hvad sker der | Lag |
|---|---|---|
| 1 | Souschefen vælger "Tranehavevej" i filteret. Browseren går til `/?butik=Netto%20Tranehavevej` | Præsentation |
| 2 | Next.js-serveren modtager `GET /` og kører `app/page.tsx` | Logik |
| 3 | `hentValg()` henter de gyldige butikker, og `rensFilter()` tjekker, at "Netto Tranehavevej" findes. Ukendte værdier smides væk | Logik |
| 4 | `hentDashboard()` sender seks SELECT-forespørgsler med butikken som parameter (aldrig som tekst i SQL'en) | Logik → data |
| 5 | PostgreSQL læser view'en `tableau_dashboard`, som regner dansk tid og kategori og fjerner testkørsler | Data |
| 6 | Serveren laver rækkerne om til det format, graferne skal bruge, og bygger HTML'en | Logik |
| 7 | Browseren viser siden. Recharts tegner graferne ud fra tallene. Hvert 5. minut gentages trin 2–7 | Præsentation |

Målt 27/11 lokalt: siden svarede på ca. 25 ms og API'et på ca. 23 ms (5 kald hver).

---

## 4. Kvalitetsattributter

| Attribut | Hvorfor vigtig | Konkret mål | Status |
|---|---|---|---|
| **Pålidelighed** (data kommer ind) | Uden målinger kan man ikke se udviklingen eller skønne salget | Mindst 107 af 112 planlagte kørsler om ugen lykkes (NFR-002). Tjekkes i `api_kald` | 12 af 12 planlagte kald OK fra 30/11 kl. 18 til 01/12 kl. 17. Kørsler, mens computeren var slukket, mangler (under en uge målt) |
| **Sikkerhed** | Nøgler og databaseadgang må ikke slippe ud | Ingen hemmeligheder i Git. Alle filtre tjekkes, og SQL bruger parametre | Opfyldt, men se svagheder |
| **Ændringsvenlighed** | Nye grafer eller en ny datakilde skal kunne tilføjes uden at ændre det hele | En ny graf kræver kun en ny forespørgsel i `lib/data.ts` og en komponent | Opfyldt (views samler reglerne ét sted) |

**Fravalgt:** Skalerbarhed. Tre butikker og 16 målinger om dagen kræver ikke mere end én server. Ydeevne er heller ikke et problem (25 ms).

---

## 5. Svagheder og TO-BE

| Svaghed | Risiko | TO-BE |
|---|---|---|
| ~~Dashboardet logger ind som databasens superbruger~~ | | ✅ Løst: dashboardet bruger `dashboard_app`, der kun må ændre API'ets egne tabeller og ikke målingerne |
| ~~Ingen login~~ | | ✅ Løst 01/12: login med to roller (medarbejder og souschef), bundet til én butik. Se adgangsmatricen nedenfor |
| ~~Next.js og collector kører ikke i Docker~~ | | ✅ Løst 27/11: `docker-compose.yml` i roden starter `db`, `collector` og `web` |
| ~~`GET /api/oversigt` er ikke dokumenteret~~ | | ✅ Løst 27/11: OpenAPI og Swagger UI, se [Databasevalg og API](../data/databasevalg-og-api.md) |
| ~~Spærringen ved forkerte login lå i serverens hukommelse~~ | | ✅ Løst 01/12: gemt i tabellen `login_forsoeg`, så den holder efter en genstart (HC-09) |
| Lokalt kører alt over HTTP | Cookien kan læses på netværket, hvis porten åbnes | I drift afsluttes HTTPS foran `web`, og cookien får `Secure` ([Drift](drift.md)) |
| Salget kan kun skønnes | Anbefalingerne kan være forkerte | Valider skønnet med butikkens egen optælling |

**Fravalgt:** Et service-lag og et repository-lag oven på `lib/data.ts` og `lib/radar.ts`. Princip VII i constitution tillader ikke flere lag uden en begrundelse i Complexity Tracking, og to filer med SQL og regning er nemme at teste med fixturen.

### Adgangsmatrix

Fra constitution, princip IV. Rollen og butikken tjekkes på serveren ved hvert kald.

| Operation | Ikke logget ind | Medarbejder | Souschef | Butik |
| --- | --- | --- | --- | --- |
| Læse målinger, butikker, beregninger, kvitteringer, genvurderinger, rabatregler, indsamlinger | ✅ | ✅ | ✅ | Alle butikker |
| Se egen bruger | 401 | ✅ | ✅ | – |
| Logge ind og ud | ✅ | ✅ | ✅ | – |
| Kvitteringer (oprette, erstatte, slette) | 401 | ✅ kun som morgenhold eller aftenhold (ellers 403) | ✅ | Kun egen butik (ellers 403) |
| Genvurderinger | 401 | 403 | ✅ | Kun egen butik |
| Rabatregler | 401 | 403 | ✅ | Ingen binding |
| Ekstra indsamling | 401 | 403 | ✅ | Ingen binding |
| Ændre butikker, varer, målinger | 405 | 405 | 405 | – |
| Oprette og ændre brugere | Ikke i API'et. Kun administratoren med `opret-bruger.mjs` | | | |

En deaktiveret bruger får 401 ved næste kald, også med en gyldig cookie (K15).

Se også [Dataflow](../data/dataflow.md), [Dashboard](dashboard.md) og [Beslutningslog](../projekt/beslutninger.md).
