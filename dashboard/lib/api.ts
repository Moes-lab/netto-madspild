// Fælles hjælpefunktioner til REST-API'et: svar, fejl, kontrol af input og databasefejl.
import { NextResponse } from "next/server";
import { BEMAERKNINGER } from "./tekster";

export const DATO = /^\d{4}-\d{2}-\d{2}$/;
export const BUTIK_ID = /^[0-9a-f-]{36}$/i;
export const EAN = /^\d{8,14}$/;
export const ROLLER = ["morgenhold", "aftenhold", "souschef", "butikschef"] as const;
export const STATUSSER = ["afventer", "sat_ned", "solgt", "kasseret"] as const;

export const svar = (data: unknown, status = 200, headers?: Record<string, string>) =>
  NextResponse.json(data, { status, headers });

export const fejl = (status: number, besked: string, felter?: Record<string, string>, headers?: Record<string, string>) =>
  NextResponse.json({ fejl: besked, ...(felter ? { felter } : {}) }, { status, headers });

export const ingenIndhold = () => new NextResponse(null, { status: 204 });

// Dagens dato i dansk tid, ÅÅÅÅ-MM-DD
export const idag = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Copenhagen" });

// Et id fra adressen (/api/x/12) skal være et positivt heltal
export function talId(v: string): number | null {
  const n = Number(v);
  return Number.isInteger(n) && n > 0 && n < 2 ** 31 ? n : null;
}

// Tekst på 1 til max tegn, ellers null
export function tekst(v: unknown, max: number): string | null {
  return typeof v === "string" && v.trim().length > 0 && v.trim().length <= max ? v.trim() : null;
}

// Læser en JSON-body. 415, hvis det ikke er JSON, og 400, hvis den ikke kan læses eller ikke er et objekt.
export async function laesJson(req: Request): Promise<{ data: Record<string, unknown> } | { svar: NextResponse }> {
  if (!(req.headers.get("content-type") ?? "").toLowerCase().includes("application/json")) {
    return { svar: fejl(415, "Body skal være JSON (Content-Type: application/json)") };
  }
  try {
    const d = await req.json();
    if (!d || typeof d !== "object" || Array.isArray(d)) throw new Error();
    return { data: d as Record<string, unknown> };
  } catch {
    return { svar: fejl(400, "Body er ikke gyldig JSON (forventer et objekt)") };
  }
}

// ---------- faste bemærkninger i stedet for fri tekst (K04, HC-10) ----------
export { BEMAERKNINGER };
export type Bemaerkning = (typeof BEMAERKNINGER)[number];
const BEMAERKNING_FEJL = `en af: ${BEMAERKNINGER.join(", ")}, eller null`;
export const FRI_TEKST = "Fri tekst er ikke tilladt. Vælg en bemærkning";

// Læser bemaerkning fra en body. undefined = feltet mangler, null = ingen bemærkning. En ukendt værdi skrives i felter.
export function bemaerkning(d: Record<string, unknown>, felter: Record<string, string>): Bemaerkning | null | undefined {
  if (d.bemaerkning === undefined) return undefined;
  if (d.bemaerkning === null) return null;
  if (typeof d.bemaerkning === "string" && (BEMAERKNINGER as readonly string[]).includes(d.bemaerkning)) {
    return d.bemaerkning as Bemaerkning;
  }
  felter.bemaerkning = BEMAERKNING_FEJL;
  return undefined;
}

// Fri tekst i kommentar afvises. kommentar: null accepteres og ignoreres (K04).
export function afvisKommentar(d: Record<string, unknown>, felter: Record<string, string>) {
  if (d.kommentar !== undefined && d.kommentar !== null) felter.kommentar = FRI_TEKST;
}

// 409 efter FejlKonflikt: besked, den eksisterende række og Location, der peger på den (K10, K11)
export const konflikt = (besked: string, eksisterende: Record<string, unknown>, location: string) =>
  NextResponse.json({ fejl: besked, eksisterende }, { status: 409, headers: { Location: location } });

// ---------- databasefejl ----------
// Brud på en CHECK eller trigger (23514) giver 400. Navnet på reglen siger, hvilket felt det gælder.
const REGLER: Record<string, [besked: string, felt: string, forklaring: string]> = {
  kvittering_omraade_i_butik: ["Ugyldig kvittering", "omraade", "Vælg et af butikkens områder"],
  rabatregel_standard_altid_aktiv: ["Ugyldig regel", "aktiv", "Standard-reglen er altid slået til og kan ikke være en pilot"],
  kvittering_bemaerkning_check: ["Ugyldig kvittering", "bemaerkning", BEMAERKNING_FEJL],
  genvurdering_bemaerkning_check: ["Ugyldig genvurdering", "bemaerkning", BEMAERKNING_FEJL],
  genvurdering_ny_rabat_check: ["Ugyldig genvurdering", "nyRabat", "tal over 0 og højst 50 (reglen om højst 50 % rabat), eller null"],
  rabatregel_start_rabat_check: ["Ugyldig regel", "startRabat", "tal over 0 og højst 50"],
  rabatregel_maks_rabat_check: ["Ugyldig regel", "maksRabat", "tal over 0 og højst 50"],
  rabatregel_start_under_maks: ["Ugyldig regel", "maksRabat", "skal være mindst startRabat"],
  rabatregel_dage_foer_check: ["Ugyldig regel", "dageFoer", "heltal 1-7"],
  kvittering_rolle_check: ["Ugyldig kvittering", "rolle", `en af: ${ROLLER.join(", ")}`],
};

// Kører en handler og laver databasefejl om til forståelige HTTP-svar.
export async function koer(fn: () => Promise<Response>): Promise<Response> {
  try {
    return await fn();
  } catch (e) {
    const { code: kode, constraint_name: regel } = (e ?? {}) as { code?: string; constraint_name?: string };
    if (kode === "23505") return fejl(409, "Findes allerede (samme butik, område eller vare og dato)");
    if (kode === "23503") return fejl(400, "Ukendt butik", { butikId: "findes ikke" });
    // Triggeren rabatregel_standard_findes (R10, US5 AC5)
    if (kode === "23001") return fejl(409, "Standard-reglen kan ikke slettes eller omdøbes. Radaren kan ikke regne uden den");
    if (kode === "23514") {
      const r = regel ? REGLER[regel] : undefined;
      return r ? fejl(400, r[0], { [r[1]]: r[2] }) : fejl(400, "En værdi er ikke tilladt");
    }
    if (kode === "22P02" || kode === "22007" || kode === "22008") return fejl(400, "En værdi har forkert format");
    console.error(e);
    return fejl(503, "Databasen svarer ikke. Kører netto-postgres?");
  }
}
