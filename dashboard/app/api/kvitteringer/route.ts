// GET  /api/kvitteringer?butikId=&dato=   Hvilke områder er kvitteret (standard: i dag)
// POST /api/kvitteringer                   Kvittér et af butikkens områder som tjekket (TO-BE-09, K02, K11)
import type { NextRequest } from "next/server";
import { sql } from "@/lib/db";
import { BUTIK_ID, DATO, ROLLER, afvisKommentar, bemaerkning, fejl, idag, koer, laesJson, svar, tekst } from "@/lib/api";
import { KVITTERING_SELECT, kvitteringKonflikt, omraadeIButik } from "@/lib/felter";
import { MEDARBEJDER_HOLD, egenButik, kraev } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const butikId = q.get("butikId") ?? undefined;
  const dato = q.get("dato") ?? idag();
  const felter: Record<string, string> = {};
  if (butikId && !BUTIK_ID.test(butikId)) felter.butikId = "36 tegn";
  if (!DATO.test(dato)) felter.dato = "ÅÅÅÅ-MM-DD";
  if (Object.keys(felter).length) return fejl(400, "Ugyldige parametre", felter);
  return koer(async () => {
    const rows = await sql`
      ${KVITTERING_SELECT()}
      WHERE k.dato = ${dato}::date ${butikId ? sql`AND k.store_id = ${butikId}` : sql``}
      ORDER BY k.oprettet`;
    return svar([...rows]);
  });
}

export async function POST(req: Request) {
  const a = await kraev(req); // medarbejder eller souschef
  if ("svar" in a) return a.svar;
  const body = await laesJson(req);
  if ("svar" in body) return body.svar;
  const d = body.data;
  const felter: Record<string, string> = {};
  const butikId = typeof d.butikId === "string" && BUTIK_ID.test(d.butikId) ? d.butikId : null;
  const omraade = tekst(d.omraade, 100);
  const rolle = typeof d.rolle === "string" && (ROLLER as readonly string[]).includes(d.rolle) ? d.rolle : null;
  const bem = bemaerkning(d, felter) ?? null;   // fast værdi eller null (K04)
  afvisKommentar(d, felter);                    // fri tekst giver 400 (HC-10)
  if (!butikId) felter.butikId = "påkrævet, 36 tegn (se GET /api/butikker)";
  if (!omraade) felter.omraade = "påkrævet, 1-100 tegn";
  if (!rolle) felter.rolle = `påkrævet, en af: ${ROLLER.join(", ")}`;
  if (Object.keys(felter).length) return fejl(400, "Ugyldig kvittering", felter);
  const andenButik = egenButik(a.bruger, butikId!);
  if (andenButik) return andenButik;
  if (a.bruger.rolle === "medarbejder" && !MEDARBEJDER_HOLD.includes(rolle!)) {
    return fejl(403, "En medarbejder kan kun kvittere som morgenhold eller aftenhold");
  }
  return koer(async () => {
    // K02: området skal være et af butikkens (triggeren er sidste værn)
    if (!(await omraadeIButik(butikId!, omraade!))) return fejl(400, "Ugyldig kvittering", { omraade: "Vælg et af butikkens områder" });
    const dato = idag();
    // K11: allerede kvitteret i dag giver 409 med hold, klokkeslæt og Location
    const findes = await kvitteringKonflikt(butikId!, omraade!, dato);
    if (findes) return findes;
    let id: number;
    try {
      // oprettet_af er intern og vises aldrig (D2, R12). Datoen sættes, så den passer til opslaget ovenfor
      [{ id }] = await sql<{ id: number }[]>`
        INSERT INTO kvittering (store_id, omraade, rolle, bemaerkning, oprettet_af, dato)
        VALUES (${butikId}, ${omraade}, ${rolle}, ${bem}, ${a.bruger.id}, ${dato}::date) RETURNING id`;
    } catch (e) {
      // To kvitterede samtidig: UNIQUE afviste den sidste. Svar som ved en dublet (G2, FR-011)
      if ((e as { code?: string }).code === "23505") {
        const k = await kvitteringKonflikt(butikId!, omraade!, dato);
        if (k) return k;
      }
      throw e;
    }
    const [k] = await sql`${KVITTERING_SELECT()} WHERE k.id = ${id}`;
    return svar(k, 201, { Location: `/api/kvitteringer/${id}` });
  });
}
