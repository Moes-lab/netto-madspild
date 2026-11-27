# Tableau

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Tableau læser målingerne fra CSV-filen `export/maalinger.csv`. To indstillinger skal rettes, før tallene virker: sproget på filen (så priser bliver tal) og typen på stregkoderne (så de bliver tekst). Senere kan Tableau læse direkte fra PostgreSQL. Det færdige dashboard er del 7 af [planen](../projekt/status-og-plan.md).

| Begreb | Forklaring |
|---|---|
| **Tableau** | Et program til at lave grafer og dashboards ud fra data. |
| **Datakilde** | Det, Tableau henter data fra, fx en CSV-fil eller en database. |
| **Dimension** | En kolonne, man grupperer efter, fx kategori eller butik. Vises med blåt. |
| **Mål (measure)** | En kolonne med tal, man regner på, fx rabat. Vises med grønt. |
| **Worksheet** | Én graf. |
| **Dashboard** | Flere grafer samlet på én side, ofte med filtre. |
| **Filter** | En regel for, hvilke rækker der er med, fx kun én butik. |
| **Locale** | Sprog- og talformat. På dansk er komma decimaltegn, på engelsk punktum. |
| **.twbx** | En Tableau-fil, hvor data er pakket med. |

---

## Første gang: forbind til CSV-filen

1. Lav en ny CSV-fil: `python scripts/lav_csv.py`.
2. Åbn Tableau, og vælg **Connect → To a File → Text file**. Vælg `export/maalinger.csv`.
3. Ret sproget: klik på pilen ved datakilden → **Text File Properties** → **Locale: English (United States)**. Ellers læser Tableau priserne som tekst (Abc), fordi filen bruger punktum som decimaltegn.
4. Ret stregkoderne: klik på ikonet over `product_ean` og `offer_ean`, og vælg **String**. Ellers bliver de vist som store tal, fx `5,70043E+12`.
5. Gem som `.twbx` i mappen `export/`. Mappen er i `.gitignore`, så filen kommer ikke i Git.

> [!TIP]
> Testkørslerne tæller med i CSV-filen. Lav et filter på `kilde_fil`, og fjern `2026-11-16/1735.json`, `2026-11-16/1737.json`, `2026-11-17/2142.json` og `2026-11-17/2155.json`. Se [Målinger og fund](../data/maalinger-og-fund.md#sådan-er-tallene-regnet).

## Første graf: nedsatte varer pr. kategori

1. Træk `category` til **Rows**.
2. Træk antal rækker (*Count of maalinger.csv*) til **Columns**.
3. Sortér faldende.
4. Træk `percent_discount` til **Color**, og vælg **Average**, så farven viser den gennemsnitlige rabat.

## Forslag til dashboardet

Forslag, ikke besluttet endnu:

| Graf | Viser | Spørgsmål, den besvarer |
|---|---|---|
| Nedsatte varer over tid | Antal pr. måling, en linje pr. butik | Svinger antallet med dag og tidspunkt? |
| Kategorier | Antal og andel pr. kategori | Hvad bliver sat ned? |
| Rabatniveauer | Under 30 %, 30–49 % og 50 % eller mere pr. kategori | Hvem får de store rabatter? |
| Kød mod resten | Rabat for kød sammenlignet med andre fødevarer | Støtter data RC5? |

Filtre: butik, dato og kategori.

---

## Live forbindelse til PostgreSQL (opdaterer selv)

Sådan hænger det sammen:

```mermaid
flowchart LR
    W["Windows Opgavestyring<br/>hver time 7–22"] --> O["opdater.sh"]
    O --> H["hent.sh<br/>ny JSON-fil i data/"]
    O --> S["npm run seed<br/>nye rækker i PostgreSQL"]
    O --> V["view tableau_maalinger"]
    V --> T["Tableau (live)"]
```

| Del | Hvad den gør |
|---|---|
| **Opgaven "Madspilds-radaren opdater"** | Windows Opgavestyring kører `opdater.sh` hver time fra kl. 7 til 22. Kører også på batteri. Er computeren slukket, køres den, når den tændes igen |
| **`opdater.sh`** | Kører `hent.sh`, indlæser alle nye målinger i PostgreSQL (`npm run seed`) og opdaterer viewet. Skriver én linje i `opdater.log` |
| **Viewet `tableau_maalinger`** | Færdig tabel til Tableau med danske kolonnenavne, dansk tid, kategori, rabatniveau, `er_koed` og `testkoersel`. SQL'en ligger i `postgres-drizzle/sql/tableau_maalinger.sql` |
| **`tableau/Netto-maalinger.tds`** | Tableau-datakilde med **live** forbindelse til viewet. Ingen adgangskode i filen |
| **Containeren `netto-postgres`** | Har `restart: unless-stopped`, så den starter selv, når Docker Desktop starter |

### Første gang i Tableau

1. Dobbeltklik på `tableau/Netto-maalinger.tds`.
2. Skriv adgangskoden fra `postgres-drizzle/.env`, og tryk **Sign In**. Beder Tableau om en driver, så hent PostgreSQL-driveren fra Tableaus driverside og prøv igen.
3. Tjek, at der står **Live** øverst til højre på datakildesiden (ikke Extract).
4. Lav filteret **testkoersel = False** og læg det på *Data Source Filters*, så testkørslerne aldrig kommer med.
5. Byg graferne, og gem projektet som `export/Netto-dashboard.twb` (ikke `.twbx`, så data ikke pakkes ind i filen).

### Hvad "opdaterer selv" betyder

- **Data i databasen** opdateres automatisk hver time.
- **Tableau Desktop** henter de nyeste data, hver gang du åbner projektet. Har du det åbent, så tryk **F5** (eller *Data → Refresh*).
- Automatisk opdatering af et dashboard, der ligger online, kræver Tableau Cloud eller Server og Tableau Bridge, fordi databasen kun findes på din computer. Det er ikke sat op.

> [!IMPORTANT]
> Computeren skal være tændt, og Docker Desktop skal køre. Slå **"Start Docker Desktop when you sign in"** til i Docker Desktops indstillinger. Kører databasen ikke, gemmes målingen stadig som JSON-fil og kommer med i databasen ved næste kørsel.

### Slå automatikken fra eller til

```powershell
Disable-ScheduledTask -TaskName "Madspilds-radaren opdater"   # pause
Enable-ScheduledTask  -TaskName "Madspilds-radaren opdater"   # start igen
Start-ScheduledTask   -TaskName "Madspilds-radaren opdater"   # kør nu
```

## Fejl, vi har mødt

| Symptom | Løsning |
|---|---|
| Priserne vises som tekst (Abc) | Text File Properties → Locale: English (United States) |
| Stregkoder vises som tal med E+ | Skift typen til String |
| Tableau siger, at den offline adgang snart udløber | Log ind på Tableau-kontoen igen |
| Nye målinger kommer ikke med | Tjek `opdater.log`. Tryk F5 i Tableau. Tjek, at forbindelsen er Live og ikke Extract |

Flere fejl i [Fejlfinding](fejlfinding.md).
