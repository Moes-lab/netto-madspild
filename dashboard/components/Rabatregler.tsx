"use client";
// Handlingerne på /regler (skærmkontrakten, US5, FR-021–FR-026). Kun souschefen ser knapperne, og API'et afgør altid
// (fælles regel 5). Efter hvert svar hentes siden igen (fælles regel 6). Fejl vises ved hvert forkert felt (FR-023, FR-036).
//  - RegelHandlinger: Ret (dage før, startrabat, loft, aktiv, pilot) og Slet ("Ja, slet"). Standard har ingen slet-knap,
//    og dens aktiv og pilot kan ikke ændres (FR-024)
//  - NyRegel: varegruppen vælges på en liste fra butikkernes områder, ikke som fri tekst
import { useState } from "react";
import { useRouter } from "next/navigation";
import { kald, type Felter } from "@/lib/klient";

export type Regel = {
  kategori: string; dageFoer: number; startRabat: number; maksRabat: number; aktiv: boolean; pilot: boolean; opdateret: string;
};

// "30" eller "30,5" -> 30 eller 30.5. Ikke et tal sendes som tekst, så API'et svarer 400 ved feltet
const somTal = (v: string): number | string => {
  const n = Number(v.trim().replace(",", "."));
  return v.trim() !== "" && Number.isFinite(n) ? n : v;
};
const tekst = (n: number) => String(n).replace(".", ",");

type Udfyldt = { dageFoer: string; startRabat: string; maksRabat: string; aktiv: boolean; pilot: boolean };
const fra = (r: Regel): Udfyldt => ({
  dageFoer: String(r.dageFoer), startRabat: tekst(r.startRabat), maksRabat: tekst(r.maksRabat), aktiv: r.aktiv, pilot: r.pilot,
});

// Felterne i Ret og Ny regel. Standard viser "Altid aktiv" i stedet for afkrydsningerne
function RegelFelter({ id, v, saet, felter, standard }: {
  id: string; v: Udfyldt; saet: (v: Udfyldt) => void; felter: Felter; standard: boolean;
}) {
  const felt = (navn: "dageFoer" | "startRabat" | "maksRabat", label: string) => (
    <>
      <label htmlFor={`${id}-${navn}`}>{label}</label>
      <input id={`${id}-${navn}`} inputMode={navn === "dageFoer" ? "numeric" : "decimal"} value={v[navn]}
        onChange={(e) => saet({ ...v, [navn]: e.target.value })}
        aria-invalid={!!felter[navn]} aria-describedby={felter[navn] ? `${id}-${navn}-fejl` : undefined} />
      {felter[navn] && <span className="fejltekst" id={`${id}-${navn}-fejl`}>{felter[navn]}</span>}
    </>
  );
  return (
    <>
      {felt("dageFoer", "Dage før (1–7)")}
      {felt("startRabat", "Startrabat i % (1–50)")}
      {felt("maksRabat", "Loft i % (1–50, mindst startrabatten)")}
      {standard ? (
        <p>Altid aktiv. Standard kan ikke være en pilot.</p>
      ) : (
        <>
          <label className="afkryds">
            <input type="checkbox" checked={v.aktiv} onChange={(e) => saet({ ...v, aktiv: e.target.checked })} /> Aktiv
          </label>
          {felter.aktiv && <span className="fejltekst">{felter.aktiv}</span>}
          <label className="afkryds">
            <input type="checkbox" checked={v.pilot} onChange={(e) => saet({ ...v, pilot: e.target.checked })} /> Pilot
          </label>
          {felter.pilot && <span className="fejltekst">{felter.pilot}</span>}
        </>
      )}
    </>
  );
}

function useGem() {
  const router = useRouter();
  const [venter, setVenter] = useState(false);
  const [besked, setBesked] = useState<string | null>(null);
  const [felter, setFelter] = useState<Felter>({});
  async function send(kategori: string, metode: "PUT" | "DELETE", v?: Udfyldt, standard = false) {
    setVenter(true); setBesked(null); setFelter({});
    const body = v && {
      dageFoer: somTal(v.dageFoer), startRabat: somTal(v.startRabat), maksRabat: somTal(v.maksRabat),
      ...(standard ? {} : { aktiv: v.aktiv, pilot: v.pilot }),
    };
    const r = await kald(`/api/rabatregler/${encodeURIComponent(kategori)}`, { metode, body });
    setVenter(false);
    if (r.ok) { router.refresh(); return true; }
    setFelter(r.felter ?? {});
    // Ved feltfejl står fejlen ved feltet. Ellers en besked under knapperne
    setBesked(r.felter && Object.keys(r.felter).length ? null : r.besked);
    if (r.status === 404) router.refresh();
    return false;
  }
  const nulstil = () => { setBesked(null); setFelter({}); };
  return { venter, besked, felter, send, nulstil };
}

export function RegelHandlinger({ r }: { r: Regel }) {
  const standard = r.kategori === "Standard";
  const [tilstand, setTilstand] = useState<"lukket" | "ret" | "slet">("lukket");
  const [v, setV] = useState<Udfyldt>(fra(r));
  const { venter, besked, felter, send, nulstil } = useGem();
  const fejl = besked && <p className="fejltekst" role="alert">{besked}</p>;
  const id = `regel-${r.kategori.replace(/[^\p{L}\p{N}]+/gu, "-")}`;

  if (tilstand === "slet") {
    return (
      <div className="kvit-panel">
        <p>Slet reglen for {r.kategori}? Varegruppen bruger så Standard.</p>
        <div className="kvit-knapper">
          <button type="button" className="knap fare" disabled={venter}
            onClick={async () => { if (await send(r.kategori, "DELETE")) setTilstand("lukket"); }}>
            {venter ? "Gemmer …" : "Ja, slet"}
          </button>
          <button type="button" className="knap sekundaer" disabled={venter} onClick={() => setTilstand("lukket")}>Nej</button>
        </div>
        {fejl}
      </div>
    );
  }

  if (tilstand === "ret") {
    return (
      <form className="kvit-panel" onSubmit={async (e) => {
        e.preventDefault();
        if (await send(r.kategori, "PUT", v, standard)) setTilstand("lukket");
      }}>
        <p>Ret reglen for {r.kategori}</p>
        <RegelFelter id={id} v={v} saet={setV} felter={felter} standard={standard} />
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
      <button type="button" className="knap sekundaer" onClick={() => { setV(fra(r)); nulstil(); setTilstand("ret"); }}>Ret</button>
      {!standard && (
        <button type="button" className="knap sekundaer" onClick={() => { nulstil(); setTilstand("slet"); }}>Slet</button>
      )}
    </div>
  );
}

const TOM: Udfyldt = { dageFoer: "1", startRabat: "25", maksRabat: "50", aktiv: true, pilot: false };

export function NyRegel({ varegrupper }: { varegrupper: string[] }) {
  const [aaben, setAaben] = useState(false);
  const [gruppe, setGruppe] = useState("");
  const [v, setV] = useState<Udfyldt>(TOM);
  const [gruppeFejl, setGruppeFejl] = useState(false);
  const { venter, besked, felter, send, nulstil } = useGem();

  if (!varegrupper.length) return <p className="ingen-varer">Alle butikkernes varegrupper har allerede en regel.</p>;
  if (!aaben) {
    return (
      <div className="kvit-knapper">
        <button type="button" className="knap" onClick={() => { setGruppe(""); setV(TOM); nulstil(); setGruppeFejl(false); setAaben(true); }}>
          Ny regel
        </button>
      </div>
    );
  }
  return (
    <form className="kvit-panel" onSubmit={async (e) => {
      e.preventDefault();
      if (!gruppe) { setGruppeFejl(true); return; }
      setGruppeFejl(false);
      if (await send(gruppe, "PUT", v)) setAaben(false);
    }}>
      <label htmlFor="ny-gruppe">Varegruppe</label>
      <select id="ny-gruppe" value={gruppe} onChange={(e) => setGruppe(e.target.value)} aria-invalid={gruppeFejl || !!felter.kategori}>
        <option value="">Vælg varegruppe</option>
        {varegrupper.map((g) => <option key={g} value={g}>{g}</option>)}
      </select>
      {(gruppeFejl || felter.kategori) && <span className="fejltekst">{felter.kategori ?? "Vælg en varegruppe på listen"}</span>}
      <RegelFelter id="ny" v={v} saet={setV} felter={felter} standard={false} />
      <div className="kvit-knapper">
        <button type="submit" className="knap" disabled={venter}>{venter ? "Gemmer …" : "Opret regel"}</button>
        <button type="button" className="knap sekundaer" disabled={venter} onClick={() => setAaben(false)}>Annullér</button>
      </div>
      {besked && <p className="fejltekst" role="alert">{besked}</p>}
    </form>
  );
}
