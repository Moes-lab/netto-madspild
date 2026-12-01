"use client";
// "Log ud": POST /api/logout og derefter /liste (skærmkontrakten, /login). Butikken følger med i adressen.
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { kald } from "@/lib/klient";

export function LogUd() {
  const router = useRouter();
  const butik = useSearchParams().get("butik");
  const [venter, setVenter] = useState(false);
  const [fejl, setFejl] = useState<string | null>(null);

  async function logUd() {
    setVenter(true);
    setFejl(null);
    const r = await kald("/api/logout", { metode: "POST" });
    setVenter(false);
    if (!r.ok) return setFejl(r.besked);
    router.push(butik ? `/liste?butik=${encodeURIComponent(butik)}` : "/liste");
    router.refresh();
  }

  return (
    <>
      <button type="button" onClick={logUd} disabled={venter}>{venter ? "Logger ud …" : "Log ud"}</button>
      {fejl && <span className="fejltekst" role="alert">{fejl}</span>}
    </>
  );
}
