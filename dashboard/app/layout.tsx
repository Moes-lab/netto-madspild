import "./globals.css";
import type { ReactNode } from "react";

export const metadata = { title: "Madspilds-radaren", description: "Nedsatte varer i tre Netto-butikker" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="da">
      <body>{children}</body>
    </html>
  );
}
