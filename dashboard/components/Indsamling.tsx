"use client";
// Bestil ny måling på /kl14 (skærmkontrakten, US10, FR-029, FR-030, NFR-003). Kun souschefen ser knappen, og API'et afgør.
//  - Før bestillingen: "Kan bestilles om N min", når ventetiden fra datastatus er over 0
//  - 202: "Måling bestilt", status hvert 5. sekund fra GET /api/indsamlinger/{id}, og siden hentes igen ved færdig eller fejl
//  - 429: API'ets besked med begge tider, fx "Tallene er 70 minutter gamle. Du kan bestille igen om 5 minutter."
//  - 409: "Der venter allerede en måling." Den ventende måling følges
// Fejler målingen, bygger siden fortsat på seneste vellykkede måling og viser dens tidspunkt (US10 AC3).
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { kald } from "@/lib/klient";

type Indsamling = { id: number; status: "afventer" | "koerer" | "faerdig" | "fejl"; besked: string | null };
const STATUS: Record<Indsamling["status"], string> = { afventer: "Venter", koerer: "Kører", faerdig: "Færdig", fejl: "Fejl" };
const HVERT = 5000;

export function BestilMaaling({ kanBestillesOmMinutter }: { kanBestillesOmMinutter: number }) {
  const router = useRouter();
  const [id, setId] = useState<number | null>(null);
  const [status, setStatus] = useState<Indsamling["status"] | null>(null);
  const [besked, setBesked] = useState<string | null>(null);
  const [travl, setTravl] = useState(false);

  // Følg bestillingen, til den er færdig eller fejlet. Så hentes siden igen med de nye (eller de gamle) tal
  useEffect(() => {
    if (id === null) return;
    const t = setInterval(async () => {
      const r = await kald<Indsamling>(`/api/indsamlinger/${id}`);
      if (!r.ok) return;
      setStatus(r.data.status);
      if (r.data.status === "faerdig" || r.data.status === "fejl") {
        clearInterval(t);
        setId(null);
        setBesked(r.data.status === "faerdig"
          ? "Målingen er færdig. Tallene er opdateret."
          : "Målingen fejlede. Tallene er stadig fra seneste vellykkede måling.");
        router.refresh();
      }
    }, HVERT);
    return () => clearInterval(t);
  }, [id, router]);

  async function bestil() {
    setTravl(true);
    setBesked(null);
    const r = await kald<Indsamling>("/api/indsamlinger", { metode: "POST" });
    setTravl(false);
    if (r.ok) {
      setId(r.data.id);
      setStatus(r.data.status);
      setBesked("Måling bestilt");
    } else if (r.status === 409) {
      setBesked("Der venter allerede en måling.");
      const venter = Number(r.felter?.id);
      if (Number.isInteger(venter) && venter > 0) setId(venter);
    } else {
      setBesked(r.besked);
    }
  }

  const igang = id !== null;
  return (
    <div className="bestil">
      <button type="button" className="knap sekundaer" onClick={bestil} disabled={travl || igang}>
        {travl ? "Bestiller …" : "Bestil ny måling"}
      </button>
      {!igang && !besked && kanBestillesOmMinutter > 0 && <p>{`Kan bestilles om ${kanBestillesOmMinutter} min`}</p>}
      <div role="status" aria-live="polite">
        {besked && <p>{besked}</p>}
        {igang && status && <p>{`Status: ${STATUS[status]}`}</p>}
      </div>
    </div>
  );
}
