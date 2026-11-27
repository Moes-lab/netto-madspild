# Logbog – Dag 2: Git, GitHub og rigtige Netto-data

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> I dag gjorde jeg min projektmappe til et **Git-repo**, lavede mine første **commits** og lagde projektet på **GitHub** (privat). Derefter brugte jeg **curl** og min **API-nøgle** til at hente **rigtige data** om nedsatte varer i tre Netto-butikker i 2450, og jeg filtrerede dem med **jq**. Til sidst kiggede jeg på **netværket**: DNS, TLS og hvilke porte der er åbne på min computer.
> **Projektets kerne i én sætning:** *Salling-API'et viser kun nuet, derfor skal vores system gemme og huske data.*

Program: studieplanen (Monster-programmet) · Lektioner: Modul 1 - IT-Infrastruktur fra nul · Forrige dag: [Logbog dag 1](dag-1-vaerktoejer-og-api-noegle.md)

---

## Fagbegreber fra i dag

| Begreb | Forklaring i almindeligt sprog |
|---|---|
| **Git** | Program, der gemmer versioner af mit projekt, en "fortryd-knap med historik". |
| **Repository (repo)** | En projektmappe, som Git holder øje med. Historikken ligger i den skjulte mappe `.git`. |
| **Commit** | Et **øjebliksbillede** af ændringerne, gemt **lokalt**, med en besked. |
| **Staging (`git add`)** | "Klar-bunken": de ændringer, der skal med i næste commit. |
| **Hash** | Commit'ets unikke id, fx `309bf3c`. |
| **Branch / `main`** | Et spor i historikken. `main` er hovedsporet. |
| **HEAD** | "Her står jeg nu", altså det nyeste commit. |
| **GitHub / remote / origin** | En kopi af repoet i skyen. `origin` er navnet på den. |
| **Push / pull** | Send mine commits op / hent andres ned. |
| **UTF-8 / UTF-16** | Måder at gemme tekst på. Git og kode vil have **UTF-8**. PowerShells `echo >` laver UTF-16, og så ser Git filen som **binær** (`Bin`). |
| **LF / CRLF** | Linjeskift på Linux (`\n`) / Windows (`\r\n`). Advarslen er ufarlig, men CRLF kan få scripts til at fejle i Linux-containere. |
| **Miljøvariabel** | En værdi, terminalen husker, så længe vinduet er åbent, fx `SALLING_TOKEN`. |
| **HTTP-request / response** | Spørgsmål fra klienten / svar fra serveren. |
| **Statuskode** | **2xx** = gik godt (200 OK). **4xx** = **klienten** gjorde noget forkert (401 = forkert/manglende nøgle, 403 = ingen adgang, 404 = findes ikke, 429 = for mange requests). **5xx** = **serveren** fejlede. `000` = ingen forbindelse overhovedet. |
| **Header** | Ekstra information i en request, fx `Authorization: Bearer <nøgle>`. |
| **Endpoint / query-parameter** | Adressen i API'et / filteret efter `?`, fx `?zip=2450`. |
| **JSON** | Dataformatet API'er taler: `{ "navn": værdi }`, lister i `[ ]`, objekter inde i objekter (**nested**). |
| **jq** | Værktøj, der filtrerer JSON i terminalen. |
| **PATH** | Listen over mapper, hvor terminalen leder efter programmer. En terminal læser den kun, når den starter. |
| **DNS** | Internettets telefonbog: navn → IP-adresse. |
| **Port** | "Dør" til ét program på en computer: 443 = HTTPS, 3306 = MySQL, 5432 = PostgreSQL. |
| **TLS-handshake** | Klient og server bliver enige om en **krypteret** forbindelse, før der sendes data. |
| **Deskriptiv / diagnostisk analyse** | "Hvad er status?" / "Hvorfor?" |

---

## Hvad jeg gjorde, og hvorfor

### 1. Gjorde mappen til et Git-repo
```bash
git init
git status
```
Git lavede mappen `.git` (historikken). `git status` viste `.gitignore` som en ny fil, men **ikke `.env`**. Det beviste, at min `.gitignore` virker.

### 2. Lavede mine første commits
```bash
git config --global user.name "moes-lab"
git config --global user.email "…"
echo "# Netto Madspilds-radar" > README.md
git add README.md .gitignore
git commit -m "Start projekt"
git log --oneline
```
Et commit sker i **to skridt**: `git add` (læg i kassen) → `git commit` (luk kassen og skriv en label på). `git log --oneline` viser tidslinjen med det nyeste øverst.

### 3. Lagde projektet på GitHub
Jeg lavede et **privat**, tomt repo `netto-madspild` på GitHub (uden README, så de to repoer ikke blev uenige) og forbandt det:
```bash
git remote add origin https://github.com/Moes-lab/netto-madspild.git
git push -u origin main
```
`-u` forbinder min lokale `main` med GitHubs, så jeg fremover bare skriver `git push`.

### 4. Indlæste nøglen sikkert
```bash
export $(cat .env)
echo ${SALLING_TOKEN:0:6}   # kun de første 6 tegn
echo ${#SALLING_TOKEN}      # kun længden
```
Nøglen bliver til en **miljøvariabel**. Jeg viser aldrig hele nøglen.

### 5. Hentede rigtige Netto-data 🛒
```bash
curl -s -o data.json -w "%{http_code}\n" -H "Authorization: Bearer $SALLING_TOKEN" "https://api.sallinggroup.com/v1/food-waste/?zip=2450"
```
Svaret var **200**, og jeg fik data for 3 butikker: **Netto Støberiet (21 varer)**, Netto Tranehavevej (16) og Netto Vestre Teglgade (15).

### 6. Læste dataene med jq
```bash
jq 'length' data.json
jq '.[].store.name' data.json
jq '.[0].clearances[] | {vare: .product.description, "før": .offer.originalPrice, nu: .offer.newPrice, rabat: .offer.percentDiscount}' data.json
```
**Sådan ser én vare ud:** `offer` (originalPrice, newPrice, discount, percentDiscount, stock, startTime, endTime) og `product` (description, ean, categories, image). Tidspunkter slutter med `Z` = **UTC** (dansk tid = UTC + 1).

**Første observation (deskriptiv analyse):**

| Type vare | Rabat |
|---|---|
| Brød | 20–29 % |
| Saucer/pålæg | 62–67 % |
| Kød (svinemørbrad) | 33 % |

Spørgsmål til projektet (diagnostisk): Sælger brødet med kun 20 % rabat? Var 67 % nødvendig på saucerne?

### 7. Holdt rå data ude af Git
```bash
echo "data.json" >> .gitignore
git add .gitignore
git commit -m "Ignorer rå API-data"
git push
```
`data.json` er **genereret** og ændrer sig hele tiden. Data hører hjemme i en **database**, ikke i koden. **`>>`** = tilføj. **`>`** ville overskrive og slette `.env`-linjen.

### 8. Kiggede på netværket (start på L1.4)

| Kommando | Det så jeg |
|---|---|
| `nslookup api.sallinggroup.com` | DNS oversatte navnet til **34.147.128.248** (Google Cloud). Første forsøg timede ud, men det andet virkede → netværket er upålideligt, derfor **retry**. |
| `curl -v https://api.sallinggroup.com` | Forbindelse til **port 443** og et **TLS-handshake** (kryptering), før der sendes noget. |
| `netstat -an \| grep LISTEN` | **Port 3306 er optaget af en MySQL**, der allerede kører på min computer (og 5432/5433 af PostgreSQL). Derfor skal Netto-databasen i Docker bruge **`-p 3307:3306`**. |

---

## Fejl jeg lavede (og lærte af)

| Fejl | Hvad den betød | Det lærte jeg |
|---|---|---|
| Manglende `"` i `git config … email "…` → prompt `>>` | PowerShell ventede på resten af kommandoen og tog næste linje med | Ser jeg `>>` (eller `>`), mangler der et anførselstegn. Tryk Ctrl + C. |
| README lavet i PowerShell → `Bin` | PowerShell gemmer UTF-16, så Git ser filen som binær | Brug **Git Bash** (prompt med `$`) eller VS Code til filer. PowerShell har prompten `PS C:\…>`. |
| `SALLING-TOKEN` i stedet for `SALLING_TOKEN` | `-` betyder "standardværdi" i Bash, så den skrev `TOKEN:0:6` | Ét tegn betyder alt. Variabelnavne bruger `_`, aldrig `-`. |
| `\ ` midt på linjen, `Authotization`, `http://` → `000` tre gange | `\` virker kun sidst på en linje. Stavefejl i header. Salling kræver https. | **Kopiér** kommandoer i stedet for at skrive dem af. |
| Ctrl + V virkede ikke i Git Bash | Ctrl + C betyder "stop" i en terminal | Paste med **Shift + Insert** (eller Ctrl + Shift + V / højreklik). |
| Pastede 3 linjer på én gang → `^[[200~` | Git Bash blev forvirret | Paste **én linje ad gangen**. |
| `data.json: No such file` efter genstart | Ny terminal starter i `~` | Tjek altid prompten: Står jeg i projektmappen? |
| `jq` ikke fundet lige efter installation | PATH læses kun ved start | Luk og åbn terminalen efter en installation. |

## Sætninger jeg kan sige til eksamen
- *"Salling Groups Anti Food Waste API viser kun den aktuelle tilstand. Derfor gemmer vores collector periodiske målinger, så vi kan se lagerudviklingen og estimere sell-through."*
- *"API-nøglen sendes i Authorization-headeren over HTTPS. URL'er logges og er synlige, mens headeren er krypteret via TLS."*
- *"Statuskoder i 4xx-intervallet angiver klientfejl, fx 401 Unauthorized ved manglende eller ugyldig nøgle."*
- *"Rå API-data versionsstyres ikke. De er genererede og hører hjemme i databasen, mens `.gitignore` udelukker både data og hemmeligheder."*
- *"Port 3306 er optaget lokalt, derfor mappes databasecontainerens port 3306 til værtens port 3307."*


## Til næste gang (dag 3)
Resten af **L1.4 Netværk** + **L1.5 Docker**: Kør **MySQL i en container** med et **volume**, så data overlever. Det er første byggeklods i Madspilds-radaren.
