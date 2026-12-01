// Unit test af visningsnavnene (R8, skærmkontrakten "Faste tekster" og fælles regel 7). Kør:  npm run test:enhed
import { test } from "node:test";
import assert from "node:assert/strict";
import { FEJLTEKST, NAVN, omraadeNavn, vis } from "../../lib/tekster.ts";

// Alle faste værdier i data og API, som skærmene viser (skaermbilleder.md, "Faste tekster")
const VAERDIER: Record<keyof typeof NAVN, string[]> = {
  rolle: ["morgenhold", "aftenhold", "souschef", "butikschef"],
  status: ["afventer", "sat_ned", "solgt", "kasseret"],
  bemaerkning: ["udsolgt", "flyttet", "beskadiget", "andet"],
  handling: ["sæt ned", "ved loftet", "behold", "manuel vurdering"],
  kald: ["planlagt", "manuel"],
  niveau: ["Under 30 %", "30-49 %", "50 % og mere"],
};

test("Tekster: alle faste værdier har et visningsnavn (R8)", () => {
  for (const [felt, vaerdier] of Object.entries(VAERDIER) as [keyof typeof NAVN, string[]][]) {
    for (const v of vaerdier) {
      assert.ok(v in NAVN[felt], `${felt}: "${v}" mangler et visningsnavn`);
      assert.ok(vis(felt, v).trim().length > 0, `${felt}: "${v}" har et tomt visningsnavn`);
    }
    // Ingen visningsnavne for værdier, der ikke står i kontrakten
    assert.deepEqual(Object.keys(NAVN[felt]).sort(), [...vaerdier].sort(), `${felt} har andre værdier end kontrakten`);
  }
  // Eksempler fra kontrakten
  assert.equal(omraadeNavn("Ukendt"), "Uden kategori");
  assert.equal(omraadeNavn("Mejeri & køl"), "Mejeri & køl");
  assert.equal(vis("rolle", "morgenhold"), "Morgenhold");
  assert.equal(vis("status", "sat_ned"), "Sat ned");
  assert.equal(vis("bemaerkning", "beskadiget"), "Beskadiget");
  assert.equal(vis("handling", "manuel vurdering"), "Kræver manuel vurdering");
  assert.equal(vis("kald", "manuel"), "Bestilt");
  assert.equal(vis("niveau", "30-49 %"), "30 % ≤ rabat < 50 %");
  // En ukendt værdi vises, som den er, i stedet for at forsvinde
  assert.equal(vis("rolle", "ny-rolle"), "ny-rolle");
});

test("Tekster: fejltekster efter fælles regel 7", () => {
  assert.equal(FEJLTEKST[401], "Du skal logge ind");
  assert.equal(FEJLTEKST.deaktiveret, "Brugeren er deaktiveret");
  assert.equal(FEJLTEKST[403], "Du har ikke adgang til dette");
  assert.equal(FEJLTEKST[503], "Databasen svarer ikke lige nu. Prøv igen om lidt.");
  assert.equal(FEJLTEKST.ingenForbindelse, "Ingen forbindelse. Prøv igen.");
  assert.equal(FEJLTEKST.login401, "Forkert brugernavn eller adgangskode");
});
