// REST-endpoint: GET /api/oversigt?butik=…&kategori=…&fra=ÅÅÅÅ-MM-DD&til=ÅÅÅÅ-MM-DD
// Giver de samme tal som dashboardet som JSON. Alle filtre er valgfrie.
// K13: kategorier[].etiketter er forskellige gule etiketter, kategorier[].antal er målinger. rabatNiveau tæller målinger
// med grænserne rabat < 30, 30 ≤ rabat < 50 og rabat ≥ 50 (R17).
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
