# Datamodel

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Data gemmes i tre tabeller: `store` (butikker), `product` (varer) og `measurement` (én række pr. nedsat vare pr. måling). Samme model findes i MySQL ([`docs/sql/schema.sql`](../sql/schema.sql)) og i PostgreSQL med Drizzle ([`postgres-drizzle/src/db/schema.ts`](../../postgres-drizzle/src/db/schema.ts)). PostgreSQL er den, der bruges nu, og den har alle målingerne.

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
| Skemaet laves med | SQL-filen `docs/sql/schema.sql` | `npm run db:push` (Drizzle læser `schema.ts`) |
| Data | Skemaet er oprettet 17/11 | Alle målinger indlæst med `npm run seed` (1.032 rækker, 27/11) |
| Startes med | `docker start netto-db` | `docker compose up -d` i `postgres-drizzle/` |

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

## Næste skridt

- Tegn ER-diagrammet i FigJam med kardinaliteter (del 6 af [planen](../projekt/status-og-plan.md)).
- Forbind Tableau direkte til PostgreSQL, se [Tableau](../teknik/tableau.md).
