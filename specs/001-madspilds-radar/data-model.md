# Datamodel: Madspilds-radaren

> Fase 1 i `/speckit-plan` · 2026-11-29 · hører til [plan.md](plan.md) og [spec.md](spec.md) (Key Entities)

> [!NOTE]
> **Kort fortalt**
> Datamodellen bygger på prototypens tabeller. De observerede tabeller (butikker, varer og målinger) er uændrede. De registrerede tabeller får faste bemærkninger i stedet for fri tekst og et internt felt om, hvem der oprettede rækken. Rabatreglerne får en pilot-markering og et værn om Standard. Der kommer tre nye tabeller: en kaldlog, en tabel til loginspærringen og en liste over kørte skemaændringer. Der kommer også ét nyt view med butikkens områder. Ingen data slettes: kolonnen med fri tekst bliver omdøbt, ikke fjernet (VIII).

**Kilder:** `postgres-drizzle/src/db/schema.ts` · `postgres-drizzle/sql/api_tabeller.sql` · `postgres-drizzle/sql/tableau_maalinger.sql` · `postgres-drizzle/sql/approlle.sql` · [research.md](research.md) R1–R10 og R14.

---

## Domænemodel

```mermaid
erDiagram
  store ||--o{ measurement : "har nedsatte varer"
  product ||--o{ measurement : "måles som"
  store ||--o{ kvittering : "kvitteres i"
  store ||--o{ genvurdering : "genvurderes i"
  store ||--o{ bruger : "har"
  bruger |o--o{ kvittering : "oprettet_af"
  bruger |o--o{ genvurdering : "oprettet_af"
  indsamling |o--o| api_kald : "udløser"
  store ||--o{ radar_omraader : "har områder (view)"
  rabatregel |o--o{ radar_omraader : "gælder for området"
```

| Begreb i spec'en | I datamodellen | Bemærkning |
| --- | --- | --- |
| Butik | `store` | Sallings eget butiks-id (`char(36)`) |
| Vare | `product` | Én række pr. stregkode (EAN) |
| Gul etiket (nedsat vare) | `measurement.offer_ean` | Stregkoden på den gule etiket. Samme vare kan have flere etiketter |
| Måling | `measurement` | Én række pr. gul etiket pr. måling |
| Område | View `radar_omraader` | Øverste led af varegruppen, som butikken har haft nedsatte varer i de seneste 7 dage, plus `Ukendt` (FR-001) |
| Regel | `rabatregel` | Én række pr. øverste varegruppe og én Standard |
| Kvittering | `kvittering` | Højst én pr. butik, område og dag (HC-02) |
| Genvurdering | `genvurdering` | Højst én pr. butik, gul etiket og dag (FR-017) |
| Bruger | `bruger` | Rolle og nummer, aldrig et navn (HC-10) |
| Bestilt måling | `indsamling` | Souschefens bestilling. Collectoren udfører den |
| Kald til datakilden | `api_kald` | Hvert kald, planlagt eller bestilt (ny) |

## Slags og ejerskab

| Tabel eller view | Slags (princip I) | Skrives af | Læses af | Gendannes fra |
| --- | --- | --- | --- | --- |
| `store`, `product`, `measurement` | Observeret | Collectoren (`seed.ts`) | Views og web (kun `store` direkte) | Rådatafilerne |
| `api_kald` | Observeret (målt af collectoren ved kaldet) | Collectoren | Web | Backup |
| `kvittering`, `genvurdering`, `rabatregel` | Registreret | Web (brugerne) | Web | Backup |
| `indsamling` | Registreret (bestilt af souschefen) | Web (opretter) og collectoren (status) | Web | Backup |
| `bruger` | Registreret | Administratoren (`opret-bruger.mjs`) | Web | Backup |
| `login_forsoeg` | Driftsdata (vises kun som ventetid) | Web | Web | Genskabes ikke |
| `skemaaendring` | Driftsdata | Collectoren | Administratoren | Backup |
| `tableau_maalinger`, `tableau_dashboard`, `radar_omraader` | Views over observerede data | – | Web, Tableau (de to første) | SQL-filerne |

## Tabeller

Markeringerne betyder: **(ny)** findes ikke i dag, **(ændres)** findes og ændres, ingen markering betyder uændret.

### Observerede tabeller: `store`, `product`, `measurement`

De er uændrede. En ny SQL-fil, `observerede_tabeller.sql`, beskriver dem med `IF NOT EXISTS`, så en tom database kan bygges uden `npm run db:push` (R14). Filen skal svare præcis til de tabeller, der findes i dag. Det tjekkes med `\d` i psql, før filen tages i brug.

| Tabel | Kolonner | Regler |
| --- | --- | --- |
| `store` | `store_id char(36)` PK, `name varchar(100)`, `street`, `zip`, `city` | – |
| `product` | `ean varchar(20)` PK, `description varchar(200)`, `category varchar(200)` (sti delt med `>`) | – |
| `measurement` | `measurement_id serial` PK, `measured_at timestamp` (UTC, fra mappe og filnavn), `store_id` FK, `product_ean` FK, `offer_ean varchar(20)`, `original_price`, `new_price`, `discount`, `percent_discount numeric(5,2)`, `stock`, `stock_unit`, `offer_start`, `offer_end` (UTC) | `UNIQUE (measured_at, store_id, offer_ean)` |

Observerede rabatter gemmes uændret, også over 50 % (III). Der er derfor ingen `CHECK` på `percent_discount`.

### `kvittering` (ændres)

| Kolonne | Type | Regel |
| --- | --- | --- |
| `id` | `serial` | PK |
| `store_id` | `char(36)` | FK til `store`. Kun egen butik (API, HC-06) |
| `omraade` | `varchar(100)` | Et af butikkens områder i `radar_omraader`. Tjekkes af API'et (400) og af en trigger ved `INSERT` og ved `UPDATE` af `omraade` eller `store_id` (fejlkode 23514, R4) |
| `dato` | `date` | Standard: dags dato i dansk tid |
| `rolle` | `varchar(40)` | `CHECK` i (`morgenhold`, `aftenhold`, `souschef`, `butikschef`). En medarbejder må kun bruge `morgenhold` og `aftenhold` (API, HC-07) |
| `bemaerkning` (ny) | `varchar(20)`, kan være tom | `CHECK` i (`udsolgt`, `flyttet`, `beskadiget`, `andet`) (R7, HC-10) |
| `kommentar_udgaaet` (ændres) | `varchar(300)`, kan være tom | Omdøbt fra `kommentar`. Beholder gamle data, bruges ikke af API'et og vises ikke (R7) |
| `oprettet` | `timestamptz` | Standard `now()`. Klokkeslættet i "kvitteret kl. 07:42" |
| `oprettet_af` (ny) | `integer`, kan være tom | FK til `bruger(id)`, `ON DELETE SET NULL`. Internt. Vises ikke i API'et. Bruges til at finde og slette testdata (R12) og gør en strammere regel for rettelser mulig (O1) |

Regel: `UNIQUE (store_id, omraade, dato)` (HC-02). Gamle kvitteringer med et område, som ikke længere er et af butikkens områder, bliver stående, fordi triggeren kun tjekker nye og ændrede områder.

### `genvurdering` (ændres)

| Kolonne | Type | Regel |
| --- | --- | --- |
| `id` | `serial` | PK |
| `store_id` | `char(36)` | FK til `store`. Kun egen butik (API, HC-06) |
| `offer_ean` | `varchar(20)` | Den gule etiket. Skal findes i butikkens seneste vellykkede måling, når genvurderingen oprettes (API, 400) |
| `dato` | `date` | Standard: dags dato i dansk tid |
| `status` | `varchar(20)` | `CHECK` i (`afventer`, `sat_ned`, `solgt`, `kasseret`). Standard `afventer` |
| `ny_rabat` | `numeric(5,2)`, kan være tom | `CHECK`: tom eller over 0 og højst 50 (HC-01) |
| `bemaerkning` (ny) | `varchar(20)`, kan være tom | Samme `CHECK` som på `kvittering` |
| `kommentar_udgaaet` (ændres) | `varchar(300)`, kan være tom | Omdøbt fra `kommentar`, som på `kvittering` |
| `opdateret` | `timestamptz` | Sættes ved hver ændring |
| `oprettet_af` (ny) | `integer`, kan være tom | Som på `kvittering` |

Regel: `UNIQUE (store_id, offer_ean, dato)` (FR-017). At tilbuddet skal findes, tjekkes kun i logiklaget: tilbuddet forsvinder fra målingerne, når varen er solgt, men genvurderingen skal bestå.

### `rabatregel` (ændres)

| Kolonne | Type | Regel |
| --- | --- | --- |
| `kategori` | `varchar(100)` | PK. `Standard` eller en øverste varegruppe (fx `Kød & fisk`) |
| `dage_foer` | `integer` | `CHECK` 1–7 (FR-021) |
| `start_rabat` | `numeric(5,2)` | `CHECK` over 0 og højst 50 (HC-01) |
| `maks_rabat` | `numeric(5,2)` | `CHECK` over 0 og højst 50 (HC-01). `CHECK start_rabat <= maks_rabat` |
| `aktiv` | `boolean` | Standard `true` |
| `pilot` (ny) | `boolean` | Standard `false`. Vises som "pilot" ved reglen og dens varer (FR-025, R9) |
| `opdateret` | `timestamptz` | Sættes ved hver ændring |

Nye regler:

- `CHECK (kategori <> 'Standard' OR (aktiv AND NOT pilot))`: Standard er altid slået til og er aldrig en pilot (FR-024, HC-03).
- Trigger før `DELETE` og før `UPDATE OF kategori`: afviser, når den gamle række er Standard, med fejlkode 23001. `koer()` laver den om til 409 (R10).

Rækkerne i dag og efter migreringen:

| Kategori | Dage før | Start | Loft | Aktiv | Pilot |
| --- | --- | --- | --- | --- | --- |
| Standard | 1 | 25 | 50 | ja | nej |
| Kød & fisk | 2 | 30 | 50 | ja → **nej** | nej → **ja** |
| Mejeri & køl | 1 | 25 | 50 | ja | nej |
| Brød & kager | 1 | 30 | 50 | ja | nej |

Kød & fisk ændres kun én gang, når migreringen kører første gang. Slår souschefen piloten til, nulstilles den ikke ved næste start.

### `bruger` (ændres)

| Kolonne | Type | Regel |
| --- | --- | --- |
| `id` | `serial` | PK |
| `brugernavn` | `varchar(40)` | `UNIQUE`. Ny `CHECK`, der erstatter `^[a-z0-9-]{3,40}$`: `brugernavn ~ '^(medarbejder\|souschef)-[0-9]{1,4}$' AND split_part(brugernavn, '-', 1) = rolle` (G11, HC-10). `opret-bruger.mjs` tjekker det samme mønster |
| `rolle` | `varchar(20)` | `CHECK` i (`medarbejder`, `souschef`) |
| `store_id` | `char(36)` | FK til `store` |
| `hash` | `varchar(200)` | scrypt med tilfældigt salt |
| `aktiv` | `boolean` | Tjekkes ved hvert kald. `false` giver 401 "Brugeren er deaktiveret" (K15) |
| `oprettet` | `timestamptz` | – |

Eksempler på gyldige brugernavne: `souschef-1`, `medarbejder-12`. Numre fra 9001 er testbrugere: `souschef-9001` og `medarbejder-9001` i butik A og `souschef-9002` i butik B. Fixturen bruger 9101-serien i butik A og 9201-serien i butik B. De tidligere testbrugere `souschef-test`, `medarbejder-test` og `souschef-test2` passer ikke med HC-10 og omdøbes, før migreringen køres (T006). Før den nye `CHECK` lægges på, tjekker migreringen, at alle eksisterende brugernavne passer. Gør et brugernavn ikke det, stopper migreringen med en besked, og intet ændres.

### `indsamling`

Uændret: `id`, `status` (`afventer`, `koerer`, `faerdig`, `fejl`), `anmodet`, `startet`, `afsluttet`, `besked`. En række er én bestilling fra en souschef. Kaldet, den udløser, står i `api_kald`.

### `api_kald` (ny)

| Kolonne | Type | Regel |
| --- | --- | --- |
| `id` | `serial` | PK |
| `art` | `varchar(10)` | `CHECK` i (`planlagt`, `manuel`) |
| `indsamling_id` | `integer`, kan være tom | FK til `indsamling`. `CHECK ((art = 'manuel') = (indsamling_id IS NOT NULL))` |
| `startet` | `timestamptz` | Standard `now()`. Skrives, før kaldet sendes |
| `afsluttet` | `timestamptz`, kan være tom | Skrives, når kaldet og indlæsningen er færdige |
| `http_status` | `smallint`, kan være tom | Svarets statuskode. `0` betyder intet svar (timeout eller netværksfejl) |
| `resultat` | `varchar(10)` | `CHECK` i (`koerer`, `ok`, `fejl`). Standard `koerer` |
| `fil` | `varchar(200)`, kan være tom | Rådatafilen, relativt til `data/`, fx `2026-11-29/1000.json` eller `fejl/2026-11-29_1000.json` |
| `maalt` | `timestamp`, kan være tom | Målingens tidspunkt i dansk tid, som `tableau_maalinger.maalt`. Kun ved `ok` |

Regler:

- `CHECK (resultat <> 'ok' OR (http_status = 200 AND fil IS NOT NULL AND maalt IS NOT NULL))`.
- `ok` betyder, at svaret er gemt som fil, og at databasen er opdateret. Lykkes kaldet, men indlæsningen fejler, bliver resultatet `fejl` med `http_status = 200`.
- Når collectoren starter, sætter den rækker, der stadig står som `koerer` og er over 5 minutter gamle, til `fejl` (collectoren blev stoppet midt i et kald).
- Kan collectoren ikke skrive rækken før kaldet, kalder den ikke Salling i den kørsel (ADR-03).
- Indeks på `startet`.

### `login_forsoeg` (ny)

| Kolonne | Type | Regel |
| --- | --- | --- |
| `noegle` | `char(64)` | PK. HMAC-SHA256 af brugernavnet (med små bogstaver) med `SESSION_SECRET`, skrevet som hex. Brugernavnet selv gemmes aldrig (HC-10) |
| `antal` | `smallint` | `CHECK (antal >= 1)`. Antal forkerte forsøg i vinduet |
| `vindue_til` | `timestamptz` | Hvornår vinduet på 15 minutter slutter |

Regler (R3, HC-09):

1. **Før adgangskoden tjekkes:** Findes en række med `vindue_til > now()` og `antal >= 5`, svarer API'et 429. `Retry-After` er sekunderne til `vindue_til`, og beskeden siger minutterne, rundet op (K14).
2. **Ved forkert adgangskode:** Én `INSERT … ON CONFLICT DO UPDATE` tæller op. Er vinduet udløbet, starter det forfra med `antal = 1` og `vindue_til = now() + 15 minutter`.
3. **Ved rigtig adgangskode:** Rækken slettes.
4. **Oprydning:** Udløbne rækker slettes ved hvert login.

Skiftes `SESSION_SECRET`, ændres nøglerne, og igangværende spærringer forsvinder. Det er acceptabelt, fordi kun administratoren skifter nøglen.

### `skemaaendring` (ny)

| Kolonne | Type | Regel |
| --- | --- | --- |
| `id` | `varchar(40)` | PK, fx `aendringer_001` |
| `koert` | `timestamptz` | Standard `now()` |
| `backup` | `varchar(200)`, kan være tom | Navnet på backupfilen, collectoren tog før ændringen |

## Views

### `tableau_maalinger` og `tableau_dashboard`

De er uændrede. `tableau_maalinger` viser bl.a.:

- `maalt` (dansk tid), `dato`, `butik` og `kategori` (øverste led af stien, ellers `Ukendt`)
- `rabat_pct` og `rabat_niveau` (`Under 30 %`, `30-49 %`, `50 % og mere`)
- `er_koed`, `antal`, `tilbud_slut` og `testkoersel`

`tableau_dashboard` er det samme uden testkørsler. Navnene på niveauerne ændres ikke i data, fordi Tableau og API'et bruger dem. Skærmene viser de præcise grænser (R17).

### `radar_omraader` (ny)

| Kolonne | Indhold |
| --- | --- |
| `store_id` | Butikken |
| `omraade` | En `kategori` fra `tableau_dashboard`, som butikken har haft nedsatte varer i fra og med dags dato minus 6 dage (dansk tid), plus `Ukendt` for hver butik |

Kategorien regnes ud på samme måde som i `tableau_maalinger`, så et område altid hedder det samme som i dagens liste. Viewet bruges af `/api/omraader`, af dagens liste og af triggeren på `kvittering`.

## Beregnede værdier

Alle beregnede værdier er skøn eller udledt af målinger og regnes ved hver forespørgsel (ADR-02). Tider er dansk tid.

| Værdi | Definition | Krav |
| --- | --- | --- |
| Seneste vellykkede måling | Den nyeste af `MAX(api_kald.maalt)` for `resultat = 'ok'` og `MAX(tableau_dashboard.maalt)`. Den gælder hele postnummeret. En butik uden rækker på det tidspunkt har 0 nedsatte varer i målingen | R1, FR-030 |
| Datastatus | `ingen_data`, når der ikke er nogen måling. `foraeldet`, når klokken er 07:00–22:59, og seneste vellykkede måling er over 120 minutter gammel. Ellers `ok` | FR-034, NFR-001 |
| Gældende regel for en vare | Reglen for varens område, hvis den er aktiv. Ellers Standard. En aktiv pilot gælder og markeres "pilot" | FR-022, FR-025 |
| Dagens liste | Butikkens rækker i seneste vellykkede måling, hvor antal dage fra i dag til datoen for `tilbud_slut` er fra 0 til regelens `dage_foer`. Delt på alle butikkens områder i `radar_omraader`, også dem med 0 varer | FR-001, FR-002 |
| Sammenligningsmåling | Den nyeste måling af samme gule etiket, som er mindst `timer` timer ældre end seneste vellykkede måling (standard 3, tilladt 1–24). Præcis `timer` timer tæller med | FR-015 |
| Sælger ikke | Antal i seneste måling ≥ antal i sammenligningsmålingen. Ingen sammenligningsmåling giver "for få målinger" | FR-015 |
| Anbefalet rabat | Funktionen `anbefal` (tabellen herunder) | FR-005–FR-008 |
| Skønnet antal solgt | Summen af alle fald i antal mellem to på hinanden følgende målinger af samme gule etiket (`LAG`). Stigninger tæller ikke | FR-028 |
| Nævner for andel solgt | Summen over etiketterne af det højeste antal, hver etiket har haft i perioden | FR-028 |
| Forsvundet | En etiket, der findes i én måling og ikke i den næste. Tælles ikke som solgt | FR-028 |
| Rabatniveau | `rabat < 30`, `30 ≤ rabat < 50`, `rabat ≥ 50`. Fordelingen tæller målinger (rækker), som Tableau gør | FR-027, R17 |
| Nedsatte varer pr. varegruppe | Antal forskellige gule etiketter pr. butik i perioden (`etiketter`, K13) | FR-027 |
| Ventetid for bestilling | `max(0, 15 − minutter siden MAX(api_kald.startet))`, rundet op til hele minutter. Er kaldloggen tom, regnes fra seneste vellykkede måling | FR-029, NFR-003 |

### `anbefal`: anbefalet rabat

Funktionen får den målte rabat, regelens start og loft og salgsstatus (`saelger`, `saelger_ikke` eller `for_faa_maalinger`). Første række, der passer, gælder:

| # | Situation | `anbefaletRabat` | `handling` | `grund` |
| --- | --- | --- | --- | --- |
| 1 | Rabatten mangler eller er over 50 % | `null` | `manuel vurdering` | "Kræver manuel vurdering" |
| 2 | Sælger ikke, og rabatten er over loftet | Nuværende rabat | `ved loftet` | "Sælger ikke, og rabatten er over regelens loft" |
| 3 | Sælger ikke, og rabatten er lig loftet | Nuværende rabat | `ved loftet` | "Sælger ikke, og rabatten er ved regelens loft" |
| 4 | Sælger ikke, og rabatten er under loftet | `min(rabat + 15, loft)` | `sæt ned` | "Antallet er ikke faldet i N timer" |
| 5 | Rabatten er under startrabatten | Startrabatten | `sæt ned` | "Rabatten er under regelens startrabat" |
| 6 | Ellers | Nuværende rabat | `behold` | "Varen sælger" |

Ved `for_faa_maalinger` springes række 2–4 over, og grunden indeholder altid "for få målinger til at se salget" (FR-006).

Funktionen giver aldrig over 50 og aldrig under den nuværende rabat (FR-006, FR-007):

- I række 2–6 er rabatten højst 50, fordi række 1 tager alt over 50.
- Start og loft er højst 50 på grund af `CHECK` i databasen.
- Alle resultater er lig med eller over den nuværende rabat.

Unit testen "Anbefaling: aldrig over 50 og aldrig under nuværende rabat (FR-006, HC-01)" prøver alle kombinationer af rabat 0–60, start og loft.

**Eksempler fra spec'en:**

| Rabat | Regel (start/loft) | Salg | Resultat |
| --- | --- | --- | --- |
| 25 % | 25/50 | Sælger ikke | 40 %, `sæt ned` |
| 45 % | 25/50 | Sælger ikke | 50 %, `sæt ned` |
| 45 % | 25/40 | Sælger ikke | 45 %, `ved loftet`, "over regelens loft" (US2 AC4) |
| 20 % | 30/50 | Sælger | 30 %, `sæt ned` (startrabat) |
| 60 % | 25/50 | – | Intet forslag, `manuel vurdering` (FR-005) |

## Tilstande

### Genvurdering

```mermaid
stateDiagram-v2
  [*] --> afventer: souschefen sætter varen på listen
  afventer --> sat_ned: en person bekræfter, at prisen er sat i Nettos system
  sat_ned --> solgt: en person registrerer udfaldet
  sat_ned --> kasseret: en person registrerer udfaldet
  afventer --> solgt
  afventer --> kasseret
  solgt --> [*]
  kasseret --> [*]
```

- Kun souschefen i egen butik ændrer status (FR-019), også efter dagen er gået, og også tilbage til en tidligere status (FR-018).
- Systemet ændrer aldrig status af sig selv. Collectoren rører ikke `genvurdering`.
- At fjerne en vare fra listen er `DELETE`.

### Kvittering

- Der er ingen statusfelt. Findes rækken, er området kvitteret i dag.
- **Ret:** `PUT` erstatter rolle og bemærkning (og evt. område, som så tjekkes igen).
- **Fortryd:** `DELETE`.
- Hvem der må rette og fortryde, følger adgangsmatrixen (O1).

### Indsamling og kald

```mermaid
stateDiagram-v2
  [*] --> afventer: souschefen bestiller (POST /api/indsamlinger)
  afventer --> koerer: collectoren tager bestillingen (inden for 20 s)
  koerer --> faerdig: api_kald.resultat = ok
  koerer --> fejl: api_kald.resultat = fejl
```

`api_kald.resultat` går fra `koerer` til `ok` eller `fejl` og skifter aldrig igen. Et planlagt kald har ingen række i `indsamling`.

## Regler og hvor de håndhæves

Princip III kræver, at hver regel om rabatter og varegrupper håndhæves i både logik- og datalaget.

| Regel | Kilde | Logiklaget (API) | Datalaget | Bevis (testnavn i [plan.md](plan.md#test-og-hc-beviser)) |
| --- | --- | --- | --- | --- |
| Rabat højst 50 % i genvurderinger | HC-01, FR-017 | 400 på `nyRabat` | `CHECK` på `ny_rabat` | "Genvurderinger: … regel om højst 50 % giver 400 …" · "DB: CHECK afviser rabat over 50 …" |
| Rabat højst 50 % i regler, start ≤ loft, dage 1–7 | HC-01, FR-021 | 400 pr. felt | `CHECK` på `rabatregel` | "Rabatregler: loft over 50 giver 400 (HC-01)" |
| Forslag højst 50 % og aldrig under nuværende | HC-01, FR-005–FR-007 | `anbefal` | Start og loft er højst 50 (`CHECK`). Forslag gemmes ikke | Unit test af `anbefal` og fixtur-testen med 60 % |
| Ét område pr. butik pr. dag | HC-02, FR-011 | 409 med hold og klokkeslæt | `UNIQUE` | "Kvitteringer: POST 201, dublet 409, …" |
| Området er et af butikkens | FR-010, HC-02 | 400 på `omraade` | Trigger mod `radar_omraader` | "Kvitteringer: ukendt område giver 400 …" · "DB: område uden for butikkens områder afvises …" |
| Én genvurdering pr. etiket pr. dag | FR-017 | 409 med `Location` | `UNIQUE` | "Genvurderinger: …" (udvides med 409) |
| Standard kan ikke slettes, slås fra eller være pilot | HC-03, FR-024 | 409 og 400 | `CHECK` og trigger | "DB: Standard kan ikke slettes eller slås fra …" |
| Faste værdier for rolle og bemærkning | HC-10, FR-012 | 400 | `CHECK` | "Kvitteringer og genvurderinger: fri tekst afvises, …" · "DB: CHECK afviser ukendt rolle, …" |
| Brugernavn er rolle og nummer | HC-10, FR-031 | `opret-bruger.mjs` tjekker mønsteret | `CHECK` | "DB: CHECK afviser … brugernavn med personnavn (HC-10)" |
| Status starter som `afventer` og ændres kun af en person | FR-018 | `POST` tager ikke imod status | Standardværdi `afventer`. Kun web skriver i tabellen | Kontrakttest af `POST` |
| Tilbuddet findes, når en genvurdering oprettes | FR-017 | 400 | – (et tilbud forsvinder, når varen er solgt) | Kontrakttest af `POST` |

De sidste to rækker er procesregler, ikke regler om rabatter eller varegrupper. Derfor ligger de kun i logiklaget, med begrundelsen i tabellen.

## Rettigheder pr. databasebruger

`rettigheder.sql` (ny) giver rettighederne ved hver start af collectoren, så nye tabeller altid har dem. Adgangskoderne sættes kun i `approlle.sql` og `laeserolle.sql`, som administratoren kører én gang.

| Objekt | `netto` | `dashboard_app` (web) | `dashboard_laeser` (Tableau) |
| --- | --- | --- | --- |
| `store` | Ejer | `SELECT` | – |
| `product`, `measurement` | Ejer | – | – |
| `tableau_maalinger`, `tableau_dashboard` | Ejer | `SELECT` | `SELECT` |
| `radar_omraader` (ny) | Ejer | `SELECT` | – |
| `kvittering`, `genvurdering`, `rabatregel` | Ejer | `SELECT`, `INSERT`, `UPDATE`, `DELETE` | – |
| `indsamling` | Ejer | `SELECT`, `INSERT` | – |
| `bruger` | Ejer | `SELECT` | – |
| `api_kald` (ny) | Ejer | `SELECT` | – |
| `login_forsoeg` (ny) | Ejer | `SELECT`, `INSERT`, `UPDATE`, `DELETE` | – |
| `skemaaendring` (ny) | Ejer | – | – |
| Sekvenser for `kvittering`, `genvurdering` og `indsamling` | Ejer | `USAGE` | – |

Triggerne kører med rettighederne hos den, der skriver. `dashboard_app` har `SELECT` på `radar_omraader`, så triggeren på `kvittering` virker. Views kører med ejerens rettigheder, så `dashboard_app` kan læse målinger gennem dem uden ret på `measurement` (HC-05).

## Ændringer og migrering

Alle ændringer ligger i `postgres-drizzle/sql/aendringer_001.sql`. Den kører i én transaktion. Fejler et trin, rulles alt tilbage.

**Rækkefølge i filen:**

1. Opret `skemaaendring`, hvis den ikke findes. Står `aendringer_001` der allerede, gør filen ikke mere.
2. `kvittering` og `genvurdering`:
   - tilføj `bemaerkning` med `CHECK`
   - omdøb `kommentar` til `kommentar_udgaaet`
   - tilføj `oprettet_af`
3. `rabatregel`:
   - tilføj `pilot`
   - sæt Kød & fisk til `pilot = true` og `aktiv = false`
   - tilføj `CHECK` og trigger for Standard
4. `bruger`: tjek de eksisterende brugernavne, og erstat den gamle `CHECK` med den nye.
5. Opret `api_kald` og `login_forsoeg`.
6. Opret viewet `radar_omraader` og triggeren på `kvittering`.
7. Indsæt `aendringer_001` i `skemaaendring` med navnet på backupfilen.

**Sådan kører collectoren SQL-filerne ved start** (R14):

1. Vent på `pg_isready`.
2. `observerede_tabeller.sql`, `tableau_maalinger.sql` og `api_tabeller.sql` (alle med `IF NOT EXISTS` eller `CREATE OR REPLACE`). `api_tabeller.sql` lægger kun startreglerne i `rabatregel`, når tabellen er tom, så en slettet regel ikke kommer igen ved næste start (G22, FR-023, FR-025).
3. Er `aendringer_001` ikke kørt: tag en backup med `pg_dump` til `backup/foer_aendringer_001_ÅÅÅÅ-MM-DD_TTMM.sql`.
   - `pg_dump` skal være major-version 17 som serveren (`postgresql17-client`). Er den ældre, stopper collectoren med en besked (G24).
   - Fejler backuppen, køres ændringen ikke.
   - Findes der allerede en backup for samme ændring fra i dag, genbruges den, så en genstart ikke fylder disken.
4. Kør `aendringer_001.sql` med `ON_ERROR_STOP`. Fejler den, skriver collectoren fejlen i loggen og stopper, så fejlen ses med det samme.
5. `rettigheder.sql`.
6. Ryd op efter et stop: rækker i `api_kald` med `resultat = 'koerer'`, der er over 5 minutter gamle, og bestillinger med `status = 'koerer'` sættes til `fejl` (G25).
7. Start løkken med tidsplanen.

**Før migreringen** gennemgår administratoren indholdet af `kommentar` i begge tabeller. Det har kun været brugt af tests. Står der et personnavn, tømmes feltet, og det skrives i beslutningsloggen. HC-10 går forud for at beholde teksten, og det er en rettelse af data, ikke en skemaændring.

**`schema.ts`** opdateres med de samme kolonner, så typerne i `seed.ts` passer. `npm run db:push` må ikke bruges mod en database med data, fordi Drizzle ikke kender triggerne og den nye `CHECK` på brugernavn (G14). Det står i [quickstart.md](quickstart.md) og `docs/teknik/drift.md`.

## Datamængde

| Tabel | Vækst | Bemærkning |
| --- | --- | --- |
| `measurement` | Ca. 2.000 rækker om dagen (ca. 730.000 om året) | Én række pr. gul etiket pr. måling i 3 butikker |
| `api_kald` | 16–25 rækker om dagen | 16 planlagte og højst 4 manuelle pr. time |
| `kvittering` | Højst ca. 30 om dagen | Ca. 10 områder × 3 butikker |
| `genvurdering` | Højst ca. 60 om dagen | Op til 20 varer pr. butik (SC-006) |
| `login_forsoeg` | Få rækker | Udløbne rækker slettes ved hvert login |
