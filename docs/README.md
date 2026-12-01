# Dokumentation: Madspilds-radaren

> Samlet projektdokumentation for Netto-projektet om datotjek, nedmærkning og madspild · opdateret 2026-11-27

Madspilds-radaren er et studie- og øveprojekt på IT-arkitektur, 3. semester (Erhvervsakademi København). Projektet undersøger, hvordan **datotjek og nedmærkning** foregår i en Netto-butik, finder **spild og rodårsager** og bruger **offentlige data** fra Salling Groups Food Waste API til at se mønstre i de nedsatte varer.

> [!IMPORTANT]
> Alt her bygger på egne observationer fra én butik, ét interview med en souschef og offentlige data. Rodårsagerne er **hypoteser**, indtil de er bekræftet af flere butikker. Ingen navne og ingen interne tal fra Netto eller Salling Group.

---

## Hovedresultater

| Område | Resultat |
|---|---|
| **Proces** | Datotjek og nedmærkning består af 12 trin. 2 er værdiskabende, 5 er nødvendige, og 5 er spild. Det tager ca. 2–3 timer. |
| **Rodårsag RC1** | Opfyldning og datotjek laves af skiftende medarbejdere uden fælles oplæring og overlevering, så FIFO ikke overholdes, og alt skal tjekkes igen. |
| **Rodårsag RC4** | Nedmærkning sker én gang om dagen ud fra datoen. Salget af gul-klistrede varer kan ikke ses i butikken, heller ikke i PDA'en. |
| **Rodårsag RC5** | Samme regler for alle varegrupper. Kød har kun én dag, lav rabat og ingen ekstra kanal (fødevaresikkerhed), så det smides ud. |
| **Data** | 13 målinger (og 4 testkørsler) fra 11/11 til 27/11 i tre butikker i 2450: 796 nedsatte varer talt. 60 % er mejeri og køl. Kød er under 10 % og får den laveste rabat af fødevarerne (ca. 25 %). Frugt og grønt findes slet ikke i data. |

Detaljer: [Problemer og rodårsager](analyse/problemer-og-rodaarsager.md) · [Målinger og fund](data/maalinger-og-fund.md)

---

## Dokumenter

### Projekt
| Dokument | Indhold |
|---|---|
| [Casebeskrivelse](projekt/casebeskrivelse.md) | Baggrund, problemformulering, krav pr. fag og milepæle |
| [Status og plan](projekt/status-og-plan.md) | Hvad er lavet, hvad mangler, tidslinje og åbne spørgsmål |
| [Beslutningslog](projekt/beslutninger.md) | Vigtige valg med begrundelse og konsekvens |
| [Fakta og kilder](projekt/fakta-og-kilder.md) | Offentlige fakta om Netto, Salling Group og madspild med kilder |
| [Kvalitetskrav](projekt/kvalitetskrav.md) | De regler projektet følger, lært af tidligere cases |
| [Rapportskabelon](projekt/rapport-skabelon.md) | Øve-rapportens struktur, kapitel for kapitel |

### Analyse (forretning og proces)
| Dokument | Indhold |
|---|---|
| [AS-IS-analysen](analyse/as-is-analyse.md) | Processen trin for trin, Lean, P1–P5, 5 Whys på P1, P4 og P5, RACI |
| [SWOT og TOWS](analyse/swot-tows.md) | Styrker, svagheder, muligheder og trusler, strategier og den valgte strategi |
| [TO-BE med Madspilds-radaren](analyse/to-be-analyse.md) | Den fremtidige proces: hvad er ændret, opgaverne, antagelser og risici |
| [Brugerrejse](analyse/brugerrejse.md) | Medarbejderen på morgenholdet og souschefen, AS-IS og TO-BE: faser, touchpoints, pains, muligheder og følelseskurve |
| [Spec Kit-guide](projekt/spec-kit-guide.md) | Sådan køres Spec Kit på projektet: færdige prompts til constitution, specify, plan, tasks, implement og converge |
| [Problemer og rodårsager](analyse/problemer-og-rodaarsager.md) | Kort overblik: P1–P5 → RC1, RC4, RC5 og den røde tråd |
| [SIPOC](analyse/sipoc.md) | Leverandører, input, 12 procestrin, output, kunder og waste |
| [Business Model Canvas](analyse/bmc.md) | Nettos forretningsmodel, AS-IS og TO-BE |
| [BPMN-tjekliste](analyse/bpmn-tjekliste.md) | Symboler og guidelines brugt i AS-IS-diagrammet |

### Empiri (interview og møde)
| Dokument | Indhold |
|---|---|
| [Interviewguide](empiri/interviewguide.md) | Spørgsmålene og metoden bag interviewet |
| [Interview med souschef (17/11)](empiri/interview-souschef-2026-11-17.md) | Resultater, 5 Whys A og B, sammenligning med egne gæt |
| [Bilag: interviewnoter](empiri/interview-souschef-2026-11-17-bilag.md) | Alle spørgsmål og svar (anonymiseret) |
| [Mødeforberedelse (20/11)](empiri/moede-netto-2026-11-20.md) | Plan, slide for slide, tal, spørgsmål og svar til mødet med Netto |
| [Præsentation til mødet](praesentation/slides-moede-netto-2026-11-20.md) | Alle 14 slides med indhold og talernoter |

### Data
| Dokument | Indhold |
|---|---|
| [Datakilde: Salling Food Waste API](data/datakilde-salling-api.md) | Hvad API'et giver, felterne og reglerne for brug |
| [Målinger og fund](data/maalinger-og-fund.md) | Alle målinger, kategorier, rabatter og hvad data viser |
| [Dataflow](data/dataflow.md) | Løsningsmodel: hvordan data hentes ind, trin for trin, fejl og datakvalitet |
| [Databasevalg og API](data/databasevalg-og-api.md) | Hvorfor PostgreSQL, source of truth, backup, brugere og rettigheder, OpenAPI |
| [Datamodel](data/datamodel.md) | ER-diagram og tabellerne `store`, `product`, `measurement` |

### Teknik
| Dokument | Indhold |
|---|---|
| [Teknisk opsætning](teknik/teknisk-opsaetning.md) | Mappen, `hent.sh` trin for trin, databaser og Git-status |
| [Kommandoer](teknik/kommandoer.md) | De kommandoer, der bruges i hverdagen |
| [Arkitektur](teknik/arkitektur.md) | Nettos arkitektur (decisions, boundaries, conventions), vores tre lag, et request trin for trin, kvalitetsattributter og svagheder |
| [Dashboard](teknik/dashboard.md) | Projektets eget dashboard i Next.js: grafer, opbygning, start og stop |
| [Tableau](teknik/tableau.md) | Sådan forbindes Tableau til data, og den første graf |
| [Fejlfinding](teknik/fejlfinding.md) | Alle fejl, vi har mødt, og hvordan de blev løst |
| [Testplan](teknik/testplan.md) | Testniveauer, beviser for HC-reglerne, kørsler, accepttest og målinger |
| [Drift](teknik/drift.md) | Backup, gendannelse, ren checkout, sikkerhed i drift og overvågning |

### Logbog
| Dag | Dato | Indhold |
|---|---|---|
| [Dag 1](logbog/dag-1-vaerktoejer-og-api-noegle.md) | 10/11 | Værktøjer, terminal og API-nøgle |
| [Dag 2](logbog/dag-2-git-og-netto-data.md) | 11/11 | Git, GitHub og de første rigtige data |
| [Dag 3](logbog/dag-3-mysql-i-docker.md) | 11/11 | MySQL i Docker med volume |
| [Dag 4](logbog/dag-4-bpmn-as-is-og-hent-sh.md) | 16/11 | BPMN AS-IS, Lean og `hent.sh` |
| [Dag 5](logbog/dag-5-5-whys-og-interviewguide.md) | 17/11 | 5 Whys og interviewguide |
| [Dag 6](logbog/dag-6-tableau-postgres-drizzle.md) | 27/11 | Tableau, PostgreSQL og Drizzle |

**Opslag:** [Ordliste](ordliste.md) med alle fagbegreber.

---

## Filer i repoet

| Mappe / fil | Indhold |
|---|---|
| `hent.sh` | Henter dagens nedsatte varer og gemmer en måling |
| `data/` | Rådata: én JSON-fil pr. måling i `data/ÅÅÅÅ-MM-DD/TTMM.json` (ikke i Git) |
| `scripts/lav_csv.py` | Laver alle målinger om til `export/maalinger.csv` til Tableau |
| `docs/bpmn/AS-IS_Nedmaerkning.bpmn` | AS-IS-processen i BPMN (åbnes i Camunda Modeler) |
| `docs/bpmn/TO-BE_Nedmaerkning.bpmn` | TO-BE-processen med Madspilds-radaren (åbnes i Camunda Modeler) |
| `docs/sql/schema.sql` | Databaseskemaet til MySQL |
| `postgres-drizzle/` | Samme data i PostgreSQL med Drizzle |

## Arbejdsfiler uden for repoet

De her filer er private links. Indholdet er også skrevet ind i `docs/`, så intet går tabt, hvis et link holder op med at virke.

| Hvad | Hvor | Kopi i `docs/` |
|---|---|---|
| AS-IS-diagram, SIPOC og BMC | [FigJam-boardet](https://www.figma.com/board/eVVG4bzLCXEHQAdfb9Sehf/) (siderne *BPMN AS-IS*, *Page 4* og *BMC*) | [AS-IS](analyse/as-is-analyse.md), [SIPOC](analyse/sipoc.md), [BMC](analyse/bmc.md) |
| Præsentation til mødet | [Slides: Madspilds-radaren](https://claude.ai/artifact/EKQkwAAKL9GU262EKqrijs) | [Præsentation](praesentation/slides-moede-netto-2026-11-20.md) |
| Mødeside med øve-timer | [Mødeforberedelse Netto 20/11](https://claude.ai/artifact/R159UiyngMBqwEmwAh8tMz) | [Mødeforberedelse](empiri/moede-netto-2026-11-20.md) |
| Interviewdokument | [Interview med souschef](https://claude.ai/artifact/YWvicP3KGHpPgcXVMfZxC9) | [Interviewguide](empiri/interviewguide.md), [Bilag](empiri/interview-souschef-2026-11-17-bilag.md) |
| BPMN-tjekliste (regneark) | [AS-IS Nedmærkning – BPMN-tjekliste](https://claude.ai/artifact/9c393qt6UMk2CZPejNe5cu) | [BPMN-tjekliste](analyse/bpmn-tjekliste.md) |
| Studienoter | Obsidian, mappen *Monster-programmet* | Konverteret til `projekt/`, `analyse/`, `empiri/`, `teknik/` og `logbog/` |
