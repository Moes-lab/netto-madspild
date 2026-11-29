// GET /api/butikker: alle butikker i data
import { sql } from "@/lib/db";
import { koer, svar } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET() {
  return koer(async () => {
    const rows = await sql`
      SELECT store_id AS id, name AS navn, street AS adresse, zip AS postnr, city AS by
      FROM store ORDER BY name`;
    return svar([...rows]);
  });
}
