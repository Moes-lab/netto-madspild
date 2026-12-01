"use client";
// Handlingerne på /kl14 (skærmkontrakten, Flow B, US4, FR-016–FR-019). Kun souschefen i egen butik ser knapperne,
// og API'et afgør altid (fælles regel 5). Efter hvert svar hentes siden igen (fælles regel 6).
//  - TimerValg: sammenlign med 1–24 timer (standard 3) i adressen som ?timer=
//  - SaetPaaListen: panel med Ny rabat (udfyldt med den anbefalede rabat, tomt ved manuel vurdering) og Bemærkning
//  - GenvurderingHandlinger: Bekræft nedsat (kun ved Afventer), Ret og Fjern ("Ja, fjern")
// Systemet ændrer aldrig selv status. Souschefen bekræfter "sat ned", når prisen er sat i Nettos system (FR-018).
import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { kald, type Felter } from "@/lib/klient";
import { BEMAERKNINGER, NAVN } from "@/lib/tekster";

const HOEJST = "Højst 50 %";

export function TimerValg({ timer }: { timer: number }) {
  const router = useRouter();
  const sti = usePathname();
  const params = useSearchParams();
  return (
    <label className="timervalg">
      Sammenlign med
      <select value={timer} onChange={(e) => {
        const p = new URLSearchParams(params.toString());
        if (e.target.value === "3") p.delete("timer");
        else p.set("timer", e.target.value);
        router.push(`${sti}${p.size ? `?${p}` : ""}`, { scroll: false });
      }}>
        {Array.from({ length: 24 }, (_, i) => i + 1).map((t) => <option key={t} value={t}>{t} {t === 1 ? "time" : "timer"}</option>)}
      </select>
    </label>
  );
}

// Vis dag (US8, FR-018): i dag eller en tidligere dato i adressen som ?dato=. Datoer efter i dag kan ikke vælges
export function VisDag({ dato, idag }: { dato: string; idag: string }) {
  const router = useRouter();
  const sti = usePathname();
  const params = useSearchParams();
  return (
    <label className="timervalg">
      Vis dag
      <input type="date" value={dato} max={idag} onChange={(e) => {
        const v = e.target.value;
        if (!v || v > idag) return;
        const p = new URLSearchParams(params.toString());
        if (v === idag) p.delete("dato");
        else p.set("dato", v);
        router.push(`${sti}${p.size ? `?${p}` : ""}`, { scroll: false });
      }} />
    </label>
  );
}

// "40" eller "40,5" -> 40 eller 40.5. Tomt -> null. Ikke et tal sendes som tekst, så API'et svarer 400
// (NaN ville blive til null i JSON og gemmes som "ingen rabat")
const somTal = (v: string): number | string | null => {
  if (v.trim() === "") return null;
  const n = Number(v.trim().replace(",", "."));
  return Number.isFinite(n) ? n : v;
};

// Feltfejl om nyRabat vises altid som "Højst 50 %" ved feltet (skærmkontrakten, HC-01)
const rabatFejl = (f: Felter) => (f.nyRabat ? HOEJST : null);

function BemaerkningValg({ id, vaerdi, saet }: { id: string; vaerdi: string; saet: (v: string) => void }) {
  return (
    <>
      <label htmlFor={id}>Bemærkning (frivillig)</label>
      <select id={id} value={vaerdi} onChange={(e) => saet(e.target.value)}>
        <option value="">Ingen</option>
        {BEMAERKNINGER.map((b) => <option key={b} value={b}>{NAVN.bemaerkning[b]}</option>)}
      </select>
    </>
  );
}

export function SaetPaaListen({ butikId, offerEan, vare, anbefaletRabat }: {
  butikId: string; offerEan: string; vare: string; anbefaletRabat: number | null;
}) {
  const router = useRouter();
  const [aaben, setAaben] = useState(false);
  const [rabat, setRabat] = useState("");
  const [bem, setBem] = useState("");
  const [venter, setVenter] = useState(false);
  const [besked, setBesked] = useState<string | null>(null);
  const [felter, setFelter] = useState<Felter>({});

  if (!aaben) {
    return (
      <div className="kvit-knapper">
        <button type="button" className="knap" onClick={() => {
          setRabat(anbefaletRabat === null ? "" : String(anbefaletRabat).replace(".", ","));
          setBem(""); setBesked(null); setFelter({}); setAaben(true);
        }}>Sæt på listen</button>
      </div>
    );
  }

  async function gem() {
    setVenter(true); setBesked(null); setFelter({});
    const r = await kald("/api/genvurderinger", { metode: "POST", body: { butikId, offerEan, nyRabat: somTal(rabat), bemaerkning: bem || null } });
    setVenter(false);
    if (r.ok) { setAaben(false); router.refresh(); return; }
    setFelter(r.felter ?? {});
    setBesked(r.felter?.nyRabat ? null : r.besked);
    if (r.status === 409) router.refresh(); // varen står allerede på listen: vis "På listen"
  }

  const id = `gv-${offerEan}`;
  return (
    <form className="kvit-panel" onSubmit={(e) => { e.preventDefault(); gem(); }}>
      <p>Sæt {vare} på dagens genvurderingsliste</p>
      <label htmlFor={`${id}-rabat`}>Ny rabat i % (1–50)</label>
      <input id={`${id}-rabat`} inputMode="decimal" value={rabat} onChange={(e) => setRabat(e.target.value)}
        aria-invalid={!!rabatFejl(felter)} aria-describedby={rabatFejl(felter) ? `${id}-rabat-fejl` : undefined} />
      {rabatFejl(felter) && <span className="fejltekst" id={`${id}-rabat-fejl`}>{rabatFejl(felter)}</span>}
      <BemaerkningValg id={`${id}-bem`} vaerdi={bem} saet={setBem} />
      <div className="kvit-knapper">
        <button type="submit" className="knap" disabled={venter}>{venter ? "Gemmer …" : "Gem"}</button>
        <button type="button" className="knap sekundaer" disabled={venter} onClick={() => setAaben(false)}>Annullér</button>
      </div>
      {besked && <p className="fejltekst" role="alert">{besked}</p>}
    </form>
  );
}

type G = { id: number; status: string; nyRabat: number | null; bemaerkning: string | null };

export function GenvurderingHandlinger({ g }: { g: G }) {
  const router = useRouter();
  const [tilstand, setTilstand] = useState<"lukket" | "ret" | "fjern">("lukket");
  const [rabat, setRabat] = useState("");
  const [bem, setBem] = useState("");
  const [status, setStatus] = useState(g.status);
  const [venter, setVenter] = useState(false);
  const [besked, setBesked] = useState<string | null>(null);
  const [felter, setFelter] = useState<Felter>({});

  async function send(metode: "PATCH" | "DELETE", body?: unknown) {
    setVenter(true); setBesked(null); setFelter({});
    const r = await kald(`/api/genvurderinger/${g.id}`, { metode, body });
    setVenter(false);
    if (r.ok) { setTilstand("lukket"); router.refresh(); return; }
    setFelter(r.felter ?? {});
    setBesked(r.felter?.nyRabat ? null : r.besked);
    if (r.status === 404) router.refresh();
  }

  const fejl = besked && <p className="fejltekst" role="alert">{besked}</p>;

  if (tilstand === "fjern") {
    return (
      <div className="kvit-panel">
        <p>Fjern varen fra dagens genvurderingsliste?</p>
        <div className="kvit-knapper">
          <button type="button" className="knap fare" disabled={venter} onClick={() => send("DELETE")}>{venter ? "Gemmer …" : "Ja, fjern"}</button>
          <button type="button" className="knap sekundaer" disabled={venter} onClick={() => setTilstand("lukket")}>Nej</button>
        </div>
        {fejl}
      </div>
    );
  }

  if (tilstand === "ret") {
    const id = `gvr-${g.id}`;
    return (
      <form className="kvit-panel" onSubmit={(e) => {
        e.preventDefault();
        send("PATCH", { nyRabat: somTal(rabat), bemaerkning: bem || null, status });
      }}>
        <label htmlFor={`${id}-rabat`}>Ny rabat i % (1–50)</label>
        <input id={`${id}-rabat`} inputMode="decimal" value={rabat} onChange={(e) => setRabat(e.target.value)} aria-invalid={!!rabatFejl(felter)} />
        {rabatFejl(felter) && <span className="fejltekst">{rabatFejl(felter)}</span>}
        <BemaerkningValg id={`${id}-bem`} vaerdi={bem} saet={setBem} />
        <label htmlFor={`${id}-status`}>Status</label>
        <select id={`${id}-status`} value={status} onChange={(e) => setStatus(e.target.value)}>
          {Object.entries(NAVN.status).map(([v, t]) => <option key={v} value={v}>{t}</option>)}
        </select>
        <div className="kvit-knapper">
          <button type="submit" className="knap" disabled={venter}>{venter ? "Gemmer …" : "Gem"}</button>
          <button type="button" className="knap sekundaer" disabled={venter} onClick={() => setTilstand("lukket")}>Annullér</button>
        </div>
        {fejl}
      </form>
    );
  }

  return (
    <div className="kvit-knapper">
      {g.status === "afventer" && (
        <button type="button" className="knap" disabled={venter} onClick={() => send("PATCH", { status: "sat_ned" })}>
          {venter ? "Gemmer …" : "Bekræft nedsat"}
        </button>
      )}
      {/* Udfaldet (US8, FR-018): kan altid ændres, også tilbage og efter dagen */}
      {g.status !== "solgt" && (
        <button type="button" className="knap sekundaer" disabled={venter} onClick={() => send("PATCH", { status: "solgt" })}>Solgt</button>
      )}
      {g.status !== "kasseret" && (
        <button type="button" className="knap sekundaer" disabled={venter} onClick={() => send("PATCH", { status: "kasseret" })}>Kasseret</button>
      )}
      <button type="button" className="knap sekundaer" disabled={venter} onClick={() => {
        setRabat(g.nyRabat === null ? "" : String(g.nyRabat).replace(".", ","));
        setBem(g.bemaerkning ?? ""); setStatus(g.status); setBesked(null); setFelter({}); setTilstand("ret");
      }}>Ret</button>
      <button type="button" className="knap sekundaer" disabled={venter} onClick={() => { setBesked(null); setTilstand("fjern"); }}>Fjern</button>
      {fejl}
    </div>
  );
}
