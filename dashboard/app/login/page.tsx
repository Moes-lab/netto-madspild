// /login (skærmkontrakten). Alle skærme kan ses uden login (FR-032). Login skal kun til for at ændre noget.
import Link from "next/link";
import { aktuelBruger } from "@/lib/auth";
import { LoginFormular } from "@/components/LoginFormular";

export const dynamic = "force-dynamic";
export const metadata = { title: "Log ind · Madspilds-radaren" };

export default async function LoginSide() {
  const bruger = await aktuelBruger();
  const til = (sti: string) => `${sti}?butik=${encodeURIComponent(bruger!.butik)}`;
  return (
    <main className="side smal">
      <h1>Log ind</h1>
      {bruger ? (
        <p>
          Du er logget ind som {bruger.brugernavn}.{" "}
          <Link href={til(bruger.rolle === "souschef" ? "/kl14" : "/liste")}>
            Gå til {bruger.rolle === "souschef" ? "listen kl. 14" : "dagens liste"}
          </Link>
        </p>
      ) : (
        <>
          <p>Log ind med brugernavnet for din rolle, fx souschef-1. Alle kan se listerne uden at logge ind.</p>
          <LoginFormular />
        </>
      )}
    </main>
  );
}
