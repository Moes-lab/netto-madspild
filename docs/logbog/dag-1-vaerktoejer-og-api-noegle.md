# Logbog – Dag 1: Modul 0 og L1.1

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> I dag gjorde jeg mit **udviklingsmiljø** klar, fik adgang til **rigtige Netto-data** og lærte at styre en **Linux-computer** med kommandoer. Jeg startede en lille Linux-maskine (en **container**) inde i min egen computer, arbejdede i den og så, at alt i den forsvinder, når den slettes. Det er grunden til, at databaser har brug for **volumes**.

Program: studieplanen (Monster-programmet) · Lektioner: Modul 0 - Værktøjskassen · Modul 1 - IT-Infrastruktur fra nul

---

## Fagbegreber fra i dag

| Begreb                       | Forklaring i almindeligt sprog                                                                                                                                          |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Terminal**                 | Et vindue, hvor man styrer computeren ved at skrive kommandoer i stedet for at klikke.                                                                                  |
| **Shell**                    | Programmet i terminalen, der forstår kommandoerne. **PowerShell** = Windows. **Bash** (Git Bash) = Linux-stil.                                                          |
| **Kommando**                 | En instruks til computeren, fx `ls` = "vis filerne".                                                                                                                    |
| **Flag**                     | En indstilling til en kommando. **Kort:** én bindestreg + ét bogstav (`-i`). **Langt:** to bindestreger + et ord (`--rm`). Korte flag kan slås sammen: `-it` = `-i -t`. |
| **Linux**                    | Styresystem (som Windows), der kører på næsten alle servere. **Ubuntu** er en udgave af Linux.                                                                          |
| **Image**                    | **Opskriften** på et program med alt, det skal bruge. Kører ikke selv.                                                                                                  |
| **Container**                | Det **kørende produkt** af opskriften: en lille computer inde i min computer. **Ét image kan blive til mange containere.**                                              |
| **Lag (layer)**              | Et image består af flere lag oven på hinanden. Fælles lag hentes kun én gang.                                                                                           |
| **Docker Hub**               | "App-store" på internettet, hvor man henter images.                                                                                                                     |
| **Daemon / Docker Engine**   | Docker-motoren, der kører i baggrunden og laver containerne.                                                                                                            |
| **Client–server**            | En klient spørger, og en server svarer. Min `docker`-kommando (klient) taler med daemonen (server).                                                                     |
| **Absolut / relativ sti**    | Fra roden (`/c/Users/mohse/...`) / fra der, hvor jeg står (`./` = her, `../` = mappen over).                                                                            |
| **Rettigheder `rwx`**        | **r**ead (læse), **w**rite (ændre), e**x**ecute (køre). Gælder for **ejer**, **gruppe** og **alle andre**.                                                              |
| **root**                     | Administratoren på Linux. Prompten slutter med `#` (almindelig bruger: `$`).                                                                                            |
| **Pakkehåndtering**          | Program, der installerer andre programmer: `apt` (Ubuntu), `winget` (Windows).                                                                                          |
| **curl**                     | Kommandolinjeværktøj, der sender **HTTP-requests** til en adresse og viser svaret.                                                                                      |
| **API-nøgle / bearer token** | Hemmelig nøgle, der giver adgang til et API. Den, der *bærer* nøglen, får adgang. Må aldrig deles.                                                                      |
| **Scope**                    | Hvad en nøgle **må** (hvilke endpoints).                                                                                                                                |
| **Least privilege**          | Giv kun de rettigheder, der er nødvendige.                                                                                                                              |
| **`.env`**                   | Fil med hemmeligheder, holdt **adskilt fra koden**.                                                                                                                     |
| **`.gitignore`**             | Liste over filer, Git aldrig må gemme eller sende til GitHub.                                                                                                           |
| **Volume**                   | En mappe **uden for** containeren, så data overlever, når containeren slettes (dag 3).                                                                                  |

---

## Hvad jeg gjorde, og hvorfor (i rækkefølge)

### 1. Tjekkede mine værktøjer
```powershell
git --version; docker --version; code --version
```
Jeg tjekkede, at **Git**, **Docker** og **VS Code** var installeret, fordi værktøjet skal virke, før man bygger noget. `;` betyder "kør den næste kommando bagefter".

### 2. Kørte min første container
```powershell
docker run hello-world
```
Docker kunne ikke finde **image'et** lokalt, så det **pullede** (hentede) det fra **Docker Hub**. Derefter lavede den en **container**, der skrev en besked og stoppede. Det viste mig forskellen: **image = opskrift, container = kørende produkt.**

### 3. Lavede projektmappen
```bash
cd ~/Documents/ek/Kea-dokumenter/IT-Arkitektur/3.semester/Tværfaglig
mkdir Netto-Madspild
cd Netto-Madspild
pwd
ls -la
```
Jeg lagde projektet i `Tværfaglig`, sammen med mine andre tværfaglige cases. Jeg prøvede både **PowerShell** og **Git Bash** og så, at Linux skriver stier med `/` og Windows med `\`. **Tab** færdiggør mappenavne for mig. pwd print location. - **`ls` (List).** Displays the contents of a directory.
- **`-l` (Long format).** Shows detailed metadata for each item instead of just file names.
- **`-a` (All).** Includes hidden files and directories that start with a dot (`.`), such as `.bashrc` or `.gitignore`, along with `.` (current directory) and `..` (parent directory).
### 4. Lærte at læse rettigheder
`drwxr-xr-x` = `d` (mappe) + ejer `rwx` + gruppe `r-x` + andre `r-x`. **Andre får ikke `w`**, fordi fremmede ikke skal kunne ændre mine filer.

### 5. Oprettede en API-nøgle hos Salling Group
På **developer.sallinggroup.dev** bad jeg om adgang til **Food Waste API**, som har to endpoints: `GET /v1/food-waste` (et område) og `GET /v1/food-waste/{storeId}` (én butik). Jeg traf tre **sikkerhedsbeslutninger**:

| Valg | Hvorfor |
|---|---|
| **Backend-app**, ikke frontend | Nøglen skal ligge skjult på en server, ikke i en browser, hvor alle kan se den. |
| **Scope**: kun de to endpoints | **Least privilege**: kun de rettigheder, jeg har brug for. |
| Nøglen i **headeren**, ikke i URL'en | URL'er gemmes i logs og browserhistorik, så nøglen kan lække. |

### 6. Gemte nøglen sikkert
- Nøglen står i **`code .env`** (`SALLING_TOKEN=…`), skrevet i **VS Code** og ikke i terminalen, fordi terminalen gemmer min historik i klartekst. at skrive code .env  så åbner den vs code .env, og man skal skrive nøglen der ind.
- **`.gitignore`** indeholder `.env`, så nøglen aldrig kommer på GitHub.
- Første gang glemte jeg at gemme (**Ctrl + S**). En hvid prik ● i VS Code-fanen betyder "ikke gemt".

```
Netto-Madspild/
├── .env          ← hemmeligheden (kun på min computer)
└── .gitignore    ← "Git, rør ikke .env"
```

### 7. Startede en Linux-maskine (L1.1)
```powershell
docker pull ubuntu
docker run -it --rm ubuntu bash
```

| Del      | Betyder                                                   |
| -------- | --------------------------------------------------------- |
| `-it`    | Interaktiv terminal: "Jeg vil skrive inde i containeren." |
| `--rm`   | **Slet containeren**, når jeg går ud.                     |
| `ubuntu` | Image'et (Linux)                                          |
| `bash`   | Shellen, der skal starte inde i containeren               |

Prompten blev `root@223c705de9ce:/#`: Jeg var **root** på en computer med containerens id som navn, og jeg stod i **roden** `/`.

**Linux' vigtigste mapper:**

| Mappe | Indeholder |
|---|---|
| `/home` | Brugernes mapper |
| `/root` | Administratorens mappe |
| `/etc` | Indstillinger |
| `/bin`, `/usr` | Programmer |
| `/var` | Data, der ændrer sig (logs, databaser, fx `/var/lib/mysql`) |
| `/tmp` | Midlertidige filer |

### 8. Arbejdede inde i Linux
```bash
cd /tmp && mkdir netto && cd netto
echo "Netto madspild" > note.txt
cat note.txt
chmod 600 note.txt
ls -la
```
`chmod 600` ændrede rettighederne fra `-rw-r--r--` til `-rw-------`, så **kun ejeren** kan læse og skrive. Tal-koden: **r=4, w=2, x=1** → 6 = 4+2 = `rw-`. Sådan beskytter man fx en `.env`-fil på en rigtig server.

### 9. Brugte apt og curl
```bash
apt update               # hent listen over programmer
apt install -y curl      # installér curl (det var der allerede)
curl https://example.com # hent en hjemmeside
```
curl viste **koden bag siden** (HTML), fx `<title>Example Domain</title>`. Browseren gør det samme, men tegner koden pænt. I morgen henter jeg **Nettos data** på samme måde.

### 10. Så --rm i aktion
```bash
exit
docker ps -a
```
Ubuntu-containeren var **væk**, og dermed også `note.txt`. **Data inde i en container forsvinder, når containeren slettes.** Image'et ligger stadig på computeren. Hvis det var Nettos database, ville alt forsvinde, og derfor bruger man **volumes** (dag 3).

---

## Fejl jeg lavede (og lærte af)

| Fejl | Hvad den betød | Det lærte jeg |
|---|---|---|
| `-rm` i stedet for `--rm` | Docker læste det som de korte flag `-r -m` → *"unknown shorthand flag: 'r'"* | Korte flag har én bindestreg, lange har to. **Læs fejlbeskeden: den siger præcis, hvad der er galt.** |
| `.env` blev ikke gemt | Filen fandtes ikke på disken | En fil findes først, når den er gemt (Ctrl + S). |
| Git Bash frøs under download | Visningen (winpty) hang | Del problemet op: `docker pull` først, `docker run` bagefter. Brug PowerShell til interaktive containere. Luk vinduet, hvis Ctrl + C ikke virker. |
| `mdkir` → *command not found* | Tastefejl. Bash fandt ikke programmet | Det er den samme fejl som **exit-kode 127**. |

## Ekstra: læs `docker ps -a`

| Exit-kode | Betyder |
|---|---|
| `0` | Sluttede uden fejl |
| `1` | Sluttede med en fejl |
| `127` | Kommandoen findes ikke |
| `137` | Blev stoppet med magt udefra |

Compose-containere hedder `projekt-service-nummer`, fx `session12-db-1`. Netto-projektet bliver `netto-madspild-db-1`, `…-api-1` og `…-collector-1`.

---

## Sætninger jeg kan sige til eksamen
- *"Et image er en opskrift, og en container er en kørende instans af den. Ét image kan give mange containere."*
- *"Data i en container er flygtige. Derfor monterer vi et volume på `/var/lib/mysql`, så databasen overlever genstarter."*
- *"API-nøglen sendes i Authorization-headeren, aldrig i URL'en, og ligger i en `.env`-fil, der er udelukket fra Git via `.gitignore`."*
- *"Nøglen har kun scope til de endpoints, systemet bruger (least privilege)."*


## Til i morgen (dag 2)
L1.2 **Git og GitHub** + L1.3 **HTTP og curl** → hent **rigtige Netto-data** for 2450 med min nøgle.

---

## Min egen forklaring (flyttet fra Start her)

### Modul 0: Hvad jeg har gjort, og hvorfor (10/11)

**1. Jeg tjekkede mine værktøjer.**  
Jeg åbnede **PowerShell**, som er en **terminal** (et vindue, hvor man styrer computeren med kommandoer i stedet for klik). Med `git --version`, `docker --version` og `code --version` tjekkede jeg, at **Git** (versionsstyring), **Docker** (containere) og **VS Code** (editor) var installeret. Det gjorde jeg, fordi man skal vide, at værktøjet virker, før man bygger noget.

**2. Jeg kørte min første container.**  
Jeg startede **Docker Desktop**, så **Docker Engine** (motoren, også kaldet **daemonen**) kørte. Med `docker run hello-world` hentede (**pull**) Docker et **image** fra **Docker Hub** og lavede en **container** ud fra det. Et image er **opskriften** med alt, programmet skal bruge, og en container er det **kørende produkt** af opskriften. Ét image kan blive til mange containere. Det er også et eksempel på **client–server**: Min kommando (klienten) talte med daemonen (serveren).

**3. Jeg lavede min projektmappe.**  
Jeg lavede mappen `Netto-Madspild` i `3.semester/Tværfaglig`, så projektet ligger sammen med mine andre tværfaglige cases. Jeg brugte både PowerShell og **Git Bash**. Git Bash forstår **Linux-kommandoer**, og det er vigtigt, fordi de fleste servere kører Linux. Jeg brugte `pwd` (hvor er jeg?), `ls -la` (vis alle filer, også skjulte), `cd` (skift mappe) og `mkdir` (lav mappe). Jeg lærte forskellen på en **absolut sti** (fra roden, fx `/c/Users/...`) og en **relativ sti** (fra der, hvor jeg står, fx `./` eller `../`). `..` betyder **forælder-mappen**, altså et niveau op.

**4. Jeg lærte at læse filrettigheder.**  
`drwxr-xr-x` betyder: `d` = mappe, og derefter rettigheder for **ejer**, **gruppe** og **alle andre**: **r**ead (læse), **w**rite (ændre) og e**x**ecute (køre). Andre får ikke `w`, fordi fremmede ikke skal kunne ændre mine filer.

**5. Jeg oprettede en API-nøgle hos Salling Group.**  
Jeg lavede en konto på Salling Groups udviklerportal og bad om adgang til **Anti Food Waste API**, som viser Nettos nedsatte varer i realtid. Jeg traf tre sikkerhedsvalg:

- **Backend-app** og ikke frontend, fordi nøglen skal ligge skjult på en **server** og ikke i en browser, hvor alle kan se den.
- **Scope** kun til de to endpoints, jeg skal bruge. Det kaldes **least privilege**: kun de rettigheder, der er nødvendige.
- Nøglen sendes i **Authorization-headeren** og **ikke i URL’en**, fordi URL’er bliver gemt i logs og browserhistorik og derfor kan lække nøglen.

**6. Jeg gemte nøglen sikkert.**  
Jeg lagde nøglen i en **`.env`-fil**, så **hemmeligheder holdes adskilt fra koden**. Jeg skrev den i VS Code og ikke i terminalen, fordi terminalen gemmer min historik i klartekst. Derefter lavede jeg en **`.gitignore`** med `.env` i, så Git aldrig sender nøglen til GitHub. En API-nøgle er et **bearer token**: Den, der har nøglen, får adgang. Derfor må den aldrig deles.

**Resultat:** Mit udviklingsmiljø er klar, jeg har adgang til rigtige Netto-data, og min opsætning følger de samme sikkerhedsprincipper, som professionelle systemer bruger.
