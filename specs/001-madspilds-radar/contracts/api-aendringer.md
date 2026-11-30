# Kontraktændringer: REST-API 1.0.0 → 1.1.0

> Fase 1 i `/speckit-plan` · 2026-11-29 · hører til [plan.md](../plan.md) · kontrakten er [`dashboard/public/openapi.yaml`](../../../dashboard/public/openapi.yaml)

> [!NOTE]
> **Kort fortalt**
> OpenAPI-filen er stadig kontrakten. Den ændres i samme commit som koden (princip V). Denne fil siger, hvad der skal ændres i den:
>
> - **K01–K04 er breaking.** Hver lukker et hul i en HC-regel og laves i v1 efter B15.
> - **K05–K16 er ikke breaking.** De er nye valgfrie felter, nye adresser og nye beskeder.
>
> Hver ændring får en kontrakttest, som skrives først og fejler, før koden ændres (VI).

## Fælles regler (uændrede)

- **Format:** JSON ind og ud. Fejl har formatet `{ "fejl": "<besked på dansk>", "felter": { "<felt>": "<forklaring>" } }`. `felter` er valgfrit.
- **Rækkefølge:** login (401), så rolle og butik (403), så input (400) (princip IV).
- **Ændringer:** kræver `Content-Type: application/json`, ellers 415. Login sker med cookien `radar_session` eller `Authorization: Bearer <token>`.
- **Tider:** dansk tid i formatet `YYYY-MM-DDTHH:MI` (som `maalt` i dag). Datoer er `YYYY-MM-DD`. Klokkeslæt alene er `HH:MI`.
- **Adgang:** De nye adresser er læsninger. De hører under den første række i adgangsmatrixen og kræver ikke login ([plan.md](../plan.md#adgangsmatrix-kopi-af-constitution-princip-iv)).

## Oversigt

| ID | Adresse | Ændring | Slags | Krav |
| --- | --- | --- | --- | --- |
| K01 | `/api/anbefalinger`, `/api/ikke-saelger`, `/api/dagens-liste` | Intet forslag over 50 %: `anbefaletRabat` kan være `null`, `handling` kan være `manuel vurdering` | Breaking (B15) | HC-01, FR-005 |
| K02 | `POST /api/kvitteringer`, `PUT /api/kvitteringer/{id}` | `omraade` skal være et af butikkens områder | Breaking (B15) | HC-02, FR-010 |
| K03 | `POST /api/indsamlinger` | 429 regnes fra seneste kald, også et fejlet | Breaking (B15) | HC-08, FR-029 |
| K04 | Kvitteringer og genvurderinger | `kommentar` (fri tekst) erstattes af `bemaerkning` (faste værdier) | Breaking (B15) | HC-10, FR-012 |
| K05 | `GET /api/dagens-liste` | Status, måletid, alle områder, regel, ny pris og anbefaling | Nye felter | FR-001–FR-004, FR-034 |
| K06 | `GET /api/ikke-saelger`, `GET /api/anbefalinger` | Status, måletid, handling og grund | Nye felter | FR-016, FR-034 |
| K07 | `GET /api/omraader` | Butikkens områder | Ny adresse | FR-001, FR-010 |
| K08 | `GET /api/datastatus` | Dataalder, seneste kald og ventetid | Ny adresse | FR-030, FR-034, NFR-003 |
| K09 | `GET /api/genvurderinger/opsummering` | Antal genvurderinger pr. status | Ny adresse | FR-020, SC-007 |
| K10 | `POST /api/genvurderinger` | `nyRabat` og `bemaerkning` ved oprettelse. 409 peger på den eksisterende | Nye felter | FR-017, US4 AC5 og AC7 |
| K11 | `POST /api/kvitteringer`, `PUT /api/kvitteringer/{id}` | 409 siger hold og klokkeslæt og peger på den eksisterende | Nye felter | FR-011 |
| K12 | `/api/rabatregler[/{kategori}]` | `pilot` | Nyt felt | FR-025, FR-024 |
| K13 | `GET /api/oversigt` | `etiketter` pr. varegruppe | Nyt felt | FR-027 |
| K14 | `POST /api/login` | 429 siger minutterne | Ny besked og nyt felt | Tværgående AC5, NFR-006 |
| K15 | Alle ændrende adresser og `GET /api/mig` | 401 for en deaktiveret bruger har sin egen besked | Ny besked | FR-031, FR-032 |
| K16 | Hele kontrakten | Beskrivelse, version 1.1.0 og ændringslog | Dokumentation | V |

## Breaking changes (B15)

En HC-regel må aldrig brydes, heller ikke i en udfasningsperiode. Derfor laves de fire ændringer i v1 uden `/api/v2` (R6, B15). Kontrakten har ingen klienter uden for repoet. Fremtidige breaking changes følger princip V.

### K01: Intet forslag over 50 % (HC-01, FR-005)

- **Før:** `anbefaletRabat` er altid et tal. En vare med 60 % rabat kan få 60 % ("behold") eller loftet ("sæt ned") som forslag.
- **Efter:**
  - Er den målte rabat over 50 % eller mangler den, er `anbefaletRabat` `null`, `handling` er `manuel vurdering`, og `grund` er "Kræver manuel vurdering".
  - Enum for `handling` bliver `["sæt ned", "ved loftet", "behold", "manuel vurdering"]`. Det gælder også query-parameteren `handling` på `/api/anbefalinger`.
- **Rettelse samtidig (ikke breaking):** Forslaget er aldrig lavere end den nuværende rabat. Er rabatten over loftet, og sælger varen ikke, foreslås den nuværende rabat med `handling` `ved loftet` og grunden "Sælger ikke, og rabatten er over regelens loft" (FR-006, D12). Feltet beholder sin betydning. Kun beregningen følger nu spec'en ([data-model.md](../data-model.md#anbefal-anbefalet-rabat)).
- **Test:** "Anbefaling: 60 % kræver manuel vurdering (FR-005)" (fixtur) og "Anbefaling: aldrig over 50 og aldrig under nuværende rabat (FR-006, HC-01)" (unit).

### K02: Området skal være et af butikkens (HC-02, FR-010)

- **Før:** `omraade` er fri tekst på 1–100 tegn.
- **Efter:**
  - `omraade` skal være et af butikkens områder fra `GET /api/omraader` (K07). Ellers svarer API'et 400 med `felter.omraade`: "Vælg et af butikkens områder".
  - Databasen afviser det samme med en trigger, som giver 400 gennem `koer()`.
- **Test:** "Kvitteringer: ukendt område giver 400 (FR-010, HC-02)".

### K03: Ventetiden regnes fra seneste kald (HC-08, FR-029)

- **Før:** 429, når seneste vellykkede måling er under 15 minutter gammel.
- **Efter:**
  - 429, når seneste kald til Salling er under 15 minutter gammelt. Det gælder, uanset om kaldet var planlagt eller manuelt, og om det lykkedes (`MAX(api_kald.startet)`).
  - `Retry-After` er stadig sekunder til næste mulige bestilling.
  - Svaret får to nye felter, `dataAlderMinutter` og `kanBestillesOmMinutter` (NFR-003).
  - 409 for en bestilling, der allerede venter, er uændret.
- **Eksempel** (kl. 10:10, kaldet kl. 10:00 fejlede, seneste vellykkede måling kl. 09:00):

  ```http
  HTTP/1.1 429 Too Many Requests
  Retry-After: 295
  Content-Type: application/json

  {
    "fejl": "Tallene er 70 minutter gamle. Du kan bestille igen om 5 minutter.",
    "dataAlderMinutter": 70,
    "kanBestillesOmMinutter": 5
  }
  ```

- **Test:** "Indsamlinger: 429 regnes fra seneste kald, også et fejlet (FR-029, HC-08)" (fixtur).

### K04: Faste bemærkninger i stedet for fri tekst (HC-10, FR-012)

- **Før:** `kommentar` er fri tekst på op til 300 tegn i kvitteringer og genvurderinger.
- **Efter:**
  - Feltet `bemaerkning` har værdien `udsolgt`, `flyttet`, `beskadiget`, `andet` eller `null`. Det gælder for:
    - `NyKvittering`, `Kvittering`, `GenvurderingAendring` og `Genvurdering`
    - body på `POST /api/genvurderinger`
  - `kommentar` fjernes fra alle svar.
  - En request med `kommentar` forskellig fra `null` giver 400 med `felter.kommentar`: "Fri tekst er ikke tilladt. Vælg en bemærkning". `kommentar: null` accepteres og ignoreres.
  - En ukendt værdi i `bemaerkning` giver 400.
- **Test:** "Kvitteringer og genvurderinger: fri tekst afvises, faste bemærkninger accepteres (FR-012, HC-10)".

## Nye felter og adresser

### K05: Dagens liste

`GET /api/dagens-liste?butik=<navn>[&dato=YYYY-MM-DD]`. Parametrene er uændrede. De nye felter er:

| Sted | Felt | Type | Indhold |
| --- | --- | --- | --- |
| Øverst | `status` | `"ok"`, `"foraeldet"` eller `"ingen_data"` | Som i K08 |
| Øverst | `maalt` | tekst eller `null` | Seneste vellykkede måling, som listen bygger på |
| Øverst | `foraeldet` | boolean | Som i K08 |
| `omraader[]` | – | – | Alle butikkens områder (K07), også dem med 0 varer. Før kom kun områder med varer med |
| `omraader[]` | `navn` | tekst | Visningsnavn: `Ukendt` vises som "Uden kategori" |
| `omraader[]` | `antal` | heltal | Antal varer på listen i området |
| `omraader[]` | `regel` | objekt | `kategori`, `dageFoer`, `startRabat`, `maksRabat` og `pilot` for den regel, der gælder |
| `omraader[].kvitteret` | `id`, `bemaerkning` | heltal, tekst eller `null` | Til at rette og fortryde. `rolle` og `kl` er uændrede |
| `omraader[].varer[]` | `prisEfter` | tal | Den nye pris (FR-004) |
| `omraader[].varer[]` | `anbefaling` | objekt | `anbefaletRabat` (tal eller `null`), `handling` og `grund` fra `anbefal` |

`note` beholdes og fortæller listens dækning (FR-003): "Listen viser kun varer med gul etiket. Varer uden gul etiket tjekkes og kasseres som i dag."

**Eksempel** (syntetiske data):

```json
{
  "butik": "Netto (eksempel)",
  "dato": "2026-11-30",
  "status": "ok",
  "maalt": "2026-11-30T07:00",
  "foraeldet": false,
  "antalVarer": 1,
  "note": "Listen viser kun varer med gul etiket. Varer uden gul etiket tjekkes og kasseres som i dag.",
  "omraader": [
    {
      "omraade": "Mejeri & køl",
      "navn": "Mejeri & køl",
      "dageFoer": 1,
      "antal": 1,
      "regel": { "kategori": "Mejeri & køl", "dageFoer": 1, "startRabat": 25, "maksRabat": 50, "pilot": false },
      "kvitteret": null,
      "varer": [
        {
          "offerEan": "0000000000001",
          "vare": "Skyr (eksempel)",
          "prisEfter": 9.75,
          "rabat": 25,
          "antal": 6,
          "tilbudSlut": "2026-11-30T23:59",
          "anbefaling": { "anbefaletRabat": 25, "handling": "behold", "grund": "For få målinger til at se salget" }
        }
      ]
    },
    {
      "omraade": "Ukendt",
      "navn": "Uden kategori",
      "dageFoer": 1,
      "antal": 0,
      "regel": { "kategori": "Standard", "dageFoer": 1, "startRabat": 25, "maksRabat": 50, "pilot": false },
      "kvitteret": { "id": 17, "rolle": "morgenhold", "kl": "07:42", "bemaerkning": null },
      "varer": []
    }
  ]
}
```

Med `status: "ingen_data"` er `maalt` `null`, `antalVarer` er 0, og alle områder har 0 varer. Med en måling uden relevante varer er `status` `"ok"`, og `maalt` har en værdi (FR-034). De to tilfælde kan altså skelnes.

**Test:** "Dagens liste: alle områder, ny pris, anbefaling og status (FR-001–FR-004)" (fixtur) og "Dagens liste: ingen data endnu kan skelnes fra nul varer (FR-034)" (fixtur).

### K06: Ikke-sælger og anbefalinger

- **Øverst** i begge svar: `status`, `maalt` og `foraeldet` som i K05.
- **I `/api/ikke-saelger`:**
  - Hver vare får `handling`, `grund` og `pilot` (om den gældende regel er en pilot).
  - `siden` beholder sin betydning: tidspunktet for sammenligningsmålingen. Beskrivelsen i kontrakten præciseres.
  - `anbefaletRabat` kan være `null` (K01).
- **I `/api/anbefalinger`:** Hver anbefaling får `pilot`.

**Test:** "Radaren: ikke-sælger, anbefalinger, salg og dagens liste" udvides. Fixtur-testen "Ikke-sælger: 6 → 8 → 6 og præcis 3 timer (FR-015)" kommer til.

### K07: Ny adresse `GET /api/omraader`

| Parameter | Krav |
| --- | --- |
| `butik` | Påkrævet. Butikkens navn, som på de andre radar-adresser |

Statuskoder: 200, 400 (`butik` mangler), 404 (ukendt butik) og 503.

```json
{
  "butik": "Netto (eksempel)",
  "butikId": "00000000-0000-0000-0000-000000000001",
  "omraader": [
    { "omraade": "Brød & kager", "navn": "Brød & kager" },
    { "omraade": "Kød & fisk", "navn": "Kød & fisk" },
    { "omraade": "Mejeri & køl", "navn": "Mejeri & køl" },
    { "omraade": "Ukendt", "navn": "Uden kategori" }
  ]
}
```

**Test:** "Områder: butikkens varegrupper fra 7 dage og Uden kategori (FR-001)" (fixtur).

### K08: Ny adresse `GET /api/datastatus`

Statuskoder: 200 og 503. Ingen parametre. Én måling dækker alle butikker.

| Felt | Type | Indhold |
| --- | --- | --- |
| `status` | `"ok"`, `"foraeldet"` eller `"ingen_data"` | Kl. 07:00–22:59 er data forældede, når seneste vellykkede måling er over 120 minutter gammel |
| `senesteMaaling` | tekst eller `null` | Seneste vellykkede måling |
| `dataAlderMinutter` | heltal eller `null` | Hvor gamle de viste tal er |
| `foraeldet` | boolean | `true`, når `status` er `"foraeldet"` |
| `senesteKald` | objekt eller `null` | `tidspunkt`, `art` (`planlagt` eller `manuel`) og `resultat` (`koerer`, `ok` eller `fejl`) |
| `kanBestillesOmMinutter` | heltal 0–15 | 0 betyder, at der kan bestilles nu |

```json
{
  "status": "foraeldet",
  "senesteMaaling": "2026-11-29T09:00",
  "dataAlderMinutter": 130,
  "foraeldet": true,
  "senesteKald": { "tidspunkt": "2026-11-29T11:00", "art": "planlagt", "resultat": "fejl" },
  "kanBestillesOmMinutter": 5
}
```

**Test:** "Datastatus: forældet efter 2 timer kl. 7–22 og to tider ved fejlet kald (FR-030, NFR-001)" (fixtur).

### K09: Ny adresse `GET /api/genvurderinger/opsummering`

| Parameter | Krav |
| --- | --- |
| `butikId` | Påkrævet, 36 tegn |
| `fra`, `til` | Valgfrie datoer. Standard er de seneste 14 dage. `fra` skal være før eller lig `til` |

Statuskoder: 200, 400, 404 (ukendt butik) og 503. Adressen er statisk og går forud for `/api/genvurderinger/{id}`.

```json
{
  "butikId": "00000000-0000-0000-0000-000000000001",
  "fra": "2026-11-16",
  "til": "2026-11-29",
  "antal": { "afventer": 2, "sat_ned": 3, "solgt": 6, "kasseret": 2 },
  "andelSolgt": 75.0
}
```

`andelSolgt` er solgt divideret med solgt plus kasseret i procent med én decimal, eller `null` uden kendt udfald (SC-007). Afventer og sat ned tælles for sig.

**Test:** "Genvurderinger: opsummering pr. status for butik og periode (FR-020)".

### K10: Genvurdering ved oprettelse

- **Body på `POST /api/genvurderinger`:** får de valgfrie felter `nyRabat` (over 0 og højst 50, ellers 400) og `bemaerkning` (K04).
- **Svar:** Status er altid `afventer` ved oprettelse. Body tager ikke imod `status`.
- **409** (varen står allerede på listen i dag) får body og `Location`:

  ```http
  HTTP/1.1 409 Conflict
  Location: /api/genvurderinger/42
  Content-Type: application/json

  { "fejl": "Varen står allerede på genvurderingslisten i dag.", "eksisterende": { "id": 42, "status": "afventer" } }
  ```

- **Test:** "Genvurderinger: POST 201, PATCH 200, regel om højst 50 % giver 400, PUT, DELETE 204" udvides med `nyRabat` 55 (400), 40 (201) og dublet (409 med `Location`).

### K11: Kvittering 409 med hold og klokkeslæt

```http
HTTP/1.1 409 Conflict
Location: /api/kvitteringer/17
Content-Type: application/json

{ "fejl": "Området er allerede kvitteret i dag kl. 07:42 af Morgenhold.", "eksisterende": { "id": 17, "rolle": "morgenhold", "kl": "07:42" } }
```

Det nye skema `FejlKonflikt` er `Fejl` plus `eksisterende`. Det bruges af K10 og K11.

**Test:** "Kvitteringer: POST 201, dublet 409, GET, PUT, DELETE 204, derefter 404" tjekker besked, `eksisterende` og `Location`.

### K12: Pilot på rabatregler

- `Rabatregel` og `NyRabatregel` får `pilot` (boolean, standard `false`).
- `PUT /api/rabatregler/Standard` med `pilot: true` eller `aktiv: false` giver 400.
- `DELETE /api/rabatregler/Standard` giver stadig 409.

**Test:** "Rabatregler: liste, PUT 201/200, 400, 409 og DELETE 204/404" udvides med `pilot`.

### K13: Etiketter i overblikket

`kategorier[]` i `/api/oversigt` får `etiketter`: antal forskellige gule etiketter pr. butik i udvalget. `antal` beholder sin betydning (antal målinger). Niveauernes værdier (`Under 30 %`, `30-49 %`, `50 % og mere`) er uændrede. Beskrivelsen i kontrakten får de præcise grænser: under 30, fra og med 30 til under 50 og fra og med 50 (R17).

**Test:** "Oversigt: etiketter og niveauer pr. varegruppe (FR-027)" (fixtur).

### K14: Login 429 med minutter

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 702
Content-Type: application/json

{ "fejl": "For mange forkerte forsøg. Prøv igen om 12 minutter.", "ventMinutter": 12 }
```

Spærringen holder efter en genstart (ADR-04).

**Test:** "Login: 400, 401, 200 for begge roller, /api/mig og 429 efter 5 forkerte forsøg" tjekker `ventMinutter`. Særkørslen "Login: spærringen holder efter genstart af web (HC-09)" tjekker genstarten.

### K15: Deaktiveret bruger

- Et gyldigt token for en bruger med `aktiv = false` giver 401 med beskeden "Brugeren er deaktiveret. Kontakt administratoren." Statuskoden er uændret.
- Ved login giver en deaktiveret bruger samme 401 som en forkert adgangskode, så det ikke afsløres, hvilke brugernavne der findes.

**Test:** "Login: deaktiveret bruger mister adgangen med det samme (FR-031)" (fixtur).

### K16: Beskrivelse, version og ændringslog

- `info.version`: `1.1.0`.
- `info.description`: Sætningen "Kører lokalt og har endnu ingen login" erstattes af: "Læsning er åben. Ændringer kræver login med rollen medarbejder eller souschef og gælder kun egen butik for kvitteringer og genvurderinger. I drift kører API'et kun over HTTPS."
- `servers`: Den lokale server beholdes. Der tilføjes en pladsholder for drift (`https://<drift-adresse>`).
- **Ændringslog** i beskrivelsen:

  > **1.1.0 (2026-11-29).** Breaking efter beslutning B15, fordi de lukker huller i HC-regler: K01 (intet forslag over 50 %), K02 (område skal være et af butikkens), K03 (ventetid fra seneste kald) og K04 (faste bemærkninger i stedet for `kommentar`). Nye felter og adresser: K05–K15. Se `specs/001-madspilds-radar/contracts/api-aendringer.md`.

## Statuskoder, der kommer til

| Adresse | Ny kode eller ny betydning |
| --- | --- |
| `POST /api/kvitteringer`, `PUT /api/kvitteringer/{id}` | 400 for ukendt område (K02) og for fri tekst (K04). 409 med body og `Location` (K11) |
| `POST /api/genvurderinger` | 400 for `nyRabat` over 50 og fri tekst. 409 med body og `Location` (K10) |
| `PATCH` og `PUT /api/genvurderinger/{id}` | 400 for fri tekst (K04) |
| `POST /api/indsamlinger` | 429 i flere situationer end før (K03) |
| `PUT /api/rabatregler/{kategori}` | 400 for Standard med `pilot: true` (K12) |
| `GET /api/omraader` | 200, 400, 404, 503 (K07) |
| `GET /api/datastatus` | 200, 503 (K08) |
| `GET /api/genvurderinger/opsummering` | 200, 400, 404, 503 (K09) |

503 dækkes af et manuelt testtrin, fordi koden kun opstår, når databasen er nede (VI).
