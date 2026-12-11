/**
 * The site's Content-Security-Policy, built per request by middleware.ts (QA-D-025).
 *
 * Scripts run only if they carry this request's nonce, or were loaded by one that does ('strict-dynamic', which
 * is how Next.js's chunks arrive). Next.js reads the nonce from the request's own CSP header and stamps it on
 * the scripts it renders; that works because every page renders dynamically (the root layout reads cookies), so
 * no prerendered page is left holding a script without one.
 *
 * Deliberately no default-src: the screens use inline style attributes, which a default of 'self' would block,
 * and the finding was the missing script rule. 'unsafe-eval' is added in development only, where React's dev
 * build needs it.
 */
export function contentSecurityPolicy({ nonce, dev, framing }: { nonce: string; dev: boolean; framing: "none" | "self" }): string {
  return [
    `frame-ancestors '${framing}'`,
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ""}`,
  ].join("; ");
}
