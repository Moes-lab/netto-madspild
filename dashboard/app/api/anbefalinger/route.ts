// GET /api/anbefalinger?butik=&timer=3&vare=EAN&handling=sæt ned : anbefalet rabat pr. vare ud fra rabatreglerne (anbefal()).
// Over 50 % eller uden rabat: intet forslag, "manuel vurdering" (K01, FR-005). Øverst status, maalt og foraeldet (K06).
import { EAN, fejl, koer, svar } from "@/lib/api";
import { anbefalinger, datastatus, findesButik, timer, type Anbefaling } from "@/lib/radar";

export const dynamic = "force-dynamic";
const HANDLINGER = ["sæt ned", "ved loftet", "behold", "manuel vurdering"];

export async function GET(req: Request) {
  const p = new URL(req.url).searchParams;
  const t = timer(p.get("timer"));
  if (t === null) return fejl(400, "Ugyldigt antal timer", { timer: "heltal 1-24" });
  const vare = p.get("vare") ?? undefined;
  if (vare && !EAN.test(vare)) return fejl(400, "Ugyldig vare", { vare: "8-14 cifre (offer EAN)" });
  const handling = p.get("handling") ?? undefined;
  if (handling && !HANDLINGER.includes(handling)) return fejl(400, "Ugyldig handling", { handling: HANDLINGER.join(" | ") });
  const butik = p.get("butik") ?? undefined;
  return koer(async () => {
    if (butik && !(await findesButik(butik))) return fejl(400, "Ukendt butik", { butik: "findes ikke" });
    const [status, alle] = await Promise.all([datastatus(), anbefalinger(t, butik, vare)]);
    let a: Anbefaling[] = alle;
    if (vare && a.length === 0) return fejl(404, "Varen er ikke i seneste måling");
    if (handling) a = a.filter((x) => x.handling === handling);
    return svar({
      status: status.status, maalt: status.senesteMaaling, foraeldet: status.foraeldet,
      timer: t, antal: a.length, anbefalinger: a,
    });
  });
}
