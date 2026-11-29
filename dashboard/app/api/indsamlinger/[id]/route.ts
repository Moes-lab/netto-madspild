// GET /api/indsamlinger/{id}: status på en anmodning (afventer, koerer, faerdig eller fejl)
import { sql } from "@/lib/db";
import { fejl, koer, svar, talId } from "@/lib/api";
import { INDSAMLING_SELECT } from "@/lib/felter";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = talId((await params).id);
  if (!id) return fejl(400, "Ugyldigt id", { id: "positivt heltal" });
  return koer(async () => {
    const [i] = await sql`${INDSAMLING_SELECT()} WHERE id = ${id}`;
    return i ? svar(i) : fejl(404, "Indsamlingen findes ikke");
  });
}
