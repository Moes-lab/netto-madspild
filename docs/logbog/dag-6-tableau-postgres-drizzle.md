# Logbog – Dag 6: Tableau, Postgres og Drizzle

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> I dag lavede jeg min **første Tableau-graf** på Netto-dataene, og jeg satte en **PostgreSQL-database** op i Docker med **Drizzle**, som er den samme stak, gruppen vil bruge til eksamensprojektet om Natklubben. Alle 1.032 rækker kom ind i databasen, og min første SQL med `JOIN` viste et nyt fund: **kød sættes sjældent ned og får den laveste rabat**.

Program: studieplanen (Monster-programmet) · Plan: Træningsplan - frem til aflevering 16-12 · Teknik: [Teknisk opsætning](../teknik/teknisk-opsaetning.md) · Forrige dag: [Logbog dag 5](dag-5-5-whys-og-interviewguide.md)

---

## Fagbegreber fra i dag

| Begreb | Forklaring i almindeligt sprog |
|---|---|
| **CSV** | En tekstfil, hvor hver linje er en række, og kolonnerne er adskilt af komma. Kan åbnes i Tableau og Excel. |
| **Dimension** (Tableau) | Noget, man grupperer efter, fx kategori, butik og dato. Blå i Tableau. |
| **Mål / measure** (Tableau) | Et tal, man regner med, fx rabat og pris. Grøn i Tableau. |
| **Aggregering** | Hvordan tal samles: SUM, AVG (gennemsnit) eller COUNT (antal). En rabat i procent skal være AVG, ikke SUM. |
| **Locale** | Hvilket talformat et program bruger. Dansk bruger komma som decimaltegn, amerikansk punktum. |
| **PostgreSQL (Postgres)** | En relationel database, ligesom MySQL. Gruppen bruger den til Natklubben. |
| **Drizzle (ORM)** | Et værktøj, hvor databasens tabeller skrives i TypeScript. ORM = Object-Relational Mapping. |
| **Skema** | Beskrivelsen af tabellerne og deres kolonner. |
| **`db:push`** | Drizzle sammenligner skemaet med databasen og laver de tabeller, der mangler. |
| **Seed** | At fylde en database med startdata. Her: alle målinger fra `data/`. |
| **`docker compose`** | Starter containere ud fra en fil (`docker-compose.yml`) i stedet for en lang kommando. |
| **Port** | Et "dørnummer" på computeren. Kun ét program kan lytte på en port ad gangen. |
| **`JOIN`** | SQL, der kobler to tabeller via en fælles kolonne, her stregkoden. |
| **`GROUP BY`** | SQL, der laver én række pr. gruppe, fx pr. kategori. |
| **Diagnostisk analyse** | Analyse, der svarer på "hvorfor?" og ikke kun "hvad?". |

---

## Hvad jeg gjorde, og hvorfor

**1. Jeg lavede målingerne om til én tabel (CSV).**
Scriptet `scripts/lav_csv.py` læser alle JSON-filer i `data/` og laver `export/maalinger.csv`: én række pr. nedsat vare pr. måling. 1.032 rækker fra 17 målinger. Det er "løsningsmodellen for, hvordan data hentes ind" i lille skala.

**2. Jeg lavede min første Tableau-graf.**
Kategori på den ene akse, antal (Count) på den anden, sorteret, med tal på søjlerne og titlen *"6 ud af 10 nedsatte varer er mejeri og køl"*. Titlen skal have en **pointe**, ikke bare sige "Kategorier".
- **Fejl jeg lærte af:** priserne stod som tekst (Abc), fordi Tableau brugte dansk talformat og CSV'en bruger punktum. Løsning: *Text File Properties → Locale → English (United States)*.
- Stregkoder skal være tekst (String), ikke tal. Man regner aldrig med en stregkode.

**3. Jeg satte Postgres op i Docker med Drizzle** (mappen `postgres-drizzle/`).

| Trin | Kommando | Hvad det gjorde |
|---|---|---|
| 1 | `cp .env.example .env` | Lavede filen med adgangskoden (kommer aldrig i Git) |
| 2 | `npm install …` | Installerede Drizzle, Postgres-driveren og værktøjerne |
| 3 | `docker compose up -d` | Startede Postgres i containeren `netto-postgres` med et volume |
| 4 | `npm.cmd run db:push` | Lavede tabellerne `store`, `product` og `measurement` |
| 5 | `npm.cmd run seed` | Læste alle 1.032 rækker ind |
| 6 | `npm.cmd run db:studio` | Viste dataene i browseren |

**4. Jeg skrev min første SQL med `JOIN`:**
```sql
SELECT split_part(p.category, '>', 1) AS kategori, COUNT(*) AS antal,
       ROUND(AVG(m.percent_discount), 1) AS gns_rabat
FROM measurement m JOIN product p ON p.ean = m.product_ean
GROUP BY 1 ORDER BY antal DESC;
```
Resultatet gav de samme tal som Tableau-grafen. Det er en god kontrol af, at data er rigtige.

---

## Fejl, jeg lærte af

| Fejl | Årsag | Løsning |
|---|---|---|
| `cp: cannot stat '.env.example'` | Jeg stod i `Netto-Madspild` og ikke i `postgres-drizzle` | Tjek altid prompten: hvor står jeg? (`cd postgres-drizzle`) |
| `drizzle-kit push` stoppede uden fejl | drizzle-kit skjuler fejlbeskeden | Lav en lille test (`node test-db.mjs`), der viser den rigtige fejl |
| `npm.ps1 cannot be loaded` i PowerShell | Windows tillader ikke PowerShell-scripts | Skriv `npm.cmd` i stedet for `npm` |
| `password authentication failed`, selv om adgangskoden var rigtig | **Port 5433 var optaget af en anden Postgres** på min computer | `netstat -ano \| findstr :5433` viste det. Flyttede containeren til port **5434** |
| SQL i Git Bash gav `command not found` | Bash forstår ikke SQL | SQL skrives i psql (`netto=#`) eller i Drizzle Studio, ikke ved `$` |
| Commit gjorde ingenting | Jeg stod i en undermappe, så stierne passede ikke | `cd ..` først |

> [!TIP]
> **Den vigtigste lektie**
> Fejlbeskeden kan pege i den forkerte retning. "Forkert adgangskode" var i virkeligheden "forkert database". Tjek **hvem** der lytter på porten (`netstat`), og **om** forsøget når frem (`docker logs`).

---

## Fund: kød sættes sjældent ned og får lav rabat

| Kategori | Antal nedsat | Gns. rabat |
|---|---|---|
| Mejeri & køl | 627 | 36,8 % |
| Brød & kager | 280 | 36,1 % |
| Kød & fisk | 40 | 25,4 % |

Souschefen sagde, at der er mest spild ved kød og grønt. Kød er kun 4 % af de nedsatte varer og får den laveste rabat.
**Hypotese:** kød bliver smidt ud i stedet for at blive sat ordentligt ned. Det er en hypotese ud fra én stikprøve, ikke en konklusion. Den bruges i 5 Whys på P5.

---

## Sådan bruges det til eksamen (Natklubben)
- Samme stak: **Postgres + Drizzle + Docker compose**. Det eneste, der skifter, er datakilden: night reports og Excel-ark i stedet for Salling-API'et.
- Samme kæde: **datakilde → script → database → Tableau**.
- Databasevalget kan begrundes: relationel database, fordi data har faste relationer (event → åbningsdag → salg).
