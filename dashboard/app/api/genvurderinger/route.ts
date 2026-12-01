// GET  /api/genvurderinger?butikId=&dato=&status=   Dagens genvurderinger (standard: i dag)
// POST /api/genvurderinger                           Sæt en nedsat vare på listen til genvurdering kl. 14 (TO-BE-10, K10)
//   Kun souschefen i egen butik (FR-019). Status er altid afventer, og souschefen bekræfter selv "sat ned" med PATCH (FR-018).
import type { NextRequest } from "next/server";
import { sql } from "@/lib/db";
import { BUTIK_ID, DATO, EAN, STATUSSER, afvisKommentar, bemaerkning, fejl, idag, koer, laesJson, svar } from "@/lib/api";
import { GENVURDERING_SELECT, genvurderingKonflikt } from "@/lib/felter";
import { egenButik, kraev } from "@/lib/auth";
import { etiketISenesteMaaling } from "@/lib/radar";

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
  const bem = bemaerkning(d, felter) ?? null;   // fast værdi eller null (K04)
  afvisKommentar(d, felter);                    // fri tekst giver 400 (HC-10)
  // nyRabat er valgfri, men højst 50 (HC-01 i logiklaget, CHECK i databasen er sidste værn)
  let nyRabat: number | null = null;
  if (d.nyRabat !== undefined && d.nyRabat !== null) {
    if (typeof d.nyRabat === "number" && d.nyRabat > 0 && d.nyRabat <= 50) nyRabat = d.nyRabat;
    else felter.nyRabat = "Højst 50 %: et tal over 0 og højst 50, eller null";
  }
  // Status er altid afventer ved oprettelse (K10). Den sættes bagefter med PATCH
  if ("status" in d) felter.status = "kan ikke sendes ved oprettelse: status er altid afventer. Brug PATCH bagefter";
  if (!butikId) felter.butikId = "påkrævet, 36 tegn (se GET /api/butikker)";
  if (!offerEan) felter.offerEan = "påkrævet, 8-14 cifre (stregkoden på den gule etiket)";
  if (Object.keys(felter).length) return fejl(400, "Ugyldig genvurdering", felter);
  const andenButik = egenButik(a.bruger, butikId!);
  if (andenButik) return andenButik;
  return koer(async () => {
    // Etiketten skal være i butikkens seneste vellykkede måling (K10, FR-017)
    if (!(await etiketISenesteMaaling(butikId!, offerEan!))) {
      return fejl(400, "Ugyldig genvurdering", { offerEan: "ikke en nedsat vare i butikkens seneste måling" });
    }
    const dato = idag();
    const findes = await genvurderingKonflikt(butikId!, offerEan!, dato);
    if (findes) return findes;
    let id: number;
    try {
      // oprettet_af er intern og vises aldrig (D2, R12)
      [{ id }] = await sql<{ id: number }[]>`
        INSERT INTO genvurdering (store_id, offer_ean, ny_rabat, bemaerkning, oprettet_af, dato)
        VALUES (${butikId}, ${offerEan}, ${nyRabat}, ${bem}, ${a.bruger.id}, ${dato}::date) RETURNING id`;
    } catch (e) {
      // To satte den samme vare på listen samtidig: UNIQUE afviste den sidste (G3)
      if ((e as { code?: string }).code === "23505") {
        const k = await genvurderingKonflikt(butikId!, offerEan!, dato);
        if (k) return k;
      }
      throw e;
    }
    const [g] = await sql`${GENVURDERING_SELECT()} WHERE g.id = ${id}`;
    return svar(g, 201, { Location: `/api/genvurderinger/${id}` });
  });
}
