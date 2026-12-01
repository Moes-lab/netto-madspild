// GET /api/genvurderinger/opsummering?butikId=&fra=&til=  (K09, FR-020, SC-007)
// Antal genvurderinger pr. status for én butik i perioden. Standard er de seneste 14 dage (i dag og 13 dage tilbage).
// Åben for alle (kun læsning). Adressen er statisk og går derfor forud for /api/genvurderinger/{id}; andre metoder giver 405.
import type { NextRequest } from "next/server";
import { BUTIK_ID, DATO, fejl, idag, koer, svar } from "@/lib/api";
import { genvurderingOpsummering } from "@/lib/radar";

export const dynamic = "force-dynamic";

// En gyldig kalenderdato som ÅÅÅÅ-MM-DD (ikke fx 2026-02-31)
const gyldig = (d: string) => DATO.test(d) && !Number.isNaN(Date.parse(`${d}T12:00:00Z`))
  && new Date(`${d}T12:00:00Z`).toISOString().slice(0, 10) === d;
const minusDage = (d: string, n: number) => new Date(Date.parse(`${d}T12:00:00Z`) - n * 86_400_000).toISOString().slice(0, 10);

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const butikId = q.get("butikId");
  const til = q.get("til") ?? idag();
  const felter: Record<string, string> = {};
  if (!butikId || !BUTIK_ID.test(butikId)) felter.butikId = "påkrævet, 36 tegn";
  if (!gyldig(til)) felter.til = "ÅÅÅÅ-MM-DD";
  const fra = q.get("fra") ?? (gyldig(til) ? minusDage(til, 13) : "");
  if (!gyldig(fra)) felter.fra = "ÅÅÅÅ-MM-DD";
  if (Object.keys(felter).length) return fejl(400, "Ugyldige parametre", felter);
  if (fra > til) return fejl(400, "fra er efter til", { fra: "skal være før eller lig til" });
  return koer(async () => {
    const o = await genvurderingOpsummering(butikId!, fra, til);
    return o ? svar(o) : fejl(404, "Ukendt butik");
  });
}
