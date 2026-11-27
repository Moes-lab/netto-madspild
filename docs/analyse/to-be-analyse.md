# TO-BE: datotjek og nedmærkning med Madspilds-radaren

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> TO-BE er forslaget til, hvordan processen kan blive. Madspilds-radaren henter de offentlige data hvert 15. minut, skønner salget og laver en daglig liste. Butikken tjekker kun varerne på listen, bruger en rabat-regel pr. varegruppe, kvitterer for hvert område og sætter varer, der ikke sælger, ned igen samme dag kl. 14. Diagrammet ligger i [`docs/bpmn/TO-BE_Nedmaerkning.bpmn`](../bpmn/TO-BE_Nedmaerkning.bpmn) og åbnes i Camunda Modeler.

| Begreb | Forklaring |
|---|---|
| **TO-BE** | Den fremtidige proces: sådan skal det foregå, når forbedringerne er lavet. |
| **Service task** | En opgave, som et system laver af sig selv, uden et menneske. Tandhjul i BPMN. |
| **Timer-start** | En proces, der starter på et fast tidspunkt, fx hvert 15. minut eller kl. 14. |
| **Overlevering** | At den ene vagt giver den næste besked om, hvad der er gjort. |
| **Antagelse** | Noget, løsningen bygger på, men som ikke er bevist endnu. |

---

## Hvad er ændret fra AS-IS

| AS-IS | TO-BE | Løser |
|---|---|---|
| PROC-01: områder fordeles tilfældigt | TO-BE-01: en **fast ansvarlig pr. område** ud fra dagens liste | RC1 |
| PROC-02: alle varer gennemgås, også bagerst | TO-BE-02 og 03: **kun varerne på listen** (dato i dag og i morgen) | P1, P3 |
| PROC-04: rabatten vurderes selv | TO-BE-05: **anbefalet rabat pr. varegruppe**, stadig højst 50 % | P2, RC5 |
| Kød sættes ned dagen før datoen | Kød sættes ned **2 dage før** datoen | RC5, P5 |
| Ingen kvittering | TO-BE-09: **området kvitteres som tjekket** på PDA'en | RC1 |
| Salget ses først dagen efter på hylden | TO-BE-10 og 11: kl. 14 vises varer, **der ikke sælger**, og de sættes ned igen samme dag | RC4, P4 |
| PROC-09: fjern gammel etiket næste dag | Udgår som fast trin: genvurderingen sker samme dag | P4 |
| Ingen system | Ny pool: **Madspilds-radaren** (henter, gemmer, skønner salg, laver liste) | Souschefens ønske (6.1) |

## Deltagere i diagrammet

| Pool / lane | Rolle |
|---|---|
| Kunde og Too Good To Go | Som i AS-IS |
| Netto-butik: Aftenhold | Pakker Too Good To Go-poser (TO-BE-12) |
| Netto-butik: Souschef/butikschef | Tildeler områder om morgenen og laver genvurderingen kl. 14 |
| Netto-butik: Morgenhold | Faste ansvarlige pr. område: tjekker listen, nedmærker, kvitterer |
| Madspilds-radaren | Ny løsning: 5 service tasks, starter hvert 15. minut |
| Salling Group | MyStore registrerer nedmærkningen, og Food Waste API'et viser den |

## Opgaverne

| ID | Opgave | Lane | Lean |
|---|---|---|---|
| TO-BE-01 | Tildel en fast ansvarlig pr. område ud fra dagens liste | Souschef | NNVA |
| TO-BE-02 | Åbn dagens liste på PDA'en | Morgenhold | NNVA |
| TO-BE-03 | Tjek kun varerne på listen | Morgenhold | NNVA |
| TO-BE-04 | Scan varen i MyStore | Morgenhold | NNVA |
| TO-BE-05 | Sæt den anbefalede rabat (regel pr. varegruppe, højst 50 %) | Morgenhold | NNVA |
| TO-BE-06 | Print gul etiket og sæt den på varen | Morgenhold | VA |
| TO-BE-07 | Fjern udløbet vare og nedskriv den i MyStore | Morgenhold | NNVA |
| TO-BE-08 | Smid varen ud (kassation) | Morgenhold | NVA |
| TO-BE-09 | Kvittér området som tjekket på PDA'en | Morgenhold | NNVA |
| TO-BE-10 | Se de nedsatte varer, der ikke sælger (kl. 14) | Souschef | NNVA |
| TO-BE-11 | Sæt varen ned igen samme dag | Souschef | VA |
| TO-BE-12 | Pak Too Good To Go-pose foran kunden | Aftenhold | VA |

**Radaren:** Hent nedsatte varer fra Food Waste API → Gem målingen med tidspunkt → Skøn salget (fald i antal siden sidste måling) → Opdatér dagens liste og anbefalet rabat → Markér varer, der ikke sælger.

Sammenligning: AS-IS havde 2 VA, 4 NNVA og 4 NVA ud af 10 opgaver. TO-BE har 3 VA, 8 NNVA og 1 NVA ud af 12. Spildet (NVA) er flyttet til nødvendige trin, og den eneste NVA, der er tilbage, er kassation.

---

## Antagelser og risici

| Antagelse | Hvorfor den er usikker | Sådan tjekkes den |
|---|---|---|
| Salget kan skønnes ud fra faldet i `stock` | Et fald kan også være kassation eller flytning | Sammenlign med butikkens egen optælling et par dage |
| Butikken kan se en liste på PDA'en | PDA'en er Nettos system. Prototypen vil være et dashboard ved siden af | Spørg butikken, hvad der er realistisk |
| Kød kan sættes ned 2 dage før | Der kan være en regel, vi ikke kender (fødevaresikkerhed) | Åbent spørgsmål til butikken (RC5) |
| Under 1 time til datotjekket | Ikke målt | Mål tiden før og efter |
| Nye varer, der kommer ind i dag, er ikke på listen | API'et viser kun varer, der allerede er sat ned | Listen skal bygge på datoer, som radaren ikke har i dag. Skal afklares (se nedenfor) |

> [!WARNING]
> **Vigtigste hul:** Food Waste API'et viser kun varer, der *allerede* er sat ned. Radaren kan derfor ikke selv vide, hvilke andre varer der har dato i dag eller i morgen. I TO-BE er "dagens liste" en kombination af varerne fra radaren og butikkens egen datoliste. Hvor den datoliste skal komme fra, skal afklares med butikken. Det er et godt spørgsmål til næste samtale og til arkitekturdelen (grænseflader).

## Næste skridt

- Tegn TO-BE i FigJam med Lean-farver, så den kan stå ved siden af AS-IS.
- Brug TO-BE i BMC TO-BE (del 5) og i arkitekturen (del 9).
