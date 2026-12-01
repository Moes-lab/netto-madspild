// "Radaren": beregninger oven på målingerne. SQL'en henter de rå værdier fra view'en tableau_dashboard og tabellen
// rabatregel. Den anbefalede rabat regnes ét sted: anbefal() i anbefaling.ts (G12, R5).
// Salget kan kun SKØNNES: et fald i antal mellem to målinger kan være salg, men også kassation eller flytning.
import { sql } from "./db";
import { anbefal, salgFra, type Anbefalet, type Handling } from "./anbefaling";
import { omraadeNavn } from "./tekster";

// Den regel, der gælder for en kategori: kategoriens egen (hvis aktiv), ellers "Standard".
const REGEL = () => sql`
  LEFT JOIN rabatregel rk ON rk.kategori = nu.kategori AND rk.aktiv
  CROSS JOIN rabatregel rs`;

// De rå værdier pr. vare i én måling: målt rabat, antal nu og ved sammenligningsmålingen, dens tidspunkt og den
// gældende regel. Uden `maalt` bruges seneste vellykkede måling for hele postnummeret (R1). Sammenligningsmålingen er
// varens nyeste måling mindst `timer` timer før; præcis `timer` timer tæller med (FR-015). Alt sammenlignes på minuttet.
// Med `dato` kommer kun varer, hvis dato ligger fra `dato` til regelens antal dage før (FR-002).
type Raa = {
  butik: string; offerEan: string; vare: string; kategori: string; prisEfter: number; rabat: number | null;
  antal: number; antalFoer: number | null; siden: string | null; tilbudSlut: string;
  regel: string; dageFoer: number; startRabat: number; maksRabat: number; pilot: boolean; paaListen: boolean;
};
const raa = (timer: number, o: { butik?: string; offerEan?: string; maalt?: string; dato?: string } = {}) => sql<Raa[]>`
  WITH s AS (SELECT ${o.maalt ? sql`${o.maalt}::timestamp` : sql`date_trunc('minute', ${SENESTE()})`} AS m),
  nu AS (
    SELECT d.* FROM tableau_dashboard d CROSS JOIN s
    WHERE date_trunc('minute', d.maalt) = s.m
      ${o.butik ? sql`AND d.butik = ${o.butik}` : sql``}
      ${o.offerEan ? sql`AND d.offer_ean = ${o.offerEan}` : sql``}
  ),
  foer AS (
    SELECT DISTINCT ON (d.butik, d.offer_ean) d.butik, d.offer_ean, d.antal, d.maalt
    FROM tableau_dashboard d JOIN nu ON nu.butik = d.butik AND nu.offer_ean = d.offer_ean CROSS JOIN s
    WHERE date_trunc('minute', d.maalt) <= s.m - make_interval(hours => ${timer}::int)
    ORDER BY d.butik, d.offer_ean, d.maalt DESC
  )
  SELECT nu.butik, nu.offer_ean AS "offerEan", nu.vare, nu.kategori, nu.pris_efter::float AS "prisEfter",
         nu.rabat_pct::float AS rabat, nu.antal::float AS antal,
         foer.antal::float AS "antalFoer", to_char(foer.maalt, 'YYYY-MM-DD"T"HH24:MI') AS siden,
         to_char(nu.tilbud_slut, 'YYYY-MM-DD"T"HH24:MI') AS "tilbudSlut",
         COALESCE(rk.kategori, 'Standard') AS regel, COALESCE(rk.dage_foer, rs.dage_foer) AS "dageFoer",
         COALESCE(rk.start_rabat, rs.start_rabat)::float AS "startRabat",
         COALESCE(rk.maks_rabat, rs.maks_rabat)::float AS "maksRabat",
         COALESCE(rk.pilot, false) AS pilot,
         EXISTS (SELECT 1 FROM genvurdering g JOIN store st ON st.store_id = g.store_id
                 WHERE st.name = nu.butik AND g.offer_ean = nu.offer_ean
                   AND g.dato = (now() AT TIME ZONE 'Europe/Copenhagen')::date) AS "paaListen"
  FROM nu LEFT JOIN foer ON foer.butik = nu.butik AND foer.offer_ean = nu.offer_ean
  ${REGEL()}
  WHERE rs.kategori = 'Standard'
    ${o.dato ? sql`AND nu.tilbud_slut::date BETWEEN ${o.dato}::date AND ${o.dato}::date + COALESCE(rk.dage_foer, rs.dage_foer)` : sql``}
  ORDER BY nu.tilbud_slut, nu.vare`;

// anbefal() på én vare (FR-005–FR-008)
const anbefalFor = (r: Raa, timer: number): Anbefalet =>
  anbefal({ rabat: r.rabat, startRabat: r.startRabat, maksRabat: r.maksRabat, salg: salgFra(r.antal, r.antalFoer), timer });

export type IkkeSaelger = {
  butik: string; offerEan: string; vare: string; kategori: string; rabat: number | null; antal: number;
  antalFoer: number; siden: string; tilbudSlut: string; regel: string; pilot: boolean; paaListen: boolean;
} & Anbefalet;

// Nedsatte varer, hvor antallet ikke er faldet i mindst `timer` timer (grundlaget for genvurderingen kl. 14, FR-015).
// Varer med for få målinger står ikke her.
export async function ikkeSaelger(timer: number, butik?: string): Promise<IkkeSaelger[]> {
  return (await raa(timer, { butik }))
    .filter((r) => salgFra(r.antal, r.antalFoer) === "saelger_ikke")
    .map((r) => ({
      butik: r.butik, offerEan: r.offerEan, vare: r.vare, kategori: r.kategori, rabat: r.rabat, antal: r.antal,
      antalFoer: r.antalFoer!, siden: r.siden!, tilbudSlut: r.tilbudSlut, regel: r.regel, pilot: r.pilot,
      paaListen: r.paaListen, ...anbefalFor(r, timer),
    }));
}

export type Anbefaling = {
  butik: string; offerEan: string; vare: string; kategori: string; rabat: number | null; antal: number; tilbudSlut: string;
  regel: string; startRabat: number; maksRabat: number; pilot: boolean;
} & Anbefalet;

// Det, der skal gøres først, står øverst; derefter nærmeste dato
const PRIORITET: Record<Handling, number> = { "sæt ned": 0, "ved loftet": 1, "manuel vurdering": 2, behold: 3 };

// Anbefalet rabat for hver vare i seneste måling, ud fra rabatreglen og om varen sælger (anbefal()).
export async function anbefalinger(timer: number, butik?: string, offerEan?: string): Promise<Anbefaling[]> {
  return (await raa(timer, { butik, offerEan }))
    .map((r): Anbefaling => ({
      butik: r.butik, offerEan: r.offerEan, vare: r.vare, kategori: r.kategori, rabat: r.rabat, antal: r.antal,
      tilbudSlut: r.tilbudSlut, regel: r.regel, startRabat: r.startRabat, maksRabat: r.maksRabat, pilot: r.pilot,
      ...anbefalFor(r, timer),
    }))
    .sort((a, b) => PRIORITET[a.handling] - PRIORITET[b.handling] || a.tilbudSlut.localeCompare(b.tilbudSlut));
}

export type SalgFilter = { butik?: string; kategori?: string; fra?: string; til?: string };

// Skønnet salg (FR-028, "Beregnede værdier" i data-model.md). Alt er skøn, regnet pr. gul etiket (butik + offer_ean):
//  - skønnet solgt (tæller): summen af alle fald i antal mellem to målinger af etiketten i træk (LAG). Stigninger tæller ikke
//  - antal (nævner): etikettens højeste antal i perioden. Andelen er tæller / nævner, og nævneren 0 giver null
//  - forsvundet: etiketten er i én måling og ikke i den næste måling i perioden. Målingerne gælder hele postnummeret (R1),
//    så en butik uden rækker i en måling har 0 nedsatte varer. Antallet, der forsvandt, tælles ikke som solgt.
//    Pr. varegruppe er forsvundet antal gange, en etiket forsvandt. Pr. vare er det sandt, hvis den forsvandt mindst én gang
// Tider sammenlignes på minuttet, så butikkerne i samme måling har samme tidspunkt.
export async function salg(gruppe: "kategori" | "vare", f: SalgFilter, graense: number) {
  const periode = sql`
    ${f.fra ? sql`AND dato >= ${f.fra}::date` : sql``}
    ${f.til ? sql`AND dato <= ${f.til}::date` : sql``}`;
  const hvor = sql`
    WHERE TRUE
    ${f.butik ? sql`AND butik = ${f.butik}` : sql``}
    ${f.kategori ? sql`AND kategori = ${f.kategori}` : sql``}
    ${periode}`;
  const grund = sql`
    WITH d AS (
      SELECT butik, offer_ean, vare, kategori, date_trunc('minute', maalt) AS maalt, antal, rabat_pct,
             LAG(antal) OVER w AS forrige,
             LEAD(date_trunc('minute', maalt)) OVER w AS egen_naeste
      FROM tableau_dashboard ${hvor}
      WINDOW w AS (PARTITION BY butik, offer_ean ORDER BY maalt)
    ),
    tider AS (
      SELECT m, LEAD(m) OVER (ORDER BY m) AS naeste
      FROM (SELECT DISTINCT date_trunc('minute', maalt) AS m FROM tableau_dashboard WHERE TRUE ${periode}) x
    ),
    v AS (
      SELECT d.butik, d.offer_ean, MAX(d.vare) AS vare, MAX(d.kategori) AS kategori,
             MIN(d.maalt) AS foerst, MAX(d.maalt) AS sidst, COUNT(*) AS maalinger,
             MAX(d.antal) AS maks_antal, SUM(GREATEST(COALESCE(d.forrige, d.antal) - d.antal, 0)) AS faldt,
             COUNT(*) FILTER (WHERE t.naeste IS NOT NULL AND d.egen_naeste IS DISTINCT FROM t.naeste) AS forsvandt,
             ROUND(AVG(d.rabat_pct), 1) AS gns_rabat
      FROM d JOIN tider t ON t.m = d.maalt
      GROUP BY d.butik, d.offer_ean
    )`;
  if (gruppe === "kategori") {
    return sql<SalgKategori[]>`
      ${grund}
      SELECT v.kategori, COUNT(*)::int AS tilbud, SUM(v.maks_antal)::float AS antal, SUM(v.faldt)::float AS "skoennetSolgt",
             ROUND(100.0 * SUM(v.faldt) / NULLIF(SUM(v.maks_antal), 0), 1)::float AS "andelSolgt",
             ROUND(AVG(v.gns_rabat), 1)::float AS "gnsRabat",
             SUM(v.forsvandt)::int AS forsvundet
      FROM v
      GROUP BY v.kategori ORDER BY tilbud DESC, v.kategori`;
  }
  return sql`
    ${grund}
    SELECT v.butik, v.offer_ean AS "offerEan", v.vare, v.kategori, v.maalinger::int AS maalinger,
           to_char(v.foerst, 'YYYY-MM-DD"T"HH24:MI') AS foerst, to_char(v.sidst, 'YYYY-MM-DD"T"HH24:MI') AS sidst,
           v.maks_antal::float AS antal, v.faldt::float AS "skoennetSolgt",
           ROUND(100.0 * v.faldt / NULLIF(v.maks_antal, 0), 1)::float AS "andelSolgt", v.gns_rabat::float AS "gnsRabat",
           (v.forsvandt > 0) AS forsvundet
    FROM v
    ORDER BY v.faldt DESC, v.maks_antal DESC
    LIMIT ${graense}`;
}

export type SalgKategori = {
  kategori: string; tilbud: number; antal: number; skoennetSolgt: number; andelSolgt: number | null; gnsRabat: number | null; forsvundet: number;
};

export type Regel = { kategori: string; dageFoer: number; startRabat: number; maksRabat: number; pilot: boolean };
export type ListeVare = {
  offerEan: string; vare: string; prisEfter: number; rabat: number | null; antal: number; tilbudSlut: string; anbefaling: Anbefalet;
};
export type Kvitteret = { id: number; rolle: string; kl: string; bemaerkning: string | null };
export type ListeOmraade = {
  omraade: string; navn: string; dageFoer: number; antal: number; regel: Regel; kvitteret: Kvitteret | null; varer: ListeVare[];
};
export type DagensListe = {
  butik: string; butikId: string; dato: string; status: Datastatus["status"]; maalt: string | null; foraeldet: boolean;
  antalVarer: number; omraader: ListeOmraade[];
};

// K05: dagens liste for én butik (FR-001–FR-004, FR-022, FR-034). null = ukendt butik.
//  - Listen bygger på seneste vellykkede måling for hele postnummeret (R1). Har butikken 0 nedsatte varer i den,
//    vises 0 varer og ikke varer fra en ældre måling (G5). For en tidligere dato bruges dagens sidste måling.
//  - Alle butikkens områder (K07) står der, også med 0 varer. Rækkefølge: områder med varer (flest først),
//    så områder uden varer, og Uden kategori (Ukendt) altid sidst. Varerne står med nærmeste dato først.
//  - Reglen for et område er varegruppens regel, hvis den er slået til, ellers Standard (FR-022). pilot vises kun ved
//    en pilotregel, der er slået til (FR-025).
export async function dagensListe(butik: string, dato: string): Promise<DagensListe | null> {
  const omr = await omraader(butik);
  if (!omr) return null;
  const status = await datastatus();
  const idag = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Copenhagen" });
  let maalt = status.senesteMaaling;
  if (dato < idag) {
    const [r] = await sql<{ m: string | null }[]>`
      SELECT to_char(MAX(maalt), 'YYYY-MM-DD"T"HH24:MI') AS m FROM tableau_dashboard WHERE dato <= ${dato}::date`;
    maalt = r.m;
  }
  const [regler, raaVarer, kvitteringer] = await Promise.all([
    sql<{ kategori: string; dage_foer: number; start_rabat: number; maks_rabat: number; aktiv: boolean; pilot: boolean }[]>`
      SELECT kategori, dage_foer, start_rabat::float AS start_rabat, maks_rabat::float AS maks_rabat, aktiv, pilot FROM rabatregel`,
    maalt ? raa(3, { butik, maalt, dato }) : Promise.resolve([] as Raa[]),
    sql<(Kvitteret & { omraade: string })[]>`
      SELECT id, omraade, rolle, bemaerkning, to_char(oprettet AT TIME ZONE 'Europe/Copenhagen', 'HH24:MI') AS kl
      FROM kvittering WHERE store_id = ${omr.butikId} AND dato = ${dato}::date`,
  ]);

  // Anbefalingen pr. vare med standardtidsrummet på 3 timer (FR-015)
  const varer = raaVarer.map((r) => ({
    omraade: r.kategori, offerEan: r.offerEan, vare: r.vare, prisEfter: r.prisEfter, rabat: r.rabat, antal: r.antal,
    tilbudSlut: r.tilbudSlut, anbefaling: anbefalFor(r, 3),
  }));
  const standard = regler.find((r) => r.kategori === "Standard")!;
  const regelFor = (omraade: string): Regel => {
    const r = regler.find((x) => x.kategori === omraade && x.aktiv) ?? standard;
    return { kategori: r.kategori, dageFoer: r.dage_foer, startRabat: r.start_rabat, maksRabat: r.maks_rabat, pilot: r !== standard && r.pilot };
  };
  const navne = [...new Set([...omr.omraader.map((o) => o.omraade), ...varer.map((v) => v.omraade)])];
  const liste = navne.map((o): ListeOmraade => {
    const regel = regelFor(o);
    const egne = varer.filter((v) => v.omraade === o).map(({ omraade: _o, ...v }) => v);
    const k = kvitteringer.find((x) => x.omraade === o);
    return {
      omraade: o, navn: omraadeNavn(o), dageFoer: regel.dageFoer, antal: egne.length, regel,
      kvitteret: k ? { id: k.id, rolle: k.rolle, kl: k.kl, bemaerkning: k.bemaerkning } : null,
      varer: egne,
    };
  });
  liste.sort((a, b) =>
    Number(a.omraade === "Ukendt") - Number(b.omraade === "Ukendt") ||
    Number(b.antal > 0) - Number(a.antal > 0) ||
    b.antal - a.antal ||
    a.navn.localeCompare(b.navn, "da"));
  return { butik, butikId: omr.butikId, dato, status: status.status, maalt, foraeldet: status.foraeldet, antalVarer: varer.length, omraader: liste };
}

// Butikkernes navne til butiksvalget (fælles regel 9)
export async function butikker(): Promise<string[]> {
  return (await sql<{ name: string }[]>`SELECT DISTINCT name FROM store ORDER BY name`).map((r) => r.name);
}

// ---------- seneste måling, datastatus og områder (data-model.md, "Beregnede værdier") ----------

// Seneste vellykkede måling (R1, FR-030): den nyeste af kaldloggens ok-kald og målingerne selv, i dansk tid.
// Én måling dækker hele postnummeret, så den gælder alle butikker.
const SENESTE = () => sql`
  GREATEST((SELECT MAX(maalt) FROM api_kald WHERE resultat = 'ok'), (SELECT MAX(maalt) FROM tableau_dashboard))`;

// Er den gule etiket med i butikkens seneste vellykkede måling (K10, FR-017)?
export async function etiketISenesteMaaling(butikId: string, offerEan: string): Promise<boolean> {
  const [r] = await sql`
    SELECT 1 FROM tableau_dashboard d JOIN store s ON s.name = d.butik
    WHERE s.store_id = ${butikId} AND d.offer_ean = ${offerEan}
      AND date_trunc('minute', d.maalt) = date_trunc('minute', ${SENESTE()}) LIMIT 1`;
  return !!r;
}

export async function senesteMaaling(): Promise<string | null> {
  const [r] = await sql<{ m: string | null }[]>`SELECT to_char(${SENESTE()}, 'YYYY-MM-DD"T"HH24:MI') AS m`;
  return r.m;
}

// Bestil en ekstra måling (K03, US10, FR-029, HC-08). Ventetiden er 15 minutter fra seneste kald til Salling, også et fejlet
// (MAX(api_kald.startet)). Uden kald regnes den fra seneste måling. Alt sker i én transaktion med en lås (G26), så to
// samtidige bestillinger ikke begge oprettes: den anden ser den første og får "venter".
export const VENTETID_SEKUNDER = 15 * 60;
export type Bestilling =
  | { udfald: "oprettet" | "venter"; id: number }
  | { udfald: "vent"; sekunder: number; dataAlderMinutter: number | null };

export async function bestilMaaling(): Promise<Bestilling> {
  return sql.begin(async (tx) => {
    await tx`SELECT pg_advisory_xact_lock(hashtext('indsamling'))`;
    const [aaben] = await tx<{ id: number }[]>`
      SELECT id FROM indsamling WHERE status IN ('afventer', 'koerer') ORDER BY id LIMIT 1`;
    if (aaben) return { udfald: "venter" as const, id: aaben.id };
    const [v] = await tx<{ sek: number | null; alder: number | null }[]>`
      WITH m AS (SELECT ${SENESTE()} AS m)
      SELECT ceil(extract(epoch FROM COALESCE((SELECT MAX(startet) FROM api_kald), m.m AT TIME ZONE 'Europe/Copenhagen')
                  + make_interval(secs => ${VENTETID_SEKUNDER}) - now()))::int AS sek,
             floor(extract(epoch FROM (now() AT TIME ZONE 'Europe/Copenhagen') - m.m) / 60)::int AS alder
      FROM m`;
    if (v.sek !== null && v.sek > 0) return { udfald: "vent" as const, sekunder: v.sek, dataAlderMinutter: v.alder };
    const [{ id }] = await tx<{ id: number }[]>`INSERT INTO indsamling DEFAULT VALUES RETURNING id`;
    return { udfald: "oprettet" as const, id };
  });
}

export type Datastatus = {
  status: "ok" | "foraeldet" | "ingen_data";
  senesteMaaling: string | null;
  dataAlderMinutter: number | null;
  foraeldet: boolean;
  senesteKald: { tidspunkt: string; art: "planlagt" | "manuel"; resultat: "koerer" | "ok" | "fejl" } | null;
  kanBestillesOmMinutter: number;
};

// K08: hvor gamle tallene er, og hvornår der kan bestilles igen.
//  - foraeldet: kl. 07:00-22:59, og seneste vellykkede måling er over 120 minutter gammel (FR-034, NFR-001)
//  - ventetid: 15 minutter fra seneste kald, også et fejlet (K03, HC-08). Uden kald regnes fra seneste måling
export async function datastatus(): Promise<Datastatus> {
  const [r] = await sql<{
    m: string | null; alder: number | null; time: number; kald_tid: string | null; art: string | null;
    resultat: string | null; vent: number | null;
  }[]>`
    WITH nu AS (SELECT now() AT TIME ZONE 'Europe/Copenhagen' AS t),
    m AS (SELECT ${SENESTE()} AS m),
    k AS (SELECT startet AT TIME ZONE 'Europe/Copenhagen' AS t, art, resultat FROM api_kald ORDER BY startet DESC, id DESC LIMIT 1)
    SELECT to_char(m.m, 'YYYY-MM-DD"T"HH24:MI') AS m,
           floor(extract(epoch FROM nu.t - m.m) / 60)::int AS alder,
           extract(hour FROM nu.t)::int AS time,
           to_char(k.t, 'YYYY-MM-DD"T"HH24:MI') AS kald_tid, k.art, k.resultat,
           LEAST(15, GREATEST(0, ceil(15 - extract(epoch FROM nu.t - COALESCE(k.t, m.m)) / 60)))::int AS vent
    FROM nu CROSS JOIN m LEFT JOIN k ON TRUE`;
  const status = r.m === null ? "ingen_data" : r.time >= 7 && r.time <= 22 && (r.alder ?? 0) > 120 ? "foraeldet" : "ok";
  return {
    status,
    senesteMaaling: r.m,
    dataAlderMinutter: r.m === null ? null : Math.max(0, r.alder ?? 0),
    foraeldet: status === "foraeldet",
    senesteKald: r.kald_tid
      ? { tidspunkt: r.kald_tid, art: r.art as "planlagt" | "manuel", resultat: r.resultat as "koerer" | "ok" | "fejl" }
      : null,
    kanBestillesOmMinutter: r.vent ?? 0,   // ingen kald og ingen måling: der kan bestilles nu
  };
}

export type Omraade = { omraade: string; navn: string };

// K07: butikkens områder fra radar_omraader (varegrupper fra de seneste 7 dage og Ukendt). null = ukendt butik.
export async function omraader(butik: string): Promise<{ butik: string; butikId: string; omraader: Omraade[] } | null> {
  const [s] = await sql<{ store_id: string }[]>`SELECT store_id FROM store WHERE name = ${butik} ORDER BY store_id LIMIT 1`;
  if (!s) return null;
  const rows = await sql<{ omraade: string }[]>`
    SELECT omraade FROM radar_omraader WHERE store_id = ${s.store_id}
    ORDER BY (omraade = 'Ukendt'), omraade`;
  return { butik, butikId: s.store_id, omraader: rows.map((r) => ({ omraade: r.omraade, navn: omraadeNavn(r.omraade) })) };
}

// Findes butikken (navnet, som det står i målingerne)?
export async function findesButik(navn: string) {
  const [b] = await sql`SELECT 1 FROM store WHERE name = ${navn}`;
  return !!b;
}

// Antal timer fra adressen: heltal 1-24, standard 3
export function timer(v: string | null): number | null {
  if (v === null) return 3;
  const n = Number(v);
  return Number.isInteger(n) && n >= 1 && n <= 24 ? n : null;
}

// K09, FR-020, SC-007: antal genvurderinger pr. status for én butik i perioden fra–til (begge med). null = ukendt butik.
// andelSolgt er solgt / (solgt + kasseret) i procent med én decimal, eller null uden kendt udfald. Afventer og sat ned
// tælles for sig.
export type Opsummering = {
  butikId: string; fra: string; til: string;
  antal: { afventer: number; sat_ned: number; solgt: number; kasseret: number }; andelSolgt: number | null;
};
export async function genvurderingOpsummering(butikId: string, fra: string, til: string): Promise<Opsummering | null> {
  const [s] = await sql`SELECT 1 FROM store WHERE store_id = ${butikId}`;
  if (!s) return null;
  const [r] = await sql<{ afventer: number; sat_ned: number; solgt: number; kasseret: number }[]>`
    SELECT COUNT(*) FILTER (WHERE status = 'afventer')::int AS afventer,
           COUNT(*) FILTER (WHERE status = 'sat_ned')::int  AS sat_ned,
           COUNT(*) FILTER (WHERE status = 'solgt')::int    AS solgt,
           COUNT(*) FILTER (WHERE status = 'kasseret')::int AS kasseret
    FROM genvurdering
    WHERE store_id = ${butikId} AND dato BETWEEN ${fra}::date AND ${til}::date`;
  const kendt = r.solgt + r.kasseret;
  return {
    butikId, fra, til,
    antal: { afventer: r.afventer, sat_ned: r.sat_ned, solgt: r.solgt, kasseret: r.kasseret },
    andelSolgt: kendt ? Math.round((1000 * r.solgt) / kendt) / 10 : null,
  };
}