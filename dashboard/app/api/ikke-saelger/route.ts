// GET /api/ikke-saelger?butik=&timer=3 : nedsatte varer, hvis antal ikke er faldet i mindst `timer` timer (FR-015, FR-016).
// Bygger på seneste vellykkede måling for hele postnummeret (R1). Øverst status, maalt og foraeldet, og pr. vare
// handling, grund og pilot fra anbefal() (K06). `siden` er sammenligningsmålingens tidspunkt.
import { fejl, koer, svar } from "@/lib/api";
import { datastatus, findesButik, ikkeSaelger, timer } from "@/lib/radar";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const p = new URL(req.url).searchParams;
  const t = timer(p.get("timer"));
  if (t === null) return fejl(400, "Ugyldigt antal timer", { timer: "heltal 1-24" });
  const butik = p.get("butik") ?? undefined;
  return koer(async () => {
    if (butik && !(await findesButik(butik))) return fejl(400, "Ukendt butik", { butik: "findes ikke" });
    const [status, varer] = await Promise.all([datastatus(), ikkeSaelger(t, butik)]);
    return svar({
      status: status.status, maalt: status.senesteMaaling, foraeldet: status.foraeldet,
      timer: t, antal: varer.length, varer,
    });
  });
}
