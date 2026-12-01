// Datastatus øverst på hver skærm, der bygger på målinger (fælles regel 3, "Tilstande", FR-030, FR-034, NFR-001).
// Får K08-svaret (GET /api/datastatus) som prop, så siden selv bestemmer, hvornår det hentes.
import type { Datastatus as DatastatusSvar } from "@/lib/radar";
import { TILSTAND, vis } from "@/lib/tekster";

const kl = (t: string) => t.slice(11, 16);                      // "2026-11-30T09:00" -> "09:00"
const dagMaaned = (t: string) => `${t.slice(8, 10)}/${t.slice(5, 7)}`; // -> "30/11"
const idag = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Copenhagen" });

export function Datastatus({ status }: { status: DatastatusSvar }) {
  if (status.status === "ingen_data" || !status.senesteMaaling) {
    return <p className="datastatus" role="status">{TILSTAND.ingenData}</p>;
  }
  const m = status.senesteMaaling;
  let linje = TILSTAND.maalt(kl(m), status.dataAlderMinutter ?? 0);
  if (m.slice(0, 10) !== idag()) linje = linje.replace("Målt kl.", `Målt ${dagMaaned(m)} kl.`);
  const k = status.senesteKald;
  return (
    <div className="datastatus" role="status">
      <p>{linje}</p>
      {status.foraeldet && <p className="bjaelke-gul">{TILSTAND.foraeldet(kl(m))}</p>}
      {k?.resultat === "fejl" && (
        <p className="datastatus-kald">
          Seneste kald kl. {kl(k.tidspunkt)} ({vis("kald", k.art)}) fejlede. Tallene er fra seneste vellykkede måling.
        </p>
      )}
    </div>
  );
}
