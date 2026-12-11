import { NextResponse, type NextRequest } from "next/server";
import { contentSecurityPolicy } from "./lib/csp";

// Must match SESSION_COOKIE in apps/api/src/lib/session.ts.
const SESSION_COOKIE = "vsid";

/** Pages the demo gate leaves alone: sign-in screens and shared documents keep their own access rules. */
const DEMO_GATE_SKIPS = /^\/(demo-entry|login|signup|forgot-password|reset-password|b\/)/;

/**
 * Two jobs, for every page request.
 *
 * 1. Content-Security-Policy with a fresh nonce (QA-D-025, lib/csp.ts). The nonce goes on the request as well
 *    as the response: Next.js reads it from the request's CSP header and stamps it on the scripts it renders.
 *    This runs for every page, sign-in screens included, which is why the matcher no longer skips them.
 *
 * 2. Open-demo gate. When DEMO_OPEN=true and the visitor has no session, send them through /demo-entry, which
 *    signs them in as the demo account and drops them into the ERP, so a public demo site shows no login screen.
 *    With the flag unset (every real deployment) this is a no-op and the normal login flow is untouched.
 */
export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;

  if (process.env.DEMO_OPEN === "true" && !req.cookies.has(SESSION_COOKIE) && !DEMO_GATE_SKIPS.test(path)) {
    const url = req.nextUrl.clone();
    url.pathname = "/demo-entry";
    url.search = `?to=${encodeURIComponent(path + req.nextUrl.search)}`;
    return NextResponse.redirect(url);
  }

  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  // The print sample is shown inside the site's own settings page, so it alone may be framed by the site.
  const csp = contentSecurityPolicy({ nonce, dev: process.env.NODE_ENV !== "production", framing: path.startsWith("/print/sample") ? "self" : "none" });
  const headers = new Headers(req.headers);
  headers.set("x-nonce", nonce);
  headers.set("Content-Security-Policy", csp);
  const res = NextResponse.next({ request: { headers } });
  res.headers.set("Content-Security-Policy", csp);
  return res;
}

export const config = {
  // Every page. The API proxy, Next's own assets and files with an extension carry no page scripts.
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.).*)"],
};
