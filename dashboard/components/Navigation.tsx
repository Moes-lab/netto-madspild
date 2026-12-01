"use client";
// Bjælken øverst (fælles regel 9): Dagens liste · Kl. 14 · Regler · Overblik og enten "Log ind" eller brugernavnet med "Log ud".
// ?butik= følger med mellem siderne, så en side kan deles og måles. Brugeren kommer fra layoutet (læst fra cookien på serveren).
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { LogUd } from "./LogUd";

const PUNKTER = [
  { sti: "/liste", tekst: "Dagens liste" },
  { sti: "/kl14", tekst: "Kl. 14" },
  { sti: "/regler", tekst: "Regler" },
  { sti: "/", tekst: "Overblik" },
];

export function Navigation({ brugernavn }: { brugernavn: string | null }) {
  const sti = usePathname();
  const butik = useSearchParams().get("butik");
  const medButik = (s: string) => (butik ? `${s}?butik=${encodeURIComponent(butik)}` : s);

  return (
    <nav className="navigation" aria-label="Hovedmenu">
      <ul>
        {PUNKTER.map((p) => (
          <li key={p.sti}>
            <Link href={medButik(p.sti)} aria-current={sti === p.sti ? "page" : undefined}>{p.tekst}</Link>
          </li>
        ))}
      </ul>
      <div className="navigation-bruger">
        {brugernavn ? (
          <>
            <span>{brugernavn}</span>
            <LogUd />
          </>
        ) : (
          <Link href={medButik("/login")} aria-current={sti === "/login" ? "page" : undefined}>Log ind</Link>
        )}
      </div>
    </nav>
  );
}
