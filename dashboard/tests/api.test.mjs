// Test af hele REST-API'et mod en kørende server. Kør:  npm test
// Andre adresser:  BASE_URL=http://localhost:3001 npm test
// POST /api/indsamlinger testes kun med INDSAMLING=1, fordi den laver et rigtigt kald til Salling Groups API.
import { test } from "node:test";
import assert from "node:assert/strict";

const BASE = process.env.BASE_URL ?? "http://localhost:3001";
// Login: test-brugerne oprettes med scripts/opret-bruger.mjs. Adgangskoderne læses fra .env.local (npm test gør det selv).
const LOGIN = {
  souschef: { brugernavn: "souschef-test", adgangskode: process.env.TEST_SOUSCHEF_ADGANGSKODE },
  medarbejder: { brugernavn: "medarbejder-test", adgangskode: process.env.TEST_MEDARBEJDER_ADGANGSKODE },
};
const tokens = {}; // rolle -> token
// Kald med souschefens token som standard. { som: "medarbejder" } eller { som: null } (ikke logget ind).
const api = (sti, opt = {}) => {
  const som = "som" in opt ? opt.som : "souschef";
  const auth = som && tokens[som] ? { authorization: `Bearer ${tokens[som]}` } : {};
  return fetch(BASE + sti, { ...opt, headers: { "content-type": "application/json", ...auth, ...(opt.headers ?? {}) } });
};
const json = (o) => JSON.stringify(o);

let butik; // { id, navn }
let vare;  // { offerEan }

test("GET /api/butikker giver 200 og en liste", async () => {
  const r = await api("/api/butikker");
  assert.equal(r.status, 200);
  const b = await r.json();
  assert.ok(b.length >= 1);
  butik = b[0];
});

test("Login: 400, 401, 200 for begge roller, /api/mig og 429 efter 5 forkerte forsøg", async () => {
  assert.ok(LOGIN.souschef.adgangskode && LOGIN.medarbejder.adgangskode, "TEST_*_ADGANGSKODE mangler i .env.local");
  assert.equal((await api("/api/login", { method: "POST", som: null, body: json({}) })).status, 400);
  assert.equal((await api("/api/login", { method: "POST", som: null, body: json({ brugernavn: "souschef-test", adgangskode: "forkert-forkert" }) })).status, 401);
  for (const rolle of ["souschef", "medarbejder"]) {
    const r = await api("/api/login", { method: "POST", som: null, body: json(LOGIN[rolle]) });
    assert.equal(r.status, 200);
    assert.match(r.headers.get("set-cookie") ?? "", /radar_session=.*HttpOnly/i);
    const d = await r.json();
    assert.equal(d.bruger.rolle, rolle);
    assert.equal(d.bruger.hash, undefined);
    tokens[rolle] = d.token;
  }
  const mig = await api("/api/mig");
  assert.equal(mig.status, 200);
  assert.equal((await mig.json()).butikId, butik.id, "test-brugerne skal høre til den første butik");
  const anon = await api("/api/mig", { som: null });
  assert.equal(anon.status, 401);
  assert.match(anon.headers.get("www-authenticate") ?? "", /Bearer/);
  assert.equal((await api("/api/mig", { headers: { authorization: "Bearer " + tokens.souschef.slice(0, -2) + "xx" } })).status, 401);

  const navn = `findes-ikke-${Date.now()}`;
  for (let i = 0; i < 5; i++) await api("/api/login", { method: "POST", som: null, body: json({ brugernavn: navn, adgangskode: "x" }) });
  const l = await api("/api/login", { method: "POST", som: null, body: json({ brugernavn: navn, adgangskode: "x" }) });
  assert.equal(l.status, 429);
  assert.ok(Number(l.headers.get("retry-after")) > 0);
  assert.equal((await api("/api/logout", { method: "POST", som: null })).status, 204);
});

test("Roller: 401 uden login, 403 for forkert rolle og for anden butik", async () => {
  const andre = (await (await api("/api/butikker")).json()).filter((b) => b.id !== butik.id);
  const k = { butikId: butik.id, omraade: `TEST rolle ${Date.now()}`, rolle: "morgenhold", kommentar: null };
  assert.equal((await api("/api/kvitteringer", { method: "POST", som: null, body: json(k) })).status, 401);
  assert.equal((await api("/api/genvurderinger", { method: "POST", som: null, body: json({ butikId: butik.id, offerEan: vare?.offerEan ?? "12345678" }) })).status, 401);
  assert.equal((await api("/api/rabatregler/Standard", { method: "DELETE", som: null })).status, 401);
  assert.equal((await api("/api/indsamlinger", { method: "POST", som: null })).status, 401);
  // Medarbejder: må kvittere som morgenhold, men ikke som souschef, og må ikke røre genvurderinger, regler og indsamling
  const r = await api("/api/kvitteringer", { method: "POST", som: "medarbejder", body: json(k) });
  assert.equal(r.status, 201);
  const ny = await r.json();
  assert.equal((await api(`/api/kvitteringer/${ny.id}`, { method: "PUT", som: "medarbejder", body: json({ ...k, rolle: "souschef" }) })).status, 403);
  assert.equal((await api(`/api/kvitteringer/${ny.id}`, { method: "DELETE", som: "medarbejder" })).status, 204);
  assert.equal((await api("/api/genvurderinger", { method: "POST", som: "medarbejder", body: json({ butikId: butik.id, offerEan: "12345678" }) })).status, 403);
  assert.equal((await api("/api/rabatregler/Test-kategori", { method: "PUT", som: "medarbejder", body: json({ dageFoer: 1, startRabat: 10, maksRabat: 20 }) })).status, 403);
  assert.equal((await api("/api/indsamlinger", { method: "POST", som: "medarbejder" })).status, 403);
  // Souschef: ikke en anden butik
  if (andre.length) {
    const f = await api("/api/kvitteringer", { method: "POST", body: json({ ...k, butikId: andre[0].id }) });
    assert.equal(f.status, 403);
  }
});

test("GET /api/butikker/{id}: 200, 404 og 400", async () => {
  assert.equal((await api(`/api/butikker/${butik.id}`)).status, 200);
  assert.equal((await api("/api/butikker/00000000-0000-0000-0000-000000000000")).status, 404);
  assert.equal((await api("/api/butikker/abc")).status, 400);
});

test("GET /api/maalinger: sider og filtre", async () => {
  const r = await api(`/api/maalinger?butik=${encodeURIComponent(butik.navn)}&antal=5`);
  assert.equal(r.status, 200);
  const m = await r.json();
  assert.equal(m.data.length, 5);
  assert.ok(m.data.every((x) => x.butik === butik.navn));
  vare = m.data[0];
  assert.equal((await api("/api/maalinger?antal=500")).status, 400);
  assert.equal((await api("/api/maalinger?fra=27-11-2026")).status, 400);
  assert.equal((await api("/api/maalinger?butik=Findes%20ikke")).status, 400);
});

test("GET /api/maalinger/{id}: 200, 404 og 400", async () => {
  assert.equal((await api(`/api/maalinger/${vare.id}`)).status, 200);
  assert.equal((await api("/api/maalinger/999999999")).status, 404);
  assert.equal((await api("/api/maalinger/x")).status, 400);
});

test("Kvitteringer: POST 201, dublet 409, GET, PUT, DELETE 204, derefter 404", async () => {
  const omraade = `TEST område ${Date.now()}`;
  const ny = { butikId: butik.id, omraade, rolle: "morgenhold", kommentar: "Automatisk test" };
  const r = await api("/api/kvitteringer", { method: "POST", body: json(ny) });
  assert.equal(r.status, 201);
  const k = await r.json();
  assert.equal(r.headers.get("location"), `/api/kvitteringer/${k.id}`);
  assert.equal((await api("/api/kvitteringer", { method: "POST", body: json(ny) })).status, 409);

  const liste = await (await api(`/api/kvitteringer?butikId=${butik.id}`)).json();
  assert.ok(liste.some((x) => x.id === k.id));

  const put = await api(`/api/kvitteringer/${k.id}`, { method: "PUT", body: json({ omraade, rolle: "souschef", kommentar: null }) });
  assert.equal(put.status, 200);
  assert.equal((await put.json()).rolle, "souschef");
  assert.equal((await api(`/api/kvitteringer/${k.id}`, { method: "PUT", body: json({ omraade }) })).status, 400);

  assert.equal((await api(`/api/kvitteringer/${k.id}`, { method: "DELETE" })).status, 204);
  assert.equal((await api(`/api/kvitteringer/${k.id}`)).status, 404);
});

test("Kvitteringer: validering 400 og forkert indholdstype 415", async () => {
  const r = await api("/api/kvitteringer", { method: "POST", body: json({ butikId: butik.id, omraade: "", rolle: "chef" }) });
  assert.equal(r.status, 400);
  const f = await r.json();
  assert.ok(f.felter.omraade && f.felter.rolle);
  assert.equal((await api("/api/kvitteringer", { method: "POST", body: "omraade=x", headers: { "content-type": "text/plain" } })).status, 415);
  assert.equal((await api("/api/kvitteringer", { method: "POST", body: "{ikke json" })).status, 400);
});

test("Genvurderinger: POST 201, PATCH 200, regel om højst 50 % giver 400, PUT, DELETE 204", async () => {
  const dagens = await (await api(`/api/genvurderinger?butikId=${butik.id}`)).json();
  for (const g of dagens.filter((x) => x.offerEan === vare.offerEan)) await api(`/api/genvurderinger/${g.id}`, { method: "DELETE" });

  const r = await api("/api/genvurderinger", { method: "POST", body: json({ butikId: butik.id, offerEan: vare.offerEan }) });
  assert.equal(r.status, 201);
  const g = await r.json();
  assert.equal(g.status, "afventer");

  const p = await api(`/api/genvurderinger/${g.id}`, { method: "PATCH", body: json({ status: "sat_ned", nyRabat: 40 }) });
  assert.equal(p.status, 200);
  assert.equal((await p.json()).nyRabat, 40);
  assert.equal((await api(`/api/genvurderinger/${g.id}`, { method: "PATCH", body: json({ nyRabat: 60 }) })).status, 400);
  assert.equal((await api(`/api/genvurderinger/${g.id}`, { method: "PATCH", body: json({}) })).status, 400);

  const put = await api(`/api/genvurderinger/${g.id}`, { method: "PUT", body: json({ status: "solgt", nyRabat: null, kommentar: "Solgt kl. 16" }) });
  assert.equal(put.status, 200);
  assert.equal((await put.json()).status, "solgt");

  assert.equal((await api("/api/genvurderinger", { method: "POST", body: json({ butikId: butik.id, offerEan: "12345678" }) })).status, 400);
  assert.equal((await api(`/api/genvurderinger/${g.id}`, { method: "DELETE" })).status, 204);
  assert.equal((await api(`/api/genvurderinger/${g.id}`, { method: "DELETE" })).status, 404);
});

test("Indsamlinger: GET-liste 200 og ukendt id 404", async () => {
  assert.equal((await api("/api/indsamlinger")).status, 200);
  assert.equal((await api("/api/indsamlinger/999999999")).status, 404);
});

test("POST /api/indsamlinger giver 202 eller 409/429", { skip: process.env.INDSAMLING !== "1" }, async () => {
  const r = await api("/api/indsamlinger", { method: "POST" }); // som souschef
  assert.ok([202, 409, 429].includes(r.status), `fik ${r.status}`);
  if (r.status === 202) assert.match(r.headers.get("location"), /^\/api\/indsamlinger\/\d+$/);
  if (r.status === 429) assert.ok(Number(r.headers.get("retry-after")) > 0);
});

test("Rabatregler: liste, PUT 201/200, 400, 409 og DELETE 204/404", async () => {
  const l = await (await api("/api/rabatregler")).json();
  assert.equal(l[0].kategori, "Standard");
  const sti = "/api/rabatregler/" + encodeURIComponent("Test-kategori");
  await api(sti, { method: "DELETE" });
  const regel = { dageFoer: 2, startRabat: 20, maksRabat: 40 };
  assert.equal((await api(sti, { method: "PUT", body: json(regel) })).status, 201);
  const p = await api(sti, { method: "PUT", body: json({ ...regel, maksRabat: 45 }) });
  assert.equal(p.status, 200);
  assert.equal((await p.json()).maksRabat, 45);
  assert.equal((await api(sti, { method: "PUT", body: json({ ...regel, maksRabat: 10 }) })).status, 400);
  assert.equal((await api(sti, { method: "PUT", body: json({ ...regel, dageFoer: 9 }) })).status, 400);
  assert.equal((await api("/api/rabatregler/Standard", { method: "DELETE" })).status, 409);
  assert.equal((await api(sti, { method: "DELETE" })).status, 204);
  assert.equal((await api(sti)).status, 404);
});

test("Radaren: ikke-sælger, anbefalinger, salg og dagens liste", async () => {
  const b = encodeURIComponent(butik.navn);
  const i = await api(`/api/ikke-saelger?butik=${b}`);
  assert.equal(i.status, 200);
  assert.ok(Array.isArray((await i.json()).varer));
  assert.equal((await api("/api/ikke-saelger?timer=0")).status, 400);
  assert.equal((await api("/api/ikke-saelger?butik=Findes%20ikke")).status, 400);

  const a = await (await api(`/api/anbefalinger?butik=${b}`)).json();
  assert.ok(a.anbefalinger.every((x) => x.anbefaletRabat <= Math.max(x.maksRabat, x.rabat)));
  assert.equal((await api("/api/anbefalinger?handling=hmm")).status, 400);

  const s = await (await api("/api/salg")).json();
  assert.equal(s.gruppe, "kategori");
  assert.ok(s.data.length >= 1);
  assert.equal((await api("/api/salg?gruppe=vare&antal=3")).status, 200);
  assert.equal((await api("/api/salg?gruppe=hmm")).status, 400);
  assert.equal((await api("/api/salg?fra=2026-11-28&til=2026-11-01")).status, 400);

  const d = await api(`/api/dagens-liste?butik=${b}`);
  assert.equal(d.status, 200);
  assert.ok(Array.isArray((await d.json()).omraader));
  assert.equal((await api("/api/dagens-liste")).status, 400);
  assert.equal((await api("/api/dagens-liste?butik=Findes%20ikke")).status, 404);
});

test("Metoder, der ikke findes, giver 405", async () => {
  assert.equal((await api("/api/butikker", { method: "DELETE" })).status, 405);
  assert.equal((await api("/api/oversigt", { method: "POST", body: "{}" })).status, 405);
  assert.equal((await api("/api/maalinger/1", { method: "PUT", body: "{}" })).status, 405);
});
