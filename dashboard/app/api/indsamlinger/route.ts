// GET  /api/indsamlinger   De seneste 20 anmodninger om en måling
// POST /api/indsamlinger   Bed collectoren om en måling nu (US10, FR-029). Svarer 202 Accepted, fordi målingen laves bagefter.
//   409, når en bestilling allerede venter. 429, når seneste kald til Salling er under 15 minutter gammelt, også et fejlet
//   (K03, HC-08). 429 har Retry-After i sekunder og begge tider: dataAlderMinutter og kanBestillesOmMinutter (NFR-003).
import { sql } from "@/lib/db";
import { fejl, koer, svar } from "@/lib/api";
import { INDSAMLING_SELECT } from "@/lib/felter";
import { kraev } from "@/lib/auth";
import { bestilMaaling } from "@/lib/radar";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const minutter = (n: number) => `${n} ${n === 1 ? "minut" : "minutter"}`;

export async function GET() {
  return koer(async () => svar([...(await sql`${INDSAMLING_SELECT()} ORDER BY id DESC LIMIT 20`)]));
}

export async function POST(req: Request) {
  const a = await kraev(req, ["souschef"]);
  if ("svar" in a) return a.svar;
  return koer(async () => {
    const b = await bestilMaaling();
    if (b.udfald === "venter") {
      return fejl(409, "Der venter allerede en måling", { id: String(b.id) }, { Location: `/api/indsamlinger/${b.id}` });
    }
    if (b.udfald === "vent") {
      const om = Math.ceil(b.sekunder / 60);
      const alder = b.dataAlderMinutter === null ? "Der er ingen tal endnu." : `Tallene er ${minutter(b.dataAlderMinutter)} gamle.`;
      return NextResponse.json(
        { fejl: `${alder} Du kan bestille igen om ${minutter(om)}.`, dataAlderMinutter: b.dataAlderMinutter, kanBestillesOmMinutter: om },
        { status: 429, headers: { "Retry-After": String(b.sekunder) } },
      );
    }
    const [i] = await sql`${INDSAMLING_SELECT()} WHERE id = ${b.id}`;
    return svar(i, 202, { Location: `/api/indsamlinger/${b.id}` });
  });
}
