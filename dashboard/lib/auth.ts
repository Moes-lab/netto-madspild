// Login og roller. To roller:
//   medarbejder: må kvittere for områder i sin egen butik (TO-BE-09), som morgenhold eller aftenhold
//   souschef:    må alt i sin egen butik: kvitteringer, genvurderinger (TO-BE-10/11), rabatregler og ekstra indsamling
// Alle GET-kald er åbne (kun læsning). Alt, der ændrer data, kræver login:
//   401 Unauthorized: ikke logget ind, eller token er ugyldigt/udløbet
//   403 Forbidden:    logget ind, men rollen eller butikken må ikke det her
//
// Token: <data>.<signatur>, hvor data er base64url-JSON {id, rolle, butikId, exp} og signaturen er HMAC-SHA256
// med SESSION_SECRET (ligger kun i .env). Sendes som cookie (radar_session, HttpOnly) eller "Authorization: Bearer".
import { createHmac, randomBytes, scrypt as _scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { sql } from "./db";
import { fejl } from "./api";

const scrypt = promisify(_scrypt) as (pw: string, salt: Buffer, len: number) => Promise<Buffer>;

export const ROLLE_LOGIN = ["medarbejder", "souschef"] as const;
export type LoginRolle = (typeof ROLLE_LOGIN)[number];
export type Bruger = { id: number; brugernavn: string; rolle: LoginRolle; butikId: string; butik: string };
export const COOKIE = "radar_session";
export const LEVETID_SEK = 8 * 60 * 60; // én vagt

// Kvitteringens felt "rolle" (hvem på holdet). En medarbejder må kun skrive morgenhold eller aftenhold.
export const MEDARBEJDER_HOLD = ["morgenhold", "aftenhold"];

// ---------- adgangskoder (scrypt) ----------
export async function hashAdgangskode(pw: string) {
  const salt = randomBytes(16);
  const h = await scrypt(pw, salt, 32);
  return `scrypt$${salt.toString("base64url")}$${h.toString("base64url")}`;
}

export async function tjekAdgangskode(pw: string, gemt: string) {
  const [type, salt, hash] = gemt.split("$");
  if (type !== "scrypt" || !salt || !hash) return false;
  const h = await scrypt(pw, Buffer.from(salt, "base64url"), 32);
  const g = Buffer.from(hash, "base64url");
  return g.length === h.length && timingSafeEqual(g, h);
}

// ---------- token ----------
function hemmelighed() {
  const s = process.env.SESSION_SECRET;
  return s && s.length >= 32 ? s : null;
}
const signer = (data: string, s: string) => createHmac("sha256", s).update(data).digest("base64url");

export function lavToken(b: { id: number; rolle: string; butikId: string }) {
  const s = hemmelighed();
  if (!s) throw new Error("SESSION_SECRET mangler");
  const exp = Math.floor(Date.now() / 1000) + LEVETID_SEK;
  const data = Buffer.from(JSON.stringify({ id: b.id, rolle: b.rolle, butikId: b.butikId, exp })).toString("base64url");
  return { token: `${data}.${signer(data, s)}`, exp };
}

function laesToken(token: string): { id: number; exp: number } | null {
  const s = hemmelighed();
  const [data, sig] = token.split(".");
  if (!s || !data || !sig) return null;
  const forventet = Buffer.from(signer(data, s));
  const faaet = Buffer.from(sig);
  if (forventet.length !== faaet.length || !timingSafeEqual(forventet, faaet)) return null;
  try {
    const p = JSON.parse(Buffer.from(data, "base64url").toString());
    return Number.isInteger(p.id) && p.exp > Date.now() / 1000 ? p : null;
  } catch {
    return null;
  }
}

function tokenFra(req: Request) {
  const h = req.headers.get("authorization") ?? "";
  if (h.toLowerCase().startsWith("bearer ")) return h.slice(7).trim();
  const c = (req.headers.get("cookie") ?? "").split(";").map((x) => x.trim()).find((x) => x.startsWith(COOKIE + "="));
  return c ? decodeURIComponent(c.slice(COOKIE.length + 1)) : null;
}

// Den bruger, der er logget ind (eller null). Brugeren slås op hver gang, så en deaktiveret bruger mister adgangen med det samme.
export async function hentBruger(req: Request): Promise<Bruger | null> {
  const t = tokenFra(req);
  const p = t ? laesToken(t) : null;
  if (!p) return null;
  const [b] = await sql<Bruger[]>`
    SELECT b.id, b.brugernavn, b.rolle, b.store_id AS "butikId", s.name AS butik
    FROM bruger b JOIN store s ON s.store_id = b.store_id WHERE b.id = ${p.id} AND b.aktiv`;
  return b ?? null;
}

const ikkeLoggetInd = () =>
  fejl(401, "Du skal være logget ind (POST /api/login)", undefined, { "WWW-Authenticate": 'Bearer realm="madspilds-radaren"' });

// Kræver login og (valgfrit) en bestemt rolle. Brug: const a = await kraev(req, ["souschef"]); if ("svar" in a) return a.svar;
export async function kraev(req: Request, roller: readonly LoginRolle[] = ROLLE_LOGIN): Promise<{ bruger: Bruger } | { svar: Response }> {
  if (!hemmelighed()) return { svar: fejl(503, "Login er ikke sat op (SESSION_SECRET mangler i .env)") };
  let b: Bruger | null;
  try {
    b = await hentBruger(req);
  } catch {
    return { svar: fejl(503, "Databasen svarer ikke. Kører netto-postgres?") };
  }
  if (!b) return { svar: ikkeLoggetInd() };
  if (!roller.includes(b.rolle)) return { svar: fejl(403, `Kræver rollen ${roller.join(" eller ")}. Du er ${b.rolle}`) };
  return { bruger: b };
}

// 403, hvis brugeren prøver at ændre en anden butiks data
export const egenButik = (b: Bruger, butikId: string) =>
  b.butikId === butikId ? null : fejl(403, "Du kan kun ændre data i din egen butik", { butikId: b.butikId });

// ---------- for mange forkerte forsøg ----------
// Højst 5 forkerte adgangskoder pr. brugernavn pr. 15 minutter (i hukommelsen; nulstilles ved genstart).
const forsoeg = new Map<string, { n: number; til: number }>();
const VINDUE_MS = 15 * 60 * 1000;
export function laast(navn: string) {
  const f = forsoeg.get(navn);
  if (!f || f.til < Date.now()) return 0;
  return f.n >= 5 ? Math.ceil((f.til - Date.now()) / 1000) : 0;
}
export function forkert(navn: string) {
  const f = forsoeg.get(navn);
  if (!f || f.til < Date.now()) forsoeg.set(navn, { n: 1, til: Date.now() + VINDUE_MS });
  else f.n++;
}
export const nulstil = (navn: string) => forsoeg.delete(navn);

// Hvilken butik hører en kvittering eller genvurdering til? (null = findes ikke)
export async function butikFor(tabel: "kvittering" | "genvurdering", id: number) {
  const [r] = await sql<{ store_id: string }[]>`SELECT store_id FROM ${sql(tabel)} WHERE id = ${id}`;
  return r?.store_id ?? null;
}

// Fælles tjek for /{id}-routes: login + rolle, at rækken findes (404), og at den er i egen butik (403)
export async function kraevEgen(req: Request, tabel: "kvittering" | "genvurdering", id: number, roller: readonly LoginRolle[]) {
  const a = await kraev(req, roller);
  if ("svar" in a) return a;
  let butik: string | null;
  try {
    butik = await butikFor(tabel, id);
  } catch {
    return { svar: fejl(503, "Databasen svarer ikke. Kører netto-postgres?") };
  }
  if (!butik) return { svar: fejl(404, tabel === "kvittering" ? "Kvitteringen findes ikke" : "Genvurderingen findes ikke") };
  const f = egenButik(a.bruger, butik);
  return f ? { svar: f } : a;
}
