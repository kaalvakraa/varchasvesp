const AUTH_PATH = /^\/(login|signup|forgot-password|reset-password|demo-entry)(\/|$|\?)/;

/** Allow only relative same-origin paths, blocking protocol-relative (//host) and backslash (/\host) open redirects. */
export function safeDemoRedirect(raw: string | null | undefined): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.startsWith("/\\") || raw === "/" || AUTH_PATH.test(raw)) {
    return "/dashboard";
  }
  try {
    const parsed = new URL(raw, "http://localhost");
    if (parsed.origin !== "http://localhost") return "/dashboard";
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return "/dashboard";
  }
}
