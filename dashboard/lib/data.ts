// Henter tallene til dashboardet fra view'en tableau_dashboard (uden testkørsler).
// Al regning sker i SQL, så siden kun får de færdige tal.
import { sql } from "./db";

export type Kpi = {
  maalinger: number;
  seneste: string;
  senesteAntal: number;
  gnsRabat: number;
  koedAndel: number;
  koedRabat: number;
  andreRabat: number;
};

export async function hentDashboard() {
  const [kpi] = await sql<Kpi[]>`
    WITH s AS (SELECT MAX(maalt) AS maalt FROM tableau_dashboard)
    SELECT COUNT(DISTINCT t.maalt)::int                                   AS maalinger,
           to_char(s.maalt, 'DD/MM HH24:MI')                             AS seneste,
           COUNT(*) FILTER (WHERE t.maalt = s.maalt)::int                AS "senesteAntal",
           ROUND(AVG(t.rabat_pct), 1)::float                             AS "gnsRabat",
           ROUND(100.0 * AVG(CASE WHEN t.er_koed THEN 1 ELSE 0 END), 1)::float AS "koedAndel",
           ROUND(AVG(t.rabat_pct) FILTER (WHERE t.er_koed), 1)::float    AS "koedRabat",
           ROUND(AVG(t.rabat_pct) FILTER (WHERE NOT t.er_koed), 1)::float AS "andreRabat"
    FROM tableau_dashboard t, s
    GROUP BY s.maalt`;

  const overTidRaekker = await sql<{ maalt: string; butik: string; antal: number }[]>`
    SELECT to_char(maalt, 'DD/MM HH24:MI') AS maalt, butik, COUNT(*)::int AS antal
    FROM tableau_dashboard
    GROUP BY tableau_dashboard.maalt, butik
    ORDER BY tableau_dashboard.maalt, butik`;

  const kategorier = await sql<{ kategori: string; antal: number; gnsRabat: number }[]>`
    SELECT kategori, COUNT(*)::int AS antal, ROUND(AVG(rabat_pct), 1)::float AS "gnsRabat"
    FROM tableau_dashboard
    GROUP BY kategori
    ORDER BY antal DESC`;

  const niveauRaekker = await sql<{ kategori: string; niveau: string; antal: number }[]>`
    SELECT kategori, rabat_niveau AS niveau, COUNT(*)::int AS antal
    FROM tableau_dashboard
    GROUP BY kategori, rabat_niveau`;

  const koed = await sql<{ gruppe: string; antal: number; gnsRabat: number; andel50: number }[]>`
    SELECT koed_gruppe AS gruppe, COUNT(*)::int AS antal,
           ROUND(AVG(rabat_pct), 1)::float AS "gnsRabat",
           ROUND(100.0 * AVG(CASE WHEN rabat_pct >= 50 THEN 1 ELSE 0 END), 1)::float AS andel50
    FROM tableau_dashboard
    GROUP BY koed_gruppe
    ORDER BY gruppe DESC`;

  // Lav rækkerne om til ét punkt pr. måling med en kolonne pr. butik (det format graferne vil have).
  const butikker = [...new Set(overTidRaekker.map((r) => r.butik))];
  const overTid: Record<string, string | number>[] = [];
  for (const r of overTidRaekker) {
    let p = overTid.find((x) => x.maalt === r.maalt);
    if (!p) {
      p = { maalt: r.maalt };
      overTid.push(p);
    }
    p[r.butik] = r.antal;
  }

  const niveauer = ["Under 30 %", "30-49 %", "50 % og mere"];
  const rabatNiveau = kategorier.map((k) => {
    const p: Record<string, string | number> = { kategori: k.kategori };
    for (const n of niveauer) {
      p[n] = niveauRaekker.find((r) => r.kategori === k.kategori && r.niveau === n)?.antal ?? 0;
    }
    return p;
  });

  return { kpi, butikker, overTid, kategorier: [...kategorier], niveauer, rabatNiveau, koed: [...koed] };
}

export type DashboardData = Awaited<ReturnType<typeof hentDashboard>>;
