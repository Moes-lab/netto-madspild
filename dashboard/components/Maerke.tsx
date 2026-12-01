// Mærkerne Skøn og Pilot (fælles regel 4 og 8, FR-025, FR-035). Altid med tekst, ikke kun farve. Målte tal har intet mærke.
const FORKLARING = {
  skoen: "Et skøn regnet ud fra målingerne, ikke et målt tal",
  pilot: "Reglen afprøves og er ikke slået til i drift endnu",
} as const;

export function Maerke({ slags }: { slags: "skoen" | "pilot" }) {
  return (
    <span className={`maerke maerke-${slags}`} title={FORKLARING[slags]}>
      {slags === "skoen" ? "Skøn" : "Pilot"}
    </span>
  );
}
