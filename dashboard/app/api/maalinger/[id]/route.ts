// GET /api/maalinger/{id}: én nedsat vare fra én måling
import { sql } from "@/lib/db";
import { fejl, koer, svar, talId } from "@/lib/api";
import { MAALING_FELTER } from "@/lib/felter";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = talId((await params).id);
  if (!id) return fejl(400, "Ugyldigt id", { id: "positivt heltal" });
  return koer(async () => {
    const [m] = await sql`SELECT ${MAALING_FELTER()} FROM tableau_dashboard WHERE measurement_id = ${id}`;
    return m ? svar(m) : fejl(404, "Målingen findes ikke (eller er en testkørsel)");
  });
}
