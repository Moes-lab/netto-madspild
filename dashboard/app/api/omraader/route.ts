// GET /api/omraader?butik=<navn>   Butikkens områder (K07, FR-001, FR-010). Åben for læsning (IV).
// Et område er en varegruppe, butikken har haft nedsatte varer i de seneste 7 dage, plus "Ukendt" (vises "Uden kategori").
import type { NextRequest } from "next/server";
import { fejl, koer, svar } from "@/lib/api";
import { omraader } from "@/lib/radar";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const butik = req.nextUrl.searchParams.get("butik")?.trim();
  if (!butik) return fejl(400, "Vælg en butik", { butik: "påkrævet (butikkens navn, se GET /api/butikker)" });
  return koer(async () => {
    const o = await omraader(butik);
    return o ? svar(o) : fejl(404, "Butikken findes ikke", { butik: "ukendt butik" });
  });
}
