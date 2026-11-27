# Datakilde: Salling Group Food Waste API

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Al data i projektet kommer fra Salling Groups offentlige Food Waste API. Det viser, hvilke varer der er sat ned med gul etiket i butikkerne **lige nu**: pris før og efter, rabat og hvor mange der er tilbage. Det viser **ikke**, hvad der bliver solgt, og det husker ikke tidligere målinger. Derfor gemmer `hent.sh` hver måling som sin egen fil.

| Begreb | Forklaring |
|---|---|
| **API** | En fast måde, programmer kan hente data fra et andet system på. Man sender en forespørgsel og får et svar tilbage. |
| **Endpoint** | Den adresse i API'et, man spørger på, fx `/v1/food-waste/`. |
| **API-nøgle (token)** | En hemmelig kode, der viser API'et, hvem der spørger. Den ligger i `.env`. |
| **Header** | Ekstra oplysninger, der sendes med forespørgslen. Nøglen sendes i headeren `Authorization`. |
| **JSON** | Et tekstformat til data med felter og værdier, fx `"newPrice": 10`. |
| **Statuskode** | Et tal i svaret, der fortæller, om det gik godt. `200` betyder OK, `401` betyder, at nøglen mangler eller er forkert. |
| **EAN** | Stregkoden på en vare: 8 eller 13 cifre. |
| **UTC** | Verdenstid. Dansk tid er UTC + 1 time om vinteren og UTC + 2 timer om sommeren. |
| **Øjebliksbillede** | Data, der kun viser, hvordan det ser ud i det øjeblik, man spørger (på engelsk *snapshot*). |

---

## Sådan hentes data

| | |
|---|---|
| **Adresse** | `https://api.sallinggroup.com/v1/food-waste/?zip=2450` |
| **Metode** | `GET` (hent) |
| **Nøgle** | `Authorization: Bearer <SALLING_TOKEN>` i headeren. Nøglen læses fra `.env` |
| **Område** | Postnummer 2450 (København SV). Svaret indeholder de butikker i postnummeret, der har nedsatte varer: i vores målinger tre Netto-butikker |
| **Script** | `hent.sh`, se [Teknisk opsætning](../teknik/teknisk-opsaetning.md) |
| **Resultat** | Én fil pr. måling: `data/ÅÅÅÅ-MM-DD/TTMM.json`. Fejlsvar gemmes i `data/fejl/` |

> [!CAUTION]
> Nøglen må aldrig stå i koden, i Git, i en URL eller i en chat. Den ligger kun i `.env`, og `.env` står i `.gitignore`. Er nøglen kommet ud ved en fejl, så lav en ny i Salling Groups udviklerportal, og slet den gamle.

---

## Hvad svaret indeholder

Svaret er en liste med én post pr. butik. Hver post har to dele: butikken (`store`) og de nedsatte varer (`clearances`). Hver nedsat vare har et tilbud (`offer`) og en vare (`product`).

```text
[                               én post pr. butik
  {
    "store":      { ... },      butikken
    "clearances": [             de nedsatte varer i butikken
      {
        "offer":   { ... },     tilbuddet på den gule etiket
        "product": { ... }      selve varen
      }
    ]
  }
]
```

### `store`: butikken

| Felt | Betydning |
|---|---|
| `id` | Salling Groups eget id for butikken (36 tegn) |
| `name` | Butikkens navn, fx `Netto Vestre Teglgade` |
| `brand` | Kæden, fx `netto` |
| `address` | Adressen: `street`, `zip`, `city`, `country` og `extra` |
| `coordinates` | Butikkens placering på et kort |
| `hours` | Åbningstider |
| `type` | Teknisk felt til placeringen (værdien er `Point`) |

### `offer`: tilbuddet på den gule etiket

| Felt | Betydning | Eksempel |
|---|---|---|
| `ean` | Stregkoden på den gule etiket | |
| `originalPrice` | Pris før rabat (kr.) | `17.95` |
| `newPrice` | Pris efter rabat (kr.) | `10` |
| `discount` | Rabat i kroner | `7.95` |
| `percentDiscount` | Rabat i procent | `44.29` |
| `stock` | Hvor mange nedsatte varer der er tilbage | `8` |
| `stockUnit` | Enhed: `each` (stk.) eller `kg` | `each` |
| `startTime` | Hvornår tilbuddet startede (UTC) | `2026-11-26T07:41:36.000Z` |
| `endTime` | Hvornår tilbuddet slutter (UTC) | `2026-11-30T22:59:59.000Z` |
| `lastUpdate` | Hvornår tilbuddet sidst blev ændret (UTC) | |
| `currency` | Valuta | `DKK` |

### `product`: varen

| Felt | Betydning | Eksempel |
|---|---|---|
| `ean` | Varens egen stregkode | `5700426102818` |
| `description` | Varenavnet | `TYKMÆLK 1KG KLØVER` |
| `categories` | Kategorien på dansk (`da`) og engelsk (`en`), fra bred til smal, adskilt af `>` | `Mejeri & køl>Mejeri>Yoghurt & syrnede mælkeprodukter>A38, tykmælk & ymer` |
| `image` | Link til et billede af varen | |

> [!TIP]
> **To stregkoder:** `product.ean` er varens egen stregkode. `offer.ean` er stregkoden på den gule etiket. Den samme vare kan have flere gule etiketter på én gang, fx med forskellig dato. Derfor bruges `offer.ean` til at kende et tilbud fra et andet.

---

## Det giver API'et ikke

| Mangler | Betydning for projektet |
|---|---|
| **Salg** | Vi kan ikke se, hvor mange nedsatte varer der bliver solgt. Falder `stock` mellem to målinger, kan det være salg, men også at varen er fjernet eller smidt ud |
| **Historik** | API'et viser kun nu. Derfor gemmer vi hver måling, se [beslutning B8](../projekt/beslutninger.md) |
| **Kassation** | Varer, der bliver smidt ud uden at være sat ned, er ikke med |
| **Grunden** | Vi kan ikke se, hvorfor en vare er sat ned, fx dato eller skade |
| **Kategori for alle varer** | Nogle varer mangler kategori. De står som "Ukendt" i CSV-filen. Mange af dem er kødvarer, se [Målinger og fund](maalinger-og-fund.md) |

---

## Fra API til projektets data

| API-felt | CSV-kolonne (`export/maalinger.csv`) | Database (`measurement` m.fl.) |
|---|---|---|
| mappe og filnavn i `data/` | `measured_at`, `dato`, `ugedag`, `time` | `measurement.measured_at` |
| `store.id` | (ikke med) | `store.store_id` |
| `store.name` | `store` | `store.name` |
| `product.categories.da` | `category` (første del), `subcategory` (anden del) | `product.category` (hele stien) |
| `product.description` | `product` | `product.description` |
| `product.ean` | `product_ean` | `product.ean`, `measurement.product_ean` |
| `offer.ean` | `offer_ean` | `measurement.offer_ean` |
| `offer.originalPrice` | `original_price` | `original_price` |
| `offer.newPrice` | `new_price` | `new_price` |
| `offer.discount` | `discount_kr` | `discount` |
| `offer.percentDiscount` | `percent_discount` og `rabat_niveau` | `percent_discount` |
| `offer.stock` | `stock` | `stock` |
| `offer.stockUnit` | `stock_unit` | `stock_unit` |
| `offer.startTime` | `offer_start` | `offer_start` |
| `offer.endTime` | `offer_end` | `offer_end` |
| `offer.lastUpdate` | (ikke med) | `last_update` (kun MySQL) |
| (filens sti) | `kilde_fil` | (ikke med) |

`rabat_niveau` er beregnet af `scripts/lav_csv.py`: "Under 30 %", "30-49 %" eller "50 % og mere".

### Tidszoner

| Sted | Tid | Eksempel |
|---|---|---|
| Mappe og filnavn (`data/2026-11-11/1022.json`) | Dansk tid | kl. 10:22 |
| CSV: `measured_at` | Dansk tid | `2026-11-11 10:22` |
| CSV: `offer_start`, `offer_end` | UTC, som i API'et | `2026-11-11T22:59:59.000Z` = kl. 23:59:59 dansk tid |
| PostgreSQL: alle tidspunkter | UTC | Se [Datamodel](datamodel.md#tidszoner-i-postgresql) |

> [!WARNING]
> Sammenlign aldrig `measured_at` og `offer_end` direkte i CSV-filen uden at regne om. Der er 1 time imellem om vinteren.

---

## Regler for brug

- Kun offentlige data fra API'et. Ingen interne systemer.
- Nøglen deles aldrig og ligger kun i `.env`.
- Vi henter med rimelige mellemrum: hver måling er ét kald. Idéen i præsentationen er højst hvert 15. minut.
- Rådata gemmes uændret og bliver ikke slettet eller overskrevet.
