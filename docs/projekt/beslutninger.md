# Beslutningslog

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Her står de vigtigste valg i projektet: hvad vi besluttede, hvorfor, og hvad det betyder. En beslutning ændres ikke i stilhed. Hvis den laves om, tilføjes en ny række, der henviser til den gamle.

| Begreb | Forklaring |
|---|---|
| **Beslutningslog** | En liste over vigtige valg med begrundelse, så man senere kan se, hvorfor tingene er, som de er. |
| **ADR** (Architecture Decision Record) | Et kort notat om én arkitekturbeslutning: sammenhæng, beslutning og konsekvens. |

---

| ID | Dato | Beslutning | Begrundelse | Konsekvens |
|---|---|---|---|---|
| B1 | 16/11 | Fokus er **madspild: datotjek og nedmærkning**. Vareopfyldning og vagtplan er valgt fra | Salling Groups eget mål er at halvere madspildet. Data findes offentligt, og processen kendes indefra | Alle modeller handler om én proces |
| B2 | 10/11 | **Kun offentlige data.** Ingen interne systemer, My Netto eller medarbejderportal uden skriftlig tilladelse | Projektet må ikke afhænge af fortrolige oplysninger | Datakilden er Salling Groups Food Waste API. Salg kan ikke måles direkte |
| B3 | 10/11 | API-nøglen ligger **kun i `.env`** og sendes i `Authorization`-headeren | En nøgle i kode, Git eller URL kan læses af andre | `.env` står i `.gitignore`. Nøglen deles aldrig |
| B4 | 17/11 | **Anonymitet:** ingen personnavne, kun roller. Ingen interne tal | Souschefen gav samtykke til brug "uden navn" | Medarbejdere omtales som "medarbejdere", "souschef" osv. |
| B5 | 16/11 | BPMN tegnes i **Camunda** (fil i Git) og i **FigJam** (præsentation) | Camunda giver en standardfil. FigJam er lettere at vise og forklare | To versioner skal holdes ens. Camunda blev opdateret 17/11 |
| B6 | 17/11 | Interviewet bruger **åbne spørgsmål**, og egne gæt sammenlignes først bagefter | Ledende spørgsmål giver de svar, man selv tror på | Nogle gæt blev rettet (P2, P4, P5) |
| B7 | 17/11 | Rodårsager markeres som **hypoteser**, indtil de er bekræftet | Analysen bygger på én butik og ét interview | Hver rodårsag har en status |
| B8 | 17/11 | **Rådata gemmes uændret**, én fil pr. måling i `data/ÅÅÅÅ-MM-DD/TTMM.json`. Intet overskrives eller slettes. Fejlsvar gemmes i `data/fejl/` | API'et husker kun nuet. En samlet fil kan ødelægges ved én fejl | Mange små filer. Beregninger laves bagefter |
| B9 | 11/11 | **Data kommer ikke i Git** (`data/`, `export/`, `hent.log`) | Data er genereret og hører hjemme i en database | Repoet indeholder kun kode og dokumentation |
| B10 | 17/11 | Databasen **normaliseres** i `store`, `product` og `measurement` med `measured_at` og en UNIQUE-regel | Den første tabel havde intet tidspunkt og ville gemme dubletter | Den gamle tabel blev omdøbt til `clearance_test_dag3`, ikke slettet |
| B11 | 27/11 | **PostgreSQL med Drizzle** øves på Netto-data | Samme stak som eksamensgruppen bruger | Postgres kører på port 5434, fordi 5433 er optaget på computeren |
| B12 | 27/11 | **Tableau** er dashboardværktøjet. Først via CSV, senere direkte på databasen | Tableau er et krav i Forretningsdesign og analytics | `scripts/lav_csv.py` laver `export/maalinger.csv` |
| B13 | 27/11 | Al dokumentation samles som **Markdown i `docs/`** | Versionsstyret sammen med koden og kan læses på GitHub | Obsidian-noterne er studienoter. `docs/` er projektets kilde |
| B14 | 28/11 | **Login med to roller** (medarbejder og souschef) og eget token. GET er åben, ændringer kræver login | TO-BE har to slags brugere, og en souschef må kun ændre i sin egen butik | Adgangskoder kun som scrypt-hash. Ingen personnavne. Ikke Nettos eget login (B2) |
