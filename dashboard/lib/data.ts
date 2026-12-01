// Henter tallene til dashboardet fra view'en tableau_dashboard (uden testkørsler).
// Al regning sker i SQL, så siden kun får de færdige tal. Filtrene kommer fra adresselinjen (?butik=…&kategori=…&fra=…&til=…).
import { sql } from "./db";

export type Filter = { butik?: string; kategori?: string; fra?: string; til?: string };

export type Valg = { butikker: string[]; kategorier: string[]; foersteDato: string; sidsteDato: string };

// De mulige værdier i filtrene (uden filtre), bruges også til at tjekke, at adresselinjen kun indeholder gyldige værdier.
export async function hentValg(): Promise<Valg> {
  const butikker = await sql<{ v: string }[]>`SELECT DISTINCT butik AS v FROM tableau_dashboard ORDER BY 1`;
  const kategorier = await sql<{ v: string }[]>`SELECT kategori AS v FROM tableau_dashboard GROUP BY 1 ORDER BY COUNT(*) DESC`;
  const [d] = await sql<{ f: string; s: string }[]>`
    SELECT to_char(MIN(dato), 'YYYY-MM-DD') AS f, to_char(MAX(dato), 'YYYY-MM-DD') AS s FROM tableau_dashboard`;
  return { butikker: butikker.map((r) => r.v), kategorier: kategorier.map((r) => r.v), foersteDato: d.f, sidsteDato: d.s };
}

const DATO = /^\d{4}-\d{2}-\d{2}$/;

// Kun værdier, der findes i data, får lov at komme med i SQL'en.
export function rensFilter(raa: Record<string, string | string[] | undefined>, valg: Valg): Filter {
  const s = (k: string) => (typeof raa[k] === "string" ? (raa[k] as string) : undefined);
  const f: Filter = {};
  if (s("butik") && valg.butikker.includes(s("butik")!)) f.butik = s("butik");
  if (s("kategori") && valg.kategorier.includes(s("kategori")!)) f.kategori = s("kategori");
  if (s("fra") && DATO.test(s("fra")!)) f.fra = s("fra");
  if (s("til") && DATO.test(s("til")!)) f.til = s("til");
  return f;
}

// WHERE-delen. medKategori=false bruges til kategori-grafen, så man stadig kan se og klikke på de andre kategorier.
function hvor(f: Filter, medKategori = true) {
  return sql`
    WHERE TRUE
    ${f.butik ? sql`AND butik = ${f.butik}` : sql``}
    ${f.kategori && medKategori ? sql`AND kategori = ${f.kategori}` : sql``}
    ${f.fra ? sql`AND dato >= ${f.fra}::date` : sql``}
    ${f.til ? sql`AND dato <= ${f.til}::date` : sql``}`;
}

export type Kpi = {
  maalinger: number;
  etiketter: number; // forskellige gule etiketter i udvalget (K13)
  seneste: string | null;
  senesteAntal: number;
  gnsRabat: number | null;
  koedAndel: number | null;
  koedRabat: number | null;
  andreRabat: number | null;
};

export type Vare = { vare: string; butik: string; kategori: string; rabat: number; prisFoer: number; prisEfter: number; antal: number; slut: string };

export async function hentDashboard(f: Filter) {
  const [kpi] = await sql<Kpi[]>`
    WITH t AS (SELECT * FROM tableau_dashboard ${hvor(f)}),
         s AS (SELECT MAX(maalt) AS maalt FROM t)
    SELECT COUNT(DISTINCT t.maalt)::int                                        AS maalinger,
           COUNT(DISTINCT (t.butik, t.offer_ean))::int                         AS etiketter,
           to_char((SELECT maalt FROM s), 'DD/MM HH24:MI')                     AS seneste,
           COUNT(*) FILTER (WHERE t.maalt = (SELECT maalt FROM s))::int        AS "senesteAntal",
           ROUND(AVG(t.rabat_pct), 1)::float                                   AS "gnsRabat",
           ROUND(100.0 * AVG(CASE WHEN t.er_koed THEN 1 ELSE 0 END), 1)::float AS "koedAndel",
           ROUND(AVG(t.rabat_pct) FILTER (WHERE t.er_koed), 1)::float          AS "koedRabat",
           ROUND(AVG(t.rabat_pct) FILTER (WHERE NOT t.er_koed), 1)::float      AS "andreRabat"
    FROM t`;

  const overTidRaekker = await sql<{ maalt: string; butik: string; antal: number }[]>`
    SELECT to_char(maalt, 'DD/MM HH24:MI') AS maalt, butik, COUNT(*)::int AS antal
    FROM tableau_dashboard ${hvor(f)}
    GROUP BY tableau_dashboard.maalt, butik
    ORDER BY tableau_dashboard.maalt, butik`;

  // K13: antal er målinger (rækker), etiketter er forskellige gule etiketter (butik + offer_ean) i udvalget
  const kategorier = await sql<{ kategori: string; antal: number; etiketter: number; gnsRabat: number }[]>`
    SELECT kategori, COUNT(*)::int AS antal, COUNT(DISTINCT (butik, offer_ean))::int AS etiketter,
           ROUND(AVG(rabat_pct), 1)::float AS "gnsRabat"
    FROM tableau_dashboard ${hvor(f, false)}
    GROUP BY kategori
    ORDER BY antal DESC`;

  const niveauRaekker = await sql<{ kategori: string; niveau: string; antal: number }[]>`
    SELECT kategori, rabat_niveau AS niveau, COUNT(*)::int AS antal
    FROM tableau_dashboard ${hvor(f)}
    GROUP BY kategori, rabat_niveau`;

  const koed = await sql<{ gruppe: string; antal: number; gnsRabat: number; andel50: number }[]>`
    SELECT koed_gruppe AS gruppe, COUNT(*)::int AS antal,
           ROUND(AVG(rabat_pct), 1)::float AS "gnsRabat",
           ROUND(100.0 * AVG(CASE WHEN rabat_pct >= 50 THEN 1 ELSE 0 END), 1)::float AS andel50
    FROM tableau_dashboard ${hvor(f)}
    GROUP BY koed_gruppe
    ORDER BY gruppe DESC`;

  // Varerne i den seneste måling (inden for filtrene), laveste rabat først: de er i størst fare for at blive smidt ud.
  const varer = await sql<Vare[]>`
    WITH t AS (SELECT * FROM tableau_dashboard ${hvor(f)})
    SELECT vare, butik, kategori, rabat_pct::float AS rabat, pris_foer::float AS "prisFoer",
           pris_efter::float AS "prisEfter", antal::float AS antal, to_char(tilbud_slut, 'DD/MM HH24:MI') AS slut
    FROM t
    WHERE maalt = (SELECT MAX(maalt) FROM t)
    ORDER BY rabat_pct, tilbud_slut
    LIMIT 25`;

  // Ét punkt pr. måling med en kolonne pr. butik (det format linjegrafen vil have).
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

  // Niveauernes værdier bruges af Tableau og filtrene og ændres ikke (K13). Grænserne (R17): rabat < 30, 30 ≤ rabat < 50
  // og rabat ≥ 50. Fordelingen tæller målinger (rækker), som Tableau gør
  const niveauer = ["Under 30 %", "30-49 %", "50 % og mere"];
  const katIGraf = [...new Set(niveauRaekker.map((r) => r.kategori))];
  const rabatNiveau = kategorier
    .filter((k) => katIGraf.includes(k.kategori))
    .map((k) => {
      const p: Record<string, string | number> = { kategori: k.kategori };
      for (const n of niveauer) p[n] = niveauRaekker.find((r) => r.kategori === k.kategori && r.niveau === n)?.antal ?? 0;
      return p;
    });

  return { kpi, butikker, overTid, kategorier: [...kategorier], niveauer, rabatNiveau, koed: [...koed], varer: [...varer] };
}

export type DashboardData = Awaited<ReturnType<typeof hentDashboard>>;
