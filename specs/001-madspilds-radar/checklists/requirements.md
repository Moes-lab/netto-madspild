# Specification Quality Checklist: Madspilds-radaren – datotjek og nedmærkning

**Formål**: Tjekke, at spec'en er komplet og god nok, før planlægningen begynder
**Oprettet**: 2026-11-29 · **Opdateret**: 2026-11-29 (validering 2, efter review)
**Feature**: [spec.md](../spec.md)

## Indholdets kvalitet

- [x] Ingen implementeringsdetaljer (sprog, frameworks, API'er)
- [x] Fokus på brugernes værdi og forretningens behov
- [x] Skrevet til ikke-tekniske interessenter
- [x] Alle obligatoriske afsnit er udfyldt

## Kravenes fuldstændighed

- [x] Ingen [NEEDS CLARIFICATION]-markeringer tilbage
- [x] Kravene kan testes og er entydige
- [x] Succeskriterierne er målbare
- [x] Succeskriterierne er teknologiuafhængige (ingen implementeringsdetaljer)
- [x] Alle acceptscenarier er beskrevet
- [x] Edge cases er fundet
- [x] Omfanget er tydeligt afgrænset
- [x] Afhængigheder og antagelser er beskrevet

## Klar til næste trin

- [x] Alle funktionelle krav har tydelige acceptkriterier
- [x] Brugerscenarierne dækker de primære flows
- [ ] Featuren opfylder de målbare resultater i Success Criteria
- [x] Ingen implementeringsdetaljer i spec'en

## Noter

- Punkter uden kryds skal rettes eller afklares før `/speckit-plan`.
- **Validering 1 (2026-11-29):** 15 af 16 punkter blev sat som bestået. Reviewet viste, at fire af dem ikke holdt:
  - **"Kan testes og er entydige":** "sælger ikke" sagde ikke, hvilken måling der sammenlignes med. Skønnet andel solgt havde ingen nævner. Rabatniveauerne havde åbne grænser. Statusskiftet "afventer → sat ned" var uklart.
  - **"Målbare succeskriterier":** SC'erne havde ingen målemetode, og SC-001 sammenlignede to forskellige opgaver.
  - **"Teknologiuafhængige" og "Ingen implementeringsdetaljer":** NFR-003 og NFR-004 beskrev kaldgrænser, genforsøg og måleopsætning.
  - Alle fire er rettet i validering 2.
- **Validering 2 (2026-11-29):** 15 af 16 bestået.
  - **[NEEDS CLARIFICATION]:** De tre markeringer er afløst af beslutninger under Clarifications: FR-003 (kun gul etiket i MVP), FR-005 (over 50 % kræver manuel vurdering) og FR-025 (kødpilot). Ordet står stadig i citatet under Input, men det er ikke en markering.
  - **Genåbnet: "Featuren opfylder de målbare resultater".** Prototypen har 12 kendte forskelle fra spec'en (D1–D12 under Assumptions). Punktet kan først krydses af, når de er lukket som opgaver i `tasks.md` og efterprøvet med converge. Desuden skal FR-014, FR-020, FR-027, beskeden ved loginspærring og NFR-008 efterprøves mod prototypen.
- **Rettet i validering 2:**
  - FR-005 gælder før de andre rabatregler.
  - FR-015 og FR-028 er præcise definitioner med regneeksempler.
  - FR-018 har statusregler, og FR-024 sikrer, at standardreglen altid er aktiv.
  - Der er to tider ved ekstra måling (FR-029, FR-030).
  - Faste bemærkninger erstatter fri tekst (FR-012).
  - NFR-005 skelner mellem butiksbundne og fælles data.
  - Der er tværgående acceptkriterier for ingen data, nul varer, offentlig læsning, deaktiveret bruger og loginspærring.
  - Hvert SC har en målemetode.
  - Påstandene er markeret som skøn, forventet effekt eller hypotese.
- **Constitution (spec-kravene):**
  - 10 user stories med Givet/Når/Så (mindst 8).
  - Ét Must-flow for hver målgruppe (Flow A og B). Flow B virker uden US8 og US10.
  - MoSCoW med en MVP på 4 historier.
  - 9 NFR'er med begrundelse (mindst 5).
  - Tabellen "Viste værdier og deres slags", Kendte begrænsninger og Bevidst udeladt.
  - Sporbarhed fra P/RC over TO-BE og US til FR, HC og SC.
- **Bevidst valg:** Overskrifterne fra Spec Kits skabelon står på engelsk, så de andre Spec Kit-kommandoer kan finde afsnittene. Alt indhold er på dansk.
