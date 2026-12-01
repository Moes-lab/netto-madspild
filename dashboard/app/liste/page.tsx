// /liste: dagens liste (Flow A, skærmkontrakten). Server-komponent, åben for alle (FR-032).
// Viser datastatus, dækningen (FR-003), alle butikkens områder med antal, regel, Pilot og kvitteringsstatus,
// og varerne med navn, ny pris, rabat, antal, dato og anbefalet rabat (FR-001–FR-006), og Kvittér, Ret og Fortryd (US3).
// Hele listen er synlig uden login. Knapperne vises kun for en bruger i egen butik (fælles regel 5).
import { Suspense } from "react";
import { idag } from "@/lib/api";
import { aktuelBruger } from "@/lib/auth";
import { butikker, dagensListe, datastatus, type ListeOmraade, type Regel } from "@/lib/radar";
import { DAEKNING, FEJLTEKST, TILSTAND, vis } from "@/lib/tekster";
import { ButikValg } from "@/components/ButikValg";
import { Datastatus } from "@/components/Datastatus";
import { Forslag, tal } from "@/components/Forslag";
import { Kvittering } from "@/components/Kvittering";
import { Maerke } from "@/components/Maerke";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dagens liste · Madspilds-radaren" };

const kr = (n: number) => `${tal(n, 2)} kr`;
const dagMaaned = (t: string) => `${t.slice(8, 10)}/${t.slice(5, 7)}`; // "2026-11-30T23:59" -> "30/11"
const kl = (t: string) => t.slice(11, 16);
const regelTekst = (r: Regel) =>
  `${r.dageFoer} ${r.dageFoer === 1 ? "dag" : "dage"} før · start ${tal(r.startRabat)} % · loft ${tal(r.maksRabat)} %`;

type Adgang = { butikId: string; rolle: "medarbejder" | "souschef" | null; egenButik: boolean; loginSti: string };

function Omraade({ o, adgang }: { o: ListeOmraade; adgang: Adgang }) {
  const k = o.kvitteret;
  return (
    <section className="omraade">
      <details open={o.antal > 0}>
        <summary>
          <span className="omraade-titel">
            <strong>{o.navn}</strong> · {o.antal} {o.antal === 1 ? "vare" : "varer"}
            {o.regel.pilot && <Maerke slags="pilot" />}
          </span>
          <span className="omraade-regel">
            {regelTekst(o.regel)}{o.regel.kategori === "Standard" ? " (standardreglen)" : ""}
          </span>
          <span className={k ? "kvittering kvitteret" : "kvittering"}>
            {k
              ? `✓ Kvitteret ${k.kl} · ${vis("rolle", k.rolle)}${k.bemaerkning ? ` · ${vis("bemaerkning", k.bemaerkning)}` : ""}`
              : "Ikke kvitteret i dag"}
          </span>
        </summary>
        {o.varer.length ? (
          <ul className="varekort">
            {o.varer.map((v) => (
              <li key={v.offerEan}>
                <strong>{v.vare}</strong>
                {o.regel.pilot && <Maerke slags="pilot" />}
                <span>{kr(v.prisEfter)} · {v.rabat === null ? "ukendt rabat" : `${tal(v.rabat)} %`} · {tal(v.antal)} stk</span>
                <span>Dato {dagMaaned(v.tilbudSlut)}</span>
                <Forslag a={v.anbefaling} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="ingen-varer">Ingen varer på listen i dag. Området kan stadig kvitteres.</p>
        )}
        <Kvittering butikId={adgang.butikId} omraade={o.omraade} navn={o.navn} kvitteret={o.kvitteret}
          rolle={adgang.rolle} egenButik={adgang.egenButik} loginSti={adgang.loginSti} />
      </details>
    </section>
  );
}

export default async function ListeSide({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const valgt = typeof sp.butik === "string" && sp.butik.trim() ? sp.butik.trim() : null;
  const bruger = await aktuelBruger();
  let alle, status, liste;
  try {
    [alle, status, liste] = await Promise.all([butikker(), datastatus(), valgt ? dagensListe(valgt, idag()) : null]);
  } catch {
    return (
      <main className="side">
        <h1>Dagens liste</h1>
        <p className="fejl" role="alert">{FEJLTEKST[503]}</p>
        <a className="knap" href={valgt ? `/liste?butik=${encodeURIComponent(valgt)}` : "/liste"}>Prøv igen</a>
      </main>
    );
  }

  return (
    <main className="side liste">
      <h1>Dagens liste</h1>
      <Suspense>
        <ButikValg butikker={alle} valgt={valgt} egenButik={bruger?.butik ?? null} />
      </Suspense>
      {!valgt ? (
        <p>Vælg en butik for at se dagens liste.</p>
      ) : !liste ? (
        <p className="fejl" role="alert">Butikken findes ikke. Vælg en butik på listen.</p>
      ) : (
        <>
          <Datastatus status={status} />
          <p className="daekning">{DAEKNING}</p>
          {liste.status !== "ingen_data" && (
            <>
              {liste.antalVarer === 0 && liste.maalt && <p className="tom">{TILSTAND.nulVarer(kl(liste.maalt))}</p>}
              {liste.omraader.map((o) => <Omraade key={o.omraade} o={o} adgang={{
                butikId: liste.butikId, rolle: bruger?.rolle ?? null, egenButik: bruger?.butikId === liste.butikId,
                loginSti: `/login?butik=${encodeURIComponent(liste.butik)}`,
              }} />)}
            </>
          )}
        </>
      )}
    </main>
  );
}
