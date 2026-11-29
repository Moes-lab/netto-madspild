// GET /api/butikker/{id}: én butik
import { sql } from "@/lib/db";
import { BUTIK_ID, fejl, koer, svar } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!BUTIK_ID.test(id)) return fejl(400, "Ugyldigt butiks-id", { id: "36 tegn, fx 0a1b2c3d-..." });
  return koer(async () => {
    const [b] = await sql`
      SELECT store_id AS id, name AS navn, street AS adresse, zip AS postnr, city AS by
      FROM store WHERE store_id = ${id}`;
    return b ? svar(b) : fejl(404, "Butikken findes ikke");
  });
}
