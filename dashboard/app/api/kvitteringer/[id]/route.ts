// GET    /api/kvitteringer/{id}   Én kvittering
// PUT    /api/kvitteringer/{id}   Erstat område, rolle og kommentar
// DELETE /api/kvitteringer/{id}   Fortryd en kvittering
import { sql } from "@/lib/db";
import { ROLLER, fejl, ingenIndhold, koer, laesJson, svar, talId, tekst } from "@/lib/api";
import { KVITTERING_SELECT } from "@/lib/felter";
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
  if (!("kommentar" in d)) felter.kommentar = "påkrævet ved PUT (tekst eller null)";
  const kommentar = d.kommentar === null || d.kommentar === undefined ? null : tekst(d.kommentar, 300);
  if (!omraade) felter.omraade = "påkrævet, 1-100 tegn";
  if (!rolle) felter.rolle = `påkrævet, en af: ${ROLLER.join(", ")}`;
  if (d.kommentar !== undefined && d.kommentar !== null && !kommentar) felter.kommentar = "1-300 tegn eller null";
  if (Object.keys(felter).length) return fejl(400, "PUT kræver hele kvitteringen: omraade, rolle og kommentar", felter);
  if (a.bruger.rolle === "medarbejder" && !MEDARBEJDER_HOLD.includes(rolle!)) {
    return fejl(403, "En medarbejder kan kun kvittere som morgenhold eller aftenhold");
  }
  return koer(async () => {
    const r = await sql`UPDATE kvittering SET omraade = ${omraade}, rolle = ${rolle}, kommentar = ${kommentar} WHERE id = ${id} RETURNING id`;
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
