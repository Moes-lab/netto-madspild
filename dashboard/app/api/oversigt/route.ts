// REST-endpoint: GET /api/oversigt giver de samme tal som dashboardet som JSON.
import { NextResponse } from "next/server";
import { hentDashboard } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json(await hentDashboard());
  } catch {
    return NextResponse.json({ fejl: "Databasen svarer ikke. Kører netto-postgres?" }, { status: 503 });
  }
}
