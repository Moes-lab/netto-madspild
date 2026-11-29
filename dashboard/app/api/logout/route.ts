// POST /api/logout -> 204 og cookien slettes. (Et token i en Authorization-header gælder til det udløber, højst 8 timer.)
import { NextResponse } from "next/server";
import { COOKIE } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST() {
  const r = new NextResponse(null, { status: 204 });
  r.cookies.set(COOKIE, "", { httpOnly: true, sameSite: "strict", path: "/", maxAge: 0 });
  return r;
}
