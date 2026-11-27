"use client";
// Filtrene øverst. Et valg skriver sig ind i adresselinjen (?butik=…), og serveren henter tallene igen.
// Fordelen: et filtreret dashboard kan bogmærkes eller sendes som link.
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import type { Filter, Valg } from "@/lib/data";

export function Filtre({ valg, filter }: { valg: Valg; filter: Filter }) {
  const router = useRouter();
  const sti = usePathname();
  const params = useSearchParams();

  function saet(navn: string, vaerdi: string) {
    const p = new URLSearchParams(params.toString());
    if (vaerdi) p.set(navn, vaerdi);
    else p.delete(navn);
    router.push(`${sti}${p.toString() ? `?${p}` : ""}`, { scroll: false });
  }

  const aktive = Object.values(filter).filter(Boolean).length;

  return (
    <section className="filtre">
      <label>
        Butik
        <select value={filter.butik ?? ""} onChange={(e) => saet("butik", e.target.value)}>
          <option value="">Alle butikker</option>
          {valg.butikker.map((b) => <option key={b} value={b}>{b.replace("Netto ", "")}</option>)}
        </select>
      </label>
      <label>
        Kategori
        <select value={filter.kategori ?? ""} onChange={(e) => saet("kategori", e.target.value)}>
          <option value="">Alle kategorier</option>
          {valg.kategorier.map((k) => <option key={k} value={k}>{k}</option>)}
        </select>
      </label>
      <label>
        Fra
        <input type="date" min={valg.foersteDato} max={valg.sidsteDato} value={filter.fra ?? ""} onChange={(e) => saet("fra", e.target.value)} />
      </label>
      <label>
        Til
        <input type="date" min={valg.foersteDato} max={valg.sidsteDato} value={filter.til ?? ""} onChange={(e) => saet("til", e.target.value)} />
      </label>
      <button type="button" disabled={aktive === 0} onClick={() => router.push(sti, { scroll: false })}>
        Nulstil{aktive ? ` (${aktive})` : ""}
      </button>
    </section>
  );
}
