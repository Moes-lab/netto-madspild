// GET /api/rabatregler : alle rabatregler (Standard + kategori-regler), med pilot (K12). Åben for alle (/regler)
import { sql } from "@/lib/db";
import { koer, svar } from "@/lib/api";
import { REGEL_SELECT } from "@/lib/felter";

export const dynamic = "force-dynamic";

export async function GET() {
  return koer(async () => svar(await sql`SELECT ${REGEL_SELECT()} FROM rabatregel ORDER BY kategori <> 'Standard', kategori`));
}
