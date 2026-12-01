// /regler: rabatreglerne (skærmkontrakten, US5, FR-021–FR-026). Server-komponent, åben for alle (FR-032).
// Viser varegruppe, dage før, startrabat, loft, aktiv og Pilot. Standard står først som "Altid aktiv" uden slet-knap.
// Kun souschefen ser knapperne. En regel gælder i alle butikker (princip IV), så enhver souschef kan rette den.
// Til nye regler bruges butikkernes varegrupper fra de samme områder som GET /api/omraader (K07), ikke fri tekst.
import { sql } from "@/lib/db";
import { aktuelBruger } from "@/lib/auth";
import { REGEL_SELECT } from "@/lib/felter";
import { butikker, omraader } from "@/lib/radar";
import { FEJLTEKST } from "@/lib/tekster";
import { tal } from "@/components/Forslag";
import { Maerke } from "@/components/Maerke";
import { NyRegel, RegelHandlinger, type Regel } from "@/components/Rabatregler";

export const dynamic = "force-dynamic";
export const metadata = { title: "Regler · Madspilds-radaren" };

// "2026-11-30T22:30" -> "30/11 kl. 22:30"
const aendret = (t: string) => `${t.slice(8, 10)}/${t.slice(5, 7)} kl. ${t.slice(11, 16)}`;

// Varegrupper fra alle butikkers områder, uden "Ukendt" og uden dem, der allerede har en regel
async function nyeVaregrupper(regler: Regel[]): Promise<string[]> {
  const alle = await Promise.all((await butikker()).map((b) => omraader(b)));
  const har = new Set(regler.map((r) => r.kategori));
  const grupper = new Set(alle.flatMap((o) => o?.omraader.map((x) => x.omraade) ?? []));
  return [...grupper].filter((g) => g !== "Ukendt" && !har.has(g)).sort((a, b) => a.localeCompare(b, "da"));
}

function RegelKort({ r, kanRette }: { r: Regel; kanRette: boolean }) {
  const standard = r.kategori === "Standard";
  return (
    <li>
      <strong>
        {r.kategori}
        {r.pilot && <Maerke slags="pilot" />}
      </strong>
      <span>{r.dageFoer} {r.dageFoer === 1 ? "dag" : "dage"} før · startrabat {tal(r.startRabat)} % · loft {tal(r.maksRabat)} %</span>
      <span className={standard || r.aktiv ? "kvittering kvitteret" : "kvittering"}>
        {standard ? "Altid aktiv" : r.aktiv ? "Aktiv" : "Slået fra (Standard gælder)"}
      </span>
      <span className="omraade-regel">Ændret {aendret(r.opdateret)}</span>
      {kanRette && <RegelHandlinger r={r} />}
    </li>
  );
}

export default async function ReglerSide() {
  const bruger = await aktuelBruger();
  const kanRette = bruger?.rolle === "souschef";
  let regler: Regel[], varegrupper: string[] = [];
  try {
    regler = (await sql`SELECT ${REGEL_SELECT()} FROM rabatregel ORDER BY kategori <> 'Standard', kategori`) as unknown as Regel[];
    if (kanRette) varegrupper = await nyeVaregrupper(regler);
  } catch {
    return (
      <main className="side">
        <h1>Rabatregler</h1>
        <p className="fejl" role="alert">{FEJLTEKST[503]}</p>
        <a className="knap" href="/regler">Prøv igen</a>
      </main>
    );
  }

  return (
    <main className="side liste">
      <h1>Rabatregler</h1>
      <div className="daekning">
        <p>En regel gælder varegruppen i alle butikker.</p>
        <p>En ændret regel bruges, næste gang listerne vises. Gemte kvitteringer og genvurderinger ændres ikke.</p>
      </div>
      {!bruger ? (
        <p className="kvit-info"><a href="/login">Log ind som souschef for at rette reglerne</a></p>
      ) : !kanRette ? (
        <p className="kvit-info">Kun souschefen kan rette rabatreglerne.</p>
      ) : null}
      <section className="omraade">
        <h2>Regler ({regler.length})</h2>
        <p className="grund-tekst">Rabatten er altid højst 50 %. En varegruppe uden sin egen aktive regel bruger Standard.</p>
        <ul className="varekort">{regler.map((r) => <RegelKort key={r.kategori} r={r} kanRette={kanRette} />)}</ul>
        {kanRette && <NyRegel varegrupper={varegrupper} />}
      </section>
    </main>
  );
}
