// Fixturen (R12, B19): en egen database netto_fixtur med syntetiske data og en egen webserver på 127.0.0.1:3002.
// Bruges af tests/fixtur.test.mjs:  npm run test:fixtur
// I hånden (fra dashboard/):        node --env-file=../postgres-drizzle/.env scripts/fixtur.mjs opret | indlaes | ryd
//
// Krav: netto-postgres og netto-collector kører (docker compose up -d), og imaget madspilds-radaren-web er bygget
// med den nye kode (docker compose build web). Forbindelsen som administrator er DATABASE_URL fra postgres-drizzle/.env
// med databasenavnet skiftet til netto_fixtur. Scriptet sletter aldrig en anden database, og skriver aldrig i data/.
// Den rigtige collector læser kun indsamling i databasen netto, så en bestilling i fixturen kalder aldrig Salling.
import { execFileSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import postgres from "postgres";

export const DB_NAVN = "netto_fixtur";
export const BASE = "http://127.0.0.1:3002";
export const BUTIK_A = { id: "00000000-0000-4000-8000-00000000000a", navn: "TEST Butik A" };
export const BUTIK_B = { id: "00000000-0000-4000-8000-00000000000b", navn: "TEST Butik B" };
// Butik C har kun varer i en ældre måling og 0 i den nyeste (G5)
export const BUTIK_C = { id: "00000000-0000-4000-8000-00000000000c", navn: "TEST Butik C" };
// Butik D har kun varer til overblikket (US6): salg, forsvundne etiketter og rabatniveauer. Ingen brugere
export const BUTIK_D = { id: "00000000-0000-4000-8000-00000000000d", navn: "TEST Butik D" };
export const BRUGERE = [
  { brugernavn: "souschef-9101", rolle: "souschef", butik: BUTIK_A },
  { brugernavn: "medarbejder-9101", rolle: "medarbejder", butik: BUTIK_A },
  { brugernavn: "souschef-9201", rolle: "souschef", butik: BUTIK_B },
  { brugernavn: "medarbejder-9201", rolle: "medarbejder", butik: BUTIK_B },
];

const ROD = resolve(import.meta.dirname, "..", "..");
// Samme rækkefølge som collector/loop.sh (T031)
const SQL_FILER = ["observerede_tabeller", "tableau_maalinger", "api_tabeller", "aendringer_001", "rettigheder"];
const WEB = "netto-web-fixtur";
const MAPPE_I_COLLECTOR = "/tmp/fixtur-data";
const MIN = 60_000, TIME = 60 * MIN, DAG = 24 * TIME;

const docker = (...args) => execFileSync("docker", args, { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] });
const psql = (db, ...args) =>
  docker("exec", "netto-postgres", "psql", "-U", "netto", "-d", db, "-q", "-v", "ON_ERROR_STOP=1", ...args);

// ---------- dansk tid ----------
const DANSK = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Copenhagen", year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});
// Et tidspunkt (ms) i dansk tid: { dato: "ÅÅÅÅ-MM-DD", tid: "TTMM", time: 0-23 }
export function dansk(ms) {
  const p = Object.fromEntries(DANSK.formatToParts(new Date(ms)).map((x) => [x.type, x.value]));
  const time = Number(p.hour) % 24;
  return { dato: `${p.year}-${p.month}-${p.day}`, tid: `${String(time).padStart(2, "0")}${p.minute}`, time };
}
// Et dansk klokkeslæt på en dag som ms (tager højde for sommertid)
export function fraDansk(dato, tt, mm = 0) {
  const [y, m, d] = dato.split("-").map(Number);
  const maal = Date.UTC(y, m - 1, d, tt, mm);
  let g = maal;
  for (let i = 0; i < 3; i++) {
    const v = dansk(g);
    const [vy, vm, vd] = v.dato.split("-").map(Number);
    g += maal - Date.UTC(vy, vm - 1, vd, v.time, Number(v.tid.slice(2)));
  }
  return g;
}

// Uden for kl. 07:00-22:59 giver datastatus og datoskift falske resultater (T019)
export function tjekKlokken(nu = Date.now()) {
  const { time } = dansk(nu);
  if (time < 7 || time > 22) {
    throw new Error(`Fixturen kører kun kl. 07:00-22:59 dansk tid (klokken er ${String(time).padStart(2, "0")}). Prøv igen i dagtimerne`);
  }
}

// ---------- forbindelse som administrator ----------
export function adminUrl() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL mangler. Kør med postgres-drizzle/.env (npm run test:fixtur gør det selv)");
  const u = new URL(url);
  u.pathname = `/${DB_NAVN}`;
  return u.toString();
}
let _admin;
export const admin = () => (_admin ??= postgres(adminUrl(), { max: 2, onnotice: () => {} }));

function sletDatabase(navn) {
  if (navn !== DB_NAVN) throw new Error(`Fixturen nægter at slette databasen "${navn}". Kun ${DB_NAVN} må slettes`);
  psql("postgres", "-c", `DROP DATABASE IF EXISTS ${navn} WITH (FORCE)`);
}

// ---------- opret: tom database med skemaet og en webserver ----------
export async function opret() {
  tjekKlokken();
  const envWeb = join(ROD, "dashboard", ".env.docker.local");
  if (!existsSync(envWeb)) throw new Error("dashboard/.env.docker.local mangler (se dashboard/.env.docker.example)");
  try { docker("image", "inspect", "madspilds-radaren-web"); } catch {
    throw new Error("Imaget madspilds-radaren-web findes ikke. Byg det først: docker compose build web");
  }
  stopWeb();
  await _admin?.end();
  _admin = undefined;
  sletDatabase(DB_NAVN);
  psql("postgres", "-c", `CREATE DATABASE ${DB_NAVN}`);
  docker("exec", "netto-postgres", "mkdir", "-p", "/tmp/fixtur-sql");
  for (const f of SQL_FILER) {
    docker("cp", join(ROD, "postgres-drizzle", "sql", `${f}.sql`), `netto-postgres:/tmp/fixtur-sql/${f}.sql`);
    psql(DB_NAVN, "-f", `/tmp/fixtur-sql/${f}.sql`);
  }
  // Samme image som i drift, men mod fixturen, og med en ny SESSION_SECRET pr. kørsel (-e vinder over --env-file)
  docker("run", "-d", "--rm", "--name", WEB, "--network", "madspilds-radaren_default", "--env-file", envWeb,
    "-e", "PGHOST=db", "-e", "PGPORT=5432", "-e", "PGUSER=dashboard_app", "-e", `PGDATABASE=${DB_NAVN}`,
    "-e", `SESSION_SECRET=${randomBytes(32).toString("base64url")}`, "-e", "COOKIE_SECURE=0",
    "-p", "127.0.0.1:3002:3001", "madspilds-radaren-web");
  await ventPaaWeb();
  return { base: BASE };
}

// Kører én af SQL-filerne igen mod fixturen, som collectoren gør ved hver start (T072, FR-023)
export function korSqlIgen(fil) {
  if (!SQL_FILER.includes(fil)) throw new Error(`Ukendt SQL-fil: ${fil}`);
  docker("cp", join(ROD, "postgres-drizzle", "sql", `${fil}.sql`), `netto-postgres:/tmp/fixtur-sql/${fil}.sql`);
  psql(DB_NAVN, "-f", `/tmp/fixtur-sql/${fil}.sql`);
}

async function ventPaaWeb(sekunder = 60) {
  const slut = Date.now() + sekunder * 1000;
  let sidst = "";
  while (Date.now() < slut) {
    try {
      const r = await fetch(`${BASE}/api/datastatus`);
      if (r.status === 200) return;
      sidst = `status ${r.status}`;
    } catch (e) { sidst = e.cause?.code ?? e.message; }
    await new Promise((ok) => setTimeout(ok, 500));
  }
  let log = "";
  try { log = docker("logs", "--tail", "20", WEB); } catch { /* findes ikke */ }
  throw new Error(`Webserveren i fixturen svarer ikke på /api/datastatus (${sidst}). Er imaget bygget med den nye kode?\n${log}`);
}

function stopWeb() {
  try { docker("rm", "-f", WEB); } catch { /* kører ikke */ }
}

// ---------- indlaes: syntetiske rådata (indlæst med seed.ts i collectoren) og brugere ----------
// Målingerne: d7 = dag -7 kl. 12, d6 = dag -6 kl. 12, t4/t3/t2 = N - 4/3/2 timer, n = N (nu, rundet ned til minuttet).
// Hver vare: slut = [dage fra i dag, tt, mm] for tilbuddets sluttid, antal = { måling: antal på lager }.
// FR-008 (SC-004): 10 ens situationer i butik A og B. Uden kategori og med dato om 5 dage, så de ikke står på dagens liste.
// [rabat, antal pr. måling]: sælger ikke, sælger, for få målinger, ved loftet og over 50 %
const PAR = [
  [10, { t3: 5, n: 5 }], [20, { t3: 5, n: 3 }], [25, { t3: 5, n: 6 }], [30, { n: 4 }], [40, { t3: 2, n: 2 }],
  [45, { t3: 4, n: 1 }], [50, { t3: 3, n: 3 }], [55, { t3: 3, n: 3 }], [35, { n: 2 }], [15, { t4: 6, t3: 5, n: 5 }],
];
export const PAR_EAN = PAR.map((_, i) => `99000000001${String(i).padStart(2, "0")}`);
const PAR_VARER = PAR.map(([rabat, antal], i) => (
  { ean: PAR_EAN[i], vare: `TEST Par ${i + 1}`, kategori: null, rabat, pris: 20, slut: [5, 23, 59], antal }));

export const VARER = {
  [BUTIK_A.navn]: [
    ...PAR_VARER,
    { ean: "9900000000017", vare: "TEST Kun dag 7", kategori: "TEST Kun dag 7>Sub", rabat: 25, pris: 20, slut: [-7, 23, 59], antal: { d7: 4 } },
    { ean: "9900000000016", vare: "TEST Dag 6", kategori: "TEST Dag 6>Sub", rabat: 25, pris: 20, slut: [-6, 23, 59], antal: { d6: 4 } },
    // Sælger ikke: 6 -> 8 -> 6 (samme antal som præcis 3 timer før, FR-015)
    { ean: "9900000000011", vare: "TEST Skyr", kategori: "Mejeri & køl>Yoghurt", rabat: 25, pris: 20, slut: [0, 23, 59], antal: { t3: 6, t2: 8, n: 6 } },
    // Sælger: antallet falder
    { ean: "9900000000012", vare: "TEST Mælk", kategori: "Mejeri & køl>Mælk", rabat: 30, pris: 12, slut: [1, 23, 59], antal: { t4: 10, t3: 9, t2: 7, n: 5 } },
    // Dagens liste (US1 AC1): tre mejerivarer med dato i dag eller i morgen (Skyr, Mælk, Smør) og én om 4 dage
    { ean: "9900000000015", vare: "TEST Smør", kategori: "Mejeri & køl>Smør", rabat: 25, pris: 24, slut: [1, 20, 0], antal: { n: 3 } },
    { ean: "9900000000018", vare: "TEST Ost om 4 dage", kategori: "Mejeri & køl>Ost", rabat: 25, pris: 40, slut: [4, 23, 59], antal: { n: 2 } },
    // US1 AC2: kødvare i overmorgen. Kun på listen, når kødpiloten (2 dage før) er slået til
    { ean: "9900000000019", vare: "TEST Kyllingebryst", kategori: "Kød & fisk>Fjerkræ", rabat: 30, pris: 50, slut: [2, 23, 59], antal: { n: 4 } },
    // Rabat over 50 % (FR-005)
    { ean: "9900000000013", vare: "TEST Hakket oksekød", kategori: "Kød & fisk>Hakket kød", rabat: 60, pris: 50, slut: [0, 23, 59], antal: { t3: 3, n: 3 } },
    // Uden kategori: vises som "Uden kategori"
    { ean: "9900000000014", vare: "TEST Uden kategori", kategori: null, rabat: 20, pris: 10, slut: [0, 23, 59], antal: { n: 2 } },
  ],
  [BUTIK_B.navn]: [
    ...PAR_VARER,
    { ean: "9900000000021", vare: "TEST B-vare", kategori: "TEST Gruppe B>Sub", rabat: 25, pris: 20, slut: [0, 23, 59], antal: { t3: 5, n: 4 } },
  ],
  [BUTIK_C.navn]: [
    // Kun i målingen N - 2 t. Butikken er med i den nyeste måling, men uden nedsatte varer (G5)
    { ean: "9900000000031", vare: "TEST C-vare kun før", kategori: "Mejeri & køl>Yoghurt", rabat: 25, pris: 20, slut: [0, 23, 59], antal: { t2: 3 } },
  ],
  [BUTIK_D.navn]: [
    // FR-028: A 8 -> 5 -> 2 og B 4 -> 4 -> 6 -> 3 giver skønnet solgt 9 af 14 (stigningen tæller ikke)
    { ean: "9900000000041", vare: "TEST Salg A", kategori: "TEST Salg>Sub", rabat: 25, pris: 20, slut: [5, 23, 59], antal: { t3: 8, t2: 5, n: 2 } },
    { ean: "9900000000042", vare: "TEST Salg B", kategori: "TEST Salg>Sub", rabat: 25, pris: 20, slut: [5, 23, 59], antal: { t4: 4, t3: 4, t2: 6, n: 3 } },
    // Forsvundet: væk efter t3, og væk i t3 og tilbage i t2. Ingen af dem tæller som solgt
    { ean: "9900000000043", vare: "TEST Forsvinder", kategori: "TEST Forsvundet>Sub", rabat: 25, pris: 20, slut: [5, 23, 59], antal: { t4: 5, t3: 5 } },
    { ean: "9900000000044", vare: "TEST Kommer igen", kategori: "TEST Forsvundet>Sub", rabat: 25, pris: 20, slut: [5, 23, 59], antal: { t4: 6, t2: 6, n: 6 } },
    // Nævneren 0 giver andel null
    { ean: "9900000000045", vare: "TEST Nul stk", kategori: "TEST Nul>Sub", rabat: 25, pris: 20, slut: [5, 23, 59], antal: { t2: 0, n: 0 } },
    // Rabatniveauerne (R17): under 30, fra og med 30 til under 50, fra og med 50
    ...[29.9, 30, 49.9, 50, 60].map((rabat, i) => (
      { ean: `99000000000${46 + i}`, vare: `TEST Niveau ${rabat}`, kategori: "TEST Niveau>Sub", rabat, pris: 20, slut: [5, 23, 59], antal: { n: 1 } })),
  ],
};
const BUTIKKER = [BUTIK_A, BUTIK_B, BUTIK_C, BUTIK_D];

// Tidspunkterne for målingerne som ms
export function maaletider(nu = Date.now()) {
  const n = Math.floor(nu / MIN) * MIN;
  const middag = fraDansk(dansk(n).dato, 12);
  return {
    d7: fraDansk(dansk(middag - 7 * DAG).dato, 12), d6: fraDansk(dansk(middag - 6 * DAG).dato, 12),
    t4: n - 4 * TIME, t3: n - 3 * TIME, t2: n - 2 * TIME, n,
  };
}

// Rådatafilerne i samme form, som Salling svarer, og som seed.ts læser. Filnavne i dansk tid som hent.sh
export function raadata(nu = Date.now()) {
  const tider = maaletider(nu);
  const middag = fraDansk(dansk(tider.n).dato, 12);
  const filer = {};
  for (const [maaling, ms] of Object.entries(tider)) {
    const { dato, tid } = dansk(ms);
    filer[`${dato}/${tid}.json`] = BUTIKKER.map((b) => ({
      store: { id: b.id, name: b.navn, address: { street: "Testvej 1", zip: "2450", city: "København SV" } },
      clearances: VARER[b.navn].filter((v) => v.antal[maaling] !== undefined).map((v) => {
        const [dag, tt, mm] = v.slut;
        const slutDato = dansk(middag + dag * DAG).dato;
        const ny = Math.round(v.pris * (100 - v.rabat)) / 100;
        return {
          offer: {
            ean: v.ean, originalPrice: v.pris, newPrice: ny, discount: Math.round((v.pris - ny) * 100) / 100,
            percentDiscount: v.rabat, stock: v.antal[maaling], stockUnit: "each",
            startTime: new Date(fraDansk(slutDato, 6)).toISOString(), endTime: new Date(fraDansk(slutDato, tt, mm)).toISOString(),
          },
          product: { ean: v.ean, description: v.vare, categories: v.kategori ? { da: v.kategori } : {} },
        };
      }),
    }));
  }
  return filer;
}

export async function indlaes(nu = Date.now()) {
  tjekKlokken(nu);
  // 1) Filerne skrives i en midlertidig mappe, aldrig i data/
  const mappe = mkdtempSync(join(tmpdir(), "netto-fixtur-"));
  try {
    for (const [navn, indhold] of Object.entries(raadata(nu))) {
      mkdirSync(join(mappe, navn.split("/")[0]), { recursive: true });
      writeFileSync(join(mappe, navn), JSON.stringify(indhold));
    }
    // 2) Indlæses i collectoren med seed.ts og de samme PG-variabler som collector/indsaml.sh, men mod netto_fixtur.
    //    En gammel seed.ts uden DATA_DIR ville læse de rigtige data/ ind i fixturen, så den stopper i stedet (T028)
    try { docker("exec", "netto-collector", "grep", "-q", "DATA_DIR", "/app/postgres-drizzle/src/seed.ts"); } catch {
      throw new Error("netto-collector kører en seed.ts uden DATA_DIR. Byg og start collectoren med den nye kode: docker compose up -d --build collector");
    }
    docker("exec", "netto-collector", "rm", "-rf", MAPPE_I_COLLECTOR);
    docker("cp", mappe, `netto-collector:${MAPPE_I_COLLECTOR}`);
    docker("exec", "netto-collector", "sh", "-c",
      `unset DATABASE_URL; cd /app/postgres-drizzle && PGHOST=db PGPORT=5432 PGUSER=netto ` +
      `PGPASSWORD="\${PGPASSWORD:-$POSTGRES_PASSWORD}" PGDATABASE=${DB_NAVN} DATA_DIR=${MAPPE_I_COLLECTOR} npx tsx src/seed.ts`);
    docker("exec", "netto-collector", "rm", "-rf", MAPPE_I_COLLECTOR);
  } finally {
    rmSync(mappe, { recursive: true, force: true });
  }
  // 3) Brugerne med tilfældige adgangskoder, oprettet med scripts/opret-bruger.mjs
  const adgangskoder = {};
  for (const b of BRUGERE) adgangskoder[b.brugernavn] = await opretBruger(b.brugernavn, b.rolle, b.butik.id);
  return { adgangskoder, tider: maaletider(nu) };
}

// Én bruger med en tilfældig adgangskode, oprettet med scripts/opret-bruger.mjs. Butikken skal findes. Returnerer adgangskoden
export async function opretBruger(brugernavn, rolle, butikId) {
  const pw = randomBytes(18).toString("base64url");
  const ud = execFileSync(process.execPath, [join(ROD, "dashboard", "scripts", "opret-bruger.mjs"), brugernavn, rolle, butikId], {
    encoding: "utf8", env: { ...process.env, NY_ADGANGSKODE: pw },
  });
  await admin().unsafe(ud);
  return pw;
}

// En række i kaldloggen, indsat direkte (collectoren kører ikke mod fixturen). Returnerer id
export async function kald({ art = "planlagt", minutterSiden = 0, resultat = "ok", maaltMinutterSiden = minutterSiden, indsamlingId = null } = {}) {
  const [r] = await admin()`
    INSERT INTO api_kald (art, indsamling_id, startet, afsluttet, http_status, resultat, fil, maalt)
    VALUES (${art}, ${indsamlingId}, now() - make_interval(mins => ${minutterSiden}::int),
            CASE WHEN ${resultat}::text = 'koerer' THEN NULL ELSE now() END,
            CASE ${resultat}::text WHEN 'ok' THEN 200 WHEN 'fejl' THEN 0 END,
            ${resultat}, CASE WHEN ${resultat}::text = 'ok' THEN 'fixtur/0000.json' END,
            CASE WHEN ${resultat}::text = 'ok'
                 THEN (now() AT TIME ZONE 'Europe/Copenhagen') - make_interval(mins => ${maaltMinutterSiden}::int) END)
    RETURNING id`;
  return r.id;
}

// ---------- ryd: stop webserveren og slet databasen ----------
export async function ryd() {
  stopWeb();
  await _admin?.end();
  _admin = undefined;
  sletDatabase(DB_NAVN);
}

// Kørsel i hånden
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const kommando = process.argv[2];
  const fn = { opret, indlaes, ryd }[kommando];
  if (!fn) {
    console.error("Brug: node --env-file=../postgres-drizzle/.env scripts/fixtur.mjs opret | indlaes | ryd");
    process.exit(1);
  }
  try {
    const r = await fn();
    console.log(kommando === "indlaes" ? `Indlæst. Brugere: ${Object.keys(r.adgangskoder).join(", ")}` : `${kommando}: færdig`);
  } finally {
    await _admin?.end();
  }
}
