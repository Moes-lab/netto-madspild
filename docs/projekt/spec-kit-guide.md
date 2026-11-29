# Spec Kit: guide til Netto-projektet

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-29 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Spec Kit 1.4.6 er sat op i projektet med Claude-integrationen og PowerShell-scripts. Kommandoerne køres som skills i Claude Code (fx i VS Code). Denne side har en færdig prompt til hvert trin. Koden findes allerede, så vi bruger Spec Kit **baglæns** (brownfield): spec'en beskriver det, der er bygget, og `/speckit-converge` retter spec, plan og kode ind efter hinanden til sidst.

| Begreb | Forklaring |
|---|---|
| **Spec-Driven Development (SDD)** | En måde at udvikle på, hvor spec'en er det vigtigste dokument, og koden laves ud fra den. |
| **Constitution** | Projektets faste regler, som alle senere trin skal overholde. Ligger i `.specify/memory/constitution.md`. |
| **Spec** | Hvad brugerne har brug for og hvorfor. Ingen teknik. `specs/001-.../spec.md`. |
| **Plan** | Hvordan det bygges: teknik, datamodel og API-kontrakter. `plan.md`, `data-model.md`, `contracts/`. |
| **Tasks** | Opgavelisten, der laves ud fra planen. `tasks.md`. |
| **Brownfield** | Når Spec Kit bruges på et projekt, hvor der allerede er kode. |
| **[NEEDS CLARIFICATION]** | Markering, som AI'en sætter, når noget er uklart i stedet for at gætte. |

---

## Før du starter

1. Åbn mappen `Netto-Madspild` i VS Code, og start Claude Code i den mappe.
2. Skriv `/` og tjek, at du kan se `speckit-constitution`, `speckit-specify` osv.
3. Commit før hvert trin, så du kan se, hvad Spec Kit har ændret (`git diff`).
4. Docker skal køre (`docker compose up -d`), hvis du vil køre `npm test` under implement.

> [!WARNING]
> `/speckit-specify` laver mappen `specs/001-.../` og kan også oprette en ny git-branch med samme navn. Sker det, så commit og merge den selv, når du er færdig.

---

## Trin 1: `/speckit-constitution`

Kopiér dette ind efter kommandoen:

```text
Lav projektets constitution ud fra docs/ (især docs/projekt/beslutninger.md, docs/teknik/arkitektur.md og docs/data/databasevalg-og-api.md). Skriv på dansk.

Projektets egne principper:
1. Kun offentlige data: Salling Groups Food Waste API. Ingen interne Netto-systemer, ingen medarbejderportal.
2. Vi skriver aldrig tilbage til Netto. Radaren anbefaler, mennesket bestemmer prisen.
3. Reglen om højst 50 % rabat håndhæves i både API og database.
4. Ingen personnavne: kun roller (medarbejder, souschef). Adgangskoder kun som hash. Hemmeligheder kun i .env.
5. 3-lagsarkitektur (præsentation, logik, data) med REST-API dokumenteret i OpenAPI.
6. Test først: kontrakttests mod den rigtige server og database (npm test), ingen mocks.
7. Enkelhed: tre containere (db, collector, web), framework og SQL direkte uden ekstra abstraktionslag.
8. Rådata i data/ er source of truth. Databasen kan altid bygges igen.

Artikel II (CLI) bruges ikke: funktionaliteten udstilles som REST-API med JSON i stedet. Skriv begrundelsen.
```

**Tjek bagefter:** Står reglerne som MUST/SHOULD? Er der en version og en dato?

## Trin 2: `/speckit-specify`

```text
Madspilds-radaren: en Netto-butik skal bruge mindre tid på datotjek og smide færre nedsatte varer ud.

Brugere: medarbejder på morgenholdet og souschef. Byg spec'en på docs/analyse/to-be-analyse.md og docs/analyse/brugerrejse.md.

User stories:
- Som medarbejder vil jeg se dagens liste over varer, der skal tjekkes, delt på områder, så jeg ikke skal gennemgå alle varer.
- Som medarbejder vil jeg se en anbefalet rabat for varen, så samme vare får samme pris.
- Som medarbejder vil jeg kvittere for mit område, så næste vagt kan se, hvad der er tjekket.
- Som souschef vil jeg kl. 14 se nedsatte varer, der ikke sælger, og sætte dem ned igen samme dag.
- Som souschef vil jeg ændre rabatreglen for en varegruppe, fx kød 2 dage før.
- Som souschef vil jeg se et dashboard med nedsatte varer, rabat og skønnet salg pr. kategori.

Skriv ingen teknik i spec'en. Markér med [NEEDS CLARIFICATION], hvor noget er uklart (fx kød 2 dage før, rabatter over 50 % i data, hvor dagens liste får datoer fra varer, der ikke er nedsat endnu).
```

## Trin 3 (valgfri): `/speckit-clarify`

Ingen prompt nødvendig. Svar på spørgsmålene ud fra interviewet og [Begrænsninger](../analyse/to-be-analyse.md). Hvis du ikke kender svaret, så lad markeringen stå og skriv det som en antagelse.

## Trin 4: `/speckit-plan`

```text
Planen skal beskrive den løsning, der allerede er bygget. Brug:
- docs/teknik/arkitektur.md (3 lag, decisions, boundaries, conventions)
- docs/data/datamodel.md og postgres-drizzle/src/db/schema.ts
- dashboard/public/openapi.yaml som kontrakt (kopiér eller henvis i contracts/)
- docker-compose.yml (db, collector, web)
Stak: Next.js 16 (App Router), PostgreSQL 17, Drizzle, postgres.js, Docker Compose, node:test.
Gå igennem constitution-portene (simplicity, anti-abstraction, integration-first) og skriv afvigelser i Complexity Tracking.
```

## Trin 5 (valgfri): `/speckit-checklist`

Laver en tjekliste, der kontrollerer, om kravene er fuldstændige og klare.

## Trin 6: `/speckit-tasks`

```text
Det meste er allerede bygget. Markér opgaver, der allerede er lavet, som færdige [X] med henvisning til filen. Lav nye opgaver kun for det, der mangler (fx en skærm til dagens liste og kvittering, og et bedre salgsskøn).
```

## Trin 7 (valgfri): `/speckit-analyze`

Tjekker, at spec, plan og tasks passer sammen og overholder constitution. Kør den før implement.

## Trin 8: `/speckit-implement`

```text
Implementér kun de åbne opgaver. Kør npm test i dashboard/ efter hver opgave. Byg web-containeren igen med docker compose build web og docker compose up -d web.
```

## Trin 9: `/speckit-converge`

```text
Sammenlign spec, plan og tasks med den faktiske kode (dashboard/, collector/, postgres-drizzle/) og OpenAPI-filen. Ret dokumenterne, hvor koden er anderledes, og tilføj det, der mangler, som nye opgaver.
```

---

## To agenter: hvem kører hvad, og med hvilken model

Gemini Code Assist og Gemini CLI virker ikke længere med en personlig Google-konto (lukket for individuelle brugere 18/6-2026). Vi bruger derfor **Claude** og **Codex**. Én agent skriver hvert dokument, og den anden tjekker det. To agenter fra to firmaer giver stadig et uafhængigt tjek.

| # | Trin | Skriver (model, effort) | Tjekker (model) |
|---|---|---|---|
| 1 | constitution ✅ | Claude · Opus 5.5 · High | Codex · GPT-6.2 Sol |
| 2 | specify | Claude · Opus 5.5 · High | Codex · GPT-6.2 Sol |
| 3 | clarify *(valgfri)* | Claude · Opus 5.5 | dig selv |
| 4 | plan | Claude · Opus 5.5 · High (Fable 5.2, hvis den går i stå) | Codex · GPT-6.2 Sol |
| 5 | checklist *(valgfri)* | Codex · GPT-6.2 Sol · Medium | – |
| 6 | tasks | Codex · GPT-6.2 Sol · Medium | Claude · Sonnet 5.5 |
| 7 | analyze *(valgfri)* | Codex · GPT-6.2 Sol · High | – |
| 8 | implement | Codex · GPT-6.2 Sol · High (Astra ved svære fejl) | Claude · Opus 5.5 |
| 9 | converge | Claude · Opus 5.5 · High | Codex · GPT-6.2 Sol |

**Hvorfor:** Claude skriver og argumenterer godt på dansk (constitution, spec, plan, converge). Codex er lavet til kode og til at sammenligne dokumenter med koden (tasks, analyze, implement). Fable 5.2 og GPT-6.2 Astra bruger meget forbrug, så de bruges kun, hvis Opus eller Sol ikke slår til.

| Agent | Skift model og effort | Spec Kit-kommandoer |
|---|---|---|
| Claude Code | `/model` → Opus 5.5 (Sonnet 5.5 til tjek) | `/speckit-specify` |
| Codex | `/model` → GPT-6.2 Sol → Low/Medium/High/Extra High | `$speckit-tasks` eller "brug skill speckit-tasks" |

Regler: én agent ad gangen, commit efter hvert trin, og kun Codex skriver kode under implement.

Tjek-prompt til den anden agent:

```text
Du er reviewer. Ændr ingen filer.
Gennemgå <fil> op mod .specify/memory/constitution.md, docs/projekt/beslutninger.md, docs/teknik/arkitektur.md og context/teacher/Eksamensopgave.md.
Svar på dansk med en nummereret liste: (1) det, der strider mod docs eller eksamenskravet, (2) det, der mangler, (3) vage regler, der ikke kan testes, (4) teknik, der hører til i plan.md, (5) andet uklart. Skriv for hvert punkt: hvor, problem og forslag.
```

Integrationen `.gemini/` ligger stadig i projektet, men bruges ikke.

---

## Til rapporten

| Spørgsmål | Svar |
|---|---|
| Hvorfor baglæns? | Prototypen blev bygget for at afprøve idéen med rigtige data. Spec Kit blev sat på bagefter, og converge bruges til at få spec og kode til at passe sammen |
| Hvad gør vi anderledes på Natklubben? | Spec'en først, derefter plan, tasks og kode, som metoden er tænkt |
| Hvordan opdateres ændringer på alle niveauer? | Et nyt krav ændres først i `spec.md`, derefter `plan.md` og `tasks.md`, og til sidst koden. Converge tjekker, at de stadig passer sammen |
