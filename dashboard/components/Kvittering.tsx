"use client";
// Kvittér, Ret og Fortryd for ét område på /liste (skærmkontrakten, Flow A, US3, FR-010–FR-013).
//  - Kvittér er 2 tryk (NFR-008): "Kvittér for <område>" åbner panelet, "Bekræft" gemmer. Holdet er valgt på forhånd:
//    morgenhold før kl. 14 og aftenhold fra kl. 14 for en medarbejder, souschef for en souschef. Bemærkningen er frivillig.
//  - Ret åbner panelet med de gemte værdier. Fortryd kræver "Ja, fortryd".
//  - Knapperne vises kun for en medarbejder eller souschef i egen butik. API'et afgør altid (fælles regel 5).
//  - Efter svaret hentes siden igen, så kvitteringen ses med det samme (FR-013). 409 viser hold og klokkeslæt (K11).
// Ret og Fortryd har ingen tidsgrænse, indtil O1 er afklaret.
import { useState } from "react";
import { useRouter } from "next/navigation";
import { kald, type Felter } from "@/lib/klient";
import { BEMAERKNINGER, NAVN, vis } from "@/lib/tekster";

type Kvitteret = { id: number; rolle: string; kl: string; bemaerkning: string | null };
type Tilstand = "lukket" | "ny" | "ret" | "fortryd";

const HOLD = { medarbejder: ["morgenhold", "aftenhold"], souschef: ["souschef", "morgenhold", "aftenhold"] } as const;

// Timen i dansk tid (0-23)
const danskTime = () =>
  Number(new Date().toLocaleString("en-GB", { timeZone: "Europe/Copenhagen", hour: "2-digit", hourCycle: "h23" }));

function standardHold(rolle: "medarbejder" | "souschef"): string {
  if (rolle === "souschef") return "souschef";
  return danskTime() < 14 ? "morgenhold" : "aftenhold";
}

export function Kvittering(props: {
  butikId: string; omraade: string; navn: string; kvitteret: Kvitteret | null;
  rolle: "medarbejder" | "souschef" | null; egenButik: boolean; loginSti: string;
}) {
  const { butikId, omraade, navn, kvitteret, rolle, egenButik, loginSti } = props;
  const router = useRouter();
  const [tilstand, setTilstand] = useState<Tilstand>("lukket");
  const [hold, setHold] = useState("");
  const [bemaerkning, setBemaerkning] = useState("");
  const [venter, setVenter] = useState(false);
  const [besked, setBesked] = useState<string | null>(null);
  const [felter, setFelter] = useState<Felter>({});

  if (!rolle) return <p className="kvit-info"><a href={loginSti}>Log ind for at kvittere</a></p>;
  if (!egenButik) return <p className="kvit-info">Du kan kun kvittere i din egen butik.</p>;

  const aabn = (t: "ny" | "ret") => {
    setHold(t === "ret" && kvitteret ? kvitteret.rolle : standardHold(rolle));
    setBemaerkning(t === "ret" && kvitteret?.bemaerkning ? kvitteret.bemaerkning : "");
    setBesked(null);
    setFelter({});
    setTilstand(t);
  };

  async function gem(metode: "POST" | "PUT" | "DELETE") {
    setVenter(true);
    setBesked(null);
    setFelter({});
    const body = { omraade, rolle: hold, bemaerkning: bemaerkning || null };
    const r =
      metode === "POST" ? await kald("/api/kvitteringer", { metode, body: { butikId, ...body } })
      : metode === "PUT" ? await kald(`/api/kvitteringer/${kvitteret!.id}`, { metode, body })
      : await kald(`/api/kvitteringer/${kvitteret!.id}`, { metode });
    setVenter(false);
    if (r.ok) {
      setTilstand("lukket");
      router.refresh();
      return;
    }
    setBesked(r.besked);
    setFelter(r.felter ?? {});
    if (r.status === 409 || r.status === 404) router.refresh(); // en anden har kvitteret eller fortrudt: vis den nye stand
  }

  const fejl = besked && <p className="fejltekst" role="alert">{besked}</p>;

  if (tilstand === "fortryd") {
    return (
      <div className="kvit-panel">
        <p>Fortryd kvitteringen for {navn}?</p>
        <div className="kvit-knapper">
          <button type="button" className="knap fare" disabled={venter} onClick={() => gem("DELETE")}>
            {venter ? "Gemmer …" : "Ja, fortryd"}
          </button>
          <button type="button" className="knap sekundaer" disabled={venter} onClick={() => setTilstand("lukket")}>Nej</button>
        </div>
        {fejl}
      </div>
    );
  }

  if (tilstand === "ny" || tilstand === "ret") {
    const id = `kvit-${omraade.replace(/[^a-z0-9]+/gi, "-")}`;
    return (
      <form className="kvit-panel" onSubmit={(e) => { e.preventDefault(); gem(tilstand === "ny" ? "POST" : "PUT"); }}>
        <label htmlFor={`${id}-hold`}>Hold</label>
        <select id={`${id}-hold`} value={hold} onChange={(e) => setHold(e.target.value)}>
          {HOLD[rolle].map((h) => <option key={h} value={h}>{vis("rolle", h)}</option>)}
        </select>
        {felter.rolle && <span className="fejltekst">{felter.rolle}</span>}
        <label htmlFor={`${id}-bem`}>Bemærkning (frivillig)</label>
        <select id={`${id}-bem`} value={bemaerkning} onChange={(e) => setBemaerkning(e.target.value)}>
          <option value="">Ingen</option>
          {BEMAERKNINGER.map((b) => <option key={b} value={b}>{NAVN.bemaerkning[b]}</option>)}
        </select>
        {felter.bemaerkning && <span className="fejltekst">{felter.bemaerkning}</span>}
        {felter.omraade && <span className="fejltekst">{felter.omraade}</span>}
        <div className="kvit-knapper">
          <button type="submit" className="knap" disabled={venter}>
            {venter ? "Gemmer …" : tilstand === "ny" ? "Bekræft" : "Gem"}
          </button>
          <button type="button" className="knap sekundaer" disabled={venter} onClick={() => setTilstand("lukket")}>Annullér</button>
        </div>
        {fejl}
      </form>
    );
  }

  return (
    <div className="kvit-knapper">
      {kvitteret ? (
        <>
          <button type="button" className="knap sekundaer" onClick={() => aabn("ret")}>Ret</button>
          <button type="button" className="knap sekundaer" onClick={() => { setBesked(null); setTilstand("fortryd"); }}>Fortryd</button>
        </>
      ) : (
        <button type="button" className="knap" onClick={() => aabn("ny")}>Kvittér for {navn}</button>
      )}
      {fejl}
    </div>
  );
}
