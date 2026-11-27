// Dashboardet. Siden bygges på serveren ved hvert besøg (force-dynamic), så den altid viser de nyeste data.
import { hentDashboard } from "@/lib/data";
import { OverTid, Kategorier, RabatNiveau, KoedModAndre } from "@/components/Grafer";
import { AutoOpdater } from "@/components/AutoOpdater";

export const dynamic = "force-dynamic";

const tal = (n: number) => n.toLocaleString("da-DK");

export default async function Side() {
  let data;
  try {
    data = await hentDashboard();
  } catch {
    return (
      <main className="side">
        <h1>Madspilds-radaren</h1>
        <p className="fejl">Databasen svarer ikke. Start Docker Desktop, og tjek at containeren netto-postgres kører.</p>
      </main>
    );
  }
  const k = data.kpi;
  return (
    <main className="side">
      <AutoOpdater minutter={5} />
      <header>
        <h1>Madspilds-radaren</h1>
        <p>Nedsatte varer i tre Netto-butikker i 2450 · offentlige data fra Salling Groups Food Waste API · seneste måling {k.seneste}</p>
      </header>

      <section className="kpier">
        <div className="kpi"><span>{k.senesteAntal}</span>nedsatte varer i seneste måling</div>
        <div className="kpi"><span>{tal(k.gnsRabat)} %</span>gennemsnitlig rabat</div>
        <div className="kpi advarsel"><span>{tal(k.koedRabat)} %</span>gns. rabat på kød (andre: {tal(k.andreRabat)} %)</div>
        <div className="kpi"><span>{k.maalinger}</span>målinger i alt</div>
      </section>

      <section className="grafer">
        <div className="kort">
          <h2>Nedsatte varer over tid</h2>
          <p>Antal pr. butik ved hver måling</p>
          <OverTid data={data} />
        </div>
        <div className="kort">
          <h2>Hvad bliver sat ned?</h2>
          <p>Antal pr. kategori. Farven viser rabatten: orange = lav (under 28 %)</p>
          <Kategorier data={data} />
        </div>
        <div className="kort">
          <h2>Rabatniveau pr. kategori</h2>
          <p>Reglen er højst 50 %, når medarbejderen selv vælger</p>
          <RabatNiveau data={data} />
        </div>
        <div className="kort">
          <h2>Kød mod andre varer</h2>
          <p>Kød er {tal(k.koedAndel)} % af de nedsatte varer og får den laveste rabat (RC5)</p>
          <KoedModAndre data={data} />
        </div>
      </section>

      <footer>Opdateres hver time kl. 7–22 af opdater.sh. Siden henter nye tal hvert 5. minut. Testkørsler er fjernet. Data: <a href="/api/oversigt">/api/oversigt</a></footer>
    </main>
  );
}
