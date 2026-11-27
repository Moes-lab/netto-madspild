-- View til Tableau: én række pr. nedsat vare pr. måling, med danske navne og dansk tid.
-- Køres af opdater.sh efter hver måling (CREATE OR REPLACE kan køres igen og igen).
-- Tableau forbinder live til denne view, så nye målinger kommer med ved næste opdatering.
CREATE OR REPLACE VIEW tableau_maalinger AS
WITH m AS (
  SELECT *,
         (measured_at AT TIME ZONE 'UTC') AT TIME ZONE 'Europe/Copenhagen' AS dansk_tid
  FROM measurement
)
SELECT m.measurement_id,
       m.dansk_tid                                              AS maalt,
       m.dansk_tid::date                                        AS dato,
       EXTRACT(HOUR FROM m.dansk_tid)::int                      AS time,
       s.name                                                   AS butik,
       COALESCE(NULLIF(split_part(p.category, '>', 1), ''), 'Ukendt') AS kategori,
       NULLIF(split_part(p.category, '>', 2), '')               AS underkategori,
       p.description                                            AS vare,
       m.product_ean,
       m.offer_ean,
       m.original_price                                         AS pris_foer,
       m.new_price                                              AS pris_efter,
       m.discount                                               AS rabat_kr,
       m.percent_discount                                       AS rabat_pct,
       CASE WHEN m.percent_discount < 30 THEN 'Under 30 %'
            WHEN m.percent_discount < 50 THEN '30-49 %'
            ELSE '50 % og mere' END                             AS rabat_niveau,
       (split_part(p.category, '>', 1) ILIKE 'Kød%'
        OR p.description ~* '(MEDISTER|HK\. GRIS|KOTELET|FLÆSK|MØRBRAD)') AS er_koed,
       m.stock                                                  AS antal,
       m.stock_unit                                             AS enhed,
       (m.offer_start AT TIME ZONE 'UTC') AT TIME ZONE 'Europe/Copenhagen' AS tilbud_start,
       (m.offer_end   AT TIME ZONE 'UTC') AT TIME ZONE 'Europe/Copenhagen' AS tilbud_slut,
       m.dansk_tid IN ('2026-11-16 17:35', '2026-11-16 17:37',
                       '2026-11-17 21:42', '2026-11-17 21:55',
                       '2026-11-27 18:38', '2026-11-27 18:40')  AS testkoersel  -- test af scriptet og opgaven
FROM m
JOIN store   s ON s.store_id = m.store_id
JOIN product p ON p.ean      = m.product_ean;

-- View til dashboardet: uden testkørsler, med en tæller og en tekst-kolonne for kød.
-- Tableau-projektet tableau/Netto-dashboard.twb bruger denne view.
CREATE OR REPLACE VIEW tableau_dashboard AS
SELECT t.*,
       1                                                 AS antal_varer,
       CASE WHEN t.er_koed THEN 'Kød' ELSE 'Andre varer' END AS koed_gruppe
FROM tableau_maalinger t
WHERE NOT t.testkoersel;
