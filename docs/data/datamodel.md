# Datamodel

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-12-01 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Målingerne gemmes i tre tabeller: `store` (butikker), `product` (varer) og `measurement` (én række pr. nedsat vare pr. måling). Butikkens egne data (kvitteringer, genvurderinger, regler, brugere og bestillinger) og driftsdata ligger i otte tabeller mere, se længere nede. Samme model findes i MySQL ([`docs/sql/schema.sql`](../sql/schema.sql)) og i PostgreSQL med Drizzle ([`postgres-drizzle/src/db/schema.ts`](../../postgres-drizzle/src/db/schema.ts)). PostgreSQL er den, der bruges nu, og den har alle målingerne.

| Begreb | Forklaring |
|---|---|
| **Entitet** | En "ting", vi gemmer data om, fx en butik. Bliver til en tabel. |
| **Attribut** | En oplysning om entiteten, fx butikkens navn. Bliver til en kolonne. |
| **Primærnøgle (PK)** | Den kolonne, der gør hver række unik, fx `store_id`. |
| **Fremmednøgle (FK)** | En kolonne, der peger på en række i en anden tabel, fx `measurement.store_id` → `store.store_id`. |
| **Normalisering** | At dele data op i flere tabeller, så den samme oplysning kun står ét sted. |
| **UNIQUE** | En regel om, at en kombination af værdier kun må findes én gang. |
| **ER-diagram** | En tegning af entiteterne og forbindelserne mellem dem. |
| **Kardinalitet** | Hvor mange der hører sammen, fx "én butik har mange målinger". |
| **ORM** | Et værktøj, der lader koden arbejde med databasen som objekter. Drizzle er en ORM. |
| **Migration / push** | At sende skemaet fra koden ud i databasen. `drizzle-kit push` gør det direkte. |

---

## ER-diagram

```mermaid
erDiagram
    STORE ||--o{ MEASUREMENT : "har"
    PRODUCT ||--o{ MEASUREMENT : "bliver målt i"
    STORE {
        char36 store_id PK
        varchar name
        varchar street
        varchar zip
        varchar city
    }
    PRODUCT {
        varchar ean PK
        varchar description
        varchar category
    }
    MEASUREMENT {
        int measurement_id PK
        timestamp measured_at
        char36 store_id FK
        varchar product_ean FK
        varchar offer_ean
        decimal original_price
        decimal new_price
        decimal discount
        decimal percent_discount
        decimal stock
        varchar stock_unit
        timestamp offer_start
        timestamp offer_end
    }
```

**Sådan læses det:** Én butik har mange målinger, og én vare kan blive målt mange gange. Hver måling hører til præcis én butik og én vare.

---

## Tabellerne

### `store`: én række pr. butik

| Kolonne | Type | Betydning |
|---|---|---|
| `store_id` | `CHAR(36)`, PK | Salling Groups eget id for butikken |
| `name` | `VARCHAR(100)` | Butikkens navn |
| `street`, `zip`, `city` | `VARCHAR` | Adressen |

### `product`: én række pr. vare

| Kolonne | Type | Betydning |
|---|---|---|
| `ean` | `VARCHAR(20)`, PK | Varens stregkode (`product.ean`) |
| `description` | `VARCHAR(200)` | Varenavnet |
| `category` | `VARCHAR(200)` | Hele kategoristien på dansk, fx `Mejeri & køl>Mejeri>…`. Tom, hvis API'et ikke har en kategori |

### `measurement`: én række pr. nedsat vare pr. måling

| Kolonne | Type | Betydning |
|---|---|---|
| `measurement_id` | Tal, PK | Løbenummer |
| `measured_at` | Tidspunkt | Hvornår `hent.sh` hentede data (fra mappe og filnavn) |
| `store_id` | FK → `store` | Hvilken butik |
| `product_ean` | FK → `product` | Hvilken vare |
| `offer_ean` | `VARCHAR(20)` | Stregkoden på den gule etiket |
| `original_price`, `new_price` | Decimal | Pris før og efter rabat |
| `discount` | Decimal | Rabat i kroner |
| `percent_discount` | Decimal | Rabat i procent |
| `stock` | Decimal | Antal tilbage. Decimal, fordi nogle varer sælges pr. kg |
| `stock_unit` | `VARCHAR(10)` | `each` eller `kg` |
| `offer_start`, `offer_end` | Tidspunkt | Hvornår tilbuddet startede og slutter |
| `last_update` | Tidspunkt | Kun i MySQL: hvornår tilbuddet sidst blev ændret |

**Regel:** `UNIQUE (measured_at, store_id, offer_ean)`. Den samme gule etiket i den samme butik kan kun gemmes én gang pr. måling. Derfor kan `seed` køres igen uden at lave dubletter.

---

### Butikkens egne tabeller og driftstabeller (feature 001, 01/12)

De laves af SQL-filerne i `postgres-drizzle/sql/` (`api_tabeller.sql` og `aendringer_001.sql`), som collectoren kører ved start. Den fulde beskrivelse med alle regler står i [data-model.md](../../specs/001-madspilds-radar/data-model.md).

| Tabel | Slags | Én række er | Vigtige regler |
|---|---|---|---|
| `kvittering` | Registreret | Et område, et hold har kvitteret som tjekket (TO-BE-09) | FK til `store`. UNIQUE (butik, område, dato). `omraade` skal være et af butikkens områder (trigger). `rolle` kun morgenhold, aftenhold, souschef eller butikschef. `bemaerkning` kun udsolgt, flyttet, beskadiget eller andet. `oprettet_af` → `bruger` (vises ikke) |
| `genvurdering` | Registreret | En nedsat vare på souschefens liste kl. 14 (TO-BE-10 og 11) | FK til `store`. UNIQUE (butik, gul etiket, dato). `status` afventer, sat_ned, solgt eller kasseret. `ny_rabat` over 0 og højst 50. `bemaerkning` som på kvittering |
| `rabatregel` | Registreret | Reglen for én varegruppe eller Standard | `dage_foer` 1–7. `start_rabat` og `maks_rabat` over 0 og højst 50, start højst lig loftet. `pilot` vises ved reglen. Standard er altid aktiv, aldrig pilot og kan ikke slettes eller omdøbes (trigger) |
| `bruger` | Registreret | En medarbejder eller souschef i én butik | `brugernavn` kun `medarbejder-N` eller `souschef-N`, og første del skal være rollen (HC-10). Adgangskoden som scrypt-hash. `aktiv = false` giver 401 med det samme |
| `indsamling` | Registreret | Souschefens bestilling af en måling nu | `status` afventer, koerer, faerdig eller fejl. Collectoren udfører den |
| `api_kald` | Observeret | Ét kald til Salling, planlagt eller bestilt | `art` planlagt eller manuel (manuel har altid `indsamling_id`). `resultat` koerer, ok eller fejl. `ok` kræver status 200, fil og måletidspunkt |
| `login_forsoeg` | Driftsdata | Forkerte login for ét brugernavn i et vindue på 15 minutter | `noegle` er en HMAC af brugernavnet, aldrig navnet selv. Genskabes ikke ved gendannelse |
| `skemaaendring` | Driftsdata | En skemaændring, der er kørt | Fx `aendringer_001`. Collectoren kører hver ændring én gang |

```mermaid
erDiagram
    STORE ||--o{ KVITTERING : "får"
    STORE ||--o{ GENVURDERING : "får"
    STORE ||--o{ BRUGER : "har"
    BRUGER |o--o{ KVITTERING : "oprettede"
    BRUGER |o--o{ GENVURDERING : "oprettede"
    INDSAMLING |o--o| API_KALD : "udløser"
    KVITTERING {
        int id PK
        char36 store_id FK
        varchar omraade
        date dato
        varchar rolle
        varchar bemaerkning
        int oprettet_af FK
    }
    GENVURDERING {
        int id PK
        char36 store_id FK
        varchar offer_ean
        date dato
        varchar status
        decimal ny_rabat
        varchar bemaerkning
        int oprettet_af FK
    }
    RABATREGEL {
        varchar kategori PK
        int dage_foer
        decimal start_rabat
        decimal maks_rabat
        boolean aktiv
        boolean pilot
    }
    BRUGER {
        int id PK
        varchar brugernavn UK
        varchar rolle
        char36 store_id FK
        boolean aktiv
    }
    INDSAMLING {
        int id PK
        varchar status
        timestamptz anmodet
    }
    API_KALD {
        int id PK
        varchar art
        int indsamling_id FK
        timestamptz startet
        varchar resultat
        varchar fil
    }
```

Views oven på tabellerne: `tableau_maalinger` og `tableau_dashboard` (dansk tid, kategori, uden testkørsler) og `radar_omraader` (butikkens områder de seneste 7 dage).

## Hvorfor modellen ser sådan ud

| Valg | Hvorfor |
|---|---|
| Tre tabeller i stedet for én | Butikkens navn og varens navn står kun ét sted (normalisering). Den første testtabel fra dag 3 havde alt i én tabel |
| `measured_at` | API'et husker ikke tidligere målinger. Uden tidspunkt kan man ikke se udviklingen over tid |
| `offer_ean` ud over `product_ean` | Den samme vare kan have flere gule etiketter på én gang |
| UNIQUE-reglen | Samme måling må ikke kunne gemmes to gange |
| Decimaltal til priser og lager | Priser har øre, og nogle varer sælges pr. kg |

Se også [beslutning B10](../projekt/beslutninger.md).

---

## MySQL og PostgreSQL

| | MySQL | PostgreSQL |
|---|---|---|
| Container | `netto-db` | `netto-postgres` |
| Port på computeren | 3307 | 5434 |
| Volume (hvor data gemmes) | `netto-data` | `postgres-drizzle_netto-pgdata` |
| Skemaet laves med | SQL-filen `docs/sql/schema.sql` | Collectoren kører SQL-filerne i `postgres-drizzle/sql/` ved start. **Ikke** `npm run db:push` (G14) |
| Data | Skemaet er oprettet 17/11 | Alle målinger indlæst med `seed` (5.375 rækker, 01/12) |
| Startes med | `docker start netto-db` | `docker compose up -d` i projektets rod |

> [!CAUTION]
> Data ligger i Docker-volumes. Kør aldrig `docker volume prune`, `docker system prune --volumes` eller `docker compose down -v`. Så slettes databaserne.

---

## Tidszoner i PostgreSQL

Drizzle laver tidspunkter om til UTC, før de gemmes. Kolonnerne er af typen `timestamp` uden tidszone, så det, der står i databasen, er UTC-tid. En måling fra filen `data/2026-11-11/1022.json` (kl. 10:22 dansk tid) står derfor som `09:22` i psql og Tableau om vinteren. Tiderne fra API'et (`offer_start`, `offer_end`) er også UTC, så alle tider i databasen passer sammen.

Sådan tjekker du det selv:

```sql
SELECT DISTINCT measured_at FROM measurement ORDER BY measured_at LIMIT 3;
```

Sådan får du dansk tid:

```sql
SELECT (measured_at AT TIME ZONE 'UTC') AT TIME ZONE 'Europe/Copenhagen' AS dansk_tid
FROM measurement
LIMIT 3;
```

Viser den første forespørgsel `10:22` og ikke `09:22`, er tiderne gemt som dansk tid. Så skal `AT TIME ZONE` ikke bruges.

---

## Eksempler på SQL

Antal nedsatte varer pr. butik ved hver måling:

```sql
SELECT m.measured_at, s.name, COUNT(*) AS antal
FROM measurement m
JOIN store s ON s.store_id = m.store_id
GROUP BY m.measured_at, s.name
ORDER BY m.measured_at, s.name;
```

Kød sammenlignet med andre kategorier:

```sql
SELECT COALESCE(NULLIF(split_part(p.category, '>', 1), ''), 'Ukendt') AS kategori,
       COUNT(*)                          AS antal,
       ROUND(AVG(m.percent_discount), 1) AS gns_rabat,
       MAX(m.percent_discount)           AS hoejeste_rabat
FROM measurement m
JOIN product p ON p.ean = m.product_ean
GROUP BY kategori
ORDER BY gns_rabat;
```

`split_part(tekst, '>', 1)` tager den første del af kategoristien, fx `Mejeri & køl`. `COALESCE(NULLIF(…, ''), 'Ukendt')` skriver "Ukendt", når varen ikke har en kategori. Forespørgslerne her tæller testkørslerne med. Se [Målinger og fund](maalinger-og-fund.md#sådan-er-tallene-regnet) for, hvordan de filtreres fra.

---

## ER-diagrammet i FigJam

ER-diagrammet er også tegnet i FigJam på siden *ER-diagram* (27/11). Det viser de tre tabeller med kolonner, nøgler (PK, FK, UK) og kardinaliteter med krage-fod-notation, plus fire noter om kardinalitet, UNIQUE-reglen, de to stregkoder og tidszoner.

| Symbol | Betyder |
|---|---|
| To streger (‖) ved `store` og `product` | Præcis én |
| Cirkel og krage-fod (o<) ved `measurement` | Nul eller mange |
| UK på tre kolonner i `measurement` | De tre kolonner er unikke sammen, ikke hver for sig |

## Næste skridt

- Forbind Tableau direkte til PostgreSQL, se [Tableau](../teknik/tableau.md).
- Dashboardet er del 7 af [planen](../projekt/status-og-plan.md).
