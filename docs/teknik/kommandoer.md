# Kommandoer

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> De kommandoer, der bruges i hverdagen: hente data, lave CSV, starte og stoppe databaserne, se data og gemme i Git. Alle kommandoer køres fra projektmappen `Netto-Madspild/`, medmindre andet står. Opstår der fejl, så se [Fejlfinding](fejlfinding.md).

| Begreb | Forklaring |
|---|---|
| **Terminal** | Et vindue, hvor man skriver kommandoer til computeren. |
| **Git Bash** | En terminal til Windows, der forstår Linux-kommandoer. Bruges til `hent.sh` og Git. |
| **PowerShell** | Windows' egen terminal. Bruges til `docker exec -it` og `npm.cmd`. |
| **Container** | Et lille, lukket "rum", hvor et program kører, fx en database. |
| **Volume** | Den mappe, hvor Docker gemmer en containers data, så de ikke forsvinder, når containeren stoppes. |
| **Docker Compose** | Starter en eller flere containere ud fra filen `docker-compose.yml`. |
| **npm-script** | En genvej i `package.json`, fx `npm run seed`. |

---

## Hver dag

| Hvad | Kommando | Terminal |
|---|---|---|
| Hent en måling og opdatér databasen | `./opdater.sh` | Git Bash |
| Kun hent en måling (uden database) | `./hent.sh` | Git Bash |
| Se de seneste automatiske kørsler | `tail -5 opdater.log` | Git Bash |
| Se de seneste kørsler | `tail -5 hent.log` | Git Bash |
| Lav CSV til Tableau | `python scripts/lav_csv.py` | Git Bash eller PowerShell |

`hent.sh` gemmer målingen i `data/ÅÅÅÅ-MM-DD/TTMM.json` og skriver én linje i `hent.log`. Går noget galt, gemmes svaret i `data/fejl/`, og linjen i loggen starter med `FEJL`. Kører man to gange i samme minut, får den nye fil sekunder på navnet. Intet bliver overskrevet.

`opdater.sh` køres også automatisk hver time fra kl. 7 til 22 af opgaven "Madspilds-radaren opdater" i Windows Opgavestyring, se [Tableau](tableau.md#live-forbindelse-til-postgresql-opdaterer-selv).

`lav_csv.py` skriver `export/maalinger.csv` og slutter med fx `Færdig: 1032 rækker fra 17 målinger`.

---

## PostgreSQL med Drizzle

Kør kommandoerne i mappen `postgres-drizzle/`. I PowerShell skrives `npm.cmd` i stedet for `npm`.

| Hvad | Kommando |
|---|---|
| Start databasen | `docker compose up -d` |
| Send skemaet til databasen | `npm run db:push` |
| Indlæs alle målinger fra `data/` | `npm run seed` |
| Se data i browseren | `npm run db:studio` |
| Tjek forbindelsen og se den rigtige fejl | `node test-db.mjs` |
| Stop databasen (data bliver) | `docker compose stop` |

`seed` kan køres igen og igen. Rækker, der allerede findes, springes over.

### SQL i psql

```powershell
docker exec -it netto-postgres psql -U netto -d netto
```

Så er man inde i psql. Skriv SQL, og afslut hver forespørgsel med `;`. Skriv `\q` for at komme ud.

Én forespørgsel direkte, uden at gå ind i psql (virker også i Git Bash, fordi `-it` er fjernet):

```bash
docker exec netto-postgres psql -U netto -d netto -c "SELECT COUNT(*) FROM measurement;"
```

Flere eksempler på SQL står i [Datamodel](../data/datamodel.md#eksempler-på-sql).

---

## MySQL (dag 3)

| Hvad | Kommando |
|---|---|
| Start containeren | `docker start netto-db` |
| Log ind (spørger om adgangskoden) | `docker exec -it netto-db mysql -u root -p netto` |
| Stop containeren | `docker stop netto-db` |

Adgangskoden skrives selv og står ikke i nogen fil i repoet.

---

## Docker

| Hvad | Kommando |
|---|---|
| Se alle containere, også stoppede | `docker ps -a` |
| Se, hvor meget plads Docker bruger | `docker system df` |
| Se alle images | `docker images` |
| Luk Docker helt | Højreklik på Docker-ikonet → *Quit Docker Desktop* |

> [!CAUTION]
> **Kør aldrig** `docker volume prune`, `docker system prune --volumes` eller `docker compose down -v`. De sletter de volumes, hvor databaserne ligger.

---

## Git

Kør Git fra projektmappen, ikke fra en undermappe.

| Hvad | Kommando |
|---|---|
| Se, hvad der er ændret | `git status` |
| Vælg bestemte filer til commit | `git add README.md docs/` |
| Gem et commit | `git commit -m "Kort beskrivelse"` |
| Send til GitHub | `git push` |
| Se de seneste commits | `git log --oneline -10` |

> [!WARNING]
> Brug `git add` med navngivne filer og mapper. Så kommer `.env`, data og andre filer, der ikke skal i Git, aldrig med ved et uheld. Tjek altid `git status` før `git commit`.
