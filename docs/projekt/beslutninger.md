# Beslutningslog

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-29 · [Til oversigten](../README.md)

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
| B15 | 29/11 | **HC-rettelser laves i API v1** uden `/api/v2`: anbefaling over 50 % (HC-01), område som fri tekst (HC-02), ventetid fra seneste kald (HC-08) og fri tekst i kommentarer (HC-10) | En HC-regel må aldrig brydes, heller ikke i en udfasningsperiode. Kontrakten har ingen klienter uden for repoet. Versionsreglen i princip V er et casekrav (C), og eksamensopgaven stiller intet krav om versionering | Kontrakten går fra 1.0.0 til 1.1.0 med ændringslog. Alle andre ændringer er nye valgfrie felter og adresser. Senere breaking changes følger princip V (`/api/v2` og mindst 14 dages udfasning) |
| B16 | 29/11 | **Kaldlog i databasen** (`api_kald`), som collectoren skriver før og efter hvert kald (ADR-03) | HC-08 skal regnes fra seneste kald, også et fejlet, og NFR-002 skal kunne tælles | En tabel mere. Kan collectoren ikke skrive i loggen, kalder den ikke Salling i den kørsel |
| B17 | 29/11 | **Loginspærringen gemmes i databasen** (`login_forsoeg`) med brugernavnet som HMAC (ADR-04) | HC-09 skal holde efter en genstart. En spærring i hukommelsen forsvinder ved genstart | Én skrivning pr. forkert forsøg. Ingen ny service (ikke Redis) |
| B18 | 29/11 | **Skærmene læser på serveren og skriver gennem REST-API'et** (ADR-05). Ingen Server Actions | Validering og adgang ligger ét sted, og kontrakttestene dækker alle ændringer | Klient-komponenterne kalder `/api/...` med `fetch` |
| B19 | 29/11 | **Testdata i en fixtur-database** (`netto_fixtur`) i samme PostgreSQL-server med en webserver på port 3002 | Observerede data må ikke ændres (HC-05), men acceptkriterierne kræver kendte tal. Ingen mocks (VI) | Fixtur-databasen slettes og laves igen ved hver kørsel. Ingen ny service i Compose |
| B20 | 29/11 | **Collectoren er en separat service** (ADR-01). Webserveren kalder aldrig Salling. Bestillinger går gennem tabellen `indsamling` | API-nøglen ligger kun ét sted, og indsamlingen kører uafhængigt af webserveren | En bestilling starter inden for ca. 20 sekunder. Dokumenterer et valg fra prototypen |
| B21 | 29/11 | **Radarens beregninger regnes ved hver forespørgsel** (ADR-02) og gemmes ikke | Nyeste måling og regel bruges altid. Intet skal holdes i takt | Det, radaren anbefalede tidligere, gemmes ikke. Revurderes efter udløserne i princip VII. Dokumenterer et valg fra prototypen |
| B22 | 30/11 | **B15–B21 er godkendt** af projektgruppen (O4 lukket) | Rækkerne blev foreslået af AI'en under planlægningen og skulle godkendes af et menneske (IX) | Fase 2 bygges i API v1 som planlagt. ADR'erne står i [plan.md](../../specs/001-madspilds-radar/plan.md) |
| B23 | 30/11 | **Claude implementerer feature 001** i stedet for Codex. Afviger fra guidens regel "kun Codex skriver kode under implement" | Brugerens valg 30/11, da `/speckit-implement` blev startet i Claude | Stadig én agent ad gangen. Codex kan reviewe koden bagefter. Reglen i guiden gælder igen for senere features, medmindre andet besluttes |
| B24 | 01/12 | **Intet service- og repository-lag.** AI-forslaget i den første arkitekturbeskrivelse (27/11) er ændret: logikken bliver i `lib/data.ts` og `lib/radar.ts` | Princip VII tillader ikke flere lag uden en begrundelse i Complexity Tracking. To filer med SQL og regning er nemme at teste med fixturen (B19) | [Arkitektur §5](../teknik/arkitektur.md) viser forslaget som fravalgt. Revurderes, hvis en anden database eller flere klienter kommer til |
| B25 | 01/12 | **Tableau forbinder som `dashboard_laeser`**, ikke `netto`. Fundet af AI'en under `/speckit-analyze` og bevidst beholdt | Tableau må kun læse de godkendte views med en bruger, der kun kan læse dem (V, B12). `netto` ejer databasen | `tableau/*.twb` og `*.tds` er rettet. Adgangskoden skrives i Tableau og gemmes ikke i filen. Testet: `dashboard_laeser` læser de to views og får "permission denied" på `measurement` |
