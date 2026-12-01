// Overblikket (skærmkontrakten "/ (overblik)", US6, FR-027, FR-028, FR-035). Siden bygges på serveren ved hvert besøg
// (force-dynamic), så den altid viser de nyeste data. Filtrene ligger i adresselinjen, fx /?butik=…&kategori=…&fra=…&til=…
// Nedsatte varer er antal gule etiketter (K13). Rabatniveauerne tæller målinger med grænserne < 30, 30–under 50 og ≥ 50 (R17).
// Skønnet solgt, andel solgt og forsvundne er skøn og har mærket Skøn (FR-035). Uden målinger vises ingen tomme grafer.
import { Suspense } from "react";
import { hentDashboard, hentValg, rensFilter } from "@/lib/data";
import { OverTid, Kategorier, RabatNiveau, KoedModAndre } from "@/components/Grafer";
import { Filtre } from "@/components/Filtre";
import { AutoOpdater } from "@/components/AutoOpdater";
import { Datastatus } from "@/components/Datastatus";
import { Maerke } from "@/components/Maerke";
import { datastatus, genvurderingOpsummering, salg, type Opsummering, type SalgKategori } from "@/lib/radar";
import { sql } from "@/lib/db";
import { idag } from "@/lib/api";
import { NAVN } from "@/lib/tekster";

// Genvurderinger pr. status (FR-020, K09) for den valgte butik og periode. Uden periode: de seneste 14 dage
async function genvurderingerForButik(butik: string, fra?: string, til?: string): Promise<Opsummering | null> {
  const [s] = await sql<{ store_id: string }[]>`SELECT store_id FROM store WHERE name = ${butik} ORDER BY store_id LIMIT 1`;
  if (!s) return null;
  const t = til ?? idag();
  const f = fra ?? new Date(Date.parse(`${t}T12:00:00Z`) - 13 * 86_400_000).toISOString().slice(0, 10);
  return genvurderingOpsummering(s.store_id, f, t);
}

export const dynamic = "force-dynamic";

const tal = (n: number | null) => (n === null ? "–" : n.toLocaleString("da-DK"));
const kr = (n: number) => n.toLocaleString("da-DK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const GRAENSER = "Under 30 % er rabat under 30, 30-49 % er fra 30 til under 50, og 50 % og mere er fra 50. Tæller målinger, som Tableau gør.";

export default async function Side({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  let valg, filter, data, status, salgRaekker: SalgKategori[], opsum: Opsummering | null = null;
  try {
    const [v, s] = await Promise.all([hentValg(), datastatus()]);
    valg = v; status = s;
    if (status.status === "ingen_data") {
      return (
        <main className="side">
          <header><h1>Madspilds-radaren</h1></header>
          <Datastatus status={status} />
          <p className="tom">Ingen data endnu. Overblikket vises, når den første måling er hentet.</p>
        </main>
      );
    }
    filter = rensFilter(await searchParams, valg);
    [data, salgRaekker, opsum] = await Promise.all([
      hentDashboard(filter),
      salg("kategori", filter, 50).then((r) => r as unknown as SalgKategori[]),
      filter.butik ? genvurderingerForButik(filter.butik, filter.fra, filter.til) : null,
    ]);
  } catch {
    return (
      <main className="side">
        <h1>Madspilds-radaren</h1>
        <p className="fejl">Databasen svarer ikke. Start Docker Desktop, og tjek at containeren netto-postgres kører.</p>
      </main>
    );
  }
  const k = data.kpi;
  const udvalg = [filter.butik?.replace("Netto ", ""), filter.kategori].filter(Boolean).join(" · ");
  // Skønnet salg i hele udvalget og pr. varegruppe med etiketter og niveauer (samme filtre)
  const solgt = salgRaekker.reduce((s, r) => s + r.skoennetSolgt, 0);
  const naevner = salgRaekker.reduce((s, r) => s + r.antal, 0);
  const andel = naevner ? Math.round((1000 * solgt) / naevner) / 10 : null;
  const forsvundet = salgRaekker.reduce((s, r) => s + r.forsvundet, 0);
  const raekker = salgRaekker.map((r) => ({
    ...r,
    etiketter: data.kategorier.find((x) => x.kategori === r.kategori)?.etiketter ?? r.tilbud,
    niveau: data.rabatNiveau.find((x) => x.kategori === r.kategori),
  }));

  return (
    <main className="side">
      <AutoOpdater minutter={5} />
      <header>
        <h1>Madspilds-radaren</h1>
        <p>Nedsatte varer i tre Netto-butikker i 2450 · offentlige data fra Salling Groups Food Waste API · seneste måling {k.seneste ?? "–"}</p>
      </header>
      <Datastatus status={status} />

      <Suspense>
        <Filtre valg={valg} filter={filter} />
      </Suspense>

      {k.maalinger === 0 ? (
        <p className="fejl">Ingen nedsatte varer passer til filtrene. Prøv en anden periode, eller tryk Nulstil.</p>
      ) : (
        <>
          <section className="kpier">
            <div className="kpi"><span>{tal(k.etiketter)}</span>nedsatte varer (gule etiketter) i {k.maalinger} {k.maalinger === 1 ? "måling" : "målinger"} · {k.senesteAntal} i seneste</div>
            <div className="kpi"><span>{tal(k.gnsRabat)} %</span>gennemsnitlig rabat</div>
            <div className="kpi"><span>{tal(andel)} %</span>skønnet andel solgt ({tal(solgt)} af {tal(naevner)} stk) <Maerke slags="skoen" /></div>
            <div className="kpi advarsel"><span>{tal(forsvundet)}</span>gange forsvandt en etiket mellem to målinger <Maerke slags="skoen" /></div>
          </section>

          <section className="kort varer">
            <h2>Pr. varegruppe{udvalg ? `: ${udvalg}` : ""}</h2>
            <p>Nedsatte varer er antal gule etiketter. Rabatniveauer: {GRAENSER} Skønnet solgt er summen af fald i antal mellem to målinger. Andel solgt er skønnet solgt delt med hver etikets højeste antal. En etiket, der forsvinder, tælles som forsvundet og ikke som solgt.</p>
            <table>
              <thead>
                <tr>
                  <th>Varegruppe</th><th className="tal">Nedsatte varer</th><th className="tal">Gns. rabat</th>
                  {data.niveauer.map((n) => <th key={n} className="tal">{n}</th>)}
                  <th className="tal">Skønnet solgt <Maerke slags="skoen" /></th>
                  <th className="tal">Andel solgt <Maerke slags="skoen" /></th>
                  <th className="tal">Forsvundet <Maerke slags="skoen" /></th>
                </tr>
              </thead>
              <tbody>
                {raekker.map((r) => (
                  <tr key={r.kategori}>
                    <td>{r.kategori === "Ukendt" ? "Uden kategori" : r.kategori}</td>
                    <td className="tal">{tal(r.etiketter)}</td>
                    <td className="tal">{tal(r.gnsRabat)} %</td>
                    {data.niveauer.map((n) => <td key={n} className="tal">{tal(Number(r.niveau?.[n] ?? 0))}</td>)}
                    <td className="tal">{tal(r.skoennetSolgt)} af {tal(r.antal)}</td>
                    <td className="tal">{r.andelSolgt === null ? "–" : `${tal(r.andelSolgt)} %`}</td>
                    <td className="tal">{tal(r.forsvundet)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="kort genvurderinger">
            <h2>Genvurderinger pr. status</h2>
            {!opsum ? (
              <p>Vælg en butik i filteret for at se genvurderingerne pr. status.</p>
            ) : (
              <>
                <p>{filter.butik} · {opsum.fra.split("-").reverse().join("/")} til {opsum.til.split("-").reverse().join("/")}</p>
                <ul className="genvurdering-status">
                  {(Object.keys(opsum.antal) as (keyof Opsummering["antal"])[]).map((s) => (
                    <li key={s}><span className={`status status-${s}`}>{NAVN.status[s]}</span>: {tal(opsum.antal[s])}</li>
                  ))}
                </ul>
                <p>
                  {opsum.andelSolgt === null
                    ? "Andel solgt: – (intet kendt udfald endnu)"
                    : `Andel solgt: ${tal(opsum.andelSolgt)} % (solgt delt med solgt og kasseret)`}
                </p>
                <p>Afventer og sat ned tælles for sig.</p>
              </>
            )}
          </section>

          <section className="grafer">
            <div className="kort">
              <h2>Nedsatte varer over tid</h2>
              <p>Antal pr. butik ved hver måling. Klik på en butik i forklaringen for at skjule eller vise den</p>
              <OverTid data={data} />
            </div>
            <div className="kort">
              <h2>Hvad bliver sat ned?</h2>
              <p>Antal gule etiketter pr. varegruppe. Klik på en kategori for at se kun den. Klik igen for at fjerne filteret. Orange = lav rabat (under 28 %)</p>
              <Suspense>
                <Kategorier data={data} valgt={filter.kategori} />
              </Suspense>
            </div>
            <div className="kort">
              <h2>Rabatniveau pr. kategori</h2>
              <p>{GRAENSER} Reglen er højst 50 %, når medarbejderen selv vælger</p>
              <RabatNiveau data={data} />
            </div>
            <div className="kort">
              <h2>Kød mod andre varer</h2>
              <p>Kød er {tal(k.koedAndel)} % af de nedsatte varer i udvalget (RC5)</p>
              <KoedModAndre data={data} />
            </div>
          </section>

          <section className="kort varer">
            <h2>Varer i seneste måling{udvalg ? `: ${udvalg}` : ""}</h2>
            <p>Laveste rabat først: de varer har størst risiko for ikke at blive solgt. Højst 25 varer vises.</p>
            <table>
              <thead>
                <tr><th>Vare</th><th>Butik</th><th>Kategori</th><th className="tal">Rabat</th><th className="tal">Før</th><th className="tal">Nu</th><th className="tal">Antal</th><th>Tilbud slutter</th></tr>
              </thead>
              <tbody>
                {data.varer.map((v, i) => (
                  <tr key={i} className={v.rabat < 30 ? "lav" : undefined}>
                    <td>{v.vare}</td>
                    <td>{v.butik.replace("Netto ", "")}</td>
                    <td>{v.kategori}</td>
                    <td className="tal">{tal(v.rabat)} %</td>
                    <td className="tal">{kr(v.prisFoer)}</td>
                    <td className="tal">{kr(v.prisEfter)}</td>
                    <td className="tal">{tal(v.antal)}</td>
                    <td>{v.slut}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}

      <footer>Opdateres hver time kl. 7–22 af opdater.sh. Siden henter nye tal hvert 5. minut. Testkørsler er fjernet. Data som JSON: <a href="/api/oversigt">/api/oversigt</a> · API-dokumentation: <a href="/api-docs">/api-docs</a></footer>
    </main>
  );
}
