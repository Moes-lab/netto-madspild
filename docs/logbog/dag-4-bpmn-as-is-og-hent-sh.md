# Logbog – Dag 4: BPMN AS-IS og dataopsamling

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> I dag kortlagde jeg, hvordan **datotjek og nedmærkning** foregår i Netto i dag (**AS-IS**). Jeg tegnede processen i **BPMN**, først i Camunda og derefter i FigJam med underviserens symboler. Jeg markerede hvert trin med **Lean** (VA, NNVA, NVA) og fandt **5 problemer** (P1–P5).
> Jeg lavede også et **script**, `hent.sh`, der gemmer Salling-data med tidsstempel, så mit system kan huske, hvad API'et glemmer.

Program: studieplanen (Monster-programmet) · Projekt: [Oversigten](../README.md) · Forrige dag: [Logbog dag 3](dag-3-mysql-i-docker.md)

---

## Fagbegreber fra i dag

| Begreb | Forklaring i almindeligt sprog |
|---|---|
| **AS-IS / TO-BE** | Processen som den er i dag / som den bør blive. |
| **BPMN** | Standard-tegnesprog til processer. |
| **Pool / lane** | Pool = en aktør (butik, kunde, Salling). Lane = en rolle inde i aktøren (souschef, morgenhold, aftenhold). |
| **Exclusive gateway (XOR)** | En beslutning, hvor **kun én** vej vælges. |
| **Message flow** | Stiplet pil: en besked **mellem** to pools. |
| **Sequence flow** | Fuld pil: rækkefølgen **inde i** en pool. |
| **Artefakt** | Ekstra information i diagrammet, fx en database (MyStore) eller et dokument (gul etiket). |
| **VA / NNVA / NVA** | Værdiskabende / nødvendigt men ikke værdiskabende / spild. |
| **Omarbejde** | Lean-spild: man gør det samme arbejde igen, fx sætter en vare ned to gange. |
| **RACI** | Hvem er **R**esponsible (udfører), **A**ccountable (har ansvaret), **C**onsulted (spørges) og **I**nformed (orienteres)? |
| **Script** | En fil med kommandoer, der køres på én gang, fx `./hent.sh`. |
| **LF / CRLF** | To måder at slutte en linje på. Linux bruger LF, Windows CRLF. Bash-scripts skal have LF. |
| **`.gitattributes`** | Fil, der fortæller Git, hvordan bestemte filer skal behandles, fx at `.sh` altid får LF. |

---

## Hvad jeg gjorde, og hvorfor

**1. Jeg svarede på 11 interviewspørgsmål om min egen butik.**
Svarene er AS-IS-processens grundlag. Jeg skrev kun det, jeg selv har set: ingen navne, ingen interne tal og intet fra medarbejderportalen.

**2. Jeg tegnede AS-IS i BPMN.**
Først som en Camunda-fil (`docs/bpmn/AS-IS_Nedmaerkning.bpmn`), ligesom i Ridecenter-casen. Camunda var rodet at se på, så diagrammet blev tegnet igen i **FigJam** med tydelige symboler og farver efter Lean.

**3. Jeg brugte underviserens symboler fra "Introduktion til BPMN 1".**
Pool, lane, task, exclusive gateway, start- og slut-event, sequence/message/association flow, database og data object. Problemer markeres med ⚡, ligesom i hendes brownpaper-øvelse.

**4. Jeg rettede modellen med flere detaljer.**
- Rabatreglen: udløber i morgen = laveste pris, overmorgen = lidt højere.
- Varer, der ikke sælges, bliver sat ned **igen** næste dag (PROC-09, omarbejde).
- Aftenholdet pakker **Too Good To Go**-poser med brød, når kunden viser kvitteringen (PROC-10).

**5. Jeg fandt 5 problemer.** Se [AS-IS-analysen](../analyse/as-is-analyse.md).

**6. Jeg lavede scriptet `hent.sh`.**
Det henter nedsatte varer fra Salling API og gemmer dem i en fil med dato og klokkeslæt. Jeg lærte, at linjerne skal stå **i en fil** og ikke indsættes direkte i terminalen. Ellers betyder `$0` "bash", og terminalen hopper til den forkerte mappe.

**7. Jeg gemte det i Git.**
Commit `5c3c847`. Med `.gitattributes` får `.sh`-filer altid LF, så scriptet ikke går i stykker på Windows.

---

## Data fra i dag

| Måling | Støberiet | Tranehavevej | Vestre Teglgade | I alt |
|---|---|---|---|---|
| Tidligere i dag | 19 | 8 | 12 | 39 |
| Kl. 17:35 | 20 | 9 | 15 | 44 |

Der kom 5 flere nedsatte varer i løbet af dagen. Det er kun én måling, så det er en indikation, ikke et bevis. Alle senere målinger står i [Teknisk opsætning](../teknik/teknisk-opsaetning.md).
