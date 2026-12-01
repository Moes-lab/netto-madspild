// GET    /api/genvurderinger/{id}   Én genvurdering
// PATCH  /api/genvurderinger/{id}   Ret en del: status, nyRabat og/eller bemaerkning (TO-BE-11)
// PUT    /api/genvurderinger/{id}   Erstat status, nyRabat og bemaerkning på én gang
// DELETE /api/genvurderinger/{id}   Fjern varen fra listen
import { sql } from "@/lib/db";
import { STATUSSER, afvisKommentar, bemaerkning, fejl, ingenIndhold, koer, laesJson, svar, talId } from "@/lib/api";
import { GENVURDERING_SELECT } from "@/lib/felter";
import { kraevEgen } from "@/lib/auth";

export const dynamic = "force-dynamic";
type Ctx = { params: Promise<{ id: string }> };
type Aendring = { status?: string; ny_rabat?: number | null; bemaerkning?: string | null };

// Tjekker felterne. kraevAlle = true ved PUT (status, nyRabat og bemaerkning skal være med).
function tjek(d: Record<string, unknown>, kraevAlle: boolean): { aendring: Aendring } | { felter: Record<string, string> } {
  const felter: Record<string, string> = {};
  const a: Aendring = {};
  if ("status" in d) {
    if (typeof d.status === "string" && (STATUSSER as readonly string[]).includes(d.status)) a.status = d.status;
    else felter.status = `en af: ${STATUSSER.join(", ")}`;
  } else if (kraevAlle) felter.status = "påkrævet ved PUT";
  if ("nyRabat" in d) {
    if (d.nyRabat === null) a.ny_rabat = null;
    else if (typeof d.nyRabat === "number" && d.nyRabat > 0 && d.nyRabat <= 50) a.ny_rabat = d.nyRabat;
    else felter.nyRabat = "tal over 0 og højst 50 (reglen om højst 50 % rabat), eller null";
  } else if (kraevAlle) felter.nyRabat = "påkrævet ved PUT (tal eller null)";
  // Faste bemærkninger i stedet for fri tekst (K04, HC-10). kommentar: null ignoreres.
  const bem = bemaerkning(d, felter);
  if (bem !== undefined) a.bemaerkning = bem;
  else if (!("bemaerkning" in d) && kraevAlle) felter.bemaerkning = "påkrævet ved PUT (en fast værdi eller null)";
  afvisKommentar(d, felter);
  if (!kraevAlle && Object.keys(a).length === 0 && Object.keys(felter).length === 0) felter.body = "send mindst ét af felterne status, nyRabat, bemaerkning";
  return Object.keys(felter).length ? { felter } : { aendring: a };
}

async function opdater(id: number, a: Aendring) {
  const kolonner = Object.keys(a) as (keyof Aendring)[];
  const r = await sql`UPDATE genvurdering SET ${sql(a, kolonner)}, opdateret = now() WHERE id = ${id} RETURNING id`;
  if (!r.length) return fejl(404, "Genvurderingen findes ikke");
  const [g] = await sql`${GENVURDERING_SELECT()} WHERE g.id = ${id}`;
  return svar(g);
}

export async function GET(_req: Request, { params }: Ctx) {
  const id = talId((await params).id);
  if (!id) return fejl(400, "Ugyldigt id", { id: "positivt heltal" });
  return koer(async () => {
    const [g] = await sql`${GENVURDERING_SELECT()} WHERE g.id = ${id}`;
    return g ? svar(g) : fejl(404, "Genvurderingen findes ikke");
  });
}

export async function PATCH(req: Request, { params }: Ctx) {
  const id = talId((await params).id);
  if (!id) return fejl(400, "Ugyldigt id", { id: "positivt heltal" });
  const a = await kraevEgen(req, "genvurdering", id, ["souschef"]);
  if ("svar" in a) return a.svar;
  const body = await laesJson(req);
  if ("svar" in body) return body.svar;
  const t = tjek(body.data, false);
  if ("felter" in t) return fejl(400, "Ugyldig ændring", t.felter);
  return koer(() => opdater(id, t.aendring));
}

export async function PUT(req: Request, { params }: Ctx) {
  const id = talId((await params).id);
  if (!id) return fejl(400, "Ugyldigt id", { id: "positivt heltal" });
  const a = await kraevEgen(req, "genvurdering", id, ["souschef"]);
  if ("svar" in a) return a.svar;
  const body = await laesJson(req);
  if ("svar" in body) return body.svar;
  const t = tjek(body.data, true);
  if ("felter" in t) return fejl(400, "PUT kræver hele genvurderingen: status, nyRabat og bemaerkning", t.felter);
  return koer(() => opdater(id, t.aendring));
}

export async function DELETE(req: Request, { params }: Ctx) {
  const id = talId((await params).id);
  if (!id) return fejl(400, "Ugyldigt id", { id: "positivt heltal" });
  const a = await kraevEgen(req, "genvurdering", id, ["souschef"]);
  if ("svar" in a) return a.svar;
  return koer(async () => {
    const r = await sql`DELETE FROM genvurdering WHERE id = ${id} RETURNING id`;
    return r.length ? ingenIndhold() : fejl(404, "Genvurderingen findes ikke");
  });
}
