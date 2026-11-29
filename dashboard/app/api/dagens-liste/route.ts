// GET /api/dagens-liste?butik=&dato= : morgenholdets liste over varer, der skal tjekkes, delt på områder
import { DATO, fejl, idag, koer, svar } from "@/lib/api";
import { dagensListe, findesButik } from "@/lib/radar";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const p = new URL(req.url).searchParams;
  const butik = p.get("butik");
  if (!butik) return fejl(400, "butik mangler", { butik: "butikkens navn, fx Netto Støberiet" });
  const dato = p.get("dato") ?? idag();
  if (!DATO.test(dato)) return fejl(400, "Ugyldig dato", { dato: "ÅÅÅÅ-MM-DD" });
  return koer(async () => {
    if (!(await findesButik(butik))) return fejl(404, "Butikken findes ikke");
    return svar({
      ...(await dagensListe(butik, dato)),
      note: "Salling Groups API viser kun varer, der allerede er sat ned. Varer uden gul etiket kommer ikke med.",
    });
  });
}
