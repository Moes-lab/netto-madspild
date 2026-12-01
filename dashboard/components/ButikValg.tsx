"use client";
// Butiksvalget (fælles regel 9). Butikken står i adressen som ?butik=<navn>.
// Uden butik i adressen ser en bruger, der er logget ind, sin egen butik. Andre vælger en, og browseren husker valget.
import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const HUSK = "radar_butik"; // localStorage: butikkens navn

export function ButikValg({ butikker, valgt, egenButik }: { butikker: string[]; valgt: string | null; egenButik: string | null }) {
  const router = useRouter();
  const sti = usePathname();
  const params = useSearchParams();

  function vaelg(navn: string, erstat = false) {
    const p = new URLSearchParams(params.toString());
    if (navn) p.set("butik", navn);
    else p.delete("butik");
    const url = `${sti}${p.size ? `?${p}` : ""}`;
    if (erstat) router.replace(url, { scroll: false });
    else router.push(url, { scroll: false });
  }

  useEffect(() => {
    try {
      if (valgt) {
        if (butikker.includes(valgt)) localStorage.setItem(HUSK, valgt);
        return;
      }
      const husket = localStorage.getItem(HUSK);
      const forslag = egenButik ?? (husket && butikker.includes(husket) ? husket : null);
      if (forslag) vaelg(forslag, true);
    } catch {
      /* browseren har intet lager (fx privat vindue): brugeren vælger selv */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valgt, egenButik]);

  return (
    <label className="butikvalg">
      Butik
      <select value={valgt ?? ""} onChange={(e) => vaelg(e.target.value)}>
        {!valgt && <option value="">Vælg butik</option>}
        {butikker.map((b) => <option key={b} value={b}>{b}</option>)}
      </select>
    </label>
  );
}
