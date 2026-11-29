// Dashboardet. Siden bygges på serveren ved hvert besøg (force-dynamic), så den altid viser de nyeste data.
// Filtrene ligger i adresselinjen, fx /?butik=Netto%20Tranehavevej&kategori=K%C3%B8d%20%26%20fisk
import { Suspense } from "react";
import { hentDashboard, hentValg, rensFilter } from "@/lib/data";
import { OverTid, Kategorier, RabatNiveau, KoedModAndre } from "@/components/Grafer";
import { Filtre } from "@/components/Filtre";
import { AutoOpdater } from "@/components/AutoOpdater";

export const dynamic = "force-dynamic";

const tal = (n: number | null) => (n === null ? "–" : n.toLocaleString("da-DK"));
const kr = (n: number) => n.toLocaleString("da-DK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default async function Side({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  let valg, filter, data;
  try {
    valg = await hentValg();
    filter = rensFilter(await searchParams, valg);
    data = await hentDashboard(filter);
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

  return (
    <main className="side">
      <AutoOpdater minutter={5} />
      <header>
        <h1>Madspilds-radaren</h1>
        <p>Nedsatte varer i tre Netto-butikker i 2450 · offentlige data fra Salling Groups Food Waste API · seneste måling {k.seneste ?? "–"}</p>
      </header>

      <Suspense>
        <Filtre valg={valg} filter={filter} />
      </Suspense>

      {k.maalinger === 0 ? (
        <p className="fejl">Ingen nedsatte varer passer til filtrene. Prøv en anden periode, eller tryk Nulstil.</p>
      ) : (
        <>
          <section className="kpier">
            <div className="kpi"><span>{k.senesteAntal}</span>nedsatte varer i seneste måling</div>
            <div className="kpi"><span>{tal(k.gnsRabat)} %</span>gennemsnitlig rabat</div>
            <div className="kpi advarsel"><span>{tal(k.koedRabat)} %</span>gns. rabat på kød (andre: {tal(k.andreRabat)} %)</div>
            <div className="kpi"><span>{k.maalinger}</span>målinger i perioden</div>
          </section>

          <section className="grafer">
            <div className="kort">
              <h2>Nedsatte varer over tid</h2>
              <p>Antal pr. butik ved hver måling. Klik på en butik i forklaringen for at skjule eller vise den</p>
              <OverTid data={data} />
            </div>
            <div className="kort">
              <h2>Hvad bliver sat ned?</h2>
              <p>Klik på en kategori for at se kun den. Klik igen for at fjerne filteret. Orange = lav rabat (under 28 %)</p>
              <Suspense>
                <Kategorier data={data} valgt={filter.kategori} />
              </Suspense>
            </div>
            <div className="kort">
              <h2>Rabatniveau pr. kategori</h2>
              <p>Reglen er højst 50 %, når medarbejderen selv vælger</p>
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
