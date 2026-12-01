import "./globals.css";
import { Suspense, type ReactNode } from "react";
import { aktuelBruger } from "@/lib/auth";
import { Navigation } from "@/components/Navigation";

export const metadata = { title: "Madspilds-radaren", description: "Nedsatte varer i tre Netto-butikker" };
// Telefon først (fælles regel 1, NFR-008): siden følger skærmens bredde og må zoomes
export const viewport = { width: "device-width", initialScale: 1 };

// Navigationen står på alle sider. Brugeren læses fra cookien på serveren (samme tjek af aktiv som kraev i API'et)
export default async function RootLayout({ children }: { children: ReactNode }) {
  const bruger = await aktuelBruger();
  return (
    <html lang="da">
      <body>
        <Suspense fallback={<nav className="navigation" aria-label="Hovedmenu" />}>
          <Navigation brugernavn={bruger?.brugernavn ?? null} />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
