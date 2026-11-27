# Logbog – Dag 5: 5 Whys, ressourcer og interviewguide

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> I dag lavede jeg min første **5 Whys** og fandt to foreløbige **rodårsager** i Netto-casen (RC1 og RC4). Jeg forberedte lektionen om **domænemodeller og ibrugtagning**, fik hentet de manglende filer fra **Ressourcer** på itslearning, og lavede en **interviewguide**, så min souschef kan bekræfte eller rette min analyse, før projektet går i gang.

Program: studieplanen (Monster-programmet) · Projekt: [Oversigten](../README.md) · Forrige dag: [Logbog dag 4](dag-4-bpmn-as-is-og-hent-sh.md)

---

## Fagbegreber fra i dag

| Begreb | Forklaring i almindeligt sprog |
|---|---|
| **5 Whys** | En Lean-metode: man spørger "hvorfor?" igen og igen for at finde den egentlige årsag til et problem. |
| **Symptom** | Det, man ser, fx "varen bliver smidt ud". Ikke den egentlige årsag. |
| **Rodårsag** | Den egentlige årsag. Fjernes den, forsvinder problemet. |
| **Løsning i forklædning** | En falsk rodårsag, der i virkeligheden beskriver det, man gerne vil bygge, fx "vi mangler et system". |
| **FIFO** | First In, First Out: de ældste varer skal stå forrest og sælges først. |
| **Inspektion bagefter** | At finde fejl, efter de er sket. Fx datotjekket. |
| **Kvalitet ved kilden** | At undgå fejl, der hvor de opstår. Lean-idealet. |
| **Interview** | En samtale med åbne spørgsmål, hvor den anden forklarer med egne ord. |
| **Åbent spørgsmål** | Et spørgsmål, man ikke kan svare ja eller nej til, fx "Hvad sker der så?" |
| **Domænemodel** | En tegning af de begreber, forretningen taler om. Analyse. |
| **Klassediagram** | En tegning af klasserne i koden. Design. |
| **DevOps** | Tæt samarbejde mellem udvikling og drift, så systemer kan sættes i drift hurtigt og sikkert. |

---

## Hvad jeg gjorde, og hvorfor

**1. Jeg forberedte lektionen i Systemudvikling.**
Jeg læste en opsummering af pensum (kapitel 4.1–4.3 om modeller og 10.1 + 10.4 om DevOps) og sammenlignede min egen domænemodel af Hotel Kong Arthur med den datamodel, Spec Kit lavede. Spec Kit sprang direkte til tabellerne, og derfor mangler fx "Gæst" som begreb. Se 08 - Domænemodeller, ibrugtagning og eksamenssnak.

**2. Jeg lavede 5 Whys på P4.**
Problem: først næste dag ser man, om en nedsat vare blev solgt.
Rodårsag (**RC4**, hypotese): nedmærkningen er designet ud fra datoen som eneste styring. Salget er ikke med i beslutningen.

**3. Jeg lavede 5 Whys på P1.**
Problem: alle varer skal tjekkes, også bagerst, fordi FIFO ikke overholdes.
Rodårsag (**RC1**, hypotese): opfyldningen prioriterer at blive hurtigt færdig, og ingen følger op på FIFO. Datotjekket fanger fejlene bagefter.

**4. Jeg fandt den røde tråd.**
Begge rodårsager handler om, at **butikken mangler overblik over sine varer**: hvor de står, og hvordan de sælger. P2 og P3 følger sandsynligvis af de samme to rodårsager.

**5. Jeg indså, at jeg var usikker på mine egne svar.**
Derfor lavede jeg en **interviewguide** til min souschef med åbne spørgsmål, så processen bliver forklaret af en anden end mig. Mine egne gæt står bagerst og skal først sammenlignes efter interviewet. Det følger underviserens metode for at kortlægge en AS-IS-proces.

**6. Jeg fik styr på materialerne.**
Fanen Ressourcer på itslearning var aldrig blevet gennemgået. Den har 120 elementer. 7 manglende filer blev hentet, blandt andet slides fra dagens lektion og Hotel Kong Arthur-opgaven. Se Semester 3 - Materialeregister (itslearning).

---

## Det skal jeg huske

- Mine rodårsager er **hypoteser**, indtil souschefen og Netto har bekræftet dem.
- En god rodårsag beskriver, hvad der **sker** i processen, ikke hvad jeg vil bygge, og den giver ingen personer skylden.
- "Ved ikke" er et godt svar i en analyse. Det bliver til et spørgsmål.
