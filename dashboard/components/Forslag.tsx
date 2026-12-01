// Den anbefalede rabat på en vare (/liste og /kl14, fælles regel 4). Anbefalingen er et skøn, som en medarbejder
// eller souschefen godkender. Der er ingen knap her, der sætter en pris (FR-009, HC-04).
// Over 50 % står der intet forslag, kun "Kræver manuel vurdering" (FR-005). Den målte rabat vises uændret ved siden af.
import type { Anbefalet } from "@/lib/anbefaling";
import { Maerke } from "@/components/Maerke";

// Tal på dansk: 25 -> "25", 48.2 -> "48,2"
export const tal = (n: number, dec = 0) => n.toLocaleString("da-DK", { minimumFractionDigits: dec, maximumFractionDigits: dec || 1 });

export function Forslag({ a }: { a: Anbefalet }) {
  if (a.anbefaletRabat === null) return <span className="forslag manuel">{a.grund}</span>;
  return (
    <span className="forslag">
      <span><strong>Anbefalet {tal(a.anbefaletRabat)} %</strong> <Maerke slags="skoen" /></span>
      <span className="grund">{a.grund}</span>
    </span>
  );
}
