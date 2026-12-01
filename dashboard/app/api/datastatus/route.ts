// GET /api/datastatus   Hvor gamle tallene er, seneste kald og ventetid til næste bestilling (K08, FR-030, FR-034, NFR-003).
// Ingen parametre: én måling dækker alle butikker. Åben for læsning (IV).
import { koer, svar } from "@/lib/api";
import { datastatus } from "@/lib/radar";

export const dynamic = "force-dynamic";

export async function GET() {
  return koer(async () => svar(await datastatus()));
}
