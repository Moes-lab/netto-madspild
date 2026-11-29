# Ordliste

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](README.md)

> [!NOTE]
> **Kort fortalt**
> Alle 252 fagbegreber fra dokumentationen samlet ét sted, i alfabetisk rækkefølge. Listen er lavet ud fra begrebstabellerne øverst i de enkelte dokumenter. Kolonnen "Bruges i" viser, hvor begrebet er forklaret.

**Hop til:** [Tegn og tal](#tegn-og-tal) · [A](#a) · [B](#b) · [C](#c) · [D](#d) · [E](#e) · [F](#f) · [G](#g) · [H](#h) · [I](#i) · [J](#j) · [K](#k) · [L](#l) · [M](#m) · [N](#n) · [O](#o) · [P](#p) · [R](#r) · [S](#s) · [T](#t) · [U](#u) · [V](#v) · [W](#w) · [Ø](#ø) · [Å](#å)

---

## Tegn og tal

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **`--name`** | Giv containeren et navn. | [Logbog – Dag 3](logbog/dag-3-mysql-i-docker.md) |
| **`-d` (detached)** | Containeren kører i baggrunden, så terminalen er fri. | [Logbog – Dag 3](logbog/dag-3-mysql-i-docker.md) |
| **`-e`** | Miljøvariabel til containeren (fx adgangskode). | [Logbog – Dag 3](logbog/dag-3-mysql-i-docker.md) |
| **3-lags arkitektur** | Opdeling i præsentation, logik og data. Hvert lag må kun bruge laget under sig. | [Arkitektur](teknik/arkitektur.md) |
| **5 Whys** | En Lean-metode: man spørger "hvorfor?" igen og igen for at finde den egentlige årsag til et problem. | [Interviewguide](empiri/interviewguide.md), [Logbog – Dag 5](logbog/dag-5-5-whys-og-interviewguide.md) |

---

## A

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Absolut / relativ sti** | Fra roden (`/c/Users/mohse/...`) / fra der, hvor jeg står (`./` = her, `../` = mappen over). | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md) |
| **ADR (Architecture Decision Record)** | Et kort notat om én arkitekturbeslutning: sammenhæng, beslutning og konsekvens. | [Beslutningslog](projekt/beslutninger.md) |
| **Afgrænsning** | Hvad projektet handler om, og hvad det ikke handler om. | [Præsentation](praesentation/slides-moede-netto-2026-11-20.md) |
| **Aggregering** | Hvordan tal samles: SUM, AVG (gennemsnit) eller COUNT (antal). En rabat i procent skal være AVG, ikke SUM. | [Logbog – Dag 6](logbog/dag-6-tableau-postgres-drizzle.md) |
| **Antagelse** | Noget, løsningen bygger på, men som ikke er bevist endnu. | [TO-BE](analyse/to-be-analyse.md) |
| **API** | En fast måde, programmer kan hente data fra et andet system på. Man sender en forespørgsel og får et svar tilbage. | [Datakilde](data/datakilde-salling-api.md), [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **API-nøgle (token)** | En hemmelig kode, der viser API'et, hvem der spørger. Den ligger i `.env`. | [Datakilde](data/datakilde-salling-api.md), [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **API-nøgle / bearer token** | Hemmelig nøgle, der giver adgang til et API. Den, der *bærer* nøglen, får adgang. Må aldrig deles. | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md) |
| **Arkitektur** | Systemets overordnede opbygning: hvilke dele der findes, hvad de har ansvar for, og hvordan de taler sammen. | [Arkitektur](teknik/arkitektur.md) |
| **Artefakt** | Ekstra information i diagrammet, fx en database (MyStore) eller et dokument (gul etiket). | [Logbog – Dag 4](logbog/dag-4-bpmn-as-is-og-hent-sh.md) |
| **AS-IS** | Sådan foregår processen i dag. | [AS-IS analyse](analyse/as-is-analyse.md), [Interview med souschef](empiri/interview-souschef-2026-11-17.md) |
| **AS-IS / TO-BE** | Processen som den er i dag / som den bør blive. | [Logbog – Dag 4](logbog/dag-4-bpmn-as-is-og-hent-sh.md) |
| **Association** | Prikket linje, der forbinder en note med et symbol. | [BPMN-tjekliste](analyse/bpmn-tjekliste.md) |
| **Attribut** | En oplysning om entiteten, fx butikkens navn. Bliver til en kolonne. | [Datamodel](data/datamodel.md) |
| **Autentificering** | At finde ud af, hvem brugeren er (login). Fejler den, svarer API'et 401 | [Databasevalg og API](data/databasevalg-og-api.md) |
| **AUTO_INCREMENT** | Databasen tæller selv id op: 1, 2, 3 … | [Logbog – Dag 3](logbog/dag-3-mysql-i-docker.md) |
| **Autorisation** | At afgøre, hvad brugeren må (rolle og butik). Fejler den, svarer API'et 403 | [Databasevalg og API](data/databasevalg-og-api.md) |
| **Avance** | Forskellen mellem det, varen koster at købe ind, og det, den sælges for. | [Business Model Canvas](analyse/bmc.md) |

---

## B

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Backup** | En kopi af data, man kan gendanne fra. | [Databasevalg og API](data/databasevalg-og-api.md) |
| **Bash** | Sproget, som terminalen (Git Bash) forstår. `.sh` betyder "bash-script". | [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **Beslutningslog** | En liste over vigtige valg med begrundelse, så man senere kan se, hvorfor tingene er, som de er. | [Beslutningslog](projekt/beslutninger.md) |
| **Boundary (grænseflade)** | Stedet, hvor to systemer eller lag mødes, og reglerne for, hvad der må gå over grænsen. | [Arkitektur](teknik/arkitektur.md) |
| **BPMN** | Business Process Model and Notation: en standard for at tegne forretningsprocesser med faste symboler. | [AS-IS analyse](analyse/as-is-analyse.md), [BPMN-tjekliste](analyse/bpmn-tjekliste.md), [Logbog – Dag 4](logbog/dag-4-bpmn-as-is-og-hent-sh.md) |
| **Branch / `main`** | Et spor i historikken. `main` er hovedsporet. | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md) |
| **Breaking change** | En ændring i API'et, der får eksisterende klienter til at gå i stykker, fx et felt, der skifter navn. | [Databasevalg og API](data/databasevalg-og-api.md) |
| **Brugerrejse** | En beskrivelse af alt, hvad en bruger gør, tænker og føler, mens hun løser en opgave, fase for fase. På engelsk *user journey* eller *customer journey*. | [Brugerrejse](analyse/brugerrejse.md) |
| **Business Model Canvas (BMC)** | Et skema med ni felter, der beskriver en forretningsmodel på én side. | [Business Model Canvas](analyse/bmc.md) |

---

## C

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Client component** | En del af siden, der kører i browseren, fx graferne og den automatiske opdatering. | [Dashboard](teknik/dashboard.md) |
| **Client–server** | En klient spørger, og en server svarer. Min `docker`-kommando (klient) taler med daemonen (server). | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md) |
| **Collector** | Den del, der henter data fra kilden og gemmer dem. Her `opdater.sh`, `hent.sh` og `seed`. | [Arkitektur](teknik/arkitektur.md) |
| **Commit** | Et **øjebliksbillede** af ændringerne, gemt **lokalt**, med en besked. | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md), [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **Container** | Det **kørende produkt** af opskriften: en lille computer inde i min computer. **Ét image kan blive til mange containere.** | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md), [Kommandoer](teknik/kommandoer.md) |
| **Convention (konvention)** | En fast måde at gøre tingene på, fx at alle tider er i UTC. | [Arkitektur](teknik/arkitektur.md) |
| **CRLF og LF** | To slags linjeskift. Windows bruger CRLF, Linux og bash bruger LF. | [Fejlfinding](teknik/fejlfinding.md) |
| **CSRF** | Når en anden hjemmeside får brugerens browser til at sende en ændring. Forhindres med `SameSite=Strict` og krav om JSON | [Databasevalg og API](data/databasevalg-og-api.md) |
| **CSV** | En tekstfil, hvor hver linje er en række, og kolonnerne er adskilt af komma. Kan åbnes i Tableau og Excel. | [Logbog – Dag 6](logbog/dag-6-tableau-postgres-drizzle.md) |
| **curl** | Kommandolinjeværktøj, der sender **HTTP-requests** til en adresse og viser svaret. | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md), [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **Customer** | Den, der bruger outputtet. Det kan også være nogen inde i virksomheden. | [SIPOC](analyse/sipoc.md) |

---

## D

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Daemon / Docker Engine** | Docker-motoren, der kører i baggrunden og laver containerne. | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md) |
| **Dashboard** | Flere grafer samlet på én side, ofte med filtre. | [Tableau](teknik/tableau.md) |
| **Data object** | Et ark med knækket hjørne: et dokument eller en ting, der bliver lavet, fx den gule etiket. | [BPMN-tjekliste](analyse/bpmn-tjekliste.md) |
| **Database** | Et program, der er bygget til at gemme data sikkert og finde dem hurtigt. | [Logbog – Dag 3](logbog/dag-3-mysql-i-docker.md) |
| **Dataflow** | Vejen data tager fra kilden, gennem systemet, til den, der bruger dem. | [Dataflow](data/dataflow.md) |
| **Datakilde** | Det, Tableau henter data fra, fx en CSV-fil eller en database. | [Tableau](teknik/tableau.md) |
| **Datatyper** | `INT` = heltal, `DECIMAL(8,2)` = tal med 2 decimaler (priser), `VARCHAR(100)` = tekst på højst 100 tegn. | [Logbog – Dag 3](logbog/dag-3-mysql-i-docker.md) |
| **`db:push`** | Drizzle sammenligner skemaet med databasen og laver de tabeller, der mangler. | [Logbog – Dag 6](logbog/dag-6-tableau-postgres-drizzle.md) |
| **Decision (beslutning)** | Et valg, der former systemet og er dyrt at lave om, fx "alle data styres centralt". | [Arkitektur](teknik/arkitektur.md) |
| **Deskriptiv / diagnostisk analyse** | "Hvad er status?" / "Hvorfor?" | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md) |
| **DevOps** | Tæt samarbejde mellem udvikling og drift, så systemer kan sættes i drift hurtigt og sikkert. | [Logbog – Dag 5](logbog/dag-5-5-whys-og-interviewguide.md) |
| **Diagnostisk analyse** | Analyse, der svarer på "hvorfor?" og ikke kun "hvad?". | [Logbog – Dag 6](logbog/dag-6-tableau-postgres-drizzle.md) |
| **Dimension (Tableau)** | En kolonne, man grupperer efter, fx kategori eller butik. Vises med blåt. | [Logbog – Dag 6](logbog/dag-6-tableau-postgres-drizzle.md), [Tableau](teknik/tableau.md) |
| **Discount-model** | Lave priser, et begrænset sortiment og enkel drift. Lav avance pr. vare, men stort salg. | [Business Model Canvas](analyse/bmc.md) |
| **DNS** | Internettets telefonbog: navn → IP-adresse. | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md) |
| **`docker compose`** | Starter containere ud fra en fil (`docker-compose.yml`) i stedet for en lang kommando. | [Logbog – Dag 6](logbog/dag-6-tableau-postgres-drizzle.md) |
| **Docker Compose** | Starter en eller flere containere ud fra filen `docker-compose.yml`. | [Kommandoer](teknik/kommandoer.md) |
| **`docker exec -it`** | Kør en kommando **inde i** en container, der allerede kører. | [Logbog – Dag 3](logbog/dag-3-mysql-i-docker.md) |
| **Docker Hub** | "App-store" på internettet, hvor man henter images. | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md) |
| **Dokumentdatabase** | Data som JSON-dokumenter uden fast skema. Fx MongoDB. | [Databasevalg og API](data/databasevalg-og-api.md) |
| **Domænemodel** | En tegning af de begreber, forretningen taler om. Analyse. | [Logbog – Dag 5](logbog/dag-5-5-whys-og-interviewguide.md) |
| **Drizzle (ORM)** | Et værktøj, hvor databasens tabeller skrives i TypeScript. ORM = Object-Relational Mapping. | [Logbog – Dag 6](logbog/dag-6-tableau-postgres-drizzle.md) |

---

## E

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **EAN** | Stregkoden på en vare: 8 eller 13 cifre. | [Datakilde](data/datakilde-salling-api.md) |
| **Endpoint** | Den adresse i API'et, man spørger på, fx `/v1/food-waste/`. | [Datakilde](data/datakilde-salling-api.md) |
| **Endpoint / query-parameter** | Adressen i API'et / filteret efter `?`, fx `?zip=2450`. | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md) |
| **Entitet** | En "ting", vi gemmer data om, fx en butik. Bliver til en tabel. | [Datamodel](data/datamodel.md) |
| **`.env`** | En fil med hemmeligheder, fx API-nøglen. Den holdes ude af Git. | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md), [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **Ephemeral (flygtig)** | Containere er midlertidige og kan slettes og laves igen når som helst. | [Logbog – Dag 3](logbog/dag-3-mysql-i-docker.md) |
| **ER-diagram** | En tegning af entiteterne og forbindelserne mellem dem. | [Datamodel](data/datamodel.md) |
| **ETL** | Extract, Transform, Load: hent data, lav dem om, og læg dem i en database. Her: `hent.sh` (E), view og SQL (T), `seed` (L). | [Dataflow](data/dataflow.md) |
| **Event (hændelse)** | En cirkel. *Start* og *end* viser, hvor processen begynder og slutter. Et ur betyder *timer*, en kuvert betyder *message* (besked). | [AS-IS analyse](analyse/as-is-analyse.md), [BPMN-tjekliste](analyse/bpmn-tjekliste.md) |
| **Exclusive gateway (XOR)** | En beslutning, hvor **kun én** vej vælges. | [Logbog – Dag 4](logbog/dag-4-bpmn-as-is-og-hent-sh.md) |
| **Execution policy** | En regel i PowerShell om, hvilke scripts der må køre. | [Fejlfinding](teknik/fejlfinding.md) |

---

## F

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Fakta / vurdering** | *Fakta* har en kilde. *Vurdering* er vores egen konklusion ud fra fakta. | [SWOT og TOWS](analyse/swot-tows.md) |
| **Fase** | Et afsnit af rejsen med et eget delmål, fx "find varerne". | [Brugerrejse](analyse/brugerrejse.md) |
| **FIFO** | *First In, First Out*: de ældste varer skal stå forrest og sælges først. | [AS-IS analyse](analyse/as-is-analyse.md), [Interview med souschef](empiri/interview-souschef-2026-11-17.md), [Logbog – Dag 5](logbog/dag-5-5-whys-og-interviewguide.md) |
| **Filter** | En regel for, hvilke rækker der er med, fx kun én butik. | [Tableau](teknik/tableau.md) |
| **Flag** | En indstilling til en kommando. **Kort:** én bindestreg + ét bogstav (`-i`). **Langt:** to bindestreger + et ord (`--rm`). Korte flag kan slås sammen: `-it` = `-i -t`. | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md) |
| **Fremmednøgle (FK)** | En kolonne, der peger på en række i en anden tabel. Databasen afviser en måling for en butik, der ikke findes. | [Datamodel](data/datamodel.md), [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **Følelseskurve** | En kurve, der viser, hvordan brugeren har det i hver fase, fra −2 (meget dårligt) til +2 (meget godt). | [Brugerrejse](analyse/brugerrejse.md) |

---

## G

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Gain / mulighed** | En forbedring, der fjerner en pain eller gør fasen lettere. | [Brugerrejse](analyse/brugerrejse.md) |
| **Gateway** | En rude ◇, hvor flowet deler sig. *Exclusive*: kun én vej vælges. *Parallel* (+): alle veje på én gang. | [AS-IS analyse](analyse/as-is-analyse.md), [BPMN-tjekliste](analyse/bpmn-tjekliste.md) |
| **Gennemsnit** | Summen delt med antallet. | [Målinger og fund](data/maalinger-og-fund.md) |
| **Git** | Program, der gemmer versioner af mit projekt, en "fortryd-knap med historik". | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md), [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **Git Bash** | En terminal til Windows, der forstår Linux-kommandoer. Bruges til `hent.sh` og Git. | [Kommandoer](teknik/kommandoer.md) |
| **`.gitattributes`** | Fil, der fortæller Git, hvordan bestemte filer skal behandles, fx at `.sh` altid får LF. | [Logbog – Dag 4](logbog/dag-4-bpmn-as-is-og-hent-sh.md), [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **GitHub / remote / origin** | En kopi af repoet i skyen. `origin` er navnet på den. | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md) |
| **`.gitignore`** | Liste over filer, Git aldrig må gemme eller sende til GitHub. | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md), [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **`GROUP BY`** | SQL, der laver én række pr. gruppe, fx pr. kategori. | [Logbog – Dag 6](logbog/dag-6-tableau-postgres-drizzle.md) |

---

## H

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Hash** | Commit'ets unikke id, fx `309bf3c`. | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md) |
| **HEAD** | "Her står jeg nu", altså det nyeste commit. | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md) |
| **Header** | Ekstra oplysninger, der sendes med forespørgslen. Nøglen sendes i headeren `Authorization`. | [Datakilde](data/datakilde-salling-api.md), [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md) |
| **HMAC** | En signatur lavet med en hemmelig nøgle. Ændres ét tegn i tokenet, passer signaturen ikke længere | [Databasevalg og API](data/databasevalg-og-api.md) |
| **HTTP-request / response** | Spørgsmål fra klienten / svar fra serveren. | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md) |
| **HTTP-statuskode** | API'ets svar på, om det gik godt. `200` = OK, `401` = forkert nøgle. | [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **Hypotese** | En forklaring, vi tror på, men som ikke er bevist endnu. | [Problemer og rodårsager](analyse/problemer-og-rodaarsager.md), [Interview med souschef](empiri/interview-souschef-2026-11-17.md) |

---

## I

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Idempotent** | Kan køres flere gange med samme resultat. `seed` springer rækker over, der allerede findes. | [Dataflow](data/dataflow.md) |
| **Image** | **Opskriften** på et program med alt, det skal bruge. Kører ikke selv. | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md) |
| **Indtægtsstrøm** | Det, virksomheden tjener penge på. | [Business Model Canvas](analyse/bmc.md) |
| **Input** | Det, der skal til for at starte processen: ting, data og værktøjer. | [SIPOC](analyse/sipoc.md) |
| **Inspektion bagefter** | At finde fejl, efter de er sket. Fx datotjekket. | [Logbog – Dag 5](logbog/dag-5-5-whys-og-interviewguide.md) |
| **Intern / ekstern** | Styrker og svagheder er inde i virksomheden. Muligheder og trusler kommer udefra. | [SWOT og TOWS](analyse/swot-tows.md) |
| **Interview** | En samtale med åbne spørgsmål, hvor den anden forklarer med egne ord. | [Interview med souschef](empiri/interview-souschef-2026-11-17.md), [Logbog – Dag 5](logbog/dag-5-5-whys-og-interviewguide.md) |
| **Interviewguide** | En plan for interviewet: hvad man siger, hvilke spørgsmål man stiller, og i hvilken rækkefølge. | [Interviewguide](empiri/interviewguide.md) |

---

## J

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **`JOIN`** | SQL, der kobler to tabeller via en fælles kolonne, her stregkoden. | [Logbog – Dag 6](logbog/dag-6-tableau-postgres-drizzle.md) |
| **jq** | Værktøj, der filtrerer JSON i terminalen. | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md) |
| **JSON** | Dataformatet API'er taler: `{ "navn": værdi }`, lister i `[ ]`, objekter inde i objekter (**nested**). | [Datakilde](data/datakilde-salling-api.md), [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md), [Teknisk opsætning](teknik/teknisk-opsaetning.md) |

---

## K

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Kanal** | Hvordan virksomheden når kunderne, fx reklame, app og butik. | [Business Model Canvas](analyse/bmc.md) |
| **Kardinalitet** | Hvor mange der hører sammen, fx "én butik har mange målinger". | [Datamodel](data/datamodel.md) |
| **Kassation** | At en vare bliver smidt ud. | [Problemer og rodårsager](analyse/problemer-og-rodaarsager.md) |
| **Klassediagram** | En tegning af klasserne i koden. Design. | [Logbog – Dag 5](logbog/dag-5-5-whys-og-interviewguide.md) |
| **Kommando** | En instruks til computeren, fx `ls` = "vis filerne". | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md) |
| **Kunderelation** | Den slags forhold, virksomheden har til kunderne, fx selvbetjening. | [Business Model Canvas](analyse/bmc.md) |
| **Kundesegment** | En gruppe kunder med de samme behov. | [Business Model Canvas](analyse/bmc.md) |
| **Kvalitet ved kilden** | At undgå fejl, der hvor de opstår. Lean-idealet. | [Logbog – Dag 5](logbog/dag-5-5-whys-og-interviewguide.md) |
| **Kvalitetsattribut** | En egenskab, systemet skal have, fx sikkerhed, ydeevne eller pålidelighed. | [Arkitektur](teknik/arkitektur.md) |

---

## L

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Lag (layer)** | Et image består af flere lag oven på hinanden. Fælles lag hentes kun én gang. | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md) |
| **Lane** | En række inde i en pool, fx én rolle eller ét hold. | [AS-IS analyse](analyse/as-is-analyse.md), [BPMN-tjekliste](analyse/bpmn-tjekliste.md) |
| **Lean-spild** | Aktiviteter, der ikke skaber værdi for kunden, fx søgning, ventetid, fejl og kassation. | [Problemer og rodårsager](analyse/problemer-og-rodaarsager.md) |
| **Least privilege** | Giv kun de rettigheder, der er nødvendige. | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md) |
| **Ledende spørgsmål** | Et spørgsmål, der lægger svaret i munden på den anden, fx "Det tager vel lang tid, ikke?" Undgås. | [Interviewguide](empiri/interviewguide.md) |
| **LF / CRLF** | Linjeskift på Linux (`\n`) / Windows (`\r\n`). Advarslen er ufarlig, men CRLF kan få scripts til at fejle i Linux-containere. | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md), [Logbog – Dag 4](logbog/dag-4-bpmn-as-is-og-hent-sh.md), [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **Linux** | Styresystem (som Windows), der kører på næsten alle servere. **Ubuntu** er en udgave af Linux. | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md) |
| **Locale** | Hvilket talformat et program bruger. Dansk bruger komma som decimaltegn, amerikansk punktum. | [Logbog – Dag 6](logbog/dag-6-tableau-postgres-drizzle.md), [Tableau](teknik/tableau.md) |
| **Log** | En fil, hvor programmet skriver, hvad det har gjort. Her `hent.log`. | [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **Løsning i forklædning** | En falsk rodårsag, der i virkeligheden beskriver det, man gerne vil bygge, fx "vi mangler et system". | [Logbog – Dag 5](logbog/dag-5-5-whys-og-interviewguide.md) |
| **Løsningsmodel** | En beskrivelse af, hvordan en løsning skal virke: trin, ansvar, hvor tit og hvad der sker ved fejl. | [Dataflow](data/dataflow.md) |

---

## M

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Median** | Den midterste værdi, når alle værdier står i rækkefølge. Påvirkes mindre af meget store eller små værdier. | [Målinger og fund](data/maalinger-og-fund.md) |
| **Message flow** | Stiplet pil: en besked **mellem** to pools. | [BPMN-tjekliste](analyse/bpmn-tjekliste.md), [Logbog – Dag 4](logbog/dag-4-bpmn-as-is-og-hent-sh.md) |
| **Migration / push** | At sende skemaet fra koden ud i databasen. `drizzle-kit push` gør det direkte. | [Datamodel](data/datamodel.md) |
| **Miljøvariabel** | En værdi, terminalen husker, så længe vinduet er åbent, fx `SALLING_TOKEN`. | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md) |
| **MyStore** | Appen på PDA'en (håndscanneren), som bruges til nedmærkning og nedskrivning. | [AS-IS analyse](analyse/as-is-analyse.md) |
| **Mål (measure)** | En kolonne med tal, man regner på, fx rabat. Vises med grønt. | [Tableau](teknik/tableau.md) |
| **Mål / measure (Tableau)** | Et tal, man regner med, fx rabat og pris. Grøn i Tableau. | [Logbog – Dag 6](logbog/dag-6-tableau-postgres-drizzle.md) |
| **Måling** | Én kørsel af `hent.sh`: et øjebliksbillede af alle nedsatte varer i de tre butikker. | [Målinger og fund](data/maalinger-og-fund.md) |

---

## N

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Nedmærkning** | At sætte prisen ned på en vare med kort dato (gul etiket). | [AS-IS analyse](analyse/as-is-analyse.md) |
| **Nedskrivning** | At registrere en vare som spild i systemet, før den smides ud. | [AS-IS analyse](analyse/as-is-analyse.md) |
| **Next.js** | Et framework til webapps med React. Siden bygges på serveren, så databasen aldrig er synlig i browseren. | [Dashboard](teknik/dashboard.md) |
| **NNVA (Necessary Non-Value Added)** | *Necessary non-value adding*: nødvendigt, men skaber ikke værdi. | [AS-IS analyse](analyse/as-is-analyse.md), [SIPOC](analyse/sipoc.md) |
| **Normalisering** | At dele data op i flere tabeller, så den samme oplysning kun står ét sted. | [Datamodel](data/datamodel.md), [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **npm-script** | En genvej i `package.json`, fx `npm run seed`. | [Kommandoer](teknik/kommandoer.md) |
| **NVA (Non-Value Added)** | *Non-value adding*: spild, som bør fjernes. | [AS-IS analyse](analyse/as-is-analyse.md), [SIPOC](analyse/sipoc.md) |
| **Nøgleaktivitet** | Det vigtigste, virksomheden skal *gøre* for at levere værdien. | [Business Model Canvas](analyse/bmc.md) |
| **Nøglepartner** | Andre virksomheder, forretningen er afhængig af, fx leverandører. | [Business Model Canvas](analyse/bmc.md) |
| **Nøgleressource** | Det vigtigste, virksomheden skal *have*, fx butikker, medarbejdere og systemer. | [Business Model Canvas](analyse/bmc.md) |

---

## O

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Omarbejde** | Lean-spild: man gør det samme arbejde igen, fx sætter en vare ned to gange. | [Logbog – Dag 4](logbog/dag-4-bpmn-as-is-og-hent-sh.md) |
| **Omkostningsstruktur** | De største udgifter. | [Business Model Canvas](analyse/bmc.md) |
| **OpenAPI** | En standard til at beskrive et REST-API i en fil: adresser, parametre, svar og fejl. | [Databasevalg og API](data/databasevalg-og-api.md) |
| **ORM** | Et værktøj, der lader koden arbejde med databasen som objekter. Drizzle er en ORM. | [Datamodel](data/datamodel.md) |
| **Output** | Det, der kommer ud af processen. | [SIPOC](analyse/sipoc.md) |
| **Overlevering** | At den ene vagt giver den næste besked om, hvad der er gjort. | [TO-BE](analyse/to-be-analyse.md) |

---

## P

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Pain** | Noget, der er besværligt, tager tid eller går galt for brugeren. | [Brugerrejse](analyse/brugerrejse.md) |
| **Pakkehåndtering** | Program, der installerer andre programmer: `apt` (Ubuntu), `winget` (Windows). | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md) |
| **PATH** | Listen over mapper, hvor terminalen leder efter programmer. En terminal læser den kun, når den starter. | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md) |
| **PDA** | Den håndholdte scanner, som medarbejderne bruger til priser og registrering. | [Interview med souschef](empiri/interview-souschef-2026-11-17.md) |
| **Persistens** | At data bliver ved med at eksistere. | [Logbog – Dag 3](logbog/dag-3-mysql-i-docker.md) |
| **Persona** | En beskrivelse af en typisk bruger. Her bruger vi roller i stedet for navne. | [Brugerrejse](analyse/brugerrejse.md) |
| **PID** | Process ID: nummeret på et program, der kører. | [Fejlfinding](teknik/fejlfinding.md) |
| **Planlagt opgave** | Et program, Windows starter af sig selv på faste tidspunkter (Opgavestyring). | [Dataflow](data/dataflow.md) |
| **Pool** | En aktør, fx butikken, kunden eller Salling Groups systemer. | [AS-IS analyse](analyse/as-is-analyse.md), [BPMN-tjekliste](analyse/bpmn-tjekliste.md) |
| **Pool / lane** | Pool = en aktør (butik, kunde, Salling). Lane = en rolle inde i aktøren (souschef, morgenhold, aftenhold). | [Logbog – Dag 4](logbog/dag-4-bpmn-as-is-og-hent-sh.md) |
| **Port** | Et nummer, et program lytter på, fx 5434. To programmer kan ikke lytte på den samme port. | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md), [Logbog – Dag 6](logbog/dag-6-tableau-postgres-drizzle.md), [Fejlfinding](teknik/fejlfinding.md) |
| **Port-mapping `-p 3307:3306`** | **Venstre** = døren på **min computer**, **højre** = døren **inde i containeren**. | [Logbog – Dag 3](logbog/dag-3-mysql-i-docker.md) |
| **PostgreSQL (Postgres)** | En relationel database, ligesom MySQL. Gruppen bruger den til Natklubben. | [Logbog – Dag 6](logbog/dag-6-tableau-postgres-drizzle.md) |
| **PowerShell** | Windows' egen terminal. Bruges til `docker exec -it` og `npm.cmd`. | [Kommandoer](teknik/kommandoer.md) |
| **Primary key** | En kolonne, der gør hver række unik (her `id`). | [Logbog – Dag 3](logbog/dag-3-mysql-i-docker.md) |
| **Primær problemstilling** | Det ene problem, som rejsen især skal belyse. | [Brugerrejse](analyse/brugerrejse.md) |
| **Primærnøgle (PK)** | Den kolonne, der gør hver række unik, fx `store_id`. | [Datamodel](data/datamodel.md), [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **Problem (P)** | Noget, der går galt eller tager unødig tid i processen, fx at alle varer skal tjekkes. Markeres med ⚡ i diagrammet. | [Problemer og rodårsager](analyse/problemer-og-rodaarsager.md) |
| **Problemformulering** | Det spørgsmål, projektet vil besvare. | [Præsentation](praesentation/slides-moede-netto-2026-11-20.md) |
| **`product.ean` / `offer.ean`** | To stregkoder: varens egen og den gule etikets. De er forskellige. | [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **Projektmappe** | Den mappe på computeren, hvor alt til projektet ligger. | [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **Prototype** | En første, fungerende udgave af en løsning, der viser, hvad der er muligt. | [Præsentation](praesentation/slides-moede-netto-2026-11-20.md) |
| **Push** | At sende sine commits op til GitHub. | [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **Push / pull** | Send mine commits op / hent andres ned. | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md) |

---

## R

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **RACI** | Hvem er **R**esponsible (udfører), **A**ccountable (har ansvaret), **C**onsulted (spørges) og **I**nformed (orienteres)? | [Interview med souschef](empiri/interview-souschef-2026-11-17.md), [Interviewguide](empiri/interviewguide.md), [Logbog – Dag 4](logbog/dag-4-bpmn-as-is-og-hent-sh.md) |
| **React** | Et JavaScript-bibliotek til at bygge brugerflader af komponenter. | [Dashboard](teknik/dashboard.md) |
| **Recharts** | Et React-bibliotek til grafer (linje, søjle osv.). | [Dashboard](teknik/dashboard.md) |
| **Relationel database (MySQL)** | Data i tabeller med faste kolonner og forbindelser (fremmednøgler). Spørges med SQL. Fx PostgreSQL og MySQL. | [Databasevalg og API](data/databasevalg-og-api.md), [Logbog – Dag 3](logbog/dag-3-mysql-i-docker.md) |
| **Repository (repo)** | En projektmappe, som Git holder øje med. Historikken ligger i den skjulte mappe `.git`. | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md) |
| **Request** | Én forespørgsel fra en klient til en server og svaret tilbage. | [Arkitektur](teknik/arkitektur.md) |
| **REST-endpoint** | En adresse, der giver data som JSON, her `GET /api/oversigt?butik=…&kategori=…&fra=…&til=…`. | [Dashboard](teknik/dashboard.md) |
| **Retail media** | At en butikskæde sælger reklameplads i sine butikker og apps til leverandørerne. | [Business Model Canvas](analyse/bmc.md) |
| **Rettigheder `rwx`** | **r**ead (læse), **w**rite (ændre), e**x**ecute (køre). Gælder for **ejer**, **gruppe** og **alle andre**. | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md) |
| **Rodårsag (RC)** | Den egentlige årsag bag et eller flere problemer. RC står for *root cause*. Fjernes rodårsagen, forsvinder problemet. | [Problemer og rodårsager](analyse/problemer-og-rodaarsager.md), [Interview med souschef](empiri/interview-souschef-2026-11-17.md), [Logbog – Dag 5](logbog/dag-5-5-whys-og-interviewguide.md) |
| **root** | Administratoren på Linux. Prompten slutter med `#` (almindelig bruger: `$`). | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md) |
| **Række** | Én nedsat vare i én butik ved én måling. Den samme vare kan tælle med i flere målinger. | [Målinger og fund](data/maalinger-og-fund.md) |
| **Rådata** | Data præcis som de kom fra kilden, uden ændringer. | [Dataflow](data/dataflow.md) |

---

## S

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Samtykke** | Den interviewede siger ja til, at svarene må bruges, og på hvilken måde. | [Interviewguide](empiri/interviewguide.md) |
| **Scope** | Hvad en nøgle **må** (hvilke endpoints). | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md) |
| **Script** | En fil med kommandoer, der køres på én gang, fx `./hent.sh`. | [Logbog – Dag 4](logbog/dag-4-bpmn-as-is-og-hent-sh.md), [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **scrypt-hash** | En langsom envejsberegning af adgangskoden med et tilfældigt salt. Databasen gemmer kun hashen, så adgangskoden ikke kan læses, selvom databasen bliver stjålet | [Databasevalg og API](data/databasevalg-og-api.md) |
| **Seed** | At fylde en database med startdata. Her: alle målinger fra `data/`. | [Logbog – Dag 6](logbog/dag-6-tableau-postgres-drizzle.md) |
| **Sequence flow** | Fuld pil: rækkefølgen **inde i** en pool. | [BPMN-tjekliste](analyse/bpmn-tjekliste.md), [Logbog – Dag 4](logbog/dag-4-bpmn-as-is-og-hent-sh.md) |
| **Server component** | En del af siden, der kører på serveren og må tale med databasen. | [Dashboard](teknik/dashboard.md) |
| **Service task** | En opgave, som et system laver af sig selv, uden et menneske. Tandhjul i BPMN. | [TO-BE](analyse/to-be-analyse.md) |
| **Shell** | Programmet i terminalen, der forstår kommandoerne. **PowerShell** = Windows. **Bash** (Git Bash) = Linux-stil. | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md) |
| **SIPOC** | Suppliers, Inputs, Process, Outputs, Customers. Et overblik over en proces fra start til slut. | [SIPOC](analyse/sipoc.md) |
| **Skema** | Beskrivelsen af tabellerne og deres kolonner. | [Logbog – Dag 6](logbog/dag-6-tableau-postgres-drizzle.md) |
| **Slide** | Én side i en præsentation. | [Præsentation](praesentation/slides-moede-netto-2026-11-20.md) |
| **SO-strategi** | Brug en styrke til at udnytte en mulighed. | [SWOT og TOWS](analyse/swot-tows.md) |
| **Source of truth** | Det sted, hvor de rigtige data findes, hvis kopierne er uenige. | [Databasevalg og API](data/databasevalg-og-api.md) |
| **SQL** | Sproget, man taler med relationelle databaser på. | [Logbog – Dag 3](logbog/dag-3-mysql-i-docker.md) |
| **ST-strategi** | Brug en styrke til at modvirke en trussel. | [SWOT og TOWS](analyse/swot-tows.md) |
| **Staged** | En fil, der er lagt klar med `git add`, men endnu ikke committet. | [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **Staging (`git add`)** | "Klar-bunken": de ændringer, der skal med i næste commit. | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md) |
| **Statuskode** | **2xx** = gik godt (200 OK). **4xx** = **klienten** gjorde noget forkert (401 = forkert/manglende nøgle, 403 = ingen adgang, 404 = findes ikke, 429 = for mange requests). **5xx** = **serveren** fejlede. `000` = ingen forbindelse overhovedet. | [Datakilde](data/datakilde-salling-api.md), [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md) |
| **Stikprøve** | Et lille udsnit. Det kan vise et mønster, men ikke bevise det. | [Målinger og fund](data/maalinger-og-fund.md) |
| **Superbruger** | En databasebruger, der må alt, også slette tabeller. | [Arkitektur](teknik/arkitektur.md) |
| **Supplier** | Den, der leverer det, processen skal bruge. | [SIPOC](analyse/sipoc.md) |
| **Swagger UI** | En webside, der viser en OpenAPI-fil og lader én afprøve API'et. | [Databasevalg og API](data/databasevalg-og-api.md) |
| **SWOT** | En analyse med fire felter: Strengths (styrker), Weaknesses (svagheder), Opportunities (muligheder) og Threats (trusler). | [SWOT og TOWS](analyse/swot-tows.md) |
| **Symptom** | Det, man ser, fx "varen bliver smidt ud". Ikke den egentlige årsag. | [Logbog – Dag 5](logbog/dag-5-5-whys-og-interviewguide.md), [Fejlfinding](teknik/fejlfinding.md) |

---

## T

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Tabel / kolonne / række** | Arket / overskrifterne / linjerne. | [Logbog – Dag 3](logbog/dag-3-mysql-i-docker.md) |
| **Tableau** | Et program til at lave grafer og dashboards ud fra data. | [Tableau](teknik/tableau.md) |
| **Talernoter** | Noter til den, der præsenterer. De vises ikke for publikum. | [Præsentation](praesentation/slides-moede-netto-2026-11-20.md) |
| **Task (opgave)** | Én opgave, tegnet som en afrundet kasse. *User task* laves i et system, *manual task* laves med hænderne. | [AS-IS analyse](analyse/as-is-analyse.md), [BPMN-tjekliste](analyse/bpmn-tjekliste.md) |
| **Tegnkodning / utf8mb4** | Hvordan tegn som æ, ø, å gemmes. `utf8mb4` er MySQL's fulde UTF-8. | [Logbog – Dag 3](logbog/dag-3-mysql-i-docker.md) |
| **Terminal** | Et vindue, hvor man styrer computeren ved at skrive kommandoer i stedet for at klikke. | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md), [Kommandoer](teknik/kommandoer.md) |
| **Testkørsel (dublet)** | En måling, der blev kørt flere gange lige efter hinanden for at teste scriptet. Svaret er det samme, så den tæller ikke med i analysen. | [Målinger og fund](data/maalinger-og-fund.md) |
| **Text annotation** | En note i diagrammet. Bruges her til problemerne ⚡ og RACI. | [BPMN-tjekliste](analyse/bpmn-tjekliste.md) |
| **Tidsseriedatabase** | Lavet til målinger over tid. Fx TimescaleDB, en udvidelse til PostgreSQL. | [Databasevalg og API](data/databasevalg-og-api.md) |
| **Tidsstempel** | Dato og klokkeslæt i filnavnet, så hver måling får sin egen fil. | [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **Timer-start** | En proces, der starter på et fast tidspunkt, fx hvert 15. minut eller kl. 14. | [TO-BE](analyse/to-be-analyse.md) |
| **TLS-handshake** | Klient og server bliver enige om en **krypteret** forbindelse, før der sendes data. | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md) |
| **TO-BE** | Den fremtidige proces: sådan skal det foregå, når forbedringerne er lavet. | [AS-IS analyse](analyse/as-is-analyse.md), [TO-BE](analyse/to-be-analyse.md) |
| **Token** | En signeret tekst, som serveren giver ved login, og som klienten sender med hvert kald i stedet for adgangskoden | [Databasevalg og API](data/databasevalg-og-api.md) |
| **Touchpoint** | Et sted, hvor brugeren møder processen: et menneske, et værktøj, et system eller en fysisk ting, fx PDA'en eller hylden. | [Brugerrejse](analyse/brugerrejse.md) |
| **TOWS** | Bruger SWOT til at lave strategier ved at kombinere felterne: SO, ST, WO og WT. | [SWOT og TOWS](analyse/swot-tows.md) |
| **TTY** | En "rigtig" terminal, man kan skrive i. `-it` i `docker exec` kræver en. | [Fejlfinding](teknik/fejlfinding.md) |
| **.twbx** | En Tableau-fil, hvor data er pakket med. | [Tableau](teknik/tableau.md) |

---

## U

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Undtagelse** | Det, der sker, når noget går anderledes end normalt, fx at datoen allerede er udløbet. | [Interviewguide](empiri/interviewguide.md) |
| **UNIQUE** | Samme kombination må kun findes én gang. Forhindrer dubletter, hvis en fil indlæses to gange. | [Datamodel](data/datamodel.md), [Teknisk opsætning](teknik/teknisk-opsaetning.md) |
| **UTC** | Verdenstid. Dansk tid er UTC + 1 time om vinteren og UTC + 2 timer om sommeren. | [Datakilde](data/datakilde-salling-api.md) |
| **UTF-8 / UTF-16** | Måder at gemme tekst på. Git og kode vil have **UTF-8**. PowerShells `echo >` laver UTF-16, og så ser Git filen som **binær** (`Bin`). | [Logbog – Dag 2](logbog/dag-2-git-og-netto-data.md) |

---

## V

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **VA (Value Added)** | *Value adding*: værdiskabende. Kunden ville betale for det. | [AS-IS analyse](analyse/as-is-analyse.md), [SIPOC](analyse/sipoc.md) |
| **VA / NNVA / NVA** | Værdiskabende / nødvendigt men ikke værdiskabende / spild. | [Logbog – Dag 4](logbog/dag-4-bpmn-as-is-og-hent-sh.md) |
| **VA, NNVA, NVA** | Lean-mærker: *value adding* (værdiskabende), *necessary non-value adding* (nødvendig, men ikke værdiskabende) og *non-value adding* (spild). | [BPMN-tjekliste](analyse/bpmn-tjekliste.md) |
| **Validering** | At få en forklaring bekræftet af en anden kilde, fx et interview, en observation eller data. | [Problemer og rodårsager](analyse/problemer-og-rodaarsager.md) |
| **View** | En gemt SQL-forespørgsel, der kan bruges som en tabel. Dashboardet bruger `tableau_dashboard`. | [Dataflow](data/dataflow.md), [Dashboard](teknik/dashboard.md) |
| **Volume** | Den mappe, hvor Docker gemmer en containers data, så de ikke forsvinder, når containeren stoppes. | [Logbog – Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md), [Kommandoer](teknik/kommandoer.md) |
| **Volume `-v netto-data:/var/lib/mysql`** | Et navngivet lager **uden for** containeren. MySQL gemmer sine filer i `/var/lib/mysql`, så de lander i volumet. | [Logbog – Dag 3](logbog/dag-3-mysql-i-docker.md) |
| **Værdiforslag** | Hvorfor kunderne vælger virksomheden: det behov, den dækker, eller det problem, den løser. | [Business Model Canvas](analyse/bmc.md) |

---

## W

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Waste** | Spild i en proces, fx søgning, ventetid og kassation. | [SIPOC](analyse/sipoc.md) |
| **WO-strategi** | Udnyt en mulighed til at rette en svaghed. | [SWOT og TOWS](analyse/swot-tows.md) |
| **Worksheet** | Én graf. | [Tableau](teknik/tableau.md) |
| **WT-strategi** | Mindsk en svaghed, så en trussel ikke rammer så hårdt. | [SWOT og TOWS](analyse/swot-tows.md) |

---

## Ø

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Øjebliksbillede** | Data, der kun viser, hvordan det ser ud i det øjeblik, man spørger (på engelsk *snapshot*). | [Datakilde](data/datakilde-salling-api.md) |

---

## Å

| Begreb | Forklaring | Bruges i |
|---|---|---|
| **Åbent spørgsmål** | Et spørgsmål, man ikke kan svare ja eller nej til, fx "Hvad sker der så?" | [Interviewguide](empiri/interviewguide.md), [Logbog – Dag 5](logbog/dag-5-5-whys-og-interviewguide.md) |
