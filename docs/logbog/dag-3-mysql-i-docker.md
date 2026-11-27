# Logbog – Dag 3: MySQL i Docker med volume

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> I dag startede jeg min egen **MySQL-database** i en container, lavede en **tabel** med **SQL**, gemte tre rigtige Netto-varer og beviste, at data **overlever**, når containeren slettes, fordi databasens filer ligger i et **volume**. Det er første byggeklods i Madspilds-radaren: **persistens**. Det, der mangler, er **automatisering** (collectoren, dag 12).

Program: studieplanen (Monster-programmet) · Lektioner: Modul 1 - IT-Infrastruktur fra nul · Forrige dag: [Logbog dag 2](dag-2-git-og-netto-data.md)

---

## Fagbegreber fra i dag

| Begreb | Forklaring i almindeligt sprog |
|---|---|
| **Database** | Et program, der er bygget til at gemme data sikkert og finde dem hurtigt. |
| **Relationel database (MySQL)** | Data ligger i **tabeller** med **kolonner** (oplysninger) og **rækker** (én ting pr. række). |
| **SQL** | Sproget, man taler med relationelle databaser på. |
| **Tabel / kolonne / række** | Arket / overskrifterne / linjerne. |
| **Primary key** | En kolonne, der gør hver række unik (her `id`). |
| **AUTO_INCREMENT** | Databasen tæller selv id op: 1, 2, 3 … |
| **Datatyper** | `INT` = heltal, `DECIMAL(8,2)` = tal med 2 decimaler (priser), `VARCHAR(100)` = tekst på højst 100 tegn. |
| **`-d` (detached)** | Containeren kører i baggrunden, så terminalen er fri. |
| **`--name`** | Giv containeren et navn. |
| **`-e`** | Miljøvariabel til containeren (fx adgangskode). |
| **Port-mapping `-p 3307:3306`** | **Venstre** = døren på **min computer**, **højre** = døren **inde i containeren**. |
| **Volume `-v netto-data:/var/lib/mysql`** | Et navngivet lager **uden for** containeren. MySQL gemmer sine filer i `/var/lib/mysql`, så de lander i volumet. |
| **`docker exec -it`** | Kør en kommando **inde i** en container, der allerede kører. |
| **Persistens** | At data bliver ved med at eksistere. |
| **Ephemeral (flygtig)** | Containere er midlertidige og kan slettes og laves igen når som helst. |
| **Tegnkodning / utf8mb4** | Hvordan tegn som æ, ø, å gemmes. `utf8mb4` er MySQL's fulde UTF-8. |

---

## Hvad jeg gjorde, og hvorfor

### 1. Startede MySQL i en container
```bash
docker run -d --name netto-db -e MYSQL_ROOT_PASSWORD=<adgangskode> -e MYSQL_DATABASE=netto -p 3307:3306 -v netto-data:/var/lib/mysql mysql:8
docker ps
```
`docker ps` viste `Up` og `0.0.0.0:3307->3306/tcp`: Trafik til **min** port 3307 sendes videre til containerens 3306.

**Hvorfor 3307?** I går så jeg med `netstat`, at **port 3306 på min computer allerede er optaget af en MySQL, der kører direkte på computeren**. MySQL i containeren lytter altid på 3306 **indeni**, så jeg mapper den til en ledig dør udenfor: 3307.

```
MIN COMPUTER
├── dør 3306 → optaget af en lokalt installeret MySQL
└── dør 3307 → 🔀 → [ netto-db container ] → dør 3306 (MySQL indeni)
```

Jeg kørte også `docker help` for at se alle kommandoer. **God vane: spørg værktøjet.**

### 2. Gik ind i databasen
```bash
docker exec -it netto-db mysql -uroot -p<adgangskode> netto
```
```sql
SHOW TABLES;   -- Empty set: databasen findes, men er tom
```
Interaktive kommandoer (`-it`) er mere stabile i **PowerShell** end i Git Bash.

### 3. Lavede en tabel ud fra de rigtige API-data
```sql
CREATE TABLE clearance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  store_name VARCHAR(100),
  description VARCHAR(200),
  original_price DECIMAL(8,2),
  new_price DECIMAL(8,2),
  percent_discount DECIMAL(5,2),
  stock INT
);
DESCRIBE clearance;
```
Kolonnerne svarer til felterne i Salling-API'ets `offer` og `product`.

### 4. Gemte og hentede varer
```sql
INSERT INTO clearance (store_name, description, original_price, new_price, percent_discount, stock) VALUES
('Netto Støberiet', 'MINI 20+ THEM', 49, 24, 51.02, 2), …;

SELECT * FROM clearance;
SELECT description, percent_discount FROM clearance WHERE percent_discount > 50;
```
`SELECT *` = vis alle kolonner. `WHERE` = filtrér: *"vis de varer, der har mere end 50 % rabat."*

### 5. Beviste, at data overlever 🏆
```bash
docker rm -f netto-db          # slet containeren helt
docker run -d --name netto-db … -v netto-data:/var/lib/mysql mysql:8   # ny container, samme volume
docker exec -it netto-db mysql -uroot -p<adgangskode> netto -e "SELECT * FROM clearance;"
```
En **helt ny** container (nyt id) fandt **de samme 3 varer**.

```
Dag 1 (uden volume):                Dag 3 (med volume):
[ Container ]                       [ Container ]  ← slettes og laves på ny
  📄 note.txt → slettet = væk 💀         │ /var/lib/mysql
                                     [ Volume: netto-data ] 💾 ← lever videre
```

---

## Det vigtige skel: persistens ≠ automatisering
Jeg spurgte: *"Bliver alle data så gemt automatisk nu?"* **Nej, ikke endnu.**

| Del | Status | Ansvar |
|---|---|---|
| Salling-API | ✅ findes | Viser nedsatte varer **lige nu** |
| Nøgle + curl | ✅ virker | **Jeg** henter data manuelt |
| Database + volume | ✅ virker | **Persistens**: gemmer sikkert |
| **Collector** | ❌ mangler (dag 12) | **Automatisering**: henter hvert 15. min og gemmer i databasen |

To forskellige ansvarsområder giver to forskellige **komponenter** i arkitekturen.

---

## Ting jeg lagde mærke til (datakvalitet og sikkerhed)
| Observation | Hvad det betyder |
|---|---|
| `Netto Støberiet` blev til `Netto Stberiet` | **Tegnkodning**: `ø` faldt ud mellem terminal og database. Et **datakvalitetsproblem**. Collectoren skal bruge **`utf8mb4`**. |
| `Warning: Using a password on the command line … insecure` | Adgangskoden står i klartekst i kommandoen og gemmes i historikken. OK til øvelse, aldrig i et rigtigt system (samme princip som `.env`). |

## Sætninger jeg kan sige til eksamen
- *"Containere er flygtige. Vi adskiller derfor beregning og data: Databasens filer ligger i et navngivet volume, så data overlever, når containeren opdateres eller genstartes."*
- *"Port 3306 er optaget lokalt, derfor mappes containerens port 3306 til værtens port 3307 (`-p 3307:3306`)."*
- *"Persistens (database og volume) og automatisering (collector) er adskilte ansvarsområder og derfor separate komponenter."*
- *"Vi bruger tegnsættet utf8mb4 for at sikre korrekt lagring af æ, ø og å."*


## Til næste gang (dag 4)
Vi skifter fag: **Modul 2 Forretningsdesign**, L2.1 **Business Model Canvas** for Netto Danmark.
