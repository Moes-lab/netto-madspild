// Kald til API'et fra klient-komponenterne (ADR-05). Cookien radar_session sendes med (samme origin).
// Fejlsvar oversættes til teksterne i fælles regel 7 (tekster.ts), og feltfejl kommer med i `felter` (FR-036).
// Filen har kun en import af tekster.ts, så oversaet() kan afprøves i unit tests uden browser.
import { FEJLTEKST } from "./tekster.ts";

export type Felter = Record<string, string>;
export type Svar<T> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; besked: string; felter?: Felter };

// Fejlsvaret fra API'et ({ fejl, felter? }) som tekst til skærmen. status 0 = ingen forbindelse
export function oversaet(status: number, body: unknown): { besked: string; felter?: Felter } {
  const b = (body && typeof body === "object" ? body : {}) as { fejl?: unknown; felter?: unknown };
  const api = typeof b.fejl === "string" && b.fejl ? b.fejl : null;
  const felter = b.felter && typeof b.felter === "object" ? (b.felter as Felter) : undefined;
  switch (status) {
    case 0: return { besked: FEJLTEKST.ingenForbindelse };
    case 400: return { besked: api ?? FEJLTEKST.ukendt, felter };
    case 401: return { besked: api && /deaktiveret/i.test(api) ? FEJLTEKST.deaktiveret : FEJLTEKST[401] };
    case 403: return { besked: FEJLTEKST[403] };
    case 409:
    case 429: return { besked: api ?? FEJLTEKST.ukendt, felter };
    case 503: return { besked: FEJLTEKST[503] };
    default: return { besked: api ?? FEJLTEKST.ukendt, felter };
  }
}

// GET, POST, PUT, PATCH eller DELETE med JSON. 204 giver data = null
export async function kald<T = unknown>(sti: string, opt: { metode?: string; body?: unknown } = {}): Promise<Svar<T>> {
  let r: Response;
  try {
    r = await fetch(sti, {
      method: opt.metode ?? "GET",
      credentials: "same-origin",
      cache: "no-store",
      headers: opt.body === undefined ? { accept: "application/json" } : { accept: "application/json", "content-type": "application/json" },
      body: opt.body === undefined ? undefined : JSON.stringify(opt.body),
    });
  } catch {
    return { ok: false, status: 0, ...oversaet(0, null) };
  }
  const body = r.status === 204 ? null : await r.json().catch(() => null);
  if (r.ok) return { ok: true, status: r.status, data: body as T };
  return { ok: false, status: r.status, ...oversaet(r.status, body) };
}
