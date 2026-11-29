// GET /api/mig -> den bruger, der er logget ind (200), eller 401
import { koer, svar } from "@/lib/api";
import { kraev } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  return koer(async () => {
    const a = await kraev(req);
    return "svar" in a ? a.svar : svar(a.bruger);
  });
}
