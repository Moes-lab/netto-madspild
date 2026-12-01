// Test af hele REST-API'et mod en kørende server. Kør:  npm test
// Andre adresser:  BASE_URL=http://localhost:3001 npm test
// POST /api/indsamlinger testes kun med INDSAMLING=1, fordi den laver et rigtigt kald til Salling Groups API.
// "DB: ..."-testene går direkte til databasen som webserverens bruger dashboard_app med TEST_DATABASE_URL (.env.local).
import { after, test } from "node:test";
import assert from "node:assert/strict";
import postgres from "postgres";

const BASE = process.env.BASE_URL ?? "http://localhost:3001";
// Login: test-brugerne oprettes med scripts/opret-bruger.mjs. Adgangskoderne læses fra .env.local (npm test gør det selv).
const LOGIN = {
  // Brugernavne er rolle og nummer (HC-10). Numre fra 9001 er testbrugere.
  souschef: { brugernavn: "souschef-9001", adgangskode: process.env.TEST_SOUSCHEF_ADGANGSKODE },
  medarbejder: { brugernavn: "medarbejder-9001", adgangskode: process.env.TEST_MEDARBEJDER_ADGANGSKODE },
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

// ---------- direkte i databasen som dashboard_app (T017) ----------
// TEST_DATABASE_URL er en forbindelse som dashboard_app (eller som administrator: så skiftes rollen til dashboard_app).
// Mangler den, fejler DB-testene med en besked i stedet for at blive sprunget over.
let _db;
const db = () => {
  assert.ok(process.env.TEST_DATABASE_URL, "TEST_DATABASE_URL mangler i .env.local (forbindelse som dashboard_app, se docs/teknik/testplan.md)");
  return (_db ??= postgres(process.env.TEST_DATABASE_URL, { max: 1, onnotice: () => {} }));
};
const RUL_TILBAGE = Symbol("rul tilbage");
// Kører fn som dashboard_app i en transaktion, der ALTID rulles tilbage, så intet ændres, heller ikke hvis et værn mangler.
async function somWeb(fn) {
  try {
    await db().begin(async (tx) => {
      const [{ u }] = await tx`SELECT current_user AS u`;
      if (u !== "dashboard_app") await tx`SET LOCAL ROLE dashboard_app`;
      await fn(tx);
      throw RUL_TILBAGE;
    });
  } catch (e) {
    if (e !== RUL_TILBAGE) throw e;
  }
}
// Forventer, at sætningen afvises med fejlkoden. Kører i et savepoint, så transaktionen kan fortsætte. Giver fejlen tilbage.
async function afvist(tx, kode, q, hvad) {
  let fejl;
  await assert.rejects(tx.savepoint(q), (e) => ((fejl = e), true), `${hvad}: blev ikke afvist`);
  assert.equal(fejl.code, kode, `${hvad}: forventede ${kode}, fik ${fejl.code} (${fejl.message})`);
  return fejl;
}

// Oprydning: kvitteringer og genvurderinger oprettet af testbrugerne (numre fra 9001), også når en test fejler (T018, R12)
after(async () => {
  if (!process.env.TEST_DATABASE_URL) return;
  try {
    await db()`DELETE FROM kvittering WHERE oprettet_af IN (SELECT id FROM bruger WHERE brugernavn ~ '-9[0-9]{3}$')`;
    await db()`DELETE FROM genvurdering WHERE oprettet_af IN (SELECT id FROM bruger WHERE brugernavn ~ '-9[0-9]{3}$')`;
  } finally {
    await _db?.end();
  }
});

// Et område fra GET /api/omraader, som ikke er kvitteret i dag (K02, G15)
async function ledigtOmraade() {
  const o = await (await api(`/api/omraader?butik=${encodeURIComponent(butik.navn)}`)).json();
  assert.ok(Array.isArray(o.omraader), "GET /api/omraader gav ingen områder");
  const k = await (await api(`/api/kvitteringer?butikId=${butik.id}`)).json();
  const fri = o.omraader.map((x) => x.omraade).filter((x) => !k.some((y) => y.omraade === x));
  assert.ok(fri.length, "alle butikkens områder er kvitteret i dag, så testen har intet ledigt område");
  return fri[0];
}

// En gul etiket i butikkens seneste vellykkede måling, som en genvurdering kan oprettes for (K10)
async function etiketNu() {
  const a = await (await api(`/api/anbefalinger?butik=${encodeURIComponent(butik.navn)}`)).json();
  assert.ok(a.anbefalinger?.length, "butikken har ingen nedsatte varer i seneste måling, så testen har ingen etiket");
  return a.anbefalinger[0].offerEan;
}
// Fjerner testens genvurderinger af etiketten i dag
async function fjernGenvurderinger(ean) {
  const dagens = await (await api(`/api/genvurderinger?butikId=${butik.id}`)).json();
  for (const g of dagens.filter((x) => x.offerEan === ean)) await api(`/api/genvurderinger/${g.id}`, { method: "DELETE" });
}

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
  assert.equal((await api("/api/login", { method: "POST", som: null, body: json({ brugernavn: LOGIN.souschef.brugernavn, adgangskode: "forkert-forkert" }) })).status, 401);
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
  // K14: Retry-After er sekunder til vinduets slutning, og beskeden og ventMinutter siger minutterne rundet op
  const retry = Number(l.headers.get("retry-after"));
  assert.ok(retry > 840 && retry <= 900, `Retry-After skal være op til 15 minutter, fik ${retry}`);
  const lb = await l.json();
  assert.equal(lb.ventMinutter, Math.ceil(retry / 60));
  assert.equal(lb.fejl, `For mange forkerte forsøg. Prøv igen om ${lb.ventMinutter} minutter.`);
  assert.equal((await api("/api/logout", { method: "POST", som: null })).status, 204);
});

// R15: Secure, når forespørgslen kom over HTTPS (load balanceren sætter X-Forwarded-Proto). Lokalt er COOKIE_SECURE=0
test("Login: cookien får Secure bag HTTPS (R15)", async () => {
  const login = (headers = {}) => api("/api/login", { method: "POST", som: null, headers, body: json(LOGIN.souschef) });
  const https = await login({ "x-forwarded-proto": "https" });
  assert.equal(https.status, 200);
  assert.match(https.headers.get("set-cookie") ?? "", /radar_session=[^;]+;.*\bSecure\b/i, "Secure bag HTTPS");
  const http = await login();
  assert.equal(http.status, 200);
  assert.doesNotMatch(http.headers.get("set-cookie") ?? "", /\bSecure\b/i, "ikke Secure over http, når COOKIE_SECURE=0");
});

// Særkørsel (quickstart §6): spærringen ligger i databasen og holder efter en genstart af web (HC-09, ADR-04).
// Spærrer souschef-9001 i 15 minutter. Kør:  GENSTART=1 npm test
test("Login: spærringen holder efter genstart af web (HC-09)", { skip: process.env.GENSTART !== "1" }, async () => {
  const { execSync } = await import("node:child_process");
  const forkert = { brugernavn: LOGIN.souschef.brugernavn, adgangskode: "forkert-forkert" };
  const login = (b) => api("/api/login", { method: "POST", som: null, body: json(b) });
  for (let i = 0; i < 3; i++) assert.equal((await login(forkert)).status, 401);
  execSync("docker compose restart web", { stdio: "ignore" });
  for (let i = 0; i < 60; i++) {
    if ((await fetch(BASE + "/api/butikker").catch(() => null))?.ok) break;
    await new Promise((r) => setTimeout(r, 1000));
  }
  for (let i = 0; i < 2; i++) assert.equal((await login(forkert)).status, 401);
  const r = await login(LOGIN.souschef);
  assert.equal(r.status, 429, "fem forkerte forsøg før og efter genstarten spærrer, også for den rigtige adgangskode");
});

test("Roller: 401 uden login, 403 for forkert rolle og for anden butik", async () => {
  const andre = (await (await api("/api/butikker")).json()).filter((b) => b.id !== butik.id);
  const k = { butikId: butik.id, omraade: await ledigtOmraade(), rolle: "morgenhold", bemaerkning: null };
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

// HC-06: en souschef i butik B (souschef-9002) må ikke ændre butik A's kvitteringer og genvurderinger, og intet ændres
const SOUSCHEF2 = { brugernavn: "souschef-9002", adgangskode: process.env.TEST_SOUSCHEF2_ADGANGSKODE };
test("Roller: anden butik giver 403 ved PUT og DELETE af kvitteringer og ved genvurderinger (HC-06)",
  { skip: !SOUSCHEF2.adgangskode && "TEST_SOUSCHEF2_ADGANGSKODE mangler i .env.local (souschef-9002 i en anden butik)" }, async () => {
  const l = await api("/api/login", { method: "POST", som: null, body: json(SOUSCHEF2) });
  assert.equal(l.status, 200, "login som souschef-9002");
  const { token: t2, bruger: b2 } = await l.json();
  assert.notEqual(b2.butikId, butik.id, "souschef-9002 skal høre til en anden butik end testbrugerne");
  const som2 = (sti, method, body) => fetch(BASE + sti, {
    method, headers: { "content-type": "application/json", authorization: `Bearer ${t2}` }, ...(body ? { body: json(body) } : {}),
  });

  const omraade = await ledigtOmraade();
  const kr = await api("/api/kvitteringer", { method: "POST", body: json({ butikId: butik.id, omraade, rolle: "morgenhold", bemaerkning: null }) });
  assert.equal(kr.status, 201);
  const k = await kr.json();
  const ean = await etiketNu();
  await fjernGenvurderinger(ean);
  const gr = await api("/api/genvurderinger", { method: "POST", body: json({ butikId: butik.id, offerEan: ean, nyRabat: 40 }) });
  assert.equal(gr.status, 201);
  const g = await gr.json();
  try {
    assert.equal((await som2(`/api/kvitteringer/${k.id}`, "PUT", { omraade, rolle: "souschef", bemaerkning: null })).status, 403, "PUT kvittering");
    assert.equal((await som2(`/api/kvitteringer/${k.id}`, "DELETE")).status, 403, "DELETE kvittering");
    assert.equal((await som2("/api/genvurderinger", "POST", { butikId: butik.id, offerEan: ean, nyRabat: 30 })).status, 403, "POST genvurdering");
    assert.equal((await som2(`/api/genvurderinger/${g.id}`, "PATCH", { status: "solgt" })).status, 403, "PATCH genvurdering");
    assert.equal((await som2(`/api/genvurderinger/${g.id}`, "PUT", { nyRabat: 20, status: "kasseret", bemaerkning: null })).status, 403, "PUT genvurdering");
    assert.equal((await som2(`/api/genvurderinger/${g.id}`, "DELETE")).status, 403, "DELETE genvurdering");
    // Intet er ændret
    const k2 = (await (await api(`/api/kvitteringer?butikId=${butik.id}`)).json()).find((x) => x.id === k.id);
    assert.equal(k2?.rolle, "morgenhold", "kvitteringen er uændret");
    const g2 = (await (await api(`/api/genvurderinger?butikId=${butik.id}`)).json()).find((x) => x.id === g.id);
    assert.equal(g2?.status, "afventer", "genvurderingen er uændret");
    assert.equal(g2?.nyRabat, 40);
  } finally {
    await api(`/api/kvitteringer/${k.id}`, { method: "DELETE" });
    await api(`/api/genvurderinger/${g.id}`, { method: "DELETE" });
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
  const omraade = await ledigtOmraade();
  const ny = { butikId: butik.id, omraade, rolle: "morgenhold", bemaerkning: null };
  const r = await api("/api/kvitteringer", { method: "POST", body: json(ny) });
  assert.equal(r.status, 201);
  const k = await r.json();
  assert.equal(r.headers.get("location"), `/api/kvitteringer/${k.id}`);
  // K11: 409 siger hold og klokkeslæt og peger på den eksisterende
  const dublet = await api("/api/kvitteringer", { method: "POST", body: json(ny) });
  assert.equal(dublet.status, 409);
  assert.equal(dublet.headers.get("location"), `/api/kvitteringer/${k.id}`);
  const d = await dublet.json();
  const kl = k.oprettet.slice(11, 16);
  assert.equal(d.fejl, `Området er allerede kvitteret i dag kl. ${kl} af Morgenhold.`);
  assert.deepEqual(d.eksisterende, { id: k.id, rolle: "morgenhold", kl });

  const liste = await (await api(`/api/kvitteringer?butikId=${butik.id}`)).json();
  assert.ok(liste.some((x) => x.id === k.id));

  const put = await api(`/api/kvitteringer/${k.id}`, { method: "PUT", body: json({ omraade, rolle: "souschef", bemaerkning: "flyttet" }) });
  assert.equal(put.status, 200);
  const p = await put.json();
  assert.equal(p.rolle, "souschef");
  assert.equal(p.bemaerkning, "flyttet");
  assert.equal((await api(`/api/kvitteringer/${k.id}`, { method: "PUT", body: json({ omraade }) })).status, 400);

  assert.equal((await api(`/api/kvitteringer/${k.id}`, { method: "DELETE" })).status, 204);
  assert.equal((await api(`/api/kvitteringer/${k.id}`)).status, 404);
});

test("Kvitteringer: ukendt område giver 400 (FR-010, HC-02)", async () => {
  const ukendt = `TEST findes ikke ${Date.now()}`;
  const omraade = await ledigtOmraade();
  const efter = async () => (await (await api(`/api/kvitteringer?butikId=${butik.id}`)).json());
  // POST: 400 med felter.omraade, og intet gemmes
  const r = await api("/api/kvitteringer", { method: "POST", body: json({ butikId: butik.id, omraade: ukendt, rolle: "morgenhold", bemaerkning: null }) });
  assert.equal(r.status, 400);
  assert.equal((await r.json()).felter?.omraade, "Vælg et af butikkens områder");
  assert.ok(!(await efter()).some((x) => x.omraade === ukendt), "kvitteringen med det ukendte område blev gemt");
  // PUT: 400 med felter.omraade, og kvitteringen er uændret
  const ny = await (await api("/api/kvitteringer", { method: "POST", body: json({ butikId: butik.id, omraade, rolle: "morgenhold", bemaerkning: null }) })).json();
  try {
    const p = await api(`/api/kvitteringer/${ny.id}`, { method: "PUT", body: json({ omraade: ukendt, rolle: "morgenhold", bemaerkning: null }) });
    assert.equal(p.status, 400);
    assert.equal((await p.json()).felter?.omraade, "Vælg et af butikkens områder");
    assert.equal((await (await api(`/api/kvitteringer/${ny.id}`)).json()).omraade, omraade, "området blev ændret");
  } finally {
    await api(`/api/kvitteringer/${ny.id}`, { method: "DELETE" });
  }
});

test("Kvitteringer: to samtidige kvitteringer giver én 201 og én 409 (FR-011)", async () => {
  const ny = { butikId: butik.id, omraade: await ledigtOmraade(), rolle: "morgenhold", bemaerkning: null };
  const svar = await Promise.all([
    api("/api/kvitteringer", { method: "POST", body: json(ny) }),
    api("/api/kvitteringer", { method: "POST", som: "medarbejder", body: json({ ...ny, rolle: "aftenhold" }) }),
  ]);
  const koder = svar.map((x) => x.status).sort();
  assert.deepEqual(koder, [201, 409]);
  const ok = svar.find((x) => x.status === 201);
  const k = await ok.json();
  try {
    const konflikt = svar.find((x) => x.status === 409);
    assert.equal(konflikt.headers.get("location"), `/api/kvitteringer/${k.id}`);
    const b = await konflikt.json();
    assert.equal(b.eksisterende.id, k.id);
    assert.equal(b.eksisterende.rolle, k.rolle);
    assert.match(b.fejl, /^Området er allerede kvitteret i dag kl\. \d{2}:\d{2} af (Morgenhold|Aftenhold)\.$/);
  } finally {
    await api(`/api/kvitteringer/${k.id}`, { method: "DELETE" });
  }
});

test("Kvitteringer: validering 400 og forkert indholdstype 415", async () => {
  const r = await api("/api/kvitteringer", { method: "POST", body: json({ butikId: butik.id, omraade: "", rolle: "chef", bemaerkning: null }) });
  assert.equal(r.status, 400);
  const f = await r.json();
  assert.ok(f.felter.omraade && f.felter.rolle);
  assert.equal((await api("/api/kvitteringer", { method: "POST", body: "omraade=x", headers: { "content-type": "text/plain" } })).status, 415);
  assert.equal((await api("/api/kvitteringer", { method: "POST", body: "{ikke json" })).status, 400);
});

test("Kvitteringer og genvurderinger: fri tekst afvises, faste bemærkninger accepteres (FR-012, HC-10)", async () => {
  // Kvitteringer
  const k = { butikId: butik.id, omraade: await ledigtOmraade(), rolle: "morgenhold" };
  const fri = await api("/api/kvitteringer", { method: "POST", body: json({ ...k, kommentar: "Fri tekst" }) });
  assert.equal(fri.status, 400);
  assert.ok((await fri.json()).felter?.kommentar, "felter.kommentar mangler");
  const ukendt = await api("/api/kvitteringer", { method: "POST", body: json({ ...k, bemaerkning: "noget andet" }) });
  assert.equal(ukendt.status, 400);
  assert.ok((await ukendt.json()).felter?.bemaerkning, "felter.bemaerkning mangler");
  const r = await api("/api/kvitteringer", { method: "POST", body: json({ ...k, kommentar: null, bemaerkning: "udsolgt" }) });
  assert.equal(r.status, 201);
  const ny = await r.json();
  assert.equal(ny.bemaerkning, "udsolgt");
  assert.equal(ny.kommentar, undefined, "kommentar må ikke stå i svaret");
  assert.equal(ny.oprettetAf ?? ny.oprettet_af, undefined, "opretteren må ikke stå i svaret");
  assert.equal((await api(`/api/kvitteringer/${ny.id}`, { method: "PUT", body: json({ ...k, bemaerkning: null, kommentar: "x" }) })).status, 400);
  assert.equal((await api(`/api/kvitteringer/${ny.id}`, { method: "DELETE" })).status, 204);

  // Genvurderinger
  const ean = await etiketNu();
  await fjernGenvurderinger(ean);
  const gfri = await api("/api/genvurderinger", { method: "POST", body: json({ butikId: butik.id, offerEan: ean, kommentar: "Fri tekst" }) });
  assert.equal(gfri.status, 400);
  assert.ok((await gfri.json()).felter?.kommentar, "felter.kommentar mangler");
  assert.equal((await api("/api/genvurderinger", { method: "POST", body: json({ butikId: butik.id, offerEan: ean, bemaerkning: "hmm" }) })).status, 400);
  const g = await api("/api/genvurderinger", { method: "POST", body: json({ butikId: butik.id, offerEan: ean, kommentar: null, bemaerkning: "andet" }) });
  assert.equal(g.status, 201);
  const gny = await g.json();
  assert.equal(gny.bemaerkning, "andet");
  assert.equal(gny.kommentar, undefined, "kommentar må ikke stå i svaret");
  assert.equal((await api(`/api/genvurderinger/${gny.id}`, { method: "PATCH", body: json({ kommentar: "x" }) })).status, 400);
  assert.equal((await api(`/api/genvurderinger/${gny.id}`, { method: "PATCH", body: json({ bemaerkning: "hmm" }) })).status, 400);
  const p = await api(`/api/genvurderinger/${gny.id}`, { method: "PATCH", body: json({ bemaerkning: "beskadiget" }) });
  assert.equal(p.status, 200);
  assert.equal((await p.json()).bemaerkning, "beskadiget");
  assert.equal((await api(`/api/genvurderinger/${gny.id}`, { method: "DELETE" })).status, 204);
});

test("Genvurderinger: POST 201, PATCH 200, regel om højst 50 % giver 400, PUT, DELETE 204", async () => {
  const ean = await etiketNu();
  await fjernGenvurderinger(ean);
  const ny = { butikId: butik.id, offerEan: ean };
  const post = (body, som = "souschef") => api("/api/genvurderinger", { method: "POST", som, body: json(body) });

  // K10: nyRabat over 50 giver 400 (HC-01), status kan ikke sendes med, og en medarbejder får 403 (US4 AC8)
  const over = await post({ ...ny, nyRabat: 55 });
  assert.equal(over.status, 400);
  assert.ok((await over.json()).felter?.nyRabat, "felter.nyRabat mangler");
  const medStatus = await post({ ...ny, status: "sat_ned" });
  assert.equal(medStatus.status, 400);
  assert.ok((await medStatus.json()).felter?.status, "felter.status mangler");
  assert.equal((await post({ ...ny, nyRabat: 40 }, "medarbejder")).status, 403);
  // En etiket, der ikke er i butikkens seneste måling, giver 400
  const ukendt = await post({ ...ny, offerEan: "12345678" });
  assert.equal(ukendt.status, 400);
  assert.ok((await ukendt.json()).felter?.offerEan, "felter.offerEan mangler");

  // nyRabat 40 giver 201 med status afventer
  const r = await post({ ...ny, nyRabat: 40 });
  assert.equal(r.status, 201);
  const g = await r.json();
  assert.equal(r.headers.get("location"), `/api/genvurderinger/${g.id}`);
  assert.deepEqual([g.status, g.nyRabat, g.offerEan], ["afventer", 40, ean]);
  // Dublet: 409 med eksisterende og Location (K10)
  const dublet = await post({ ...ny, nyRabat: 30 });
  assert.equal(dublet.status, 409);
  assert.equal(dublet.headers.get("location"), `/api/genvurderinger/${g.id}`);
  assert.deepEqual(await dublet.json(), { fejl: "Varen står allerede på genvurderingslisten i dag.", eksisterende: { id: g.id, status: "afventer" } });

  const p = await api(`/api/genvurderinger/${g.id}`, { method: "PATCH", body: json({ status: "sat_ned", nyRabat: 40 }) });
  assert.equal(p.status, 200);
  assert.equal((await p.json()).nyRabat, 40);
  assert.equal((await api(`/api/genvurderinger/${g.id}`, { method: "PATCH", body: json({ nyRabat: 60 }) })).status, 400);
  assert.equal((await api(`/api/genvurderinger/${g.id}`, { method: "PATCH", body: json({}) })).status, 400);

  const put = await api(`/api/genvurderinger/${g.id}`, { method: "PUT", body: json({ status: "solgt", nyRabat: null, bemaerkning: "udsolgt" }) });
  assert.equal(put.status, 200);
  assert.equal((await put.json()).status, "solgt");
  assert.equal((await api(`/api/genvurderinger/${g.id}`, { method: "PUT", body: json({ status: "solgt", nyRabat: null }) })).status, 400);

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
  // K12: alle regler har pilot, og Standard er aldrig en pilot
  assert.ok(l.every((r) => typeof r.pilot === "boolean"));
  assert.deepEqual([l[0].aktiv, l[0].pilot], [true, false]);
  const regel = { dageFoer: 2, startRabat: 20, maksRabat: 40 };
  // US5 AC6: kun souschefen
  assert.equal((await api(sti, { method: "PUT", body: json(regel), som: "medarbejder" })).status, 403);
  assert.equal((await api(sti, { method: "PUT", body: json(regel), som: null })).status, 401);
  const n = await api(sti, { method: "PUT", body: json(regel) });
  assert.equal(n.status, 201);
  assert.equal((await n.json()).pilot, false, "pilot er false, når den ikke sendes");
  const p = await api(sti, { method: "PUT", body: json({ ...regel, maksRabat: 45, pilot: true }) });
  assert.equal(p.status, 200);
  assert.deepEqual(await p.json().then((x) => [x.maksRabat, x.pilot]), [45, true]);
  assert.equal((await api(sti)).status, 200);
  assert.equal((await api(sti, { method: "PUT", body: json({ ...regel, maksRabat: 10 }) })).status, 400);
  assert.equal((await api(sti, { method: "PUT", body: json({ ...regel, dageFoer: 9 }) })).status, 400);
  assert.equal((await api(sti, { method: "PUT", body: json({ ...regel, pilot: "ja" }) })).status, 400);
  // FR-024: Standard kan ikke slås fra, ikke være pilot og ikke slettes
  const std = { dageFoer: l[0].dageFoer, startRabat: l[0].startRabat, maksRabat: l[0].maksRabat };
  for (const [felt, aendring] of [["aktiv", { aktiv: false }], ["pilot", { pilot: true }]]) {
    const r = await api("/api/rabatregler/Standard", { method: "PUT", body: json({ ...std, ...aendring }) });
    assert.equal(r.status, 400, felt);
    assert.match((await r.json()).felter?.[felt] ?? "", /Standard/, `${felt}: begrundelsen står ved feltet`);
  }
  assert.equal((await api("/api/rabatregler/Standard", { method: "DELETE" })).status, 409);
  assert.equal((await api(sti, { method: "DELETE", som: "medarbejder" })).status, 403);
  assert.equal((await api(sti, { method: "DELETE" })).status, 204);
  assert.equal((await api(sti)).status, 404);
  assert.equal((await api(sti, { method: "DELETE" })).status, 404);
});

test("Rabatregler: loft over 50 giver 400 (HC-01)", async () => {
  const sti = "/api/rabatregler/" + encodeURIComponent("Test-loft");
  await api(sti, { method: "DELETE" });
  const regel = { dageFoer: 2, startRabat: 20, maksRabat: 40 };
  // US5 AC2–AC3, FR-021: loft over 50, startrabat over loftet og dage uden for 1–7. Fejlen står ved feltet
  const forkerte = [
    [{ maksRabat: 60 }, "maksRabat"],
    [{ startRabat: 55, maksRabat: 50 }, "startRabat"],
    [{ startRabat: 45, maksRabat: 40 }, "startRabat"],
    [{ dageFoer: 0 }, "dageFoer"],
    [{ dageFoer: 8 }, "dageFoer"],
  ];
  for (const [aendring, felt] of forkerte) {
    const r = await api(sti, { method: "PUT", body: json({ ...regel, ...aendring }) });
    assert.equal(r.status, 400, json(aendring));
    assert.ok((await r.json()).felter?.[felt], `${json(aendring)}: fejl ved ${felt}`);
  }
  assert.equal((await api(sti)).status, 404, "intet er gemt");
});

test("Radaren: ikke-sælger, anbefalinger, salg og dagens liste", async () => {
  const b = encodeURIComponent(butik.navn);
  const i = await api(`/api/ikke-saelger?butik=${b}`);
  assert.equal(i.status, 200);
  // K06: status, måletid og forældet øverst, og handling, grund og pilot pr. vare. Kun varer, der ikke sælger
  const ik = await i.json();
  assert.ok(["ok", "foraeldet", "ingen_data"].includes(ik.status) && typeof ik.foraeldet === "boolean");
  assert.ok(ik.maalt === null || /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(ik.maalt));
  assert.ok(Array.isArray(ik.varer));
  for (const v of ik.varer) {
    assert.ok(v.antal >= v.antalFoer, `${v.offerEan}: antallet er faldet`);
    assert.ok(typeof v.handling === "string" && typeof v.grund === "string" && typeof v.pilot === "boolean" && typeof v.paaListen === "boolean");
    assert.ok(v.anbefaletRabat === null ? v.handling === "manuel vurdering" : v.anbefaletRabat <= 50 && v.anbefaletRabat >= v.rabat);
    assert.match(v.siden, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/);
  }
  assert.equal((await api("/api/ikke-saelger?timer=0")).status, 400);
  assert.equal((await api("/api/ikke-saelger?butik=Findes%20ikke")).status, 400);

  const a = await (await api(`/api/anbefalinger?butik=${b}`)).json();
  // K01, K06: aldrig over 50 og aldrig under den målte rabat. Over 50 % er der intet forslag
  assert.ok(["ok", "foraeldet", "ingen_data"].includes(a.status) && typeof a.foraeldet === "boolean");
  assert.ok(a.anbefalinger.every((x) => x.anbefaletRabat === null
    ? x.handling === "manuel vurdering" && (x.rabat === null || x.rabat > 50)
    : x.anbefaletRabat <= 50 && x.anbefaletRabat >= x.rabat && typeof x.pilot === "boolean"));
  assert.equal((await api("/api/anbefalinger?handling=hmm")).status, 400);

  const s = await (await api("/api/salg")).json();
  assert.equal(s.gruppe, "kategori");
  assert.ok(s.data.length >= 1);
  assert.equal((await api("/api/salg?gruppe=vare&antal=3")).status, 200);
  assert.equal((await api("/api/salg?gruppe=hmm")).status, 400);
  assert.equal((await api("/api/salg?fra=2026-11-28&til=2026-11-01")).status, 400);

  const d = await api(`/api/dagens-liste?butik=${b}`);
  assert.equal(d.status, 200);
  // K05: status som datastatus, alle områder (Ukendt sidst), regel pr. område og ny pris pr. vare
  const dl = await d.json();
  assert.ok(["ok", "foraeldet", "ingen_data"].includes(dl.status));
  assert.equal(typeof dl.foraeldet, "boolean");
  assert.ok(dl.maalt === null || /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(dl.maalt));
  assert.match(dl.note, /gul etiket/);
  assert.ok(dl.omraader.length >= 1);
  assert.deepEqual(dl.omraader.at(-1).navn, "Uden kategori");
  for (const o of dl.omraader) {
    assert.equal(o.antal, o.varer.length);
    assert.deepEqual(Object.keys(o.regel).sort(), ["dageFoer", "kategori", "maksRabat", "pilot", "startRabat"]);
    assert.ok(o.kvitteret === null || (Number.isInteger(o.kvitteret.id) && "bemaerkning" in o.kvitteret));
    for (const v of o.varer) assert.equal(typeof v.prisEfter, "number");
  }
  assert.equal(dl.antalVarer, dl.omraader.reduce((s, o) => s + o.antal, 0));
  assert.equal((await api("/api/dagens-liste")).status, 400);
  assert.equal((await api("/api/dagens-liste?butik=Findes%20ikke")).status, 404);
});

test("Metoder, der ikke findes, giver 405", async () => {
  assert.equal((await api("/api/butikker", { method: "DELETE" })).status, 405);
  assert.equal((await api("/api/oversigt", { method: "POST", body: "{}" })).status, 405);
  assert.equal((await api("/api/maalinger/1", { method: "PUT", body: "{}" })).status, 405);
  assert.equal((await api("/api/omraader", { method: "POST", body: "{}" })).status, 405);
  assert.equal((await api("/api/datastatus", { method: "DELETE" })).status, 405);
  // K09: den statiske adresse går forud for /api/genvurderinger/{id}
  assert.equal((await api("/api/genvurderinger/opsummering", { method: "POST", body: "{}" })).status, 405);
  assert.equal((await api("/api/genvurderinger/opsummering", { method: "PATCH", body: "{}" })).status, 405);
  assert.equal((await api("/api/genvurderinger/opsummering", { method: "DELETE" })).status, 405);
});

// ---------- værnene i datalaget (princip III, T017) ----------

test("DB: CHECK afviser rabat over 50 for webserverens bruger (HC-01)", async () => {
  await somWeb(async (tx) => {
    const [s] = await tx`SELECT store_id FROM store LIMIT 1`;
    await afvist(tx, "23514", (sp) => sp`INSERT INTO genvurdering (store_id, offer_ean, ny_rabat) VALUES (${s.store_id}, '00000000', 60)`, "ny_rabat 60");
    await afvist(tx, "23514", (sp) => sp`UPDATE rabatregel SET maks_rabat = 60 WHERE kategori = 'Standard'`, "maks_rabat 60");
  });
});

test("DB: område uden for butikkens områder afvises (HC-02)", async () => {
  await somWeb(async (tx) => {
    const [s] = await tx`SELECT store_id FROM store LIMIT 1`;
    const f = await afvist(tx, "23514",
      (sp) => sp`INSERT INTO kvittering (store_id, omraade, rolle) VALUES (${s.store_id}, ${"TEST findes ikke " + Date.now()}, 'morgenhold')`,
      "ukendt område");
    assert.equal(f.constraint_name, "kvittering_omraade_i_butik", "triggeren skal navngive reglen, så koer() kan skelne den");
  });
});

test("DB: Standard kan ikke slettes eller slås fra med webserverens bruger (HC-03)", async () => {
  await somWeb(async (tx) => {
    await afvist(tx, "23001", (sp) => sp`DELETE FROM rabatregel WHERE kategori = 'Standard'`, "DELETE Standard");
    await afvist(tx, "23001", (sp) => sp`UPDATE rabatregel SET kategori = 'Standard (omdøbt)' WHERE kategori = 'Standard'`, "omdøb Standard");
    await afvist(tx, "23514", (sp) => sp`UPDATE rabatregel SET aktiv = false WHERE kategori = 'Standard'`, "Standard aktiv = false");
    await afvist(tx, "23514", (sp) => sp`UPDATE rabatregel SET pilot = true WHERE kategori = 'Standard'`, "Standard pilot = true");
  });
});

test("DB: webserverens bruger kan ikke ændre butikker, varer og målinger (HC-05)", async () => {
  await somWeb(async (tx) => {
    const forbudt = {
      "INSERT store": (sp) => sp`INSERT INTO store (store_id, name) VALUES ('00000000-0000-0000-0000-000000000000', 'TEST')`,
      "UPDATE store": (sp) => sp`UPDATE store SET name = name WHERE false`,
      "DELETE store": (sp) => sp`DELETE FROM store WHERE false`,
      "INSERT product": (sp) => sp`INSERT INTO product (ean, description) VALUES ('00000000', 'TEST')`,
      "UPDATE product": (sp) => sp`UPDATE product SET description = description WHERE false`,
      "DELETE product": (sp) => sp`DELETE FROM product WHERE false`,
      "INSERT measurement": (sp) => sp`INSERT INTO measurement (measured_at, store_id, product_ean, offer_ean) VALUES (now(), '00000000-0000-0000-0000-000000000000', '00000000', '00000000')`,
      "UPDATE measurement": (sp) => sp`UPDATE measurement SET stock = stock WHERE false`,
      "DELETE measurement": (sp) => sp`DELETE FROM measurement WHERE false`,
      // Kaldloggen og brugerne kan kun læses af webserveren (ADR-03)
      "INSERT api_kald": (sp) => sp`INSERT INTO api_kald (art) VALUES ('planlagt')`,
      "UPDATE api_kald": (sp) => sp`UPDATE api_kald SET resultat = resultat WHERE false`,
      "DELETE api_kald": (sp) => sp`DELETE FROM api_kald WHERE false`,
      "INSERT bruger": (sp) => sp`INSERT INTO bruger (brugernavn, rolle, store_id, hash) VALUES ('souschef-1', 'souschef', '00000000-0000-0000-0000-000000000000', 'x')`,
      "UPDATE bruger": (sp) => sp`UPDATE bruger SET aktiv = aktiv WHERE false`,
      "DELETE bruger": (sp) => sp`DELETE FROM bruger WHERE false`,
    };
    for (const [hvad, q] of Object.entries(forbudt)) await afvist(tx, "42501", q, hvad);
    await tx`SELECT count(*) FROM api_kald`;
    await tx`SELECT count(*) FROM bruger`;
  });
});
