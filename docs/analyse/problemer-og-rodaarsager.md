# Problemer og rodårsager

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Datotjek og nedmærkning har fem problemer (P1–P5). De kan føres tilbage til tre rodårsager: skiftende medarbejdere uden overlevering (RC1), en fast daglig rutine ud fra datoen uden salgsdata (RC4) og ens regler for alle varegrupper (RC5). Denne side er overblikket. Selve 5 Whys-analyserne står i [AS-IS-analysen](as-is-analyse.md).

| Begreb | Forklaring |
|---|---|
| **Problem (P)** | Noget, der går galt eller tager unødig tid i processen, fx at alle varer skal tjekkes. Markeres med ⚡ i diagrammet. |
| **Rodårsag (RC)** | Den egentlige årsag bag et eller flere problemer. RC står for *root cause*. Fjernes rodårsagen, forsvinder problemet. |
| **Hypotese** | En forklaring, vi tror på, men som ikke er bevist endnu. |
| **Validering** | At få en forklaring bekræftet af en anden kilde, fx et interview, en observation eller data. |
| **Lean-spild** | Aktiviteter, der ikke skaber værdi for kunden, fx søgning, ventetid, fejl og kassation. |
| **Kassation** | At en vare bliver smidt ud. |

---

## Problemerne

| ID | Problem | Lean-spild | Procestrin i BPMN | Kilde | Status |
|---|---|---|---|---|---|
| ⚡ P1 | FIFO overholdes ikke altid. Gamle varer kan stå bagerst, så **alle varer skal tjekkes**, også bagerst | Søgning (unødig bevægelse) | PROC-02 | Egen observation · interview 2.9 og 5 Whys A | Bekræftet af souschef |
| ⚡ P2 | Ingen fast rabatprocent, kun en tommelfingerregel og én regel: **rabatten må højst være 50 %**. Foreslår systemet ingen pris, vurderer medarbejderen selv | Defekter (samme vare kan få forskellig pris) | PROC-04 | Interview 2.6 og 3.3 | Delvist rettet: der *er* en regel (højst 50 %) |
| ⚡ P3 | Datotjekket tager **2–3 timer** med flere medarbejdere | Tid | Hele processen | Interview 2.10 og 5.1 | Bekræftet af souschef |
| ⚡ P4 | **Salget af gul-klistrede varer kan ikke ses**, heller ikke i PDA'en. Om varen blev solgt, ses først dagen efter på hylden. Så skal den sættes ned igen eller smides ud | Ventetid, ingen feedback, omarbejde | PROC-06 og PROC-09 | Interview 5.6 og 5 Whys B | Bekræftet af souschef |
| ⚡ P5 | Kun grønt, brød og varer fra brødhuset har en ekstra kanal (Too Good To Go via aftenholdet). **Andre usolgte varer, fx kød, smides ud.** Mest spild er ved kød og grønt | Kassation (overproduktion) | PROC-08 og PROC-10 | Interview 3.6 og 5.2 · afklaret efter interviewet | Bekræftet af souschef |

---

## Rodårsagerne

| ID | Rodårsag | Forklarer | Status |
|---|---|---|---|
| **RC1** | Opfyldning og datotjek bliver lavet af **skiftende medarbejdere uden fælles oplæring og uden overlevering**. Ingen kan se, hvad der allerede er tjekket, og om FIFO er overholdt. Derfor skal alt tjekkes igen. | P1 og P3 | Bekræftet med souschefens egne ord (5 Whys A). Kun én butik |
| **RC4** | Nedmærkning sker **én gang om dagen som fast rutine ud fra datoen**. Salget af nedsatte varer kan ikke ses i butikken, så man ser først dagen efter på hylden, om varen er væk. Man kunne sætte ned igen samme dag, men gør det ikke ("det er vanen"). | P4 og P2 | Bekræftet med souschefens egne ord (5 Whys B). At P2 følger af RC4, er foreslået og ikke bekræftet |
| **RC5** | Nedmærkning bruger **samme regler for alle varegrupper**. Kød har kun én dag til at blive solgt (dagen før datoen), får en lav rabat og har ingen ekstra kanal på grund af fødevaresikkerhed. Derfor bliver det smidt ud i stedet for at blive solgt. | P5 | Hypotese. Led 1 og 3 er bekræftet af Mo (lukkeleder), og data støtter led 2. Led 5 mangler |

> [!TIP]
> P2 og P3 har ingen egen rodårsag. De er følger af de andre: P3 (det tager lang tid) følger af RC1, og P2 (ingen fast procent) følger af RC4. Der er ingen RC2 og RC3 i den nuværende analyse.

### Sådan hænger det sammen

```mermaid
flowchart LR
    RC1["RC1: Skiftende medarbejdere uden overlevering"] --> P1["P1: Alle varer skal tjekkes"]
    P1 --> P3["P3: Det tager 2–3 timer"]
    RC4["RC4: Fast daglig rutine ud fra datoen, uden salgsdata"] --> P4["P4: Salget ses først dagen efter"]
    RC4 -.-> P2["P2: Kun en tommelfingerregel, højst 50 %"]
    RC4 --> RC5["RC5: Samme regler for alle varegrupper"]
    RC5 --> P5["P5: Kød smides ud"]
```

Den stiplede pil betyder, at sammenhængen er foreslået, men ikke bekræftet.

### Rød tråd

| Rodårsag | Kort | Fælles tema |
|---|---|---|
| RC1 | Varerne står ikke i rækkefølge, så man skal lede | Butikken mangler **overblik over sine varer**: |
| RC4 | Man bruger ikke salget samme dag, så man venter til næste dag | **hvor** de står, **hvordan** de sælger |
| RC5 | Kød behandles som alle andre varer, selv om det har mindst tid og ingen plan B | og **hvilke varer** der har brug for en anden regel |

---

## Hvad data siger om problemerne

Tallene kommer fra 13 målinger i tre butikker (11.–27/11). Detaljer i [Målinger og fund](../data/maalinger-og-fund.md).

| Problem | Hvad data viser | Betydning |
|---|---|---|
| P5 og RC5 | Kød er 4 % af de nedsatte varer ifølge kategorien. Tæller man kødvarer uden kategori med (fx medister og hakket kød), er det ca. 9 %. Kød får i gennemsnit ca. 25 % rabat, mod ca. 37 % for mejeri og køl. Kun 1 ud af 72 kødvarer har 50 % rabat eller mere | Støtter led 2 i RC5: kød sættes sjældent og kun lidt ned |
| P5 | Frugt og grønt findes slet ikke blandt de nedsatte varer i data | Grønt sættes måske ikke ned med gul etiket i systemet, men går direkte til Too Good To Go eller skraldespanden. Skal afklares |
| P2 | 12 % af varerne har 50 % rabat eller mere, op til 71 % | Passer ikke helt med reglen om højst 50 %. Måske kommer det fra systemets prisforslag, eller fra at en vare sættes "endnu længere ned" (interview 3.1). Skal afklares |
| P4 | API'et viser kun, hvad der er sat ned lige nu, ikke hvad der er solgt | Samme hul som i butikken: ingen kan se salget af nedsatte varer |

---

## Åbne spørgsmål til validering

| Til | Spørgsmål |
|---|---|
| RC1 | Findes der en overlevering eller en tjekliste mellem vagterne i andre butikker? |
| RC4 | Findes salgsdata for nedsatte varer centralt, selv om butikken ikke kan se dem? |
| RC5 | Er der en regel for, hvor meget kød må sættes ned? Har man prøvet at sætte kød ned to dage før datoen? |
| RC5 | Hvorfor er processen ens for alle varegrupper? |
| P2 | Hvordan kan rabatter over 50 % opstå: systemets forslag, en anden nedmærkning eller en anden regel? |
| P5 | Bliver frugt og grønt sat ned med gul etiket, eller går det uden om systemet? |
