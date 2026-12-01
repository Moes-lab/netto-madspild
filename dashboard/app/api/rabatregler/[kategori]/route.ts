// GET/PUT/DELETE /api/rabatregler/{kategori} : én rabatregel. PUT opretter (201) eller erstatter (200).
import { sql } from "@/lib/db";
import { fejl, ingenIndhold, koer, laesJson, svar } from "@/lib/api";
import { REGEL_SELECT } from "@/lib/felter";
import { kraev } from "@/lib/auth";

export const dynamic = "force-dynamic";
type Ctx = { params: Promise<{ kategori: string }> };

async function kategori(ctx: Ctx) {
  const k = decodeURIComponent((await ctx.params).kategori).trim();
  return k.length >= 1 && k.length <= 100 ? k : null;
}

export async function GET(_req: Request, ctx: Ctx) {
  const k = await kategori(ctx);
  if (!k) return fejl(400, "Ugyldig kategori", { kategori: "1-100 tegn" });
  return koer(async () => {
    const [r] = await sql`SELECT ${REGEL_SELECT()} FROM rabatregel WHERE kategori = ${k}`;
    return r ? svar(r) : fejl(404, "Ingen regel for kategorien");
  });
}

export async function PUT(req: Request, ctx: Ctx) {
  const a = await kraev(req, ["souschef"]);
  if ("svar" in a) return a.svar;
  const k = await kategori(ctx);
  if (!k) return fejl(400, "Ugyldig kategori", { kategori: "1-100 tegn" });
  const b = await laesJson(req);
  if ("svar" in b) return b.svar;
  // PUT erstatter hele reglen: aktiv er true og pilot false, når de ikke sendes (K12)
  const { dageFoer, startRabat, maksRabat, aktiv = true, pilot = false } = b.data;
  const f: Record<string, string> = {};
  if (!Number.isInteger(dageFoer) || (dageFoer as number) < 1 || (dageFoer as number) > 7) f.dageFoer = "Heltal fra 1 til 7";
  if (typeof startRabat !== "number" || startRabat <= 0 || startRabat > 50) f.startRabat = "Højst 50 %: tal over 0 og højst 50";
  if (typeof maksRabat !== "number" || maksRabat <= 0 || maksRabat > 50) f.maksRabat = "Højst 50 %: tal over 0 og højst 50";
  if (!f.startRabat && !f.maksRabat && (maksRabat as number) < (startRabat as number)) f.startRabat = "Startrabatten må højst være lig loftet";
  if (typeof aktiv !== "boolean") f.aktiv = "true eller false";
  if (typeof pilot !== "boolean") f.pilot = "true eller false";
  // FR-024: Standard bruges, når en varegruppe ikke har sin egen regel. Databasens værn (T023) er sidste værn
  if (k === "Standard" && aktiv === false) f.aktiv = "Standard-reglen er altid aktiv og kan ikke slås fra";
  if (k === "Standard" && pilot === true) f.pilot = "Standard-reglen kan ikke være en pilot";
  if (Object.keys(f).length) return fejl(400, "Ugyldig regel", f);
  return koer(async () => {
    const [r] = await sql`
      INSERT INTO rabatregel (kategori, dage_foer, start_rabat, maks_rabat, aktiv, pilot)
      VALUES (${k}, ${dageFoer as number}, ${startRabat as number}, ${maksRabat as number}, ${aktiv as boolean}, ${pilot as boolean})
      ON CONFLICT (kategori) DO UPDATE SET dage_foer = EXCLUDED.dage_foer, start_rabat = EXCLUDED.start_rabat,
        maks_rabat = EXCLUDED.maks_rabat, aktiv = EXCLUDED.aktiv, pilot = EXCLUDED.pilot, opdateret = now()
      RETURNING (xmax = 0) AS ny, ${REGEL_SELECT()}`;
    const { ny, ...regel } = r;
    return ny
      ? svar(regel, 201, { Location: `/api/rabatregler/${encodeURIComponent(k)}` })
      : svar(regel);
  });
}

export async function DELETE(req: Request, ctx: Ctx) {
  const a = await kraev(req, ["souschef"]);
  if ("svar" in a) return a.svar;
  const k = await kategori(ctx);
  if (!k) return fejl(400, "Ugyldig kategori", { kategori: "1-100 tegn" });
  if (k === "Standard") return fejl(409, "Standard-reglen kan ikke slettes (den bruges, når en kategori ikke har sin egen)");
  return koer(async () => {
    const r = await sql`DELETE FROM rabatregel WHERE kategori = ${k}`;
    return r.count ? ingenIndhold() : fejl(404, "Ingen regel for kategorien");
  });
}
