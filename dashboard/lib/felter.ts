// SELECT-felter, der bruges af flere endpoints (route-filer må kun eksportere HTTP-metoder).
// kommentar_udgaaet og oprettet_af vises aldrig (K04, R7, D2).
import { sql } from "./db";
import { konflikt } from "./api";
import { vis } from "./tekster";

export const MAALING_FELTER = () => sql`
  measurement_id AS id, to_char(maalt, 'YYYY-MM-DD"T"HH24:MI') AS maalt, butik, kategori, underkategori, vare,
  product_ean AS "productEan", offer_ean AS "offerEan", pris_foer::float AS "prisFoer", pris_efter::float AS "prisEfter",
  rabat_pct::float AS rabat, antal::float AS antal, to_char(tilbud_slut, 'YYYY-MM-DD"T"HH24:MI') AS "tilbudSlut"`;

export const KVITTERING_SELECT = () => sql`
  SELECT k.id, k.store_id AS "butikId", s.name AS butik, k.omraade, to_char(k.dato, 'YYYY-MM-DD') AS dato,
         k.rolle, k.bemaerkning, to_char(k.oprettet AT TIME ZONE 'Europe/Copenhagen', 'YYYY-MM-DD"T"HH24:MI') AS oprettet
  FROM kvittering k JOIN store s ON s.store_id = k.store_id`;

// Er området et af butikkens (K02, HC-02)? Samme opslag som triggeren kvittering_omraade_i_butik, der er sidste værn.
export async function omraadeIButik(butikId: string, omraade: string): Promise<boolean> {
  const [r] = await sql`SELECT 1 FROM radar_omraader WHERE store_id = ${butikId} AND omraade = ${omraade}`;
  return !!r;
}

// 409 efter K11, hvis området allerede er kvitteret den dag: hold, klokkeslæt og Location til den eksisterende (FR-011).
// null = ingen anden kvittering. `undtagen` er kvitteringen selv ved PUT.
export async function kvitteringKonflikt(butikId: string, omraade: string, dato: string, undtagen = 0) {
  const [e] = await sql<{ id: number; rolle: string; kl: string }[]>`
    SELECT id, rolle, to_char(oprettet AT TIME ZONE 'Europe/Copenhagen', 'HH24:MI') AS kl FROM kvittering
    WHERE store_id = ${butikId} AND omraade = ${omraade} AND dato = ${dato}::date AND id <> ${undtagen}`;
  if (!e) return null;
  return konflikt(`Området er allerede kvitteret i dag kl. ${e.kl} af ${vis("rolle", e.rolle)}.`,
    { id: e.id, rolle: e.rolle, kl: e.kl }, `/api/kvitteringer/${e.id}`);
}

// 409 efter K10, hvis varen allerede står på butikkens genvurderingsliste den dag. null = ikke på listen
export async function genvurderingKonflikt(butikId: string, offerEan: string, dato: string) {
  const [e] = await sql<{ id: number; status: string }[]>`
    SELECT id, status FROM genvurdering WHERE store_id = ${butikId} AND offer_ean = ${offerEan} AND dato = ${dato}::date`;
  if (!e) return null;
  return konflikt("Varen står allerede på genvurderingslisten i dag.", { id: e.id, status: e.status }, `/api/genvurderinger/${e.id}`);
}

export const GENVURDERING_SELECT = () => sql`
  SELECT g.id, g.store_id AS "butikId", s.name AS butik, g.offer_ean AS "offerEan", v.vare, v.rabat::float AS "rabatNu",
         to_char(g.dato, 'YYYY-MM-DD') AS dato, g.status, g.ny_rabat::float AS "nyRabat", g.bemaerkning,
         to_char(g.opdateret AT TIME ZONE 'Europe/Copenhagen', 'YYYY-MM-DD"T"HH24:MI') AS opdateret
  FROM genvurdering g
  JOIN store s ON s.store_id = g.store_id
  LEFT JOIN LATERAL (
    SELECT d.vare, d.rabat_pct AS rabat FROM tableau_dashboard d
    WHERE d.offer_ean = g.offer_ean AND d.butik = s.name ORDER BY d.maalt DESC LIMIT 1
  ) v ON TRUE`;

export type Genvurdering = {
  id: number; butikId: string; butik: string; offerEan: string; vare: string | null; rabatNu: number | null;
  dato: string; status: "afventer" | "sat_ned" | "solgt" | "kasseret"; nyRabat: number | null; bemaerkning: string | null; opdateret: string;
};

// Butikkens genvurderingsliste for en dag (/kl14, FR-016–FR-018)
export async function genvurderinger(butikId: string, dato: string): Promise<Genvurdering[]> {
  return [...(await sql<Genvurdering[]>`${GENVURDERING_SELECT()} WHERE g.store_id = ${butikId} AND g.dato = ${dato}::date ORDER BY g.id`)];
}

export const INDSAMLING_SELECT = () => sql`
  SELECT id, status,
         to_char(anmodet   AT TIME ZONE 'Europe/Copenhagen', 'YYYY-MM-DD"T"HH24:MI:SS') AS anmodet,
         to_char(startet   AT TIME ZONE 'Europe/Copenhagen', 'YYYY-MM-DD"T"HH24:MI:SS') AS startet,
         to_char(afsluttet AT TIME ZONE 'Europe/Copenhagen', 'YYYY-MM-DD"T"HH24:MI:SS') AS afsluttet,
         besked
  FROM indsamling`;

export const REGEL_SELECT = () => sql`
  kategori, dage_foer AS "dageFoer", start_rabat::float AS "startRabat", maks_rabat::float AS "maksRabat", aktiv, pilot,
  to_char(opdateret AT TIME ZONE 'Europe/Copenhagen', 'YYYY-MM-DD"T"HH24:MI') AS opdateret`;
