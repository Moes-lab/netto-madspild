// GET  /api/genvurderinger?butikId=&dato=&status=   Dagens genvurderinger (standard: i dag)
// POST /api/genvurderinger                           Sæt en nedsat vare på listen til genvurdering kl. 14 (TO-BE-10)
import type { NextRequest } from "next/server";
import { sql } from "@/lib/db";
import { BUTIK_ID, DATO, EAN, STATUSSER, fejl, idag, koer, laesJson, svar, tekst } from "@/lib/api";
import { GENVURDERING_SELECT } from "@/lib/felter";
import { egenButik, kraev } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const butikId = q.get("butikId") ?? undefined;
  const dato = q.get("dato") ?? idag();
  const status = q.get("status") ?? undefined;
  const felter: Record<string, string> = {};
  if (butikId && !BUTIK_ID.test(butikId)) felter.butikId = "36 tegn";
  if (!DATO.test(dato)) felter.dato = "ÅÅÅÅ-MM-DD";
  if (status && !(STATUSSER as readonly string[]).includes(status)) felter.status = `en af: ${STATUSSER.join(", ")}`;
  if (Object.keys(felter).length) return fejl(400, "Ugyldige parametre", felter);
  return koer(async () => {
    const rows = await sql`
      ${GENVURDERING_SELECT()}
      WHERE g.dato = ${dato}::date
      ${butikId ? sql`AND g.store_id = ${butikId}` : sql``}
      ${status ? sql`AND g.status = ${status}` : sql``}
      ORDER BY g.id`;
    return svar([...rows]);
  });
}

export async function POST(req: Request) {
  const a = await kraev(req, ["souschef"]);
  if ("svar" in a) return a.svar;
  const body = await laesJson(req);
  if ("svar" in body) return body.svar;
  const d = body.data;
  const felter: Record<string, string> = {};
  const butikId = typeof d.butikId === "string" && BUTIK_ID.test(d.butikId) ? d.butikId : null;
  const offerEan = typeof d.offerEan === "string" && EAN.test(d.offerEan) ? d.offerEan : null;
  const kommentar = d.kommentar === undefined || d.kommentar === null ? null : tekst(d.kommentar, 300);
  if (!butikId) felter.butikId = "påkrævet, 36 tegn (se GET /api/butikker)";
  if (!offerEan) felter.offerEan = "påkrævet, 8-14 cifre (stregkoden på den gule etiket)";
  if (d.kommentar !== undefined && d.kommentar !== null && !kommentar) felter.kommentar = "1-300 tegn eller null";
  if (Object.keys(felter).length) return fejl(400, "Ugyldig genvurdering", felter);
  const andenButik = egenButik(a.bruger, butikId!);
  if (andenButik) return andenButik;
  return koer(async () => {
    // Varen skal findes som nedsat vare i den butik
    const [findes] = await sql`
      SELECT 1 FROM tableau_dashboard d JOIN store s ON s.name = d.butik
      WHERE s.store_id = ${butikId} AND d.offer_ean = ${offerEan} LIMIT 1`;
    if (!findes) return fejl(400, "Ugyldig genvurdering", { offerEan: "ikke fundet som nedsat vare i butikken" });
    const [{ id }] = await sql<{ id: number }[]>`
      INSERT INTO genvurdering (store_id, offer_ean, kommentar) VALUES (${butikId}, ${offerEan}, ${kommentar}) RETURNING id`;
    const [g] = await sql`${GENVURDERING_SELECT()} WHERE g.id = ${id}`;
    return svar(g, 201, { Location: `/api/genvurderinger/${id}` });
  });
}
