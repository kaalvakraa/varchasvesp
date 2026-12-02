import { NextResponse, type NextRequest } from "next/server";

const API_URL = process.env.API_URL ?? "http://localhost:4100";
const AUTH_PATH = /^\/(login|signup|forgot-password|reset-password|demo-entry)(\/|$|\?)/;

/**
 * Starts an open-demo session (see middleware.ts): asks the API to sign in as the demo account with no
 * password, relays the session cookie to the browser, and lands the visitor in the ERP. Only reachable when
 * DEMO_OPEN is set; if the API has demo mode off or no demo account, it falls back to the normal login page.
 */
export async function GET(req: NextRequest) {
  const raw = req.nextUrl.searchParams.get("to") ?? "/dashboard";
  const to = raw.startsWith("/") && raw !== "/" && !AUTH_PATH.test(raw) ? raw : "/dashboard";

  let res: Response;
  try {
    res = await fetch(`${API_URL}/auth/demo`, { method: "POST", cache: "no-store" });
  } catch {
    return NextResponse.redirect(new URL("/login", req.nextUrl.origin));
  }

  if (!res.ok) return NextResponse.redirect(new URL("/login", req.nextUrl.origin));
  const redirect = NextResponse.redirect(new URL(to, req.nextUrl.origin));
  const setCookie = res.headers.get("set-cookie");
  if (setCookie) redirect.headers.set("set-cookie", setCookie);
  return redirect;
}
