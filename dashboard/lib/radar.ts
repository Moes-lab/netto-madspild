// "Radaren": beregninger oven på målingerne. Alt regnes i SQL ud fra view'en tableau_dashboard og tabellen rabatregel.
// Salget kan kun SKØNNES: et fald i antal mellem to målinger kan være salg, men også kassation eller flytning.
import { sql } from "./db";

// Den regel, der gælder for en kategori: kategoriens egen (hvis aktiv), ellers "Standard".
const REGEL = () => sql`
  LEFT JOIN rabatregel rk ON rk.kategori = nu.kategori AND rk.aktiv
  CROSS JOIN rabatregel rs`;
const REGEL_FELTER = () => sql`
  COALESCE(rk.kategori, 'Standard') AS regel, COALESCE(rk.dage_foer, rs.dage_foer) AS dage_foer,
  COALESCE(rk.start_rabat, rs.start_rabat)::float AS start_rabat, COALESCE(rk.maks_rabat, rs.maks_rabat)::float AS maks_rabat`;

// Varerne i hver butiks seneste måling, sammenlignet med samme vare mindst `timer` timer før.
const NU_OG_FOER = (timer: number, butik?: string) => sql`
  WITH seneste AS (
    SELECT butik, MAX(maalt) AS m FROM tableau_dashboard ${butik ? sql`WHERE butik = ${butik}` : sql``} GROUP BY butik
  ),
  nu AS (SELECT d.* FROM tableau_dashboard d JOIN seneste s ON s.butik = d.butik AND d.maalt = s.m),
  foer AS (
    SELECT DISTINCT ON (d.butik, d.offer_ean) d.butik, d.offer_ean, d.antal, d.maalt, d.rabat_pct
    FROM tableau_dashboard d JOIN seneste s ON s.butik = d.butik
    WHERE d.maalt <= s.m - make_interval(hours => ${timer}::int)
    ORDER BY d.butik, d.offer_ean, d.maalt DESC
  )`;

export type IkkeSaelger = {
  butik: string; offerEan: string; vare: string; kategori: string; rabat: number; antal: number;
  antalFoer: number; siden: string; tilbudSlut: string; anbefaletRabat: number; regel: string; paaListen: boolean;
};

// Nedsatte varer, hvor antallet ikke er faldet i mindst `timer` timer (grundlaget for genvurderingen kl. 14).
export async function ikkeSaelger(timer: number, butik?: string) {
  return sql<IkkeSaelger[]>`
    ${NU_OG_FOER(timer, butik)}
    SELECT nu.butik, nu.offer_ean AS "offerEan", nu.vare, nu.kategori, nu.rabat_pct::float AS rabat, nu.antal::float AS antal,
           foer.antal::float AS "antalFoer", to_char(foer.maalt, 'YYYY-MM-DD"T"HH24:MI') AS siden,
           to_char(nu.tilbud_slut, 'YYYY-MM-DD"T"HH24:MI') AS "tilbudSlut",
           LEAST(nu.rabat_pct + 15, COALESCE(rk.maks_rabat, rs.maks_rabat))::float AS "anbefaletRabat",
           COALESCE(rk.kategori, 'Standard') AS regel,
           EXISTS (SELECT 1 FROM genvurdering g JOIN store st ON st.store_id = g.store_id
                   WHERE st.name = nu.butik AND g.offer_ean = nu.offer_ean
                     AND g.dato = (now() AT TIME ZONE 'Europe/Copenhagen')::date) AS "paaListen"
    FROM nu JOIN foer ON foer.butik = nu.butik AND foer.offer_ean = nu.offer_ean
    ${REGEL()}
    WHERE rs.kategori = 'Standard' AND nu.antal >= foer.antal
    ORDER BY nu.tilbud_slut, nu.rabat_pct`;
}

export type Anbefaling = {
  butik: string; offerEan: string; vare: string; kategori: string; rabat: number; antal: number; tilbudSlut: string;
  regel: string; startRabat: number; maksRabat: number; anbefaletRabat: number; handling: string; grund: string;
};

// Anbefalet rabat for hver vare i seneste måling, ud fra rabatreglen og om varen sælger.
//  1) Sælger ikke (uændret antal i mindst `timer` timer): +15 procentpoint, højst regelens loft
//  2) Rabat under regelens startrabat: op til startrabatten
//  3) Ellers: behold
export async function anbefalinger(timer: number, butik?: string, offerEan?: string) {
  return sql<Anbefaling[]>`
    ${NU_OG_FOER(timer, butik)},
    beregnet AS (
      SELECT nu.*, foer.antal AS antal_foer, ${REGEL_FELTER()}
      FROM nu LEFT JOIN foer ON foer.butik = nu.butik AND foer.offer_ean = nu.offer_ean
      ${REGEL()}
      WHERE rs.kategori = 'Standard' ${offerEan ? sql`AND nu.offer_ean = ${offerEan}` : sql``}
    )
    SELECT butik, offer_ean AS "offerEan", vare, kategori, rabat_pct::float AS rabat, antal::float AS antal,
           to_char(tilbud_slut, 'YYYY-MM-DD"T"HH24:MI') AS "tilbudSlut", regel,
           start_rabat AS "startRabat", maks_rabat AS "maksRabat",
           CASE WHEN antal_foer IS NOT NULL AND antal >= antal_foer THEN LEAST(rabat_pct + 15, maks_rabat)
                WHEN rabat_pct < start_rabat THEN start_rabat
                ELSE rabat_pct END::float AS "anbefaletRabat",
           CASE WHEN antal_foer IS NOT NULL AND antal >= antal_foer AND rabat_pct < maks_rabat THEN 'sæt ned'
                WHEN antal_foer IS NOT NULL AND antal >= antal_foer THEN 'ved loftet'
                WHEN rabat_pct < start_rabat THEN 'sæt ned'
                ELSE 'behold' END AS handling,
           CASE WHEN antal_foer IS NOT NULL AND antal >= antal_foer THEN 'Antallet er ikke faldet i ' || ${timer}::text || ' timer'
                WHEN rabat_pct < start_rabat THEN 'Rabatten er under regelens startrabat'
                WHEN antal_foer IS NULL THEN 'Ny vare: for få målinger til at se salget'
                ELSE 'Varen sælger' END AS grund
    FROM beregnet
    ORDER BY (CASE WHEN antal_foer IS NOT NULL AND antal >= antal_foer THEN 0 WHEN rabat_pct < start_rabat THEN 1 ELSE 2 END),
             tilbud_slut`;
}

export type SalgFilter = { butik?: string; kategori?: string; fra?: string; til?: string };

// Skønnet salg: summen af alle fald i antal mellem to målinger af samme tilbud.
export async function salg(gruppe: "kategori" | "vare", f: SalgFilter, graense: number) {
  const hvor = sql`
    WHERE TRUE
    ${f.butik ? sql`AND butik = ${f.butik}` : sql``}
    ${f.kategori ? sql`AND kategori = ${f.kategori}` : sql``}
    ${f.fra ? sql`AND dato >= ${f.fra}::date` : sql``}
    ${f.til ? sql`AND dato <= ${f.til}::date` : sql``}`;
  const grund = sql`
    WITH d AS (
      SELECT butik, offer_ean, vare, kategori, maalt, antal, rabat_pct,
             LAG(antal) OVER (PARTITION BY butik, offer_ean ORDER BY maalt) AS forrige
      FROM tableau_dashboard ${hvor}
    ),
    sidste AS (SELECT butik, MAX(maalt) AS m FROM tableau_dashboard ${hvor} GROUP BY butik),
    v AS (
      SELECT d.butik, d.offer_ean, MAX(d.vare) AS vare, MAX(d.kategori) AS kategori,
             MIN(d.maalt) AS foerst, MAX(d.maalt) AS sidst, COUNT(*) AS maalinger,
             MAX(d.antal) AS maks_antal, SUM(GREATEST(COALESCE(d.forrige, d.antal) - d.antal, 0)) AS faldt,
             ROUND(AVG(d.rabat_pct), 1) AS gns_rabat
      FROM d GROUP BY d.butik, d.offer_ean
    )`;
  if (gruppe === "kategori") {
    return sql`
      ${grund}
      SELECT v.kategori, COUNT(*)::int AS tilbud, SUM(v.maks_antal)::float AS antal, SUM(v.faldt)::float AS "skoennetSolgt",
             ROUND(100.0 * SUM(v.faldt) / NULLIF(SUM(v.maks_antal), 0), 1)::float AS "andelSolgt",
             ROUND(AVG(v.gns_rabat), 1)::float AS "gnsRabat",
             COUNT(*) FILTER (WHERE v.sidst < s.m)::int AS forsvundet
      FROM v JOIN sidste s ON s.butik = v.butik
      GROUP BY v.kategori ORDER BY tilbud DESC`;
  }
  return sql`
    ${grund}
    SELECT v.butik, v.offer_ean AS "offerEan", v.vare, v.kategori, v.maalinger::int AS maalinger,
           to_char(v.foerst, 'YYYY-MM-DD"T"HH24:MI') AS foerst, to_char(v.sidst, 'YYYY-MM-DD"T"HH24:MI') AS sidst,
           v.maks_antal::float AS antal, v.faldt::float AS "skoennetSolgt",
           ROUND(100.0 * v.faldt / NULLIF(v.maks_antal, 0), 1)::float AS "andelSolgt", v.gns_rabat::float AS "gnsRabat",
           (v.sidst < s.m) AS forsvundet
    FROM v JOIN sidste s ON s.butik = v.butik
    ORDER BY v.faldt DESC, v.maks_antal DESC
    LIMIT ${graense}`;
}

export type ListeVare = { omraade: string; offerEan: string; vare: string; rabat: number; antal: number; tilbudSlut: string; dageFoer: number };

// Dagens liste: nedsatte varer, hvis tilbud slutter inden for regelens antal dage (kød: 2 dage, ellers i dag og i morgen).
export async function dagensListe(butik: string, dato: string) {
  const varer = await sql<ListeVare[]>`
    WITH seneste AS (
      SELECT MAX(maalt) AS m FROM tableau_dashboard WHERE butik = ${butik} AND dato <= ${dato}::date
    ),
    nu AS (SELECT d.* FROM tableau_dashboard d, seneste s WHERE d.butik = ${butik} AND d.maalt = s.m)
    SELECT nu.kategori AS omraade, nu.offer_ean AS "offerEan", nu.vare, nu.rabat_pct::float AS rabat, nu.antal::float AS antal,
           to_char(nu.tilbud_slut, 'YYYY-MM-DD"T"HH24:MI') AS "tilbudSlut", COALESCE(rk.dage_foer, rs.dage_foer) AS "dageFoer"
    FROM nu ${REGEL()}
    WHERE rs.kategori = 'Standard'
      AND nu.tilbud_slut::date BETWEEN ${dato}::date AND ${dato}::date + COALESCE(rk.dage_foer, rs.dage_foer)
    ORDER BY nu.kategori, nu.tilbud_slut`;
  const kvitteret = await sql<{ omraade: string; rolle: string; oprettet: string }[]>`
    SELECT k.omraade, k.rolle, to_char(k.oprettet AT TIME ZONE 'Europe/Copenhagen', 'HH24:MI') AS oprettet
    FROM kvittering k JOIN store s ON s.store_id = k.store_id
    WHERE s.name = ${butik} AND k.dato = ${dato}::date`;
  const omraader = [...new Set(varer.map((v) => v.omraade))].map((o) => {
    const k = kvitteret.find((x) => x.omraade === o);
    return {
      omraade: o,
      dageFoer: varer.find((v) => v.omraade === o)!.dageFoer,
      kvitteret: k ? { rolle: k.rolle, kl: k.oprettet } : null,
      varer: varer.filter((v) => v.omraade === o).map(({ omraade: _o, dageFoer: _d, ...v }) => v),
    };
  });
  return { butik, dato, antalVarer: varer.length, omraader };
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
