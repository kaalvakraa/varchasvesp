import { describe, expect, it } from "vitest";
import { contentSecurityPolicy } from "../lib/csp";

// QA-D-025. The site sent a Content-Security-Policy with framing, base-uri, form and object rules but no
// script rule at all, so an injected <script> — inline or from any origin — ran. Scripts are now limited to
// ones carrying this request's nonce (and what they load, via 'strict-dynamic'). There is no 'unsafe-inline'.
// Every page renders dynamically (the root layout reads cookies), so each response gets its own nonce.

const directive = (csp: string, name: string) => csp.split(";").map((d) => d.trim()).find((d) => d.startsWith(`${name} `)) ?? null;

describe("the content security policy", () => {
  it("allows scripts only by this request's nonce, and never inline scripts in general", () => {
    const csp = contentSecurityPolicy({ nonce: "abc123", dev: false, framing: "none" });
    const scripts = directive(csp, "script-src")!;

    expect(scripts).toContain("'nonce-abc123'");
    expect(scripts).toContain("'strict-dynamic'");
    expect(scripts).not.toContain("'unsafe-inline'");
    expect(scripts).not.toContain("'unsafe-eval'");
  });

  it("allows eval only in development, where React's dev build needs it", () => {
    expect(directive(contentSecurityPolicy({ nonce: "n", dev: true, framing: "none" }), "script-src")).toContain("'unsafe-eval'");
  });

  it("keeps the rules the site already had", () => {
    const csp = contentSecurityPolicy({ nonce: "n", dev: false, framing: "none" });

    expect(directive(csp, "frame-ancestors")).toBe("frame-ancestors 'none'");
    expect(directive(csp, "base-uri")).toBe("base-uri 'self'");
    expect(directive(csp, "form-action")).toBe("form-action 'self'");
    expect(directive(csp, "object-src")).toBe("object-src 'none'");
  });

  it("lets the print sample be framed by the site itself, as the static header did", () => {
    expect(directive(contentSecurityPolicy({ nonce: "n", dev: false, framing: "self" }), "frame-ancestors")).toBe("frame-ancestors 'self'");
  });

  it("sets no default-src, which would block the inline style attributes the screens use", () => {
    expect(directive(contentSecurityPolicy({ nonce: "n", dev: false, framing: "none" }), "default-src")).toBeNull();
  });
});
