// GET /api/dagens-liste?butik=&dato=   Dagens liste delt på butikkens områder (K05, FR-001–FR-004, FR-034). Åben for læsning (IV).
// Hver vare har `anbefaling` fra anbefal(): over 50 % giver intet forslag og "manuel vurdering" (K01, FR-005).
import { DATO, fejl, idag, koer, svar } from "@/lib/api";
import { dagensListe } from "@/lib/radar";
import { DAEKNING } from "@/lib/tekster";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const p = new URL(req.url).searchParams;
  const butik = p.get("butik")?.trim();
  if (!butik) return fejl(400, "Vælg en butik", { butik: "påkrævet (butikkens navn, se GET /api/butikker)" });
  const dato = p.get("dato") ?? idag();
  if (!DATO.test(dato)) return fejl(400, "Ugyldig dato", { dato: "ÅÅÅÅ-MM-DD" });
  return koer(async () => {
    const liste = await dagensListe(butik, dato);
    return liste ? svar({ ...liste, note: DAEKNING }) : fejl(404, "Butikken findes ikke", { butik: "ukendt butik" });
  });
}
