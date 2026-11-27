// REST-endpoint: GET /api/oversigt?butik=…&kategori=…&fra=ÅÅÅÅ-MM-DD&til=ÅÅÅÅ-MM-DD
// Giver de samme tal som dashboardet som JSON. Alle filtre er valgfrie.
import { NextResponse, type NextRequest } from "next/server";
import { hentDashboard, hentValg, rensFilter } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const valg = await hentValg();
    const filter = rensFilter(Object.fromEntries(req.nextUrl.searchParams), valg);
    return NextResponse.json({ filter, ...(await hentDashboard(filter)) });
  } catch {
    return NextResponse.json({ fejl: "Databasen svarer ikke. Kører netto-postgres?" }, { status: 503 });
  }
}
