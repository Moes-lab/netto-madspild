// GET  /api/indsamlinger   De seneste 20 anmodninger om en måling
// POST /api/indsamlinger   Bed collectoren om en måling nu. Svarer 202 Accepted, fordi målingen laves bagefter.
import { sql } from "@/lib/db";
import { fejl, koer, svar } from "@/lib/api";
import { INDSAMLING_SELECT } from "@/lib/felter";
import { kraev } from "@/lib/auth";

export const dynamic = "force-dynamic";
const MIN_SEKUNDER = 15 * 60; // højst én ekstra måling pr. 15 minutter (API'ets kvote)

export async function GET() {
  return koer(async () => svar([...(await sql`${INDSAMLING_SELECT()} ORDER BY id DESC LIMIT 20`)]));
}

export async function POST(req: Request) {
  const a = await kraev(req, ["souschef"]);
  if ("svar" in a) return a.svar;
  return koer(async () => {
    const [aaben] = await sql<{ id: number }[]>`SELECT id FROM indsamling WHERE status IN ('afventer', 'koerer') ORDER BY id LIMIT 1`;
    if (aaben) {
      return fejl(409, "Der venter allerede en indsamling", { id: String(aaben.id) }, { Location: `/api/indsamlinger/${aaben.id}` });
    }
    const [{ sek }] = await sql<{ sek: number | null }[]>`
      SELECT EXTRACT(EPOCH FROM ((now() AT TIME ZONE 'Europe/Copenhagen') - MAX(maalt)))::int AS sek FROM tableau_maalinger`;
    if (sek !== null && sek < MIN_SEKUNDER) {
      const vent = MIN_SEKUNDER - sek;
      return fejl(429, `Seneste måling er under 15 minutter gammel. Prøv igen om ${Math.ceil(vent / 60)} minutter`, undefined, { "Retry-After": String(vent) });
    }
    const [{ id }] = await sql<{ id: number }[]>`INSERT INTO indsamling DEFAULT VALUES RETURNING id`;
    const [i] = await sql`${INDSAMLING_SELECT()} WHERE id = ${id}`;
    return svar(i, 202, { Location: `/api/indsamlinger/${id}` });
  });
}
