# Quickstart: afprøv Madspilds-radaren

> Fase 1 i `/speckit-plan` · 2026-11-29 · valideringsguide · hører til [plan.md](plan.md)

> [!NOTE]
> **Kort fortalt**
> Guiden viser, hvordan løsningen startes, og hvordan det afprøves, at den virker efter spec'en. Den dækker:
>
> - de automatiske tests og særkørslerne
> - accepttesten af de to brugerflows
> - målingerne af de ikke-funktionelle krav
> - de to gendannelser og en ren checkout
>
> Den beskriver ikke, hvordan koden skrives. Det står i `tasks.md`. Hvert resultat skrives ned med dato i testplanen (`docs/teknik/testplan.md`), og resultaterne af gendannelserne skrives også i driftsvejledningen (`docs/teknik/drift.md`). Kommandoerne er til PowerShell på Windows og køres fra projektets rodmappe, medmindre andet står.

Flere trin bruger noget, der først findes, når opgaverne i `tasks.md` er lavet: nye scripts, testfiler, tabeller og eksempelfiler. Guiden beskriver løsningen, som den skal være efter implementeringen.

## 1. Forudsætninger

**Programmer:**

- Docker Desktop (afprøvet med 29.7)
- Git
- Node.js 22.18 eller nyere til testene (lokalt 24.14)

**Hemmeligheder** ligger i filer, som Git ignorerer. Kopiér eksempelfilerne, og udfyld pladsholderne:

| Fil | Kopi af | Indhold |
| --- | --- | --- |
| `.env` | `.env.example` | `SALLING_TOKEN` (API-nøglen til Food Waste API) |
| `postgres-drizzle/.env` | `postgres-drizzle/.env.example` | `POSTGRES_PASSWORD` og forbindelsen til seed |
| `dashboard/.env.docker.local` | `dashboard/.env.docker.example` | `PGPASSWORD` for `dashboard_app`, `SESSION_SECRET` (mindst 32 tilfældige tegn) og `COOKIE_SECURE` (`0` lokalt, `1` i drift) |
| `dashboard/.env.local` | beskrevet i testplanen | Testbrugernes adgangskoder (`TEST_*_ADGANGSKODE`) og forbindelsen til databasen som `dashboard_app` til testene, der starter med "DB:" |

**Første gang på en ny maskine:** Opret volumen, før løsningen startes:

```powershell
docker volume create postgres-drizzle_netto-pgdata
```

## 2. Backup før skemaændringen

Collectoren tager selv en backup, før den kører en ny skemaændring ([data-model.md](data-model.md#ændringer-og-migrering)). Tag alligevel en manuel backup, før den nye version startes første gang, og før aflevering (princip VIII).

`pg_dump` skrives inde i containeren og kopieres ud. Så undgår man, at PowerShell gemmer filen i et andet tegnsæt.

```powershell
New-Item -ItemType Directory -Force backup
$fil = "backup/netto_$(Get-Date -Format yyyy-MM-dd_HHmm).sql"
docker exec netto-postgres pg_dump -U netto -d netto -f /tmp/netto.sql
docker cp netto-postgres:/tmp/netto.sql $fil
```

**Rådata:** Kopiér mappen `data/` til et sted uden for projektmappen, fx en ekstern disk. Skift `D:\netto-raadata` ud med den rigtige mappe:

```powershell
robocopy data D:\netto-raadata /E
```

**Fri tekst:** Se den gamle frie tekst igennem for personnavne (HC-10), før migreringen omdøber kolonnen:

```powershell
docker exec netto-postgres psql -U netto -d netto -c "SELECT 'kvittering' AS tabel, id, kommentar FROM kvittering WHERE kommentar IS NOT NULL UNION ALL SELECT 'genvurdering', id, kommentar FROM genvurdering WHERE kommentar IS NOT NULL"
```

**Forventet:** Backupfilen findes og er over 0 byte. Der står ingen personnavne i den frie tekst. Står der et, følges reglen i [data-model.md](data-model.md#ændringer-og-migrering).

## 3. Start løsningen

```powershell
docker compose up -d --build
docker compose ps
docker compose logs collector --tail 50
```

**Forventet:**

- `db` er `healthy`, og `collector` og `web` kører.
- Collectorens log viser SQL-filerne i rækkefølge (observerede tabeller, views, API-tabeller, `aendringer_001` og rettigheder) og navnet på backupfilen fra før ændringen.
- `http://localhost:3001/api-docs` viser kontrakten i version 1.1.0.
- `http://localhost:3001/api/datastatus` svarer 200.

**Tjek, at ændringen er kørt én gang, og at databasen kun kan nås lokalt:**

```powershell
docker exec netto-postgres psql -U netto -d netto -c "SELECT * FROM skemaaendring"
docker compose port db 5432
```

**Forventet:** Én række med `aendringer_001`. Porten er `127.0.0.1:5434`.

> [!WARNING]
> Kør aldrig `docker compose down -v`. Det sletter databasens volumen og dermed alle registrerede data.

## 4. Roller og testbrugere

1. **Adgangskoder til rollerne:** Collectoren laver selv rollerne `dashboard_app` og `dashboard_laeser` uden login og giver dem rettigheder ved hver start (`rettigheder.sql`). Første gang giver administratoren dem login og adgangskode med `approlle.sql` og `laeserolle.sql`. Adgangskoden til `dashboard_app` er den samme som `PGPASSWORD` i `dashboard/.env.docker.local`.

   ```powershell
   docker cp postgres-drizzle/sql/approlle.sql netto-postgres:/tmp/approlle.sql
   docker cp postgres-drizzle/sql/laeserolle.sql netto-postgres:/tmp/laeserolle.sql
   docker exec netto-postgres psql -U netto -d netto -v ON_ERROR_STOP=1 -v "pw=<adgangskode til dashboard_app>" -f /tmp/approlle.sql
   docker exec netto-postgres psql -U netto -d netto -v ON_ERROR_STOP=1 -v "pw=<adgangskode til dashboard_laeser>" -f /tmp/laeserolle.sql
   ```

2. **Testbrugere:** Opret dem med `dashboard/scripts/opret-bruger.mjs`, som beskrevet øverst i scriptet, og send SQL'en til `psql`:

   | Brugernavn | Rolle | Butik |
   | --- | --- | --- |
   | `souschef-9001` | souschef | butik A |
   | `medarbejder-9001` | medarbejder | butik A |
   | `souschef-9002` | souschef | butik B (til testene af anden butik, HC-06) |

   Numre fra 9001 er testbrugere (HC-10). Findes de gamle testbrugere `souschef-test`, `medarbejder-test` og `souschef-test2` allerede, omdøbes de med `psql` som `netto` (`UPDATE bruger SET brugernavn = 'souschef-9001' WHERE brugernavn = 'souschef-test'` osv.), før migreringen køres. Ellers stopper migreringens tjek af brugernavne.

3. **Tjek brugernavnets form (HC-10):** Prøv at oprette en bruger med et navn som brugernavn.

**Forventet:** Scriptet afviser navnet, og databasens `CHECK` afviser også et `INSERT` med det.

## 5. Automatiske tests

Kør fra mappen `dashboard/`:

```powershell
npm test               # kontrakttests mod http://localhost:3001 og den rigtige database, inkl. "DB:"-testene
npm run test:enhed     # unit tests af rene funktioner, uden server
npm run test:fixtur    # laver netto_fixtur, starter web på port 3002 og kører fixtur-testene
```

**Forventet:**

- 0 fejl i alle tre kørsler.
- Testene med HC-numre fra [plan.md](plan.md#test-og-hc-beviser) står i listen.
- Efter fixtur-kørslen er web på port 3002 stoppet, og `netto_fixtur` er slettet.

Den automatiske testpakke skal bestå, før en ændring committes (princip VI).

## 6. Særkørsler og manuelle trin

Testene køres fra `dashboard/` som i trin 5. Hvert resultat skrives i testplanen med dato.

| Trin | Hvordan | Forventet |
| --- | --- | --- |
| HC-08 mod Salling | Kun når `kanBestillesOmMinutter` i `/api/datastatus` er 0: `$env:INDSAMLING = "1"; npm test; Remove-Item Env:INDSAMLING` | 202 på første bestilling og 409 eller 429 med `Retry-After` på næste. Ingen ekstra kald i `api_kald` |
| HC-09 med genstart | `$env:GENSTART = "1"; npm test; Remove-Item Env:GENSTART`. Testen laver 3 forkerte forsøg, kører `docker compose restart web`, venter på web og laver 2 forkerte og 1 rigtigt forsøg. Kør den til sidst, fordi brugeren er spærret i 15 minutter bagefter | 429 med `ventMinutter` på det rigtige forsøg |
| HC-04 og HC-11 | Læs `hent.sh`, `collector/indsaml.sh` og `collector/loop.sh` | Kun `GET` til Salling. Et nyt filnavn ved konflikt og `mv -n`. Intet genforsøg efter fejl eller 429 |
| 503 | `docker compose stop db`, åbn `/api/dagens-liste?butik=<navn>`, og kør bagefter `docker compose start db` | 503 med "Databasen svarer ikke". Siden viser fejlbeskeden fra [skærmkontrakten](contracts/skaermbilleder.md#tilstande) |

## 7. Accepttest af de to flows

Brug en telefon, eller Chrome med en skærm på 360 × 740 punkter. Resultatet skrives i testplanen som accepttest (princip IX).

### Flow A: morgenholdet (US1–US3)

1. Log ind som `medarbejder-9001`. Du kommer til `/liste`.
2. Tjek, at skærmen viser:
   - linjen med målingens tidspunkt og teksten om gule etiketter
   - alle butikkens områder, også dem med 0 varer, og "Uden kategori" sidst
3. Tjek, at hver vare viser varenavn, ny pris, rabat, antal, dato og den anbefalede rabat med **Skøn** og en grund.
4. Kvittér for et område med 2 tryk.
   - **Forventet:** "Kvitteret HH:MM · Morgenhold" (før kl. 14).
5. Kvittér for samme område fra en anden browser.
   - **Forventet:** "Området er allerede kvitteret i dag kl. HH:MM af Morgenhold."
6. Log ud, og åbn `/liste`.
   - **Forventet:** Kvitteringen kan ses uden login (FR-013).
7. Log ind igen, og tryk Fortryd.
   - **Forventet:** Området er ikke længere kvitteret.

### Flow B: souschefen (US4)

Flow B skal kunne gennemføres uden udvidelserne (spec'en, Flow B). Trin markeret **(US8)** eller **(US10)** afprøves først, når den historie er bygget.

1. Log ind som `souschef-9001`. Du kommer til `/kl14`.
2. Vælg 3 timer.
   - **Forventet:** Hver vare viser antal nu og før, sammenligningens tidspunkt, dato og anbefaling.
3. Tryk "Sæt på listen", og skriv 55.
   - **Forventet:** "Højst 50 %". Gem derefter med 40.
4. Tryk "Bekræft nedsat". Tryk derefter "Solgt" **(US8)**.
   - **Forventet:** Status skifter, og systemet ændrer den ikke selv.
5. **(US8)** Åbn overblikket.
   - **Forventet:** Genvurderingen tælles under Solgt.
6. **(US10)** Bestil en ny måling, kort efter en anden måling.
   - **Forventet:** Beskeden viser både, hvor gamle tallene er, og hvornår der kan bestilles igen.
7. Fjern genvurderingen igen.

### Tværgående acceptkriterier

| Kriterium | Sådan afprøves det |
| --- | --- |
| Ingen data endnu og nul varer | Fixtur-testene (trin 5). Kan også ses på `http://localhost:3002`, mens fixturen kører |
| Åben læsning | Log ud. Alle lister kan ses, og knapperne siger "Log ind for at …" |
| Deaktiveret bruger | Sæt `aktiv = false` for en af fixturens medarbejdere med `psql` som `netto`. Næste handling giver "Brugeren er deaktiveret". Sæt `aktiv = true` igen |
| Loginspærring | 6 forkerte forsøg giver 429 med minutter (trin 5 og 6) |
| Anden butik | `souschef-9002` kan ikke kvittere eller genvurdere i butik A (403) |

## 8. Målinger af NFR

**NFR-002 (indsamling).** Køres en gang om ugen:

```sql
SELECT count(*) FILTER (WHERE resultat = 'ok') AS lykkedes
FROM api_kald
WHERE art = 'planlagt' AND startet >= now() - interval '7 days';
```

**Forventet:** `lykkedes` er mindst 107. Nævneren er 112 planlagte kørsler (16 pr. dag), også dem, der slet ikke kom i gang.

**HC-08 (grænserne) i kaldloggen:**

```sql
-- Højst 5 kald i én time
SELECT max(antal) AS flest_kald_i_en_time FROM (
  SELECT a.id, count(*) AS antal
  FROM api_kald a JOIN api_kald b
    ON b.startet > a.startet - interval '1 hour' AND b.startet <= a.startet
  GROUP BY a.id) t;

-- Ingen manuelle kald under 15 minutter efter forrige kald
SELECT id, startet FROM (
  SELECT id, art, startet, lag(startet) OVER (ORDER BY startet) AS forrige FROM api_kald) t
WHERE art = 'manuel' AND startet - forrige < interval '15 minutes';
```

**Forventet:** Højst 5, og 0 rækker.

**NFR-004 (ventetid på telefon)** måles som i R18:

- **Telefon:** Brug en Android-telefon med Chrome over mobilnet, ikke wifi. Vis `/liste`, `/kl14` og `/` 20 gange hver. Aflæs `loadEventEnd` i Navigation Timing via fjernfejlfinding i Chrome.
  - **Forventet:** Mindst 19 af 20 visninger pr. side tager højst 2.000 ms.
- **Server:** Mål medianen fra pc'en:

  ```powershell
  $t = 1..20 | ForEach-Object { [double](curl.exe -s -o NUL -w "%{time_total}" "http://localhost:3001/liste?butik=Netto%20Tranehavevej") }
  ($t | Sort-Object)[9..10]   # medianen ligger mellem de to midterste tal
  ```

  **Forventet:** Medianen er under 0,5 sekunder (princip VII).

**NFR-008 (360 punkter):** Åbn `/liste` og `/kl14` i Chrome med en skærm på 360 × 740 punkter.

- **Forventet:**
  - Siderne kan ikke rulles vandret.
  - En kvittering kræver 2 tryk.
  - Knapperne er mindst 44 punkter høje.

## 9. De to gendannelser

Begge afprøves før aflevering, og resultatet skrives ned med dato (princip VIII). Begge gendanner til en midlertidig database ved siden af `netto`, så de rigtige data ikke røres.

Tag først en backup (trin 2), og tæl straks rækkerne i de registrerede tabeller:

```powershell
$tael = "SELECT (SELECT count(*) FROM kvittering) AS kvitteringer, (SELECT count(*) FROM genvurdering) AS genvurderinger, (SELECT count(*) FROM rabatregel) AS regler, (SELECT count(*) FROM bruger) AS brugere, (SELECT count(*) FROM indsamling) AS indsamlinger, (SELECT count(*) FROM api_kald) AS kald"
docker exec netto-postgres psql -U netto -d netto -c $tael
```

### Gendannelse 1: målinger fra rådata

1. Opret en tom database med de observerede tabeller:

   ```powershell
   docker exec netto-postgres createdb -U netto netto_gendan
   docker cp postgres-drizzle/sql/observerede_tabeller.sql netto-postgres:/tmp/observerede_tabeller.sql
   docker exec netto-postgres psql -U netto -d netto_gendan -v ON_ERROR_STOP=1 -f /tmp/observerede_tabeller.sql
   ```

2. Indlæs alle rådatafiler med seed uden filargument. Seed køres i collectorens container, hvor `data/` er monteret, på samme måde som collectoren selv gør det:

   ```powershell
   docker exec netto-collector bash -c 'unset DATABASE_URL; export PGHOST=db PGUSER=netto PGPASSWORD=$POSTGRES_PASSWORD PGDATABASE=netto_gendan; cd postgres-drizzle && npx tsx src/seed.ts'
   ```

3. Sammenlign med den kørende database:

   ```powershell
   foreach ($db in "netto", "netto_gendan") {
     docker exec netto-postgres psql -U netto -d $db -tAc "SELECT '$db', count(*), count(DISTINCT measured_at) FROM measurement"
   }
   ```

   **Forventet:** Samme antal rækker og målinger i begge. Er der kommet en måling imellem, er forskellen præcis den nye måling.
4. Slet den midlertidige database igen:

   ```powershell
   docker exec netto-postgres dropdb -U netto netto_gendan
   ```

### Gendannelse 2: registrerede data og brugere fra backup

1. Opret en tom database, og indlæs backuppen. `$fil` er backupfilen fra trin 2 i samme PowerShell-vindue:

   ```powershell
   docker exec netto-postgres createdb -U netto netto_gendan2
   docker cp $fil netto-postgres:/tmp/gendan.sql
   docker exec netto-postgres psql -U netto -d netto_gendan2 -v ON_ERROR_STOP=1 -f /tmp/gendan.sql
   ```

2. Tæl rækkerne i den gendannede database:

   ```powershell
   docker exec netto-postgres psql -U netto -d netto_gendan2 -c $tael
   ```

   **Forventet:** Samme tal som lige efter backuppen.
3. Slet den midlertidige database igen:

   ```powershell
   docker exec netto-postgres dropdb -U netto netto_gendan2
   ```

### Fuld gendannelse

Gendan backuppen som i gendannelse 2, og kør derefter seed over alle rådatafiler. Kun målinger efter backuppen kommer med (`ON CONFLICT DO NOTHING`). `pg_dump` tager ikke databasebrugerne med. På en ny server laves `dashboard_app` og `dashboard_laeser` derfor først med `approlle.sql` og `laeserolle.sql` (trin 4).

## 10. Ren checkout

Afleveringsporten kræver, at løsningen kan bygges og startes fra en ren checkout kun med de dokumenterede trin og eksempelfilerne.

1. Tag en backup (trin 2).
2. Stop den kørende løsning i projektmappen med `docker compose down`, **uden** `-v`. Containerne fjernes, og volumen bliver.
3. Klon repoet til en ny mappe ved siden af projektmappen, fx `..\netto-ren`, og kopiér eksempelfilerne som i trin 1.
4. Opret en tom testvolumen, og start løsningen med den fra den nye mappe:

   ```powershell
   docker volume create netto-test-pgdata
   $env:PGDATA_VOLUME = "netto-test-pgdata"
   docker compose up -d --build
   ```

   Compose-filen vælger volumen med `PGDATA_VOLUME`. Standarden er `postgres-drizzle_netto-pgdata` (R14).
5. Giv rollerne adgangskoder som i trin 4, punkt 1.
6. Tjek resultatet.
   - **Forventet:**
     - Alle tre services kører.
     - Collectoren har oprettet alle tabeller, rollerne og rettighederne.
     - `/api/datastatus` viser `ingen_data`.
7. Ryd op i den nye mappe:
   1. Kør `docker compose down`.
   2. Kør `docker volume rm netto-test-pgdata`. Slet kun testvolumen.
   3. Kør `Remove-Item Env:PGDATA_VOLUME`.
8. Start den rigtige løsning igen i projektmappen med `docker compose up -d`.

**Tidspunkt:** Lav trin 2–8 mellem to hele timer, fx fra kl. 10:05 til 10:50. Så tager den nye collector ingen planlagt måling, og den rigtige løsning mister ingen. Har den nye collector alligevel hentet en måling, kopieres de nye rådatafiler til projektets `data/` før oprydningen. Kør fra projektmappen:

```powershell
robocopy ..\netto-ren\data data /E /XC /XN /XO
```

Så kopieres kun filer, der ikke findes i forvejen (HC-11).

## 11. Oprydning

**Testdata:** Testene sletter selv deres rækker. Tjek, at der ikke er nogen tilbage:

```sql
SELECT (SELECT count(*) FROM kvittering WHERE oprettet_af IN (SELECT id FROM bruger WHERE brugernavn LIKE '%-test%')) AS kvitteringer,
       (SELECT count(*) FROM genvurdering WHERE oprettet_af IN (SELECT id FROM bruger WHERE brugernavn LIKE '%-test%')) AS genvurderinger;
```

**Forventet:** 0 og 0.

**Fixtur-databasen:** `netto_fixtur` findes ikke efter `npm run test:fixtur`. Tjek det med `\l` i `psql`.

**Testbrugerne:** De bliver til næste testkørsel. I drift sættes de til `aktiv = false`, når der ikke testes.
