// Fælles hjælpefunktioner til REST-API'et: svar, fejl, kontrol af input og databasefejl.
import { NextResponse } from "next/server";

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

// Kører en handler og laver databasefejl om til forståelige HTTP-svar.
export async function koer(fn: () => Promise<Response>): Promise<Response> {
  try {
    return await fn();
  } catch (e) {
    const kode = (e as { code?: string })?.code;
    if (kode === "23505") return fejl(409, "Findes allerede (samme butik, område eller vare og dato)");
    if (kode === "23503") return fejl(400, "Ukendt butik", { butikId: "findes ikke" });
    if (kode === "23514") return fejl(400, "En værdi er ikke tilladt");
    if (kode === "22P02" || kode === "22007" || kode === "22008") return fejl(400, "En værdi har forkert format");
    console.error(e);
    return fejl(503, "Databasen svarer ikke. Kører netto-postgres?");
  }
}
