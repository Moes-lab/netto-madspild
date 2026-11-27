# Fejlfinding

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Her står de fejl, vi har mødt i projektet, hvad de skyldtes, og hvordan de blev løst. Find værktøjet, og læs symptomet. De fleste fejl skyldes enten den forkerte terminal, den forkerte mappe eller en port, der allerede er optaget.

| Begreb | Forklaring |
|---|---|
| **Symptom** | Det, man ser, fx en fejlbesked. |
| **Port** | Et nummer, et program lytter på, fx 5434. To programmer kan ikke lytte på den samme port. |
| **PID** | Process ID: nummeret på et program, der kører. |
| **Execution policy** | En regel i PowerShell om, hvilke scripts der må køre. |
| **CRLF og LF** | To slags linjeskift. Windows bruger CRLF, Linux og bash bruger LF. |
| **TTY** | En "rigtig" terminal, man kan skrive i. `-it` i `docker exec` kræver en. |

---

## Git Bash og terminal

| Symptom | Årsag | Løsning |
|---|---|---|
| `$'\r': command not found`, når `hent.sh` køres | Filen har Windows-linjeskift (CRLF) | `.gitattributes` med `*.sh text eol=lf` sørger for LF. Gem filen med LF i VS Code (nederst til højre) |
| `bash: SELECT: command not found` | SQL er skrevet direkte i Git Bash | SQL skal skrives i psql eller i Drizzle Studio, se [Kommandoer](kommandoer.md#sql-i-psql) |
| `the input device is not a TTY` ved `docker exec -it` | Git Bash er ikke en rigtig terminal for Docker | Brug PowerShell, eller fjern `-it` og brug `-c "…"` |
| `cp: cannot stat '.env.example'` | Kommandoen er kørt i den forkerte mappe | Gå til `postgres-drizzle/` først. Kopiér aldrig hen over `.env` i projektmappen: den har API-nøglen |

## PowerShell

| Symptom | Årsag | Løsning |
|---|---|---|
| `npm.ps1 cannot be loaded because running scripts is disabled on this system` | PowerShell må ikke køre `.ps1`-scripts | Skriv `npm.cmd` og `npx.cmd` i stedet. Ret ikke execution policy |

## PostgreSQL og Drizzle

| Symptom | Årsag | Løsning |
|---|---|---|
| `npm run db:push` stopper uden at skrive noget | Drizzle skjuler en forbindelsesfejl | Kør `node test-db.mjs`. Den viser den rigtige fejl |
| `28P01 password authentication failed`, selv om adgangskoden er rigtig | En anden PostgreSQL på computeren lyttede på port 5433 og svarede i stedet. `netstat -ano \| findstr :5433` viste to programmer (PID'er), og containerens log viste ingen loginforsøg | Containeren blev flyttet til port **5434** i `docker-compose.yml`, `.env`, `.env.example` og README. Derefter virkede `db:push` |
| Ændringer i `.env.example` virker ikke | Programmet læser kun `.env` | Ret i `.env`. `.env.example` er kun en skabelon til Git |
| Ingen svar efter at have sat SQL over flere linjer ind i psql | Forespørgslen er ikke afsluttet med `;`, eller indsættelsen gik galt | Skriv den på én linje med `-c "…;"`, eller afslut med `;` |
| Tiderne i psql er 1 time før filnavnene | Drizzle gemmer tider i UTC | Regn om med `AT TIME ZONE`, se [Datamodel](../data/datamodel.md#tidszoner-i-postgresql) |

## Windows Opgavestyring

| Symptom | Årsag | Løsning |
|---|---|---|
| Opgaven står som **Queued** og kører ikke | Standardindstillingen starter ikke opgaver, når computeren kører på batteri | Opgaven er sat til `-AllowStartIfOnBatteries -DontStopIfGoingOnBatteries` |
| Opgaven kører, men `opdater.log` får ingen linje | Docker Desktop kører ikke, eller stien er forkert | Se sidste linje i `opdater.log` og `hent.log`. Kør `Start-ScheduledTask -TaskName "Madspilds-radaren opdater"` og tjek igen |

## Git

| Symptom | Årsag | Løsning |
|---|---|---|
| `git add` og `git commit` fra en undermappe tager kun undermappen med | Stier er i forhold til den mappe, man står i | Gå op i projektmappen med `cd ..`, og kør `git status` først |

## Docker

| Symptom | Årsag | Løsning |
|---|---|---|
| `netto-db` kører stadig efter at have lukket VS Code | Containere kører, til de bliver stoppet | `docker stop netto-db`, og luk Docker Desktop med *Quit Docker Desktop* |
| Docker bruger meget plads | Gamle images fra andre projekter | Se med `docker system df` og `docker images`. Slet kun images, du kender. Kør aldrig prune på volumes |

## Tableau

| Symptom | Årsag | Løsning |
|---|---|---|
| Priser vises som tekst (Abc) | Dansk talformat læser punktum forkert | Text File Properties → Locale: English (United States) |
| Stregkoder vises som tal, fx `5,70043E+12` | Tableau gætter, at EAN er et tal | Skift typen til String |
| Besked om, at offline adgang udløber om få dage | Licensen skal fornyes online | Log ind på Tableau-kontoen igen |

## `hent.sh` og API'et

| Symptom | Årsag | Løsning |
|---|---|---|
| Linjen i `hent.log` starter med `FEJL`, og filen ligger i `data/fejl/` | API'et svarede ikke med status 200 | Se statuskoden i loggen. `401` betyder, at nøglen mangler eller er forkert: tjek `.env` (uden at vise nøglen for andre) |
| Filnavnet har ekstra cifre, fx `173512.json` | Scriptet er kørt to gange i samme minut | Det er meningen: intet bliver overskrevet |

---

## Flere fejl i logbøgerne

De første dages fejl står med forklaring i logbøgerne.

| Hvor | Handler om |
|---|---|
| [Logbog dag 1](../logbog/dag-1-vaerktoejer-og-api-noegle.md#fejl-jeg-lavede-og-lærte-af) | Terminal, rettigheder og API-nøglen |
| [Logbog dag 2](../logbog/dag-2-git-og-netto-data.md#fejl-jeg-lavede-og-lærte-af) | Git, filer gemt i UTF-16 fra PowerShell, stavefejl i curl og paste i Git Bash |
| [Logbog dag 3](../logbog/dag-3-mysql-i-docker.md#ting-jeg-lagde-mærke-til-datakvalitet-og-sikkerhed) | Tegnkodning (`ø` faldt ud) og sikkerhed i MySQL |
| [Logbog dag 6](../logbog/dag-6-tableau-postgres-drizzle.md#fejl-jeg-lærte-af) | Tableau, PostgreSQL og Drizzle |
| [Teknisk opsætning](teknisk-opsaetning.md#fejl-jeg-har-lært-af) | `hent.sh` og datamappen |
