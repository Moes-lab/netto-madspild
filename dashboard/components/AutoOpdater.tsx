"use client";
// Henter nye tal fra serveren med et fast interval, så siden følger med uden at man trykker opdater.
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function AutoOpdater({ minutter }: { minutter: number }) {
  const router = useRouter();
  useEffect(() => {
    const id = setInterval(() => router.refresh(), minutter * 60_000);
    return () => clearInterval(id);
  }, [router, minutter]);
  return null;
}
