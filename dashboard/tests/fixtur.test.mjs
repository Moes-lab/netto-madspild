// Test mod fixturen (R12, B19): egen database netto_fixtur med syntetiske data og egen webserver på 127.0.0.1:3002.
// Kør:  npm run test:fixtur   (kl. 07:00-22:59, kræver docker compose up -d og docker compose build web)
// Først afprøves den tomme database, derefter indlæses data. ryd() kører i after(), også når en test fejler.
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { admin, BASE, BUTIK_A, BUTIK_B, BUTIK_C, BUTIK_D, dansk, indlaes, kald, korSqlIgen, opret, opretBruger, PAR_EAN, ryd } from "../scripts/fixtur.mjs";

const hent = async (sti) => {
  const r = await fetch(BASE + sti);
  return { status: r.status, body: await r.json().catch(() => null) };
};

before(async () => { await opret(); });
after(async () => { await ryd(); });

// Kører fn i en transaktion, der altid rulles tilbage. rolle = "dashboard_app" skifter til webserverens bruger
const RUL_TILBAGE = Symbol("rul tilbage");
async function iTransaktion(fn, rolle) {
  try {
    await admin().begin(async (tx) => {
      if (rolle) await tx.unsafe(`SET LOCAL ROLE ${rolle}`);
      await fn(tx);
      throw RUL_TILBAGE;
    });
  } catch (e) {
    if (e !== RUL_TILBAGE) throw e;
  }
}
// Forventer, at sætningen afvises med fejlkoden (og reglens navn, hvis givet). Kører i et savepoint
async function afvist(tx, q, hvad, kode = "23514", regel) {
  let fejl;
  await assert.rejects(tx.savepoint(q), (e) => ((fejl = e), true), `${hvad}: blev ikke afvist`);
  assert.equal(fejl.code, kode, `${hvad}: forventede ${kode}, fik ${fejl.code} (${fejl.message})`);
  if (regel) assert.equal(fejl.constraint_name, regel, `${hvad}: forkert regel`);
}

let indlaest = null; // { adgangskoder, tider } efter indlaes()
async function medData() {
  indlaest ??= await indlaes();
  return indlaest;
}
const liste = async (butik) => hent(`/api/dagens-liste?butik=${encodeURIComponent(butik)}`);
const iMinuttet = (ms) => { const d = dansk(ms); return `${d.dato}T${d.tid.slice(0, 2)}:${d.tid.slice(2)}`; };
const navne = (o) => o.varer.map((v) => v.vare);

test("Datastatus: forældet efter 2 timer kl. 7–22 og to tider ved fejlet kald (FR-030, NFR-001)", async () => {
  // Tom database: ingen måling og intet kald
  let r = await hent("/api/datastatus");
  assert.equal(r.status, 200);
  assert.equal(r.body.status, "ingen_data");
  assert.equal(r.body.senesteMaaling, null);
  assert.equal(r.body.dataAlderMinutter, null);
  assert.equal(r.body.senesteKald, null);
  assert.equal(r.body.kanBestillesOmMinutter, 0);

  try {
    // Vellykket måling for 119 minutter siden: ikke forældet
    await kald({ minutterSiden: 119 });
    r = await hent("/api/datastatus");
    assert.equal(r.body.status, "ok", "119 minutter er ikke forældet");
    assert.equal(r.body.foraeldet, false);
    assert.equal(r.body.dataAlderMinutter, 119);
    assert.equal(r.body.kanBestillesOmMinutter, 0);

    // 121 minutter: forældet (klokken er 07-22, ellers stopper fixturen)
    await admin()`DELETE FROM api_kald`;
    await kald({ minutterSiden: 121 });
    r = await hent("/api/datastatus");
    assert.equal(r.body.status, "foraeldet", "121 minutter er forældet");
    assert.equal(r.body.foraeldet, true);
    assert.equal(r.body.dataAlderMinutter, 121);

    // Et fejlet kald for 5 minutter siden: alderen er stadig fra den vellykkede måling, ventetiden fra det fejlede kald
    await kald({ minutterSiden: 5, resultat: "fejl" });
    r = await hent("/api/datastatus");
    assert.equal(r.body.status, "foraeldet");
    assert.equal(r.body.dataAlderMinutter, 121, "alderen regnes fra seneste vellykkede måling");
    assert.equal(r.body.senesteKald.resultat, "fejl");
    assert.equal(r.body.senesteKald.art, "planlagt");
    assert.notEqual(r.body.senesteKald.tidspunkt, r.body.senesteMaaling, "to tider: seneste kald og seneste måling");
    assert.equal(r.body.kanBestillesOmMinutter, 10, "15 minutter fra seneste kald, også et fejlet");
  } finally {
    await admin()`DELETE FROM api_kald`;
  }
});

// K03 og US10 AC2. Kører før målingerne indlæses, så tallenes alder kun kommer fra kaldloggen. Fixturen kalder aldrig Salling
test("Indsamlinger: 429 regnes fra seneste kald, også et fejlet (FR-029, HC-08)", async () => {
  assert.equal(indlaest, null, "testen skal køre før målingerne indlæses");
  await admin()`INSERT INTO store (store_id, name) VALUES (${BUTIK_A.id}, ${BUTIK_A.navn}) ON CONFLICT DO NOTHING`;
  const SOUSCHEF = "souschef-9102";
  const adgangskode = await opretBruger(SOUSCHEF, "souschef", BUTIK_A.id);
  const rydKald = async () => { await admin()`DELETE FROM api_kald`; await admin()`DELETE FROM indsamling`; };
  try {
    const login = await fetch(BASE + "/api/login", {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ brugernavn: SOUSCHEF, adgangskode }),
    });
    assert.equal(login.status, 200);
    const { token } = await login.json();
    const bestil = async () => {
      const r = await fetch(BASE + "/api/indsamlinger", { method: "POST", headers: { authorization: `Bearer ${token}` } });
      return { status: r.status, retry: r.headers.get("retry-after"), location: r.headers.get("location"), body: await r.json() };
    };

    // Vellykket måling for 50 minutter siden og et fejlet kald for 10 minutter siden
    await kald({ minutterSiden: 50 });
    await kald({ minutterSiden: 10, resultat: "fejl" });
    let r = await bestil();
    assert.equal(r.status, 429, "et fejlet kald for 10 minutter siden spærrer");
    assert.ok(Number(r.retry) > 240 && Number(r.retry) <= 300, `Retry-After i sekunder til næste mulige bestilling, fik ${r.retry}`);
    assert.equal(r.body.dataAlderMinutter, 50, "alderen regnes fra seneste vellykkede måling");
    assert.equal(r.body.kanBestillesOmMinutter, 5, "ventetiden regnes fra seneste kald");
    assert.equal(r.body.fejl, "Tallene er 50 minutter gamle. Du kan bestille igen om 5 minutter.");
    assert.equal(Number((await admin()`SELECT count(*) AS n FROM indsamling`)[0].n), 0, "429 opretter ingen bestilling");

    // Et kald for 16 minutter siden: bestillingen tages imod. En bestilling mere giver 409, mens den venter
    await rydKald();
    await kald({ minutterSiden: 16 });
    r = await bestil();
    assert.equal(r.status, 202, "16 minutter er nok");
    assert.equal(r.body.status, "afventer");
    assert.equal(r.location, `/api/indsamlinger/${r.body.id}`);
    r = await bestil();
    assert.equal(r.status, 409, "der venter allerede en bestilling");

    // Et kald for 14 minutter siden: 429 med 1 minut tilbage
    await rydKald();
    await kald({ minutterSiden: 14 });
    r = await bestil();
    assert.equal(r.status, 429, "14 minutter er for lidt");
    assert.equal(r.body.kanBestillesOmMinutter, 1);
    assert.equal(r.body.fejl, "Tallene er 14 minutter gamle. Du kan bestille igen om 1 minut.");

    // To samtidige bestillinger: kun den ene oprettes
    await rydKald();
    await kald({ minutterSiden: 30 });
    const begge = await Promise.all([bestil(), bestil()]);
    assert.deepEqual(begge.map((x) => x.status).sort(), [202, 409], "én 202 og én 409");
    assert.equal(Number((await admin()`SELECT count(*) AS n FROM indsamling`)[0].n), 1, "kun én bestilling oprettet");
  } finally {
    await rydKald();
    await admin()`DELETE FROM bruger WHERE brugernavn = ${SOUSCHEF}`;
  }
});

test("Dagens liste: ingen data endnu kan skelnes fra nul varer (FR-034)", async () => {
  if (!indlaest) {
    // Tom database med én butik og ingen målinger
    await admin()`INSERT INTO store (store_id, name) VALUES (${BUTIK_A.id}, ${BUTIK_A.navn}) ON CONFLICT DO NOTHING`;
    let r = await liste(BUTIK_A.navn);
    assert.equal(r.status, 200);
    assert.equal(r.body.status, "ingen_data");
    assert.equal(r.body.maalt, null);
    assert.equal(r.body.foraeldet, false);
    assert.equal(r.body.antalVarer, 0);
    assert.deepEqual(r.body.omraader.map((o) => [o.omraade, o.antal, o.varer.length]), [["Ukendt", 0, 0]]);
    try {
      // En vellykket måling uden relevante varer: ok, med tidspunktet, og områderne står der med 0 varer
      await kald({ minutterSiden: 10 });
      r = await liste(BUTIK_A.navn);
      assert.equal(r.body.status, "ok");
      assert.match(r.body.maalt, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/);
      assert.equal(r.body.antalVarer, 0);
      assert.equal(r.body.omraader.length, 1);
      // 121 minutter gammel: forældet (US1 AC5)
      await admin()`DELETE FROM api_kald`;
      await kald({ minutterSiden: 121 });
      r = await liste(BUTIK_A.navn);
      assert.equal(r.body.status, "foraeldet");
      assert.equal(r.body.foraeldet, true);
      assert.ok(r.body.maalt, "forældede tal vises med tidspunktet");
    } finally {
      await admin()`DELETE FROM api_kald`;
    }
  }
  // G5: butik C har 0 nedsatte varer i den nyeste måling og må ikke vise varen fra målingen 2 timer før
  await medData();
  const c = await liste(BUTIK_C.navn);
  assert.equal(c.status, 200);
  assert.equal(c.body.status, "ok");
  assert.equal(c.body.antalVarer, 0);
  assert.ok(!c.body.omraader.flatMap(navne).includes("TEST C-vare kun før"), "varer fra en ældre måling vises ikke");
  assert.deepEqual(c.body.omraader.map((o) => [o.omraade, o.antal]), [["Mejeri & køl", 0], ["Ukendt", 0]]);
});

test("Områder: butikkens varegrupper fra 7 dage og Uden kategori (FR-001)", async () => {
  await medData();
  const a = await hent(`/api/omraader?butik=${encodeURIComponent(BUTIK_A.navn)}`);
  assert.equal(a.status, 200);
  assert.equal(a.body.butikId, BUTIK_A.id);
  const navneA = a.body.omraader.map((o) => o.omraade);
  assert.deepEqual([...navneA].sort(), ["Kød & fisk", "Mejeri & køl", "TEST Dag 6", "Ukendt"].sort());
  assert.ok(!navneA.includes("TEST Kun dag 7"), "en varegruppe set kun på dag -7 er ikke et område");
  assert.ok(!navneA.includes("TEST Gruppe B"), "butik B's varegruppe hører ikke til butik A");
  assert.deepEqual(a.body.omraader.at(-1), { omraade: "Ukendt", navn: "Uden kategori" }, "Ukendt står sidst som Uden kategori");
  assert.equal(a.body.omraader.find((o) => o.omraade === "Mejeri & køl").navn, "Mejeri & køl");

  const b = await hent(`/api/omraader?butik=${encodeURIComponent(BUTIK_B.navn)}`);
  assert.equal(b.status, 200);
  assert.deepEqual(b.body.omraader.map((o) => o.omraade), ["TEST Gruppe B", "Ukendt"]);

  assert.equal((await hent("/api/omraader?butik=TEST%20Findes%20ikke")).status, 404);
  assert.equal((await hent("/api/omraader")).status, 400);
});

// Anbefalingen pr. vare (K05 anbefaling) kommer fra anbefal() (US2) og testes mere i "Anbefaling: …"
test("Dagens liste: alle områder, ny pris, anbefaling og status (FR-001–FR-004)", async () => {
  const { tider } = await medData();
  const hentA = async () => (await liste(BUTIK_A.navn)).body;
  const iOmraade = (d) => Object.fromEntries(d.omraader.map((o) => [o.omraade, o]));
  let d = await hentA();
  assert.equal(d.status, "ok");
  assert.equal(d.maalt, iMinuttet(tider.n), "listen bygger på den nyeste måling");
  assert.match(d.note, /gul etiket/, "dækningen står på listen (FR-003)");

  // Rækkefølge: områder med varer (flest først), så områder uden varer, og Uden kategori altid sidst
  assert.deepEqual(d.omraader.map((o) => [o.omraade, o.antal]), [["Mejeri & køl", 3], ["Kød & fisk", 1], ["TEST Dag 6", 0], ["Ukendt", 1]]);
  let o = iOmraade(d);
  // AC1: tre mejerivarer med dato i dag eller i morgen, nærmeste dato først. Varen om 4 dage er ikke med
  assert.deepEqual(navne(o["Mejeri & køl"]), ["TEST Skyr", "TEST Smør", "TEST Mælk"]);
  assert.deepEqual(o["Mejeri & køl"].regel, { kategori: "Mejeri & køl", dageFoer: 1, startRabat: 25, maksRabat: 50, pilot: false });
  const skyr = o["Mejeri & køl"].varer[0];
  assert.deepEqual([skyr.prisEfter, skyr.rabat, skyr.antal], [15, 25, 6], "ny pris, rabat og antal (FR-004)");
  assert.match(skyr.tilbudSlut, /^\d{4}-\d{2}-\d{2}T23:59$/);
  // K05 anbefaling: 6 -> 8 -> 6 på 3 timer sælger ikke, 25 % + 15 = 40 % under loftet på 50 (US2 AC2)
  assert.deepEqual(skyr.anbefaling, { anbefaletRabat: 40, handling: "sæt ned", grund: "Antallet er ikke faldet i 3 timer" });
  // AC2 uden piloten: standardreglen (1 dag), kyllingebrystet i overmorgen er ikke med
  assert.deepEqual(navne(o["Kød & fisk"]), ["TEST Hakket oksekød"]);
  assert.equal(o["Kød & fisk"].regel.kategori, "Standard");
  assert.equal(o["Kød & fisk"].regel.pilot, false);
  // AC3: varen uden kategori under Uden kategori med standardreglen
  assert.equal(o.Ukendt.navn, "Uden kategori");
  assert.deepEqual(navne(o.Ukendt), ["TEST Uden kategori"]);
  assert.equal(o.Ukendt.regel.kategori, "Standard");
  // FR-001: et område med 0 varer står der
  assert.deepEqual([o["TEST Dag 6"].antal, o["TEST Dag 6"].varer], [0, []]);
  // Den anden butiks varer er ikke med
  assert.ok(!d.omraader.flatMap(navne).includes("TEST B-vare"));
  assert.ok(d.omraader.every((x) => x.kvitteret === null), "intet er kvitteret endnu");

  try {
    // AC2 med piloten slået til: 2 dage før, og reglen er markeret pilot. AC4: kvitteringen med hold og klokkeslæt
    await admin()`UPDATE rabatregel SET aktiv = true WHERE kategori = 'Kød & fisk'`;
    const [k] = await admin()`
      INSERT INTO kvittering (store_id, omraade, rolle, bemaerkning) VALUES (${BUTIK_A.id}, 'Mejeri & køl', 'morgenhold', 'udsolgt')
      RETURNING id, to_char(oprettet AT TIME ZONE 'Europe/Copenhagen', 'HH24:MI') AS kl`;
    d = await hentA();
    o = iOmraade(d);
    assert.deepEqual(navne(o["Kød & fisk"]), ["TEST Hakket oksekød", "TEST Kyllingebryst"]);
    assert.deepEqual(o["Kød & fisk"].regel, { kategori: "Kød & fisk", dageFoer: 2, startRabat: 30, maksRabat: 50, pilot: true });
    assert.deepEqual(o["Mejeri & køl"].kvitteret, { id: k.id, rolle: "morgenhold", kl: k.kl, bemaerkning: "udsolgt" });
  } finally {
    await admin()`UPDATE rabatregel SET aktiv = false WHERE kategori = 'Kød & fisk'`;
    await admin()`DELETE FROM kvittering WHERE store_id = ${BUTIK_A.id}`;
  }
});

const forslag = (x) => ({ anbefaletRabat: x.anbefaletRabat, handling: x.handling, grund: x.grund });
const MANUEL = { anbefaletRabat: null, handling: "manuel vurdering", grund: "Kræver manuel vurdering" };

test("Anbefaling: 60 % kræver manuel vurdering (FR-005)", async () => {
  await medData();
  const b = encodeURIComponent(BUTIK_A.navn);
  const ean = "9900000000013"; // TEST Hakket oksekød: 60 %, 3 -> 3 på præcis 3 timer
  // Dagens liste: 60 % står uændret, uden forslag (K01, K05)
  const kod = (await liste(BUTIK_A.navn)).body.omraader.find((o) => o.omraade === "Kød & fisk").varer.find((v) => v.offerEan === ean);
  assert.equal(kod.rabat, 60);
  assert.deepEqual(kod.anbefaling, MANUEL);
  // Listen kl. 14 (ikke-sælger)
  const ik = (await hent(`/api/ikke-saelger?butik=${b}`)).body.varer.find((v) => v.offerEan === ean);
  assert.ok(ik, "varen sælger ikke (samme antal præcis 3 timer før)");
  assert.equal(ik.rabat, 60);
  assert.deepEqual(forslag(ik), MANUEL);
  // Anbefalingerne, også med filteret handling=manuel vurdering
  const an = (await hent(`/api/anbefalinger?butik=${b}&vare=${ean}`)).body;
  assert.equal(an.anbefalinger.length, 1);
  assert.equal(an.anbefalinger[0].rabat, 60);
  assert.deepEqual(forslag(an.anbefalinger[0]), MANUEL);
  const f = (await hent(`/api/anbefalinger?butik=${b}&handling=${encodeURIComponent("manuel vurdering")}`)).body.anbefalinger;
  assert.ok(f.every((x) => x.handling === "manuel vurdering" && x.anbefaletRabat === null && x.rabat > 50));
  assert.ok(f.some((x) => x.offerEan === ean) && f.some((x) => x.offerEan === PAR_EAN[7]), "60 % og 55 % er med");
});

test("Anbefaling: samme situation giver samme forslag i begge butikker (FR-008)", async () => {
  await medData();
  const efterEan = async (butik) =>
    Object.fromEntries((await hent(`/api/anbefalinger?butik=${encodeURIComponent(butik)}`)).body.anbefalinger.map((x) => [x.offerEan, x]));
  const [a, b] = await Promise.all([efterEan(BUTIK_A.navn), efterEan(BUTIK_B.navn)]);
  assert.ok(PAR_EAN.length >= 10, "mindst 10 par (SC-004)");
  for (const ean of PAR_EAN) {
    assert.ok(a[ean] && b[ean], `${ean} findes i begge butikker`);
    assert.deepEqual({ ...forslag(b[ean]), rabat: b[ean].rabat, regel: b[ean].regel },
      { ...forslag(a[ean]), rabat: a[ean].rabat, regel: a[ean].regel }, `${ean}: samme situation, samme forslag`);
  }
  const handlinger = new Set(PAR_EAN.map((e) => a[e].handling));
  assert.deepEqual([...handlinger].sort(), ["behold", "manuel vurdering", "sæt ned", "ved loftet"], "parrene dækker alle fire handlinger");
});

test("Ikke-sælger: 6 → 8 → 6 og præcis 3 timer (FR-015)", async () => {
  const { tider } = await medData();
  const b = encodeURIComponent(BUTIK_A.navn);
  const ik = async (timer) => (await hent(`/api/ikke-saelger?butik=${b}${timer ? `&timer=${timer}` : ""}`)).body;
  const SKYR = "9900000000011", OKSEKOED = "9900000000013", SMOER = "9900000000015";

  let d = await ik();
  // K06: status, måletid og forældet øverst
  assert.deepEqual([d.status, d.maalt, d.foraeldet, d.timer], ["ok", iMinuttet(tider.n), false, 3]);
  let efterEan = Object.fromEntries(d.varer.map((v) => [v.offerEan, v]));
  // AC1: 6 -> 8 -> 6. Målingen imellem tæller ikke, så skyr sælger ikke. siden er sammenligningsmålingens tidspunkt
  const skyr = efterEan[SKYR];
  assert.ok(skyr, "skyr sælger ikke (6 -> 8 -> 6)");
  assert.deepEqual([skyr.antal, skyr.antalFoer, skyr.siden], [6, 6, iMinuttet(tider.t3)]);
  assert.deepEqual({ anbefaletRabat: skyr.anbefaletRabat, handling: skyr.handling, grund: skyr.grund, pilot: skyr.pilot },
    { anbefaletRabat: 40, handling: "sæt ned", grund: "Antallet er ikke faldet i 3 timer", pilot: false });
  // AC4: en måling præcis 3 timer før tæller med (60 % giver intet forslag, K01)
  assert.ok(efterEan[OKSEKOED], "præcis 3 timer før tæller med");
  assert.deepEqual([efterEan[OKSEKOED].anbefaletRabat, efterEan[OKSEKOED].handling], [null, "manuel vurdering"]);
  // AC2: et fald fjerner varen. AC3: for få målinger står ikke som "sælger ikke"
  assert.ok(!efterEan[PAR_EAN[1]], "5 -> 3 er et fald");
  assert.ok(!efterEan[SMOER], "kun én måling: for få målinger");
  assert.ok(d.varer.every((v) => v.antal >= v.antalFoer && v.butik === BUTIK_A.navn));
  assert.ok(d.varer.every((v) => v.paaListen === false), "intet er på listen endnu");

  // AC9: 2 timer kan vælges. Så er sammenligningen 8 -> 6, og skyr sælger
  d = await ik(2);
  efterEan = Object.fromEntries(d.varer.map((v) => [v.offerEan, v]));
  assert.equal(d.timer, 2);
  assert.ok(!efterEan[SKYR], "8 -> 6 på 2 timer er et fald");
  assert.equal(efterEan[OKSEKOED]?.grund, "Kræver manuel vurdering");
  // timer uden for 1-24 giver 400
  for (const t of ["0", "25", "x", "2.5"]) assert.equal((await hent(`/api/ikke-saelger?butik=${b}&timer=${t}`)).status, 400, `timer=${t}`);

  // FR-016: en vare på dagens genvurderingsliste er markeret
  try {
    await admin()`INSERT INTO genvurdering (store_id, offer_ean) VALUES (${BUTIK_A.id}, ${SKYR})`;
    d = await ik();
    assert.equal(d.varer.find((v) => v.offerEan === SKYR).paaListen, true);
    assert.equal(d.varer.find((v) => v.offerEan === OKSEKOED).paaListen, false);
  } finally {
    await admin()`DELETE FROM genvurdering WHERE store_id = ${BUTIK_A.id}`;
  }
});

// ---------- rabatregler (US5) ----------
async function logInd(brugernavn) {
  const { adgangskoder } = await medData();
  const r = await fetch(BASE + "/api/login", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ brugernavn, adgangskode: adgangskoder[brugernavn] }),
  });
  assert.equal(r.status, 200, `login som ${brugernavn}`);
  return (await r.json()).token;
}
const regelKald = (token, kategori, method, regel) => fetch(`${BASE}/api/rabatregler/${encodeURIComponent(kategori)}`, {
  method, headers: { "content-type": "application/json", authorization: `Bearer ${token}` }, ...(regel ? { body: JSON.stringify(regel) } : {}),
});
const MEJERI = { dageFoer: 1, startRabat: 25, maksRabat: 50, aktiv: true, pilot: false };
const KOED = { dageFoer: 2, startRabat: 30, maksRabat: 50 };

test("Rabatregler: dagens liste og anbefalinger følger en ændret regel (FR-026)", async () => {
  await medData();
  const token = await logInd("souschef-9101");
  const SKYR = "9900000000011", KYLLING = "9900000000019";
  const kod = async () => (await liste(BUTIK_A.navn)).body.omraader.find((o) => o.omraade === "Kød & fisk");
  const anbefaling = async (ean) => (await hent(`/api/anbefalinger?butik=${encodeURIComponent(BUTIK_A.navn)}&vare=${ean}`)).body.anbefalinger[0];
  const gemt = async () => ({
    kvitteret: (await liste(BUTIK_A.navn)).body.omraader.find((o) => o.omraade === "Mejeri & køl").kvitteret,
    genvurderinger: (await hent(`/api/genvurderinger?butikId=${BUTIK_A.id}`)).body,
  });
  try {
    // Gemte kvitteringer og genvurderinger før ændringen (US5 AC4)
    await admin()`INSERT INTO kvittering (store_id, omraade, rolle) VALUES (${BUTIK_A.id}, 'Mejeri & køl', 'morgenhold')`;
    await admin()`INSERT INTO genvurdering (store_id, offer_ean, ny_rabat) VALUES (${BUTIK_A.id}, ${SKYR}, 40)`;
    const foer = await gemt();
    assert.ok(foer.kvitteret && foer.genvurderinger.length === 1);

    // AC1: kødpiloten slået til. Kyllingebrystet i overmorgen kommer på listen med pilot og startrabat 30
    let r = await regelKald(token, "Kød & fisk", "PUT", { ...KOED, aktiv: true, pilot: true });
    assert.equal(r.status, 200);
    assert.deepEqual(await r.json().then((x) => [x.aktiv, x.pilot]), [true, true]);
    let k = await kod();
    assert.deepEqual(navne(k), ["TEST Hakket oksekød", "TEST Kyllingebryst"]);
    assert.deepEqual(k.regel, { kategori: "Kød & fisk", ...KOED, pilot: true });
    assert.deepEqual([(await anbefaling(KYLLING)).pilot, (await anbefaling(KYLLING)).regel], [true, "Kød & fisk"]);

    // Slået fra: Standard gælder, og kyllingebrystet er ikke med
    r = await regelKald(token, "Kød & fisk", "PUT", { ...KOED, aktiv: false, pilot: true });
    assert.equal(r.status, 200);
    k = await kod();
    assert.deepEqual(navne(k), ["TEST Hakket oksekød"]);
    assert.deepEqual([k.regel.kategori, k.regel.pilot], ["Standard", false]);
    assert.deepEqual([(await anbefaling(KYLLING)).pilot, (await anbefaling(KYLLING)).regel], [false, "Standard"]);

    // Slettet: Standard gælder
    assert.equal((await regelKald(token, "Kød & fisk", "DELETE")).status, 204);
    k = await kod();
    assert.deepEqual([navne(k), k.regel.kategori], [["TEST Hakket oksekød"], "Standard"]);

    // Et ændret loft bruges straks i anbefalingen: skyr 25 % sælger ikke, min(25 + 15, 35) = 35
    assert.equal((await anbefaling(SKYR)).anbefaletRabat, 40);
    r = await regelKald(token, "Mejeri & køl", "PUT", { ...MEJERI, maksRabat: 35 });
    assert.equal(r.status, 200);
    const s = await anbefaling(SKYR);
    assert.deepEqual([s.anbefaletRabat, s.handling], [35, "sæt ned"]);
    const mejeri = (await liste(BUTIK_A.navn)).body.omraader.find((o) => o.omraade === "Mejeri & køl");
    assert.equal(mejeri.regel.maksRabat, 35);
    assert.equal(mejeri.varer.find((v) => v.offerEan === SKYR).anbefaling.anbefaletRabat, 35);

    // AC4: de gemte kvitteringer og genvurderinger er uændrede
    assert.deepEqual(await gemt(), foer);
  } finally {
    await regelKald(token, "Mejeri & køl", "PUT", MEJERI);
    await admin()`INSERT INTO rabatregel (kategori, dage_foer, start_rabat, maks_rabat, aktiv, pilot)
      VALUES ('Kød & fisk', 2, 30, 50, false, true)
      ON CONFLICT (kategori) DO UPDATE SET aktiv = false, pilot = true, dage_foer = 2, start_rabat = 30, maks_rabat = 50`;
    await admin()`DELETE FROM kvittering WHERE store_id = ${BUTIK_A.id}`;
    await admin()`DELETE FROM genvurdering WHERE store_id = ${BUTIK_A.id}`;
  }
});

test("Rabatregler: en slettet regel kommer ikke igen ved næste start (FR-023, FR-025)", async () => {
  await medData();
  const token = await logInd("souschef-9101");
  const kategorier = async () => (await hent("/api/rabatregler")).body.map((r) => r.kategori);
  try {
    assert.ok((await kategorier()).includes("Mejeri & køl"));
    assert.equal((await regelKald(token, "Mejeri & køl", "DELETE")).status, 204);
    // Som ved en start: collectoren kører api_tabeller.sql igen (og aendringer_001.sql, der ikke gør noget anden gang)
    korSqlIgen("api_tabeller");
    korSqlIgen("aendringer_001");
    assert.ok(!(await kategorier()).includes("Mejeri & køl"), "den slettede regel er stadig væk");
    assert.equal((await hent("/api/rabatregler/Standard")).status, 200, "Standard er der stadig");
    // Kødpiloten er ikke nulstillet af en ny start
    const koed = (await hent(`/api/rabatregler/${encodeURIComponent("Kød & fisk")}`)).body;
    assert.deepEqual([koed.aktiv, koed.pilot], [false, true]);
  } finally {
    await regelKald(token, "Mejeri & køl", "PUT", MEJERI);
  }
});

// ---------- opfølgning på kvitteringer (US7) ----------
test("Opfølgning: to af tre områder kvitteret, og et fortrudt område mangler (FR-014)", async () => {
  await medData();
  const token = await logInd("souschef-9101");
  const auth = { "content-type": "application/json", authorization: `Bearer ${token}` };
  const kvitter = async (omraade) => {
    const r = await fetch(`${BASE}/api/kvitteringer`, {
      method: "POST", headers: auth, body: JSON.stringify({ butikId: BUTIK_A.id, omraade, rolle: "souschef" }),
    });
    assert.equal(r.status, 201, omraade);
    return (await r.json()).id;
  };
  try {
    const mejeri = await kvitter("Mejeri & køl");
    await kvitter("Kød & fisk");
    const dag6 = await kvitter("TEST Dag 6");
    // AC2: et fortrudt område mangler igen
    assert.equal((await fetch(`${BASE}/api/kvitteringer/${dag6}`, { method: "DELETE", headers: auth })).status, 204);

    // AC1: dagens liste (åben uden login) viser hold og klokkeslæt ved de kvitterede og de andre som manglende
    const d = (await liste(BUTIK_A.navn)).body;
    const k = Object.fromEntries(d.omraader.map((o) => [o.omraade, o.kvitteret]));
    assert.equal(k["Mejeri & køl"].id, mejeri);
    for (const o of ["Mejeri & køl", "Kød & fisk"]) {
      assert.equal(k[o].rolle, "souschef", o);
      assert.match(k[o].kl, /^\d{2}:\d{2}$/, o);
    }
    assert.deepEqual([k["TEST Dag 6"], k.Ukendt], [null, null], "det fortrudte og det ukvitterede område mangler");

    // /kl14: linjen med tallene fra dagens liste og et link til /liste
    const side = await (await fetch(`${BASE}/kl14?butik=${encodeURIComponent(BUTIK_A.navn)}`)).text();
    assert.match(side, /Kvitteret i dag: 2 af 4 områder/);
    assert.ok(side.includes(`href="/liste?butik=${encodeURIComponent(BUTIK_A.navn)}"`), "link til /liste for butikken");
  } finally {
    await admin()`DELETE FROM kvittering WHERE store_id = ${BUTIK_A.id}`;
  }
});

// ---------- udfaldet af genvurderingen (US8) ----------
test("Genvurderinger: opsummering pr. status for butik og periode (FR-020)", async () => {
  await medData();
  const opsummering = async (q) => hent(`/api/genvurderinger/opsummering?${q}`);
  const idagDK = dansk(Date.now()).dato;
  try {
    // 2 afventer, 3 sat ned, 6 solgt og 2 kasseret inden for 14 dage, og 1 solgt for 20 dage siden (uden for standardperioden)
    const statusser = [...Array(2).fill("afventer"), ...Array(3).fill("sat_ned"), ...Array(6).fill("solgt"), ...Array(2).fill("kasseret")];
    for (const [i, status] of statusser.entries()) {
      await admin()`INSERT INTO genvurdering (store_id, offer_ean, status, dato)
        VALUES (${BUTIK_A.id}, ${`88000000000${String(i).padStart(2, "0")}`}, ${status}, ${idagDK}::date - ${i % 14}::int)`;
    }
    await admin()`INSERT INTO genvurdering (store_id, offer_ean, status, dato) VALUES (${BUTIK_A.id}, '8800000000099', 'solgt', ${idagDK}::date - 20)`;

    let r = await opsummering(`butikId=${BUTIK_A.id}`);
    assert.equal(r.status, 200);
    const fra14 = (await admin()`SELECT to_char(${idagDK}::date - 13, 'YYYY-MM-DD') AS d`)[0].d;
    assert.deepEqual(r.body, {
      butikId: BUTIK_A.id, fra: fra14, til: idagDK,
      antal: { afventer: 2, sat_ned: 3, solgt: 6, kasseret: 2 }, andelSolgt: 75,
    });
    // En længere periode tager den gamle med: 7 solgt og 2 kasseret = 77,8
    r = await opsummering(`butikId=${BUTIK_A.id}&fra=${(await admin()`SELECT to_char(${idagDK}::date - 30, 'YYYY-MM-DD') AS d`)[0].d}`);
    assert.deepEqual([r.body.antal.solgt, r.body.andelSolgt], [7, 77.8]);
    // Uden kendt udfald: null. Afventer og sat ned tælles for sig
    r = await opsummering(`butikId=${BUTIK_B.id}`);
    assert.deepEqual([r.body.antal, r.body.andelSolgt], [{ afventer: 0, sat_ned: 0, solgt: 0, kasseret: 0 }, null]);
    // 400 og 404
    assert.equal((await opsummering(`butikId=${BUTIK_A.id}&fra=2026-11-20&til=2026-11-10`)).status, 400, "fra efter til");
    assert.equal((await opsummering("")).status, 400, "butikId mangler");
    assert.equal((await opsummering(`butikId=${BUTIK_A.id}&fra=20-11-2026`)).status, 400, "forkert dato");
    assert.equal((await opsummering("butikId=00000000-0000-4000-8000-0000000000ff")).status, 404, "ukendt butik");

    // AC2: status bliver, når etiketten ikke er i den nyeste måling (TEST Kun dag 7 findes kun i målingen for 7 dage siden)
    const [g] = await admin()`INSERT INTO genvurdering (store_id, offer_ean, status)
      VALUES (${BUTIK_A.id}, '9900000000017', 'sat_ned') RETURNING id`;
    const vist = (await hent(`/api/genvurderinger?butikId=${BUTIK_A.id}`)).body.find((x) => x.offerEan === "9900000000017");
    assert.deepEqual([vist?.id, vist?.status], [g.id, "sat_ned"]);
  } finally {
    await admin()`DELETE FROM genvurdering WHERE store_id IN (${BUTIK_A.id}, ${BUTIK_B.id})`;
  }
});

// ---------- overblik (US6) i butik D ----------
const iD = `butik=${encodeURIComponent(BUTIK_D.navn)}`;

test("Salg: skønnet solgt 9 af 14 og forsvundet (FR-028)", async () => {
  await medData();
  const r = await hent(`/api/salg?gruppe=kategori&${iD}`);
  assert.equal(r.status, 200);
  assert.match(r.body.note, /Skøn/);
  const k = Object.fromEntries(r.body.data.map((x) => [x.kategori, x]));
  const tal = (x) => ({ tilbud: x.tilbud, antal: x.antal, skoennetSolgt: x.skoennetSolgt, andelSolgt: x.andelSolgt, forsvundet: x.forsvundet });
  // AC2: A 8 -> 5 -> 2 (6) og B 4 -> 4 -> 6 -> 3 (3, stigningen tæller ikke). Nævner 8 + 6 = 14
  assert.deepEqual(tal(k["TEST Salg"]), { tilbud: 2, antal: 14, skoennetSolgt: 9, andelSolgt: 64.3, forsvundet: 0 });
  // AC3: en etiket væk efter t3 og en, der er væk i én måling og kommer igen. Forsvundet, ikke solgt
  assert.deepEqual(tal(k["TEST Forsvundet"]), { tilbud: 2, antal: 11, skoennetSolgt: 0, andelSolgt: 0, forsvundet: 2 });
  // Nævneren 0 giver null, ikke 0 og ikke en fejl
  assert.deepEqual(tal(k["TEST Nul"]), { tilbud: 1, antal: 0, skoennetSolgt: 0, andelSolgt: null, forsvundet: 0 });

  // Pr. vare: samme regning, og forsvundet er sand for de to etiketter
  const v = Object.fromEntries((await hent(`/api/salg?gruppe=vare&${iD}&antal=200`)).body.data.map((x) => [x.offerEan, x]));
  assert.deepEqual([v["9900000000041"].skoennetSolgt, v["9900000000041"].antal, v["9900000000041"].forsvundet], [6, 8, false]);
  assert.deepEqual([v["9900000000042"].skoennetSolgt, v["9900000000042"].antal, v["9900000000042"].andelSolgt], [3, 6, 50]);
  assert.deepEqual([v["9900000000043"].forsvundet, v["9900000000044"].forsvundet], [true, true]);
  assert.equal(v["9900000000045"].andelSolgt, null);

  // Filteret på varegruppe
  const f = (await hent(`/api/salg?gruppe=kategori&${iD}&kategori=${encodeURIComponent("TEST Salg")}`)).body.data;
  assert.deepEqual(f.map((x) => x.kategori), ["TEST Salg"]);
});

test("Oversigt: etiketter og niveauer pr. varegruppe (FR-027)", async () => {
  await medData();
  const r = await hent(`/api/oversigt?${iD}`);
  assert.equal(r.status, 200);
  const k = Object.fromEntries(r.body.kategorier.map((x) => [x.kategori, x]));
  // K13: etiketter er forskellige gule etiketter, antal er målinger
  assert.deepEqual([k["TEST Salg"].etiketter, k["TEST Salg"].antal], [2, 7]);
  assert.deepEqual([k["TEST Niveau"].etiketter, k["TEST Niveau"].antal], [5, 5]);
  assert.deepEqual([k["TEST Forsvundet"].etiketter, k["TEST Forsvundet"].antal], [2, 5]);
  // R17: 29,9 under 30, 30 og 49,9 i 30-49 %, 50 og 60 i 50 % og mere. Niveauerne tæller målinger
  assert.deepEqual(r.body.niveauer, ["Under 30 %", "30-49 %", "50 % og mere"]);
  const n = Object.fromEntries(r.body.rabatNiveau.map((x) => [x.kategori, x]));
  assert.deepEqual(n["TEST Niveau"], { kategori: "TEST Niveau", "Under 30 %": 1, "30-49 %": 2, "50 % og mere": 2 });
  assert.deepEqual(n["TEST Salg"], { kategori: "TEST Salg", "Under 30 %": 7, "30-49 %": 0, "50 % og mere": 0 });

  // AC4–AC5: filteret på varegruppe. Niveauerne viser kun den, listen over varegrupper viser stadig alle
  const f = (await hent(`/api/oversigt?${iD}&kategori=${encodeURIComponent("TEST Niveau")}`)).body;
  assert.equal(f.filter.kategori, "TEST Niveau");
  assert.deepEqual(f.rabatNiveau.map((x) => x.kategori), ["TEST Niveau"]);
  assert.ok(f.kategorier.some((x) => x.kategori === "TEST Salg"));
  // Butik D er ikke med i butik A's tal
  const a = (await hent(`/api/oversigt?butik=${encodeURIComponent(BUTIK_A.navn)}`)).body;
  assert.ok(!a.kategorier.some((x) => x.kategori === "TEST Niveau"));
});

// ---------- login (fase 13). I fixturen, fordi testene ellers spærrer eller deaktiverer en rigtig testbruger ----------
const DEAKTIVERET = "Brugeren er deaktiveret. Kontakt administratoren.";
const loginKald = (brugernavn, adgangskode) => fetch(BASE + "/api/login", {
  method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ brugernavn, adgangskode }),
});

test("Login: deaktiveret bruger mister adgangen med det samme (FR-031)", async () => {
  const { adgangskoder } = await medData();
  const NAVN = "souschef-9201";
  const token = await logInd(NAVN);
  const auth = { authorization: `Bearer ${token}`, "content-type": "application/json" };
  const o = await hent(`/api/omraader?butik=${encodeURIComponent(BUTIK_B.navn)}`);
  const omraade = o.body.omraader[0].omraade;
  const antalKvit = async () => Number((await admin()`SELECT count(*) AS n FROM kvittering WHERE store_id = ${BUTIK_B.id}`)[0].n);
  const foer = await antalKvit();
  try {
    // Administratoren deaktiverer brugeren som netto (K15)
    await admin()`UPDATE bruger SET aktiv = false WHERE brugernavn = ${NAVN}`;
    const mig = await fetch(BASE + "/api/mig", { headers: auth });
    assert.equal(mig.status, 401);
    assert.equal((await mig.json()).fejl, DEAKTIVERET);
    const k = await fetch(BASE + "/api/kvitteringer", {
      method: "POST", headers: auth, body: JSON.stringify({ butikId: BUTIK_B.id, omraade, rolle: "souschef", bemaerkning: null }),
    });
    assert.equal(k.status, 401, "næste ændring afvises");
    assert.equal((await k.json()).fejl, DEAKTIVERET);
    assert.equal(await antalKvit(), foer, "intet gemmes");
    // Login afslører ikke, at brugernavnet findes: samme 401 som en forkert adgangskode
    const l = await loginKald(NAVN, adgangskoder[NAVN]);
    assert.equal(l.status, 401);
    assert.equal((await l.json()).fejl, "Forkert brugernavn eller adgangskode");
  } finally {
    await admin()`UPDATE bruger SET aktiv = true WHERE brugernavn = ${NAVN}`;
    await admin()`DELETE FROM login_forsoeg`;
  }
});

// Samme bevis som "Roller: anden butik ..." i api.test.mjs, men med fixturens brugere, så HC-06 også bevises uden souschef-9002
test("Roller: anden butik giver 403 ved kvitteringer og genvurderinger (HC-06)", async () => {
  await medData();
  const tA = await logInd("souschef-9101");
  const tB = await logInd("souschef-9201");
  const kaldSom = (t, sti, method, body) => fetch(BASE + sti, {
    method, headers: { "content-type": "application/json", authorization: `Bearer ${t}` }, ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const o = await hent(`/api/omraader?butik=${encodeURIComponent(BUTIK_A.navn)}`);
  const omraade = o.body.omraader[0].omraade;
  const kr = await kaldSom(tA, "/api/kvitteringer", "POST", { butikId: BUTIK_A.id, omraade, rolle: "souschef", bemaerkning: null });
  assert.equal(kr.status, 201);
  const k = await kr.json();
  const gr = await kaldSom(tA, "/api/genvurderinger", "POST", { butikId: BUTIK_A.id, offerEan: PAR_EAN[0], nyRabat: 40 });
  assert.equal(gr.status, 201);
  const g = await gr.json();
  try {
    assert.equal((await kaldSom(tB, `/api/kvitteringer/${k.id}`, "PUT", { omraade, rolle: "aftenhold", bemaerkning: null })).status, 403, "PUT kvittering");
    assert.equal((await kaldSom(tB, `/api/kvitteringer/${k.id}`, "DELETE")).status, 403, "DELETE kvittering");
    assert.equal((await kaldSom(tB, "/api/genvurderinger", "POST", { butikId: BUTIK_A.id, offerEan: PAR_EAN[1], nyRabat: 30 })).status, 403, "POST genvurdering");
    assert.equal((await kaldSom(tB, `/api/genvurderinger/${g.id}`, "PATCH", { status: "solgt" })).status, 403, "PATCH genvurdering");
    assert.equal((await kaldSom(tB, `/api/genvurderinger/${g.id}`, "PUT", { nyRabat: 20, status: "kasseret", bemaerkning: null })).status, 403, "PUT genvurdering");
    assert.equal((await kaldSom(tB, `/api/genvurderinger/${g.id}`, "DELETE")).status, 403, "DELETE genvurdering");
    const [k2] = await admin()`SELECT rolle FROM kvittering WHERE id = ${k.id}`;
    const [g2] = await admin()`SELECT status, ny_rabat::float AS ny FROM genvurdering WHERE id = ${g.id}`;
    assert.equal(k2?.rolle, "souschef", "kvitteringen er uændret");
    assert.deepEqual(g2, { status: "afventer", ny: 40 }, "genvurderingen er uændret");
    assert.equal(Number((await admin()`SELECT count(*) AS n FROM genvurdering WHERE offer_ean = ${PAR_EAN[1]}`)[0].n), 0, "intet oprettet");
  } finally {
    await admin()`DELETE FROM kvittering WHERE id = ${k.id}`;
    await admin()`DELETE FROM genvurdering WHERE id = ${g.id}`;
  }
});

test("Login: sjette forsøg med rigtig adgangskode giver 429 med minutter (AC5)", async () => {
  const { adgangskoder } = await medData();
  const NAVN = "medarbejder-9201";
  try {
    for (let i = 0; i < 5; i++) assert.equal((await loginKald(NAVN, "forkert-forkert")).status, 401, `forsøg ${i + 1}`);
    const r = await loginKald(NAVN, adgangskoder[NAVN]);
    assert.equal(r.status, 429, "sjette forsøg spærres, også med den rigtige adgangskode");
    const retry = Number(r.headers.get("retry-after"));
    assert.ok(retry > 840 && retry <= 900, `Retry-After op til 15 minutter, fik ${retry}`);
    const b = await r.json();
    assert.equal(b.ventMinutter, 15);
    assert.equal(b.fejl, "For mange forkerte forsøg. Prøv igen om 15 minutter.");
    // Spærringen ligger i databasen (ADR-04) med en nøgle, ikke brugernavnet (HC-10)
    const raekker = await admin()`SELECT noegle, antal FROM login_forsoeg`;
    assert.equal(raekker.length, 1);
    assert.match(raekker[0].noegle, /^[0-9a-f]{64}$/);
    assert.equal(raekker[0].antal, 5);
  } finally {
    await admin()`DELETE FROM login_forsoeg`;
  }
});

test("DB: CHECK afviser ukendt rolle, bemærkning og brugernavn med personnavn (HC-10)", async () => {
  await medData();
  const butik = BUTIK_A.id;
  // Rolle og bemærkning som webserverens bruger
  await iTransaktion(async (tx) => {
    await afvist(tx, (s) => s`INSERT INTO kvittering (store_id, omraade, rolle) VALUES (${butik}, 'Ukendt', 'kassedame')`,
      "ukendt rolle på kvittering");
    await afvist(tx, (s) => s`INSERT INTO kvittering (store_id, omraade, rolle, bemaerkning) VALUES (${butik}, 'Ukendt', 'morgenhold', 'set af en kollega')`,
      "fri tekst som bemærkning på kvittering", "23514", "kvittering_bemaerkning_check");
    await afvist(tx, (s) => s`INSERT INTO genvurdering (store_id, offer_ean, bemaerkning) VALUES (${butik}, '9900000000011', 'ring til lageret')`,
      "fri tekst som bemærkning på genvurdering", "23514", "genvurdering_bemaerkning_check");
    // Kontrol: en fast bemærkning accepteres
    await tx`INSERT INTO kvittering (store_id, omraade, rolle, bemaerkning) VALUES (${butik}, 'Ukendt', 'morgenhold', 'udsolgt')`;
  }, "dashboard_app");

  // Brugernavnet som netto, fordi dashboard_app kun har SELECT på bruger
  await iTransaktion(async (tx) => {
    const ny = (navn, rolle) => (s) => s`INSERT INTO bruger (brugernavn, rolle, store_id, hash) VALUES (${navn}, ${rolle}, ${butik}, 'x')`;
    await afvist(tx, ny("anna-jensen", "medarbejder"), "personnavn som brugernavn", "23514", "bruger_brugernavn_check");
    await afvist(tx, ny("souschef-12", "medarbejder"), "første led er ikke rollen", "23514", "bruger_brugernavn_check");
    await afvist(tx, ny("medarbejder-test", "medarbejder"), "-test-navn", "23514", "bruger_brugernavn_check");
    // Kontrol: rolle og nummer accepteres
    await tx.savepoint(ny("medarbejder-12", "medarbejder"));
  });
});
