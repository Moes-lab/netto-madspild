// Unit test af anbefal() (T051, R19). Ingen server og ingen database. Tabellen "anbefal: anbefalet rabat" i data-model.md.
import { test } from "node:test";
import assert from "node:assert/strict";
import { anbefal, type Salg } from "../../lib/anbefaling.ts";

const SALG: Salg[] = ["saelger", "saelger_ikke", "for_faa_maalinger"];

test("Anbefaling: aldrig over 50 og aldrig under nuværende rabat (FR-006, HC-01)", () => {
  let antal = 0;
  for (let rabat = 0; rabat <= 60; rabat += 0.5) {
    for (let start = 0; start <= 50; start += 5) {
      for (let loft = start; loft <= 50; loft += 5) {
        for (const salg of SALG) {
          const a = anbefal({ rabat, startRabat: start, maksRabat: loft, salg });
          const hvad = `rabat ${rabat}, start ${start}, loft ${loft}, ${salg}`;
          if (rabat > 50) {
            assert.equal(a.anbefaletRabat, null, `${hvad}: intet forslag over 50 (FR-005)`);
            assert.equal(a.handling, "manuel vurdering", hvad);
          } else {
            assert.ok(a.anbefaletRabat !== null && a.anbefaletRabat <= 50, `${hvad}: forslag ${a.anbefaletRabat} er over 50 (FR-007)`);
            assert.ok(a.anbefaletRabat >= rabat, `${hvad}: forslag ${a.anbefaletRabat} er under den nuværende rabat (FR-006)`);
          }
          // Række 1 (over 50) går forud for alt andet, også for få målinger
          if (salg === "for_faa_maalinger" && rabat <= 50) assert.match(a.grund, /for få målinger til at se salget/i, hvad);
          antal++;
        }
      }
    }
  }
  assert.ok(antal > 10_000);
  assert.deepEqual(anbefal({ rabat: null, startRabat: 25, maksRabat: 50, salg: "saelger" }),
    { anbefaletRabat: null, handling: "manuel vurdering", grund: "Kræver manuel vurdering" }, "rabatten mangler");
});

test("Anbefaling: eksemplerne fra spec'en (US2 AC1–AC6)", () => {
  const ud = (rabat: number, startRabat: number, maksRabat: number, salg: Salg) => anbefal({ rabat, startRabat, maksRabat, salg, timer: 3 });
  // Tabellen "Eksempler fra spec'en" i data-model.md
  assert.deepEqual([ud(25, 25, 50, "saelger_ikke").anbefaletRabat, ud(25, 25, 50, "saelger_ikke").handling], [40, "sæt ned"]);
  assert.deepEqual([ud(45, 25, 50, "saelger_ikke").anbefaletRabat, ud(45, 25, 50, "saelger_ikke").handling], [50, "sæt ned"]);
  const over = ud(45, 25, 40, "saelger_ikke");
  assert.deepEqual([over.anbefaletRabat, over.handling], [45, "ved loftet"]);
  assert.match(over.grund, /over regelens loft/i, "US2 AC4");
  assert.deepEqual([ud(20, 30, 50, "saelger").anbefaletRabat, ud(20, 30, 50, "saelger").handling], [30, "sæt ned"]);
  assert.deepEqual(ud(60, 25, 50, "saelger_ikke"), { anbefaletRabat: null, handling: "manuel vurdering", grund: "Kræver manuel vurdering" });

  // AC1: 20 %, sælger, startrabat 25 -> 25 %, under startrabatten
  const ac1 = ud(20, 25, 50, "saelger");
  assert.equal(ac1.anbefaletRabat, 25);
  assert.match(ac1.grund, /rabatten er under regelens startrabat/i);
  // AC2: 30 %, ikke faldet i 3 timer, loft 50 -> 45 %
  const ac2 = ud(30, 25, 50, "saelger_ikke");
  assert.deepEqual([ac2.anbefaletRabat, ac2.handling], [45, "sæt ned"]);
  assert.match(ac2.grund, /antallet er ikke faldet i 3 timer/i);
  // AC3: 40 %, sælger ikke -> 50 % (loftet), ikke 55 %
  assert.equal(ud(40, 25, 50, "saelger_ikke").anbefaletRabat, 50);
  // Rabatten lig loftet: ved loftet
  const ved = ud(40, 25, 40, "saelger_ikke");
  assert.deepEqual([ved.anbefaletRabat, ved.handling], [40, "ved loftet"]);
  assert.match(ved.grund, /ved regelens loft/i);
  // AC4 ovenfor. AC5: ingen sammenligningsmåling, rabat på startrabatten -> nuværende rabat, for få målinger
  const ac5 = ud(30, 25, 50, "for_faa_maalinger");
  assert.deepEqual([ac5.anbefaletRabat, ac5.handling], [30, "behold"]);
  assert.match(ac5.grund, /for få målinger til at se salget/i);
  // For få målinger og under startrabatten: startrabatten, og grunden nævner stadig de få målinger
  const faaUnder = ud(20, 25, 50, "for_faa_maalinger");
  assert.deepEqual([faaUnder.anbefaletRabat, faaUnder.handling], [25, "sæt ned"]);
  assert.match(faaUnder.grund, /under regelens startrabat/i);
  assert.match(faaUnder.grund, /for få målinger til at se salget/i);
  // AC6: 60 % kræver manuel vurdering, uanset salget
  for (const salg of SALG) assert.equal(ud(60, 25, 50, salg).anbefaletRabat, null);
  // Varen sælger, og rabatten er på eller over startrabatten: behold
  assert.deepEqual(ud(30, 25, 50, "saelger"), { anbefaletRabat: 30, handling: "behold", grund: "Varen sælger" });
  // O2 (plan.md): spec'en, som den står. Sælger ikke ved 5 % giver 20 %, også selv om startrabatten er 25
  assert.equal(ud(5, 25, 50, "saelger_ikke").anbefaletRabat, 20);
  // Et andet tidsrum står i grunden
  assert.match(anbefal({ rabat: 30, startRabat: 25, maksRabat: 50, salg: "saelger_ikke", timer: 6 }).grund, /6 timer/);
});
