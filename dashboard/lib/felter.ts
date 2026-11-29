// SELECT-felter, der bruges af flere endpoints (route-filer må kun eksportere HTTP-metoder).
import { sql } from "./db";

export const MAALING_FELTER = () => sql`
  measurement_id AS id, to_char(maalt, 'YYYY-MM-DD"T"HH24:MI') AS maalt, butik, kategori, underkategori, vare,
  product_ean AS "productEan", offer_ean AS "offerEan", pris_foer::float AS "prisFoer", pris_efter::float AS "prisEfter",
  rabat_pct::float AS rabat, antal::float AS antal, to_char(tilbud_slut, 'YYYY-MM-DD"T"HH24:MI') AS "tilbudSlut"`;

export const KVITTERING_SELECT = () => sql`
  SELECT k.id, k.store_id AS "butikId", s.name AS butik, k.omraade, to_char(k.dato, 'YYYY-MM-DD') AS dato,
         k.rolle, k.kommentar, to_char(k.oprettet AT TIME ZONE 'Europe/Copenhagen', 'YYYY-MM-DD"T"HH24:MI') AS oprettet
  FROM kvittering k JOIN store s ON s.store_id = k.store_id`;

export const GENVURDERING_SELECT = () => sql`
  SELECT g.id, g.store_id AS "butikId", s.name AS butik, g.offer_ean AS "offerEan", v.vare, v.rabat::float AS "rabatNu",
         to_char(g.dato, 'YYYY-MM-DD') AS dato, g.status, g.ny_rabat::float AS "nyRabat", g.kommentar,
         to_char(g.opdateret AT TIME ZONE 'Europe/Copenhagen', 'YYYY-MM-DD"T"HH24:MI') AS opdateret
  FROM genvurdering g
  JOIN store s ON s.store_id = g.store_id
  LEFT JOIN LATERAL (
    SELECT d.vare, d.rabat_pct AS rabat FROM tableau_dashboard d
    WHERE d.offer_ean = g.offer_ean AND d.butik = s.name ORDER BY d.maalt DESC LIMIT 1
  ) v ON TRUE`;

export const INDSAMLING_SELECT = () => sql`
  SELECT id, status,
         to_char(anmodet   AT TIME ZONE 'Europe/Copenhagen', 'YYYY-MM-DD"T"HH24:MI:SS') AS anmodet,
         to_char(startet   AT TIME ZONE 'Europe/Copenhagen', 'YYYY-MM-DD"T"HH24:MI:SS') AS startet,
         to_char(afsluttet AT TIME ZONE 'Europe/Copenhagen', 'YYYY-MM-DD"T"HH24:MI:SS') AS afsluttet,
         besked
  FROM indsamling`;

export const REGEL_SELECT = () => sql`
  kategori, dage_foer AS "dageFoer", start_rabat::float AS "startRabat", maks_rabat::float AS "maksRabat", aktiv,
  to_char(opdateret AT TIME ZONE 'Europe/Copenhagen', 'YYYY-MM-DD"T"HH24:MI') AS opdateret`;
