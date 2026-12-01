// Den anbefalede rabat (R5, R19, FR-005–FR-008). Tabellen "anbefal: anbefalet rabat" i data-model.md.
// Ren funktion uden imports og kun med typer, der kan fjernes, så den kan afprøves direkte med node --test.
// Anbefalingen afhænger kun af den målte rabat, regelens start og loft og salget mellem de to målinger (FR-008).
// Den gemmes aldrig og sendes aldrig til Nettos systemer (FR-009, HC-04).

export type Salg = "saelger" | "saelger_ikke" | "for_faa_maalinger";
export type Handling = "sæt ned" | "ved loftet" | "behold" | "manuel vurdering";
export type Anbefalet = { anbefaletRabat: number | null; handling: Handling; grund: string };

const FOR_FAA = "for få målinger til at se salget";

// Første række, der passer, gælder:
//  1  rabatten mangler eller er over 50 %         -> intet forslag, manuel vurdering (FR-005)
//  2  sælger ikke, og rabatten er over loftet     -> nuværende rabat, ved loftet (FR-006)
//  3  sælger ikke, og rabatten er lig loftet      -> nuværende rabat, ved loftet
//  4  sælger ikke, og rabatten er under loftet    -> min(rabat + 15, loft), sæt ned
//  5  rabatten er under startrabatten             -> startrabatten, sæt ned
//  6  ellers                                      -> nuværende rabat, behold
// Ved for få målinger springes 2-4 over, og grunden nævner altid de få målinger.
// Resultatet er aldrig over 50 (række 1 tager alt over 50, og start og loft er højst 50 ved CHECK)
// og aldrig under den nuværende rabat (FR-006, FR-007). O2 i plan.md: række 4 følger spec'en, som den står.
export function anbefal(v: { rabat: number | null; startRabat: number; maksRabat: number; salg: Salg; timer?: number }): Anbefalet {
  const { rabat, startRabat, maksRabat, salg } = v;
  if (rabat === null || !Number.isFinite(rabat) || rabat > 50) {
    return { anbefaletRabat: null, handling: "manuel vurdering", grund: "Kræver manuel vurdering" };
  }
  if (salg === "saelger_ikke") {
    if (rabat > maksRabat) return { anbefaletRabat: rabat, handling: "ved loftet", grund: "Sælger ikke, og rabatten er over regelens loft" };
    if (rabat === maksRabat) return { anbefaletRabat: rabat, handling: "ved loftet", grund: "Sælger ikke, og rabatten er ved regelens loft" };
    return { anbefaletRabat: Math.min(rabat + 15, maksRabat), handling: "sæt ned", grund: `Antallet er ikke faldet i ${v.timer ?? 3} timer` };
  }
  const faa = salg === "for_faa_maalinger";
  if (rabat < startRabat) {
    return {
      anbefaletRabat: startRabat, handling: "sæt ned",
      grund: faa ? `Rabatten er under regelens startrabat, og der er ${FOR_FAA}` : "Rabatten er under regelens startrabat",
    };
  }
  return { anbefaletRabat: rabat, handling: "behold", grund: faa ? "For få målinger til at se salget" : "Varen sælger" };
}

// Salget mellem de to målinger (FR-015): samme eller flere end ved sammenligningsmålingen = sælger ikke
export function salgFra(antal: number, antalFoer: number | null): Salg {
  if (antalFoer === null) return "for_faa_maalinger";
  return antal >= antalFoer ? "saelger_ikke" : "saelger";
}
