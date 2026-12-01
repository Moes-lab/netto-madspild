// Unit test af klientens oversættelse af fejlsvar (T038, fælles regel 7). Ingen server og ingen database.
import { test } from "node:test";
import assert from "node:assert/strict";
import { oversaet } from "../../lib/klient.ts";
import { FEJLTEKST } from "../../lib/tekster.ts";

test("Klient: fejlsvar oversat efter fælles regel 7 med feltfejl", () => {
  const felter = { bemaerkning: "Vælg en bemærkning" };
  assert.deepEqual(oversaet(400, { fejl: "Ugyldigt input", felter }), { besked: "Ugyldigt input", felter });
  assert.equal(oversaet(401, { fejl: "Du skal være logget ind (POST /api/login)" }).besked, FEJLTEKST[401]);
  assert.equal(oversaet(401, { fejl: "Brugeren er deaktiveret" }).besked, FEJLTEKST.deaktiveret);
  assert.equal(oversaet(403, { fejl: "Kræver rollen souschef" }).besked, FEJLTEKST[403]);
  assert.equal(oversaet(409, { fejl: "Området er kvitteret af Morgenhold kl. 07:42" }).besked, "Området er kvitteret af Morgenhold kl. 07:42");
  assert.equal(oversaet(429, { fejl: "Næste bestilling kl. 10:15" }).besked, "Næste bestilling kl. 10:15");
  assert.equal(oversaet(503, { fejl: "Databasen svarer ikke. Kører netto-postgres?" }).besked, FEJLTEKST[503]);
  assert.equal(oversaet(0, null).besked, FEJLTEKST.ingenForbindelse);
  assert.equal(oversaet(500, "ikke json").besked, FEJLTEKST.ukendt);
});
