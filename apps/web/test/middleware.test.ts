import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { middleware } from "../middleware";

// The middleware now runs on every page so it can set the CSP nonce (QA-D-025). The demo gate used to rely on
// the matcher to skip the sign-in screens and shared documents; those exclusions moved into the code, so this
// pins that the gate still behaves exactly as before.

const at = (path: string, cookie?: string) => new NextRequest(`http://localhost:3101${path}`, cookie ? { headers: { cookie } } : undefined);
const redirectedTo = (res: Response) => res.headers.get("location");

afterEach(() => vi.unstubAllEnvs());

describe("the open-demo gate", () => {
  it("sends a visitor with no session to the demo entry, keeping where they were going", () => {
    vi.stubEnv("DEMO_OPEN", "true");
    expect(redirectedTo(middleware(at("/sales?tab=open")))).toBe("http://localhost:3101/demo-entry?to=%2Fsales%3Ftab%3Dopen");
  });

  it("leaves the sign-in screens, the demo entry itself and shared documents alone", () => {
    vi.stubEnv("DEMO_OPEN", "true");
    for (const path of ["/login", "/signup", "/forgot-password", "/reset-password/abc", "/demo-entry", "/b/shared-doc"]) {
      expect(redirectedTo(middleware(at(path))), path).toBeNull();
    }
  });

  it("lets a signed-in visitor through", () => {
    vi.stubEnv("DEMO_OPEN", "true");
    expect(redirectedTo(middleware(at("/sales", "vsid=some-session")))).toBeNull();
  });

  it("does nothing at all when the demo is not open", () => {
    vi.stubEnv("DEMO_OPEN", "");
    expect(redirectedTo(middleware(at("/sales")))).toBeNull();
  });
});

describe("the content security policy on each page", () => {
  it("sets a policy with a nonce, different on every request, including on the sign-in screen", () => {
    const nonceOf = (res: Response) => /'nonce-([^']+)'/.exec(res.headers.get("content-security-policy") ?? "")?.[1];
    const a = nonceOf(middleware(at("/login")));
    const b = nonceOf(middleware(at("/login")));

    expect(a).toBeTruthy();
    expect(b).toBeTruthy();
    expect(a).not.toBe(b);
  });
});
