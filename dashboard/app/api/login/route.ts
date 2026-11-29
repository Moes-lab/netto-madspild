// POST /api/login  { brugernavn, adgangskode } -> 200 { token, udloeber, bruger } + cookie radar_session
import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { fejl, koer, laesJson, tekst } from "@/lib/api";
import { COOKIE, LEVETID_SEK, forkert, laast, lavToken, nulstil, tjekAdgangskode } from "@/lib/auth";

export const dynamic = "force-dynamic";
// Bruges, når brugernavnet ikke findes, så svaret tager lige så lang tid (man kan ikke gætte brugernavne på tiden)
const FALSK = "scrypt$AAAAAAAAAAAAAAAAAAAAAA$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";

export async function POST(req: Request) {
  const body = await laesJson(req);
  if ("svar" in body) return body.svar;
  const navn = tekst(body.data.brugernavn, 40)?.toLowerCase() ?? null;
  const pw = typeof body.data.adgangskode === "string" && body.data.adgangskode.length <= 200 ? body.data.adgangskode : null;
  const felter: Record<string, string> = {};
  if (!navn) felter.brugernavn = "påkrævet, 1-40 tegn";
  if (!pw) felter.adgangskode = "påkrævet";
  if (Object.keys(felter).length) return fejl(400, "Brugernavn og adgangskode skal med", felter);
  const vent = laast(navn!);
  if (vent) return fejl(429, "For mange forkerte forsøg. Prøv igen senere", undefined, { "Retry-After": String(vent) });
  if (!process.env.SESSION_SECRET) return fejl(503, "Login er ikke sat op (SESSION_SECRET mangler i .env)");
  return koer(async () => {
    const [b] = await sql<{ id: number; brugernavn: string; rolle: string; butikId: string; butik: string; hash: string }[]>`
      SELECT b.id, b.brugernavn, b.rolle, b.store_id AS "butikId", s.name AS butik, b.hash
      FROM bruger b JOIN store s ON s.store_id = b.store_id WHERE b.brugernavn = ${navn} AND b.aktiv`;
    const ok = await tjekAdgangskode(pw!, b?.hash ?? FALSK);
    if (!b || !ok) {
      forkert(navn!);
      return fejl(401, "Forkert brugernavn eller adgangskode");
    }
    nulstil(navn!);
    const { token, exp } = lavToken(b);
    const { hash: _h, ...bruger } = b;
    const r = NextResponse.json({ token, udloeber: new Date(exp * 1000).toISOString(), bruger });
    r.cookies.set(COOKIE, token, { httpOnly: true, sameSite: "strict", path: "/", maxAge: LEVETID_SEK, secure: req.url.startsWith("https") });
    return r;
  });
}
