// /kl14: listen kl. 14 (Flow B, skærmkontrakten). Server-komponent, åben for alle (FR-032).
// Viser datastatus, valg af tidsrum (1–24 timer, standard 3), de nedsatte varer, der ikke sælger, med rabat, antal nu og
// før, sammenligningens tidspunkt, dato, anbefaling med Skøn og "På listen" (FR-015, FR-016), og dagens
// genvurderingsliste (FR-017, FR-018). Kun souschefen i egen butik ser knapperne (FR-019).
// "Kvitteret i dag: X af Y områder" med link til /liste, hvor hvert område står med hold og klokkeslæt (FR-014, US7).
// Tallene kommer fra dagens liste (samme kilde som GET /api/dagens-liste).
// US8 (FR-018): Solgt og Kasseret på hver række, og "Vis dag" (?dato=ÅÅÅÅ-MM-DD, i dag eller tidligere). For en tidligere
// dag vises "Sælger ikke", tidsrummet og linjen om kvitteringer ikke, fordi en genvurdering altid oprettes på dags dato.
// Bestil ny måling (US10, FR-029): kun for souschefen og kun for i dag, under datastatus. En måling dækker alle butikker.
import { Suspense } from "react";
import { idag } from "@/lib/api";
import { aktuelBruger } from "@/lib/auth";
import { genvurderinger, type Genvurdering } from "@/lib/felter";
import {
  butikker, dagensListe, datastatus, ikkeSaelger, omraader, timer as laesTimer, type DagensListe, type IkkeSaelger,
} from "@/lib/radar";
import { FEJLTEKST, vis } from "@/lib/tekster";
import { ButikValg } from "@/components/ButikValg";
import { Datastatus } from "@/components/Datastatus";
import { Forslag, tal } from "@/components/Forslag";
import { GenvurderingHandlinger, SaetPaaListen, TimerValg, VisDag } from "@/components/Genvurdering";
import { Maerke } from "@/components/Maerke";
import { BestilMaaling } from "@/components/Indsamling";

export const dynamic = "force-dynamic";
export const metadata = { title: "Kl. 14 · Madspilds-radaren" };

const gyldigDato = (d: string) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(`${d}T12:00:00Z`))
  && new Date(`${d}T12:00:00Z`).toISOString().slice(0, 10) === d;
const dagMaaned = (t: string) => `${t.slice(8, 10)}/${t.slice(5, 7)}`; // "2026-11-30T23:59" -> "30/11"
const kl = (t: string) => t.slice(11, 16);
// Sammenligningens tidspunkt: "kl. 11:00", eller "29/11 kl. 18:00" for en anden dag
const tidspunkt = (t: string) => (t.slice(0, 10) === idag() ? `kl. ${kl(t)}` : `${dagMaaned(t)} kl. ${kl(t)}`);

function Vare({ v, butikId, kanRette }: { v: IkkeSaelger; butikId: string; kanRette: boolean }) {
  return (
    <li>
      <strong>{v.vare}</strong>
      <span>
        {v.pilot && <Maerke slags="pilot" />}
        {v.paaListen && <span className="maerke maerke-liste">På listen</span>}
      </span>
      <span>
        {v.rabat === null ? "ukendt rabat" : `${tal(v.rabat)} %`} · {tal(v.antal)} stk nu · {tal(v.antalFoer)} stk {tidspunkt(v.siden)}
      </span>
      <span>Dato {dagMaaned(v.tilbudSlut)}</span>
      <Forslag a={v} />
      {kanRette && !v.paaListen && <SaetPaaListen butikId={butikId} offerEan={v.offerEan} vare={v.vare} anbefaletRabat={v.anbefaletRabat} />}
    </li>
  );
}

function Raekke({ g, kanRette }: { g: Genvurdering; kanRette: boolean }) {
  return (
    <li>
      <strong>{g.vare ?? g.offerEan}</strong>
      <span>
        {g.nyRabat === null ? "Ingen ny rabat" : `Ny rabat ${tal(g.nyRabat)} %`}
        {g.rabatNu !== null && ` · målt ${tal(g.rabatNu)} %`}
      </span>
      <span>
        <span className={`status status-${g.status}`}>{vis("status", g.status)}</span>
        {g.bemaerkning && ` · ${vis("bemaerkning", g.bemaerkning)}`}
      </span>
      {kanRette && <GenvurderingHandlinger g={g} />}
    </li>
  );
}

export default async function Kl14Side({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const valgt = typeof sp.butik === "string" && sp.butik.trim() ? sp.butik.trim() : null;
  const t = laesTimer(typeof sp.timer === "string" ? sp.timer : null) ?? 3;
  // Vis dag (FR-018): i dag eller en tidligere gyldig dato. En dato efter i dag eller en ugyldig dato giver i dag
  const nu = idag();
  const dato = typeof sp.dato === "string" && gyldigDato(sp.dato) && sp.dato <= nu ? sp.dato : nu;
  const iDag = dato === nu;
  const bruger = await aktuelBruger();
  let alle, status, omr, varer: IkkeSaelger[] = [], liste: Genvurdering[] = [], dagens: DagensListe | null = null;
  try {
    [alle, status, omr] = await Promise.all([butikker(), datastatus(), valgt ? omraader(valgt) : null]);
    if (omr) {
      [varer, liste, dagens] = await Promise.all([
        iDag ? ikkeSaelger(t, valgt!) : [], genvurderinger(omr.butikId, dato), iDag ? dagensListe(valgt!, nu) : null,
      ]);
    }
  } catch {
    return (
      <main className="side">
        <h1>Kl. 14</h1>
        <p className="fejl" role="alert">{FEJLTEKST[503]}</p>
        <a className="knap" href={valgt ? `/kl14?butik=${encodeURIComponent(valgt)}` : "/kl14"}>Prøv igen</a>
      </main>
    );
  }
  const kanRette = !!omr && bruger?.rolle === "souschef" && bruger.butikId === omr.butikId;
  const adgang = !omr || kanRette ? null
    : !bruger ? <p className="kvit-info"><a href={`/login?butik=${encodeURIComponent(valgt!)}`}>Log ind som souschef for at genvurdere</a></p>
    : bruger.butikId !== omr.butikId ? <p className="kvit-info">Du kan kun genvurdere i din egen butik.</p>
    : <p className="kvit-info">Kun souschefen kan sætte varer på genvurderingslisten.</p>;

  return (
    <main className="side liste">
      <h1>Kl. 14</h1>
      <Suspense>
        <ButikValg butikker={alle} valgt={valgt} egenButik={bruger?.butik ?? null} />
      </Suspense>
      {!valgt ? (
        <p>Vælg en butik for at se listen kl. 14.</p>
      ) : !omr ? (
        <p className="fejl" role="alert">Butikken findes ikke. Vælg en butik på listen.</p>
      ) : (
        <>
          <Datastatus status={status} />
          {iDag && bruger?.rolle === "souschef" && <BestilMaaling kanBestillesOmMinutter={status.kanBestillesOmMinutter} />}
          {dagens && (
            <p className="daekning">
              <a href={`/liste?butik=${encodeURIComponent(valgt)}`}>
                {`Kvitteret i dag: ${dagens.omraader.filter((o) => o.kvitteret).length} af ${dagens.omraader.length} områder ›`}
              </a>
            </p>
          )}
          {iDag && <Suspense><TimerValg timer={t} /></Suspense>}
          {adgang}
          {iDag && status.status !== "ingen_data" && (
            <section className="omraade">
              <h2>Sælger ikke ({varer.length})</h2>
              <p className="grund-tekst">Antallet er ikke faldet i {t} {t === 1 ? "time" : "timer"}. Varer med for få målinger står ikke her.</p>
              {varer.length ? (
                <ul className="varekort">{varer.map((v) => <Vare key={v.offerEan} v={v} butikId={omr.butikId} kanRette={kanRette} />)}</ul>
              ) : (
                <p className="ingen-varer">Ingen nedsatte varer, der ikke sælger, i målingen{status.senesteMaaling ? ` kl. ${kl(status.senesteMaaling)}` : ""}.</p>
              )}
            </section>
          )}
          <section className="omraade">
            <h2>{iDag ? `Dagens genvurderingsliste (${liste.length})` : `Genvurderingslisten ${dagMaaned(dato)} (${liste.length})`}</h2>
            <div className="vis-dag"><Suspense><VisDag dato={dato} idag={nu} /></Suspense></div>
            {!iDag && <p className="grund-tekst">En tidligere dag: udfaldet kan stadig rettes. Nye varer sættes altid på listen i dag.</p>}
            {liste.length ? (
              <ul className="varekort">{liste.map((g) => <Raekke key={g.id} g={g} kanRette={kanRette} />)}</ul>
            ) : (
              <p className="ingen-varer">{iDag ? "Ingen varer på genvurderingslisten i dag." : `Ingen varer på genvurderingslisten ${dagMaaned(dato)}.`}</p>
            )}
          </section>
        </>
      )}
    </main>
  );
}
