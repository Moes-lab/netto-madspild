// GET    /api/kvitteringer/{id}   Én kvittering
// PUT    /api/kvitteringer/{id}   Erstat område, rolle og bemærkning
// DELETE /api/kvitteringer/{id}   Fortryd en kvittering
// Ret og Fortryd følger adgangsmatrixen uden tidsgrænse, indtil O1 er afklaret (FR-013).
import { sql } from "@/lib/db";
import { ROLLER, afvisKommentar, bemaerkning, fejl, ingenIndhold, koer, laesJson, svar, talId, tekst } from "@/lib/api";
import { KVITTERING_SELECT, kvitteringKonflikt, omraadeIButik } from "@/lib/felter";
import { MEDARBEJDER_HOLD, kraevEgen } from "@/lib/auth";

export const dynamic = "force-dynamic";
type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  const id = talId((await params).id);
  if (!id) return fejl(400, "Ugyldigt id", { id: "positivt heltal" });
  return koer(async () => {
    const [k] = await sql`${KVITTERING_SELECT()} WHERE k.id = ${id}`;
    return k ? svar(k) : fejl(404, "Kvitteringen findes ikke");
  });
}

export async function PUT(req: Request, { params }: Ctx) {
  const id = talId((await params).id);
  if (!id) return fejl(400, "Ugyldigt id", { id: "positivt heltal" });
  const a = await kraevEgen(req, "kvittering", id, ["medarbejder", "souschef"]);
  if ("svar" in a) return a.svar;
  const body = await laesJson(req);
  if ("svar" in body) return body.svar;
  const d = body.data;
  const felter: Record<string, string> = {};
  const omraade = tekst(d.omraade, 100);
  const rolle = typeof d.rolle === "string" && (ROLLER as readonly string[]).includes(d.rolle) ? d.rolle : null;
  const bem = bemaerkning(d, felter);
  if (!("bemaerkning" in d)) felter.bemaerkning = "påkrævet ved PUT (en fast værdi eller null)";
  afvisKommentar(d, felter);
  if (!omraade) felter.omraade = "påkrævet, 1-100 tegn";
  if (!rolle) felter.rolle = `påkrævet, en af: ${ROLLER.join(", ")}`;
  if (Object.keys(felter).length) return fejl(400, "PUT kræver hele kvitteringen: omraade, rolle og bemaerkning", felter);
  if (a.bruger.rolle === "medarbejder" && !MEDARBEJDER_HOLD.includes(rolle!)) {
    return fejl(403, "En medarbejder kan kun kvittere som morgenhold eller aftenhold");
  }
  return koer(async () => {
    const [f] = await sql<{ butik: string; omraade: string; dato: string }[]>`
      SELECT store_id AS butik, omraade, to_char(dato, 'YYYY-MM-DD') AS dato FROM kvittering WHERE id = ${id}`;
    if (!f) return fejl(404, "Kvitteringen findes ikke");
    if (omraade !== f.omraade) {
      // K02: et nyt område skal være et af butikkens. K11: og ikke allerede kvitteret den dag
      if (!(await omraadeIButik(f.butik, omraade!))) return fejl(400, "Ugyldig kvittering", { omraade: "Vælg et af butikkens områder" });
      const findes = await kvitteringKonflikt(f.butik, omraade!, f.dato, id);
      if (findes) return findes;
    }
    let r;
    try {
      r = await sql`UPDATE kvittering SET omraade = ${omraade}, rolle = ${rolle}, bemaerkning = ${bem ?? null} WHERE id = ${id} RETURNING id`;
    } catch (e) {
      if ((e as { code?: string }).code === "23505") {
        const k = await kvitteringKonflikt(f.butik, omraade!, f.dato, id);
        if (k) return k;
      }
      throw e;
    }
    if (!r.length) return fejl(404, "Kvitteringen findes ikke");
    const [k] = await sql`${KVITTERING_SELECT()} WHERE k.id = ${id}`;
    return svar(k);
  });
}

export async function DELETE(req: Request, { params }: Ctx) {
  const id = talId((await params).id);
  if (!id) return fejl(400, "Ugyldigt id", { id: "positivt heltal" });
  const a = await kraevEgen(req, "kvittering", id, ["medarbejder", "souschef"]);
  if ("svar" in a) return a.svar;
  return koer(async () => {
    const r = await sql`DELETE FROM kvittering WHERE id = ${id} RETURNING id`;
    return r.length ? ingenIndhold() : fejl(404, "Kvitteringen findes ikke");
  });
}
