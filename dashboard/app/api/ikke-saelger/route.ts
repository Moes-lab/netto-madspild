// GET /api/ikke-saelger?butik=&timer=3 : nedsatte varer, hvis antal ikke er faldet i mindst `timer` timer
import { fejl, koer, svar } from "@/lib/api";
import { findesButik, ikkeSaelger, timer } from "@/lib/radar";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const p = new URL(req.url).searchParams;
  const t = timer(p.get("timer"));
  if (t === null) return fejl(400, "Ugyldigt antal timer", { timer: "heltal 1-24" });
  const butik = p.get("butik") ?? undefined;
  return koer(async () => {
    if (butik && !(await findesButik(butik))) return fejl(400, "Ukendt butik", { butik: "findes ikke" });
    const varer = await ikkeSaelger(t, butik);
    return svar({ timer: t, antal: varer.length, varer });
  });
}
