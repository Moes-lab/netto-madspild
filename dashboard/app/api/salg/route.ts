// GET /api/salg?gruppe=kategori|vare&butik=&kategori=&fra=&til=&antal=50 : skønnet salg (fald i antal mellem målinger)
import { DATO, fejl, koer, svar } from "@/lib/api";
import { findesButik, salg } from "@/lib/radar";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const p = new URL(req.url).searchParams;
  const gruppe = p.get("gruppe") ?? "kategori";
  if (gruppe !== "kategori" && gruppe !== "vare") return fejl(400, "Ugyldig gruppe", { gruppe: "kategori | vare" });
  const fra = p.get("fra") ?? undefined, til = p.get("til") ?? undefined;
  if (fra && !DATO.test(fra)) return fejl(400, "Ugyldig dato", { fra: "ÅÅÅÅ-MM-DD" });
  if (til && !DATO.test(til)) return fejl(400, "Ugyldig dato", { til: "ÅÅÅÅ-MM-DD" });
  if (fra && til && fra > til) return fejl(400, "fra er efter til");
  const antal = Number(p.get("antal") ?? 50);
  if (!Number.isInteger(antal) || antal < 1 || antal > 200) return fejl(400, "Ugyldigt antal", { antal: "heltal 1-200" });
  const butik = p.get("butik") ?? undefined, kategori = p.get("kategori") ?? undefined;
  return koer(async () => {
    if (butik && !(await findesButik(butik))) return fejl(400, "Ukendt butik", { butik: "findes ikke" });
    const data = await salg(gruppe, { butik, kategori, fra, til }, antal);
    return svar({
      gruppe,
      note: "Skøn: et fald i antal kan også være kassation eller flytning. En etiket, der forsvinder mellem to målinger, tælles som forsvundet og ikke som solgt.",
      data,
    });
  });
}
