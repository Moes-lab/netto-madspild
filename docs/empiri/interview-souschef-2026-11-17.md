# Interview med souschef: datotjek og nedmærkning (17/11)

> Del af projektdokumentationen for Madspilds-radaren · opdateret 2026-11-27 · [Til oversigten](../README.md)

> [!NOTE]
> **Kort fortalt**
> Souschefen bekræftede det meste af min AS-IS: datotjekket tager 2–3 timer, og alle varer skal kigges igennem. To ting skal rettes. Der er en regel for rabatten (højst 50 %), og man kunne godt sætte ned igen samme dag, men gør det ikke af vane. Salget af gul-klistrede varer kan ikke ses, heller ikke i PDA'en. Begge rodårsager (RC1 og RC4) holder stadig, men de er blevet mere præcise.

Det fulde interview med alle svar ligger i [Interview-dokumentet](https://claude.ai/artifact/YWvicP3KGHpPgcXVMfZxC9). Projekt: [Oversigten](../README.md) · Analyse: [AS-IS-analysen](../analyse/as-is-analyse.md)

> [!WARNING]
> **Regler**
> Ingen navne og ingen interne tal i noterne. Medarbejderne kaldes "medarbejdere", souschefen kaldes "souschef i en Netto-butik".

---

## Fagbegreber

| Begreb | Forklaring |
|---|---|
| **Interview** | En samtale med åbne spørgsmål, hvor den anden forklarer med egne ord. |
| **AS-IS** | Sådan foregår processen i dag. |
| **FIFO** | First In, First Out: de ældste varer skal stå forrest og sælges først. |
| **PDA** | Den håndholdte scanner, som medarbejderne bruger til priser og registrering. |
| **RACI** | Hvem der udfører (R), har ansvaret (A), spørges (C) og orienteres (I). |
| **Rodårsag** | Den egentlige årsag til et problem. Fjernes den, forsvinder problemet. |
| **Hypotese** | Et gæt, der endnu ikke er bevist. |

---

## Processen med souschefens ord

1. Datotjek sker **hver dag** for varer med dato i dag og i morgen.
2. Hvem der tjekker hvad, er **tilfældigt**. Det afhænger af, hvem der er på arbejde.
3. Ved hylden: man tjekker datoen og fylder op med restvarer.
4. Om varen skal sættes ned, afgøres **ud fra datoen**. Sælger en vare dårligt, sætter man et stort parti ned.
5. Værktøj: **PDA'en**.
6. Den nedsatte vare kommer på hylden igen eller går til **Too Good To Go**.
7. Man er færdig, når alle varer er kigget igennem.
8. Det tager **2–3 timer**.

**Undtagelser**
- Allerede nedsat og dato i dag med gule mærker: sættes **endnu længere ned**. Udløbet dato: smides ud.
- Foreslår systemet ingen pris, bestemmer man selv. **Rabatten må højst være 50 %.**
- Nedsatte varer, der ikke bliver solgt eller doneret, smides ud som madaffald.
- Ingen varegrupper behandles anderledes ved datotjekket. Grønt, brød og varer fra brødhuset kan gå til Too Good To Go (afklaret bagefter).

**Roller (RACI)**
- **R og A er de samme:** de medarbejdere, der udfører datotjekket, har også selv ansvaret. Der er ingen tydelig ansvarlig.
- Spild bliver registreret i systemet med PDA'en.

**Problemer**
- Det sværeste: det tager lang tid, og der er mange varer.
- Mest spild: **kød og grønt**.
- Det, der tit går galt: varerne bliver ikke tjekket ordentligt. Konsekvensen er mere madspild.

---

## 5 Whys A: Datotjekket tager lang tid

| Hvorfor? | Souschefens svar |
|---|---|
| 1 | Der er mange varer. |
| 2 | Det er ikke sikkert, at folk laver FIFO rigtigt, når de fylder op. Så skal man tjekke det hele. |
| 3 | Samme som 2. |
| 4 | De har ikke lært det ordentligt. *(Peger på personer. Omskrevet: der er ingen fælles oplæring.)* |
| 5 | Det er ikke den samme person, der gør det, så det er svært at vide, hvad den anden har gjort. |

> [!IMPORTANT]
> **RC1 (ny version, hypotese)**
> Opfyldning og datotjek bliver lavet af **skiftende medarbejdere uden fælles oplæring og uden overlevering**. Ingen kan se, hvad der allerede er tjekket, og om FIFO er overholdt. Derfor skal alt tjekkes igen.

## 5 Whys B: Man reagerer først dagen efter på salget

| Hvorfor? | Souschefens svar |
|---|---|
| 1 | Man kunne godt sætte den ned igen samme dag, men det gør man ikke. Det er vanen. |
| 2 | Hun synes ikke, funktionen giver den største mening, fordi de ser det hver dag i rutinen. |
| 3–5 | Svarene handler om formålet (mindre madspild), ikke om årsager. De bruges ikke i rodårsagen. |

> [!IMPORTANT]
> **RC4 (ny version, hypotese)**
> Nedmærkning sker **én gang om dagen som fast rutine ud fra datoen**. Salget af nedsatte varer kan ikke ses, heller ikke i PDA'en, så man ser først dagen efter på hylden, om varen er væk.

---

## Mine gæt sammenlignet med interviewet

| Mit gæt | Resultat |
|---|---|
| P1: alle varer skal tjekkes | Bekræftet |
| P2: ingen fast rabat | Delvist forkert: rabatten må højst være 50 % |
| P3: 2–3 timer | Bekræftet |
| P4: salget ses først næste dag | Bekræftet: salget af gul-klistrede varer kan ikke ses, heller ikke i PDA'en |
| P5: kun brød går til Too Good To Go | Forkert: grønt, brød og varer fra brødhuset går til Too Good To Go |
| RC1 | Bekræftet og skarpere |
| RC4 | Delvist bekræftet |

## Souschefens egen idé (til TO-BE)
- Nedmærkningen skal ske **automatisk** og ikke tage lang tid.

## Det skal jeg gøre nu
- [x] Ret AS-IS-noten og FigJam: R og A er de samme, rabat højst 50 %, salget kan ikke ses i PDA'en
- [x] Opdater regnearket med de nye versioner af RC1 og RC4
- [x] Spørg igen om P5: grønt, brød og varer fra brødhuset
- [x] Samtykke: souschefen har bekræftet, at svarene må bruges uden navn i rapporten
- [x] Tag "kød og grønt" og "salget kan ikke ses" med til mødet fredag (står i [Mødeforberedelse (20/11)](moede-netto-2026-11-20.md))
