import "server-only";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";

const API_URL = process.env.API_URL ?? "http://localhost:4100";

export class ServerApiError extends Error {
  constructor(public readonly status: number, public readonly code: string) {super(`API request failed with ${status}`);}
}

/**
 * Server-side call to the API, forwarding the user's session cookie.
 *
 * The three answers that are about the reader rather than about a fault each get their own page: signed out
 * goes to the sign-in page, a record that is not there gets the not-found page and keeps the API's 404, and
 * a right the reader does not hold gets a page that says so. Everything else throws, because a broken API
 * must not read as a missing record. Throwing all three, as this once did, put a blank "couldn't load" in
 * front of anyone who followed a stale link or typed a URL their role cannot open.
 */
export async function serverApi<T>(path: string): Promise<T> {
  const cookieHeader = (await cookies()).toString();
  const res = await fetch(`${API_URL}${path}`, { headers: { cookie: cookieHeader }, cache: "no-store" });
  if (res.status === 401) redirect("/login");
  if (res.status === 404) notFound();
  // The menu can still link to a screen this role cannot open, and a link outlives the permission that
  // opened it, so this is an ordinary thing to meet rather than a failure.
  if (res.status === 403) redirect("/no-access");
  if (!res.ok) {
    const body = await res.json().catch(() => null) as {error?: unknown} | null;
    throw new ServerApiError(res.status, typeof body?.error === "string" ? body.error : "request_failed");
  }
  return res.json() as Promise<T>;
}

/**
 * The browser tab title for a document page: its number, which the root layout follows with the app name. A
 * title is a nicety, so anything other than a readable document leaves the default title rather than
 * redirecting or failing the page; the page's own load decides what the reader sees.
 */
export async function documentTitle(path: string): Promise<{ title?: string }> {
  try {
    const cookieHeader = (await cookies()).toString();
    const res = await fetch(`${API_URL}${path}`, { headers: { cookie: cookieHeader }, cache: "no-store" });
    if (!res.ok) return {};
    const body = await res.json() as { number?: unknown };
    return typeof body.number === "string" && body.number ? { title: body.number } : {};
  } catch {
    return {};
  }
}

export interface Me {
  user: { id: string; email: string; name: string; locale: string };
  tenantId: string | null;
  role: string | null;
  permissions: string[];
  warehouseScope?: string[] | null;
  tenants: { tenantId: string; name: string; role: string }[];
}
