"use client";
// Login-formularen (skærmkontrakten, /login, G1, FR-031).
//  400: feltfejl ved feltet · 401: altid "Forkert brugernavn eller adgangskode" · 429: beskeden fra API'et
//  Efter login: en medarbejder til /liste og en souschef til /kl14, med egen butik i adressen.
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { kald, type Felter } from "@/lib/klient";
import { FEJLTEKST } from "@/lib/tekster";

type LoginSvar = { bruger: { brugernavn: string; rolle: "medarbejder" | "souschef"; butik: string } };

export function LoginFormular() {
  const router = useRouter();
  const [brugernavn, setBrugernavn] = useState("");
  const [adgangskode, setAdgangskode] = useState("");
  const [venter, setVenter] = useState(false);
  const [besked, setBesked] = useState<string | null>(null);
  const [felter, setFelter] = useState<Felter>({});

  async function logInd(e: FormEvent) {
    e.preventDefault();
    setVenter(true);
    setBesked(null);
    setFelter({});
    const r = await kald<LoginSvar>("/api/login", { metode: "POST", body: { brugernavn: brugernavn.trim(), adgangskode } });
    if (r.ok) {
      const { rolle, butik } = r.data.bruger;
      router.push(`${rolle === "souschef" ? "/kl14" : "/liste"}?butik=${encodeURIComponent(butik)}`);
      router.refresh();
      return;
    }
    setVenter(false);
    if (r.status === 400) setFelter(r.felter ?? {});
    setBesked(r.status === 401 ? FEJLTEKST.login401 : r.besked);
  }

  return (
    <form className="formular" onSubmit={logInd} noValidate>
      <label>
        Brugernavn
        <input
          name="brugernavn" value={brugernavn} onChange={(e) => setBrugernavn(e.target.value)}
          placeholder="fx souschef-1" autoComplete="username" autoCapitalize="none" spellCheck={false}
          aria-invalid={!!felter.brugernavn} aria-describedby={felter.brugernavn ? "fejl-brugernavn" : undefined}
        />
        {felter.brugernavn && <span id="fejl-brugernavn" className="fejltekst">{felter.brugernavn}</span>}
      </label>
      <label>
        Adgangskode
        <input
          name="adgangskode" type="password" value={adgangskode} onChange={(e) => setAdgangskode(e.target.value)}
          autoComplete="current-password"
          aria-invalid={!!felter.adgangskode} aria-describedby={felter.adgangskode ? "fejl-adgangskode" : undefined}
        />
        {felter.adgangskode && <span id="fejl-adgangskode" className="fejltekst">{felter.adgangskode}</span>}
      </label>
      {besked && <p className="fejltekst" role="alert">{besked}</p>}
      <button type="submit" disabled={venter}>{venter ? "Logger ind …" : "Log ind"}</button>
    </form>
  );
}
