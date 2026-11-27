# Teknisk opsætning: projektmappe og hent.sh

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Projektmappen `Netto-Madspild` har et **script** (`hent.sh`), der henter de nedsatte varer fra Salling Groups offentlige API og gemmer hver måling i `data/ÅÅÅÅ-MM-DD/TTMM.json`. Der er **12 målinger** (11/11, 16/11 og 17/11). Databasen i Docker har nye tabeller med tidspunkt for målingen, men er endnu tom.

Projekt: [Oversigten](../README.md) · Sådan blev det bygget: [Logbog dag 2](../logbog/dag-2-git-og-netto-data.md), [Logbog dag 3](../logbog/dag-3-mysql-i-docker.md), [Logbog dag 4](../logbog/dag-4-bpmn-as-is-og-hent-sh.md)

> [!WARNING]
> **Sikkerhed**
> API-nøglen ligger **kun** i `.env`. Den må aldrig stå i en note, i chatten, i Git eller i en URL.

---

## Fagbegreber

| Begreb | Forklaring i almindeligt sprog |
|---|---|
| **Projektmappe** | Den mappe på computeren, hvor alt til projektet ligger. |
| **Script** | En fil med kommandoer, som køres på én gang. Her `hent.sh`. |
| **Bash** | Sproget, som terminalen (Git Bash) forstår. `.sh` betyder "bash-script". |
| **API** | En "dør" ind til et andet system, hvor man kan hente data. Her Salling Groups Food Waste API. |
| **API-nøgle (token)** | Et hemmeligt kodeord, der viser API'et, at man har lov at hente data. |
| **`.env`** | En fil med hemmeligheder, fx API-nøglen. Den holdes ude af Git. |
| **curl** | Et program, der henter en webadresse fra terminalen. |
| **HTTP-statuskode** | API'ets svar på, om det gik godt. `200` = OK, `401` = forkert nøgle. |
| **JSON** | Et tekstformat til data, som API'et svarer i. |
| **Tidsstempel** | Dato og klokkeslæt i filnavnet, så hver måling får sin egen fil. |
| **Log** | En fil, hvor programmet skriver, hvad det har gjort. Her `hent.log`. |
| **Git** | Et program, der gemmer historikken for koden. |
| **Commit** | Et gemt "øjebliksbillede" af koden med en besked. |
| **Push** | At sende sine commits op til GitHub. |
| **Staged** | En fil, der er lagt klar med `git add`, men endnu ikke committet. |
| **`.gitignore`** | En liste over filer, Git aldrig må gemme. |
| **`.gitattributes`** | Regler for, hvordan Git behandler filer. Her: `.sh`-filer skal altid have LF-linjeskift. |
| **LF / CRLF** | To måder at afslutte en linje på. Linux bruger LF, Windows bruger CRLF. Bash kan ikke tåle CRLF. |

---

## Mappen

Sti: `C:\Users\mohse\Documents\ek\Kea-dokumenter\IT-Arkitektur\3.semester\Tværfaglig\Netto-Madspild`

```text
Netto-Madspild/
├── .env                    ← API-nøglen (hemmelig, ikke i Git)
├── .git/                   ← Git-historikken
├── .gitignore              ← .env, data/, hent.log (med forklaringer)
├── .gitattributes          ← *.sh text eol=lf
├── README.md
├── hent.sh                 ← scriptet, der henter data
├── hent.log                ← log over hver kørsel (ikke i Git)
├── data/                   ← alle målinger (ikke i Git)
│   ├── 2026-11-11/  1022.json
│   ├── 2026-11-16/  1257.json  1733.json  1735.json  1737.json  1824.json  2235.json
│   ├── 2026-11-17/  0847.json  0959.json  2118.json  2142.json  2155.json
│   └── fejl/               ← svar, hvor status ikke var 200 (oprettes kun ved fejl)
└── docs/
    ├── bpmn/AS-IS_Nedmaerkning.bpmn   ← AS-IS i Camunda, opdateret 17/11
    └── sql/schema.sql                 ← databaseskemaet til MySQL (store, product, measurement)
├── scripts/lav_csv.py      ← laver alle målinger om til export/maalinger.csv
├── export/                 ← maalinger.csv og Tableau-filen (ikke i Git)
└── postgres-drizzle/       ← øvelse: samme data i PostgreSQL med Drizzle (27/11)
    ├── docker-compose.yml  ← Postgres 17 på port 5434
    ├── .env                ← adgangskode (ikke i Git), .env.example er skabelonen
    ├── src/db/schema.ts    ← tabellerne i TypeScript
    ├── src/seed.ts         ← læser data/ ind i databasen
    └── test-db.mjs         ← tester forbindelsen og viser den rigtige fejl
```

**Hvorfor er data ikke i Git?** Data er **genereret** og ændrer sig hele tiden. Git er til kode. Data hører hjemme i en database (senere: MySQL fra dag 3).

---

## hent.sh: sådan virker det (ny version 17/11)

Scriptet blev ændret 17/11 (commit `fb6095b`), så målingerne ligger i en mappe pr. dag og aldrig overskrives. Selve filen har en kommentar ved hver linje. Her er de vigtigste trin:

| Trin | Kode | Hvad og hvorfor |
|---|---|---|
| 1 | `cd "$(dirname "$0")"` | Går ind i scriptets egen mappe, så `.env`, `data/` og `hent.log` altid findes. |
| 2 | `export $(cat .env)` | Læser API-nøglen fra `.env`. Nøglen står aldrig i koden. |
| 3 | `read DATO KL SEK <<< "$(date …)"` | Henter dato, klokkeslæt og sekunder i **ét** kald, så tiden ikke kan skifte midt i kørslen (fx ved midnat). |
| 4 | `mkdir -p "data/$DATO"` | Laver dagens mappe. `-p` giver ingen fejl, hvis den findes. |
| 5 | `TMP="data/.hent-$$.tmp"` | Gemmer først svaret i en midlertidig fil, fordi man først kender statuskoden bagefter. |
| 6 | `STATUS=$(curl -s -o "$TMP" -w "%{http_code}" -H "Authorization: Bearer …" …)` | Henter data for 2450. Nøglen sendes i en header, aldrig i URL'en. |
| 7 | `if [ "$STATUS" = "200" ]` | Status 200: gem i dagens mappe. Ellers: gem i `data/fejl/` og skriv "FEJL" i loggen. Intet slettes. |
| 8 | `[ -e "$FIL" ] && …` og `while …` | Findes filnavnet allerede, tilføjes sekunder og evt. et løbenummer. Rådata overskrives aldrig. |
| 9 | `mv -n "$TMP" "$FIL"` | Flytter den midlertidige fil til det endelige navn. `-n` overskriver aldrig. |
| 10 | `echo … >> hent.log` | Skriver tid, status og filnavn nederst i loggen. |

**Sådan køres det** (i Git Bash, inde i mappen):
```bash
./hent.sh
```
Forventet svar: `Status: 200 · Gemt i data/ÅÅÅÅ-MM-DD/TTMM.json`

---

## Målinger indtil nu

Tre Netto-butikker i 2450. Tallet er antal nedsatte varer i API'et på det tidspunkt.

| Fil (i `data/`) | Tidspunkt | Støberiet | Tranehavevej | Vestre Teglgade | I alt |
|---|---|---|---|---|---|
| `2026-11-11/1022.json` | 11/11 formiddag | 21 | 16 | 15 | **52** |
| `2026-11-16/1257.json` | 16/11 middag | 19 | 8 | 12 | **39** |
| `2026-11-16/1733.json` | 16/11 17:33 | 20 | 9 | 15 | **44** |
| `2026-11-16/1735.json` | 16/11 17:35 | 20 | 9 | 15 | **44** |
| `2026-11-16/1737.json` | 16/11 17:37 | 20 | 9 | 15 | **44** |
| `2026-11-16/1824.json` | 16/11 18:24 | 20 | 8 | 16 | **44** |
| `2026-11-16/2235.json` | 16/11 22:35 | 16 | 9 | 17 | **42** |
| `2026-11-17/0847.json` | 17/11 08:47 | 20 | 8 | 10 | **38** |
| `2026-11-17/0959.json` | 17/11 09:59 | 19 | 8 | 9 | **36** |

Senere målinger 17/11 kl. 21:18, 21:42 og 21:55 ligger også i `data/2026-11-17/`.

> [!NOTE]
> **Hvad tallene kan og ikke kan**
> - Målingerne 17:33, 17:35 og 17:37 er test af scriptet med få minutters mellemrum. De viser det samme.
> - 17:37 blev kørt to gange (se `hent.log`). Anden gang overskrev den første fil, fordi filnavnet kun har minutter.
> - Et fald i antal kan betyde **salg**, men også **kassation**. Det er en indikation, ikke et bevis.
> - Det er stikprøver, ikke en tidsserie. En rigtig tidsserie kræver, at scriptet kører automatisk (collectoren, dag 12).

---

## Git-status (17/11)

| Hvad | Status |
|---|---|
| Sidste commits | `fb6095b` data i mapper pr. dag · `6edc7e9` AS-IS BPMN (17/11) |
| GitHub (`Moes-lab/netto-madspild`, privat) | Push og commit af `docs/sql/schema.sql` køres af Mo 17/11 |
| `docs/bpmn/AS-IS_Nedmaerkning.bpmn` | Committet |
| `.env`, data-filer og `hent.log` | Ignoreres korrekt af `.gitignore` |

Historik:
```text
fb6095b data-save-under-own-folder-dato
6edc7e9 AS-IS BPMN opdateret efter interview med souschef
5c3c847 Script der henter food waste-data
be7fc58 Ignorer datarede data filer
7f7888c Ignorer rå API-data
9ea2736 README as UTF-8 text
aa9d82f Ret README til UTF-8
309bf3c Start projekt
```

---

## Databasen i Docker (opdateret 17/11)

**Hvor data ligger:** målingerne ligger som filer i `data/ÅÅÅÅ-MM-DD/TTMM.json` i projektmappen. Databasen ligger i containeren `netto-db` (MySQL, port 3307), og dens filer ligger i Docker-volumet `netto-data`. Volumet ligger i Docker Desktops egen lagerplads og ikke i projektmappen, så det kommer aldrig i Git. `hent.sh` skriver endnu **ikke** i databasen.

**Problemet:** den gamle tabel `clearance` fra dag 3 havde intet tidspunkt for målingen. Så kunne databasen ikke vise udviklingen over tid.

**Løsningen:** tre tabeller (**normalisering**: hver oplysning gemmes ét sted). SQL'en ligger i `docs/sql/schema.sql`.

```text
store (butik)            product (vare)             measurement (måling)
store_id  PK ◀───┐       ean  PK ◀──────┐           measurement_id  PK
name, street,    │       description,   │           measured_at     ← hvornår
zip, city        │       category       │           store_id   FK ──┘
                 └──────────────────────┼────────── product_ean FK ─┘
                                                    offer_ean, priser, rabat, stock, start/slut
```

| Begreb | Forklaring |
|---|---|
| **Primærnøgle (PK)** | Den kolonne, der gør hver række unik, fx `store_id`. |
| **Fremmednøgle (FK)** | En kolonne, der peger på en række i en anden tabel. Databasen afviser en måling for en butik, der ikke findes. |
| **UNIQUE** | Samme kombination må kun findes én gang. Forhindrer dubletter, hvis en fil indlæses to gange. |
| **Normalisering** | At dele data i tabeller, så hver oplysning kun står ét sted. |
| **`product.ean` / `offer.ean`** | To stregkoder: varens egen og den gule etikets. De er forskellige. |

**Status 17/11:** tabellerne `store`, `product` og `measurement` er lavet og tomme. `clearance` er omdøbt til `clearance_test_dag3` med de 3 testvarer (intet slettet).

**Næste skridt:** et indlæsningsscript, der læser filerne i `data/` og fylder tabellerne. Senere (dag 12) en collector, der skriver direkte i databasen.

---

## PostgreSQL med Drizzle (27/11)

Samme data og tabeller som MySQL-skemaet, men i **PostgreSQL** og med **Drizzle**, som er stakken til eksamensprojektet. Trin for trin står i [Logbog dag 6](../logbog/dag-6-tableau-postgres-drizzle.md).

| Hvad | Status |
|---|---|
| Container | `netto-postgres`, port **5434** (5433 er optaget af en anden Postgres på computeren) |
| Tabeller | `store`, `product`, `measurement` lavet med `npm.cmd run db:push` |
| Data | 1.032 rækker fra 17 målinger, indlæst med `npm.cmd run seed` |
| Se data | `npm.cmd run db:studio` eller `docker exec -it netto-postgres psql -U netto -d netto` |
| Git | Committet 27/11. `.env` og `node_modules` er udelukket |

**Kommandoer i PowerShell:** brug `npm.cmd` i stedet for `npm`, fordi Windows ikke tillader PowerShell-scripts.

---

## Fejl, jeg har lært af

| Fejl | Årsag | Løsning |
|---|---|---|
| Scriptets linjer sat direkte ind i terminalen → forkert mappe, `.env` ikke fundet | I terminalen betyder `$0` "bash", ikke scriptet | Linjerne skal stå **i en fil** og køres med `./hent.sh` |
| `$'\r': command not found` | Windows gemte scriptet med CRLF | `.gitattributes` med `*.sh text eol=lf` |
| README blev "binær" i Git | PowerShell gemmer som UTF-16 | Brug Git Bash eller VS Code til filer |
| `password authentication failed` mod Postgres, selv om adgangskoden var rigtig | Port 5433 var optaget af en anden Postgres | `netstat -ano \| findstr :5433`. Containeren flyttet til port 5434 |
| `drizzle-kit push` stopper uden fejlbesked | drizzle-kit skjuler forbindelsesfejl | `node test-db.mjs` viser den rigtige fejl |
| `LF will be replaced by CRLF` ved commit af BPMN-filen | Git på Windows laver linjeskift om til CRLF | Ufarligt for XML. Camunda læser begge dele. Kun `.sh` skal have LF |
| Fil overskrevet ved to kørsler i samme minut | Filnavnet havde kun timer og minutter | Løst 17/11: sekunder eller løbenummer tilføjes, og `mv -n` overskriver aldrig |

---

## Det mangler (teknisk)

- [x] `git commit` af BPMN-filen og `git push` (17/11)
- [ ] README: ret stavefejlen ("raddar" → "radar") og skriv kort, hvad projektet er, og hvordan `hent.sh` køres
- [ ] Kør `./hent.sh` morgen og aften frem til torsdag
- [ ] Opdatér graferne på slide 6 og 7 med målingerne torsdag
- [x] Camunda-filen opdateret 17/11, så den passer til FigJam og interviewet
- [x] Nyt databaseskema med `measured_at` (17/11, `docs/sql/schema.sql`)
- [x] Indlæsningsscript: filer i `data/` → PostgreSQL (`postgres-drizzle/src/seed.ts`, 27/11)
- [x] CSV til Tableau (`scripts/lav_csv.py`, 27/11)
- [ ] Senere (dag 12): automatisk collector, der gemmer i MySQL i stedet for filer
