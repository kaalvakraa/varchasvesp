import { NextResponse, type NextRequest } from "next/server";

// Must match SESSION_COOKIE in apps/api/src/lib/session.ts.
const SESSION_COOKIE = "vsid";

/**
 * Open-demo gate. When DEMO_OPEN=true and the visitor has no session, send them through /demo-entry, which
 * signs them in as the demo account and drops them into the ERP, so a public demo site shows no login screen.
 * With the flag unset (every real deployment) this is a no-op and the normal login flow is untouched. Auth
 * screens, the API proxy and static assets are left alone so there is never a redirect loop.
 */
export function middleware(req: NextRequest) {
  if (process.env.DEMO_OPEN !== "true") return NextResponse.next();
  if (req.cookies.has(SESSION_COOKIE)) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = "/demo-entry";
  url.search = `?to=${encodeURIComponent(req.nextUrl.pathname + req.nextUrl.search)}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|demo-entry|login|signup|forgot-password|reset-password|.*\\.).*)"],
};
