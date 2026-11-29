// GET /api/maalinger?butik=&kategori=&fra=&til=&side=&antal=
// Nedsatte varer fra målingerne (uden testkørsler), nyeste først, i sider. Ugyldige filtre giver 400.
import type { NextRequest } from "next/server";
import { sql } from "@/lib/db";
import { DATO, fejl, koer, svar } from "@/lib/api";
import { MAALING_FELTER } from "@/lib/felter";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const felter: Record<string, string> = {};
  const butik = q.get("butik") ?? undefined;
  const kategori = q.get("kategori") ?? undefined;
  const fra = q.get("fra") ?? undefined;
  const til = q.get("til") ?? undefined;
  const side = Number(q.get("side") ?? 1);
  const antal = Number(q.get("antal") ?? 50);
  if (fra && !DATO.test(fra)) felter.fra = "ÅÅÅÅ-MM-DD";
  if (til && !DATO.test(til)) felter.til = "ÅÅÅÅ-MM-DD";
  if (kategori && kategori.length > 100) felter.kategori = "højst 100 tegn";
  if (!Number.isInteger(side) || side < 1) felter.side = "heltal fra 1";
  if (!Number.isInteger(antal) || antal < 1 || antal > 200) felter.antal = "heltal fra 1 til 200";
  if (Object.keys(felter).length) return fejl(400, "Ugyldige parametre", felter);

  return koer(async () => {
    if (butik) {
      const [b] = await sql`SELECT 1 FROM store WHERE name = ${butik}`;
      if (!b) return fejl(400, "Ugyldige parametre", { butik: "ukendt butik (se GET /api/butikker)" });
    }
    const hvor = sql`
      WHERE TRUE
      ${butik ? sql`AND butik = ${butik}` : sql``}
      ${kategori ? sql`AND kategori = ${kategori}` : sql``}
      ${fra ? sql`AND dato >= ${fra}::date` : sql``}
      ${til ? sql`AND dato <= ${til}::date` : sql``}`;
    const [{ total }] = await sql<{ total: number }[]>`SELECT COUNT(*)::int AS total FROM tableau_dashboard ${hvor}`;
    const data = await sql`
      SELECT ${MAALING_FELTER()} FROM tableau_dashboard ${hvor}
      ORDER BY maalt DESC, measurement_id
      LIMIT ${antal} OFFSET ${(side - 1) * antal}`;
    return svar({ side, antal, total, sider: Math.ceil(total / antal), data: [...data] });
  });
}
