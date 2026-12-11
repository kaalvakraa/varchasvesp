import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// DEV-019, owner decision of 8 Dec 2026: the sign-up page must not tell anyone whether an email address already has an
// account. So sign-up answers the same for a new and a known address, sets no session either way, and the rest goes by
// email: a new address gets a link that finishes the sign-up; a known one gets a note telling its real owner that
// someone tried, with the way to sign in or reset the password. Nothing is created until the link is opened.
let t: Awaited<ReturnType<typeof testApp>>;
let existing = "";

const signupBody = (email: string, extra: Record<string, unknown> = {}) => ({
  name: "Some One", email, password: "another long password", businessName: "Probe Traders", stateCode: "27", ...extra,
});
const raw = (url: string, payload: unknown) => t.app.inject({ method: "POST", url, payload: payload as object });
const mailTo = (to: string) => t.mailer.sent.filter((m) => m.to.toLowerCase() === to.toLowerCase());
const linkToken = (text: string) => /\/signup\/confirm\/([\w-]+)/.exec(text)?.[1];

beforeAll(async () => {
  t = await testApp();
  existing = (await t.signup("dev019-owner")).email;
});
afterAll(() => t.close());

describe("sign-up does not reveal who has an account", () => {
  it("answers a known and a new address the same way, with no session either way", async () => {
    const fresh = `dev019-new-${t.run}@test.varchasv.in`;
    const known = await raw("/auth/signup", signupBody(existing.toUpperCase()));
    const unknown = await raw("/auth/signup", signupBody(fresh));
    expect(known.statusCode).toBe(unknown.statusCode);
    expect(known.statusCode).toBe(202);
    expect(known.body).toBe(unknown.body);
    expect(known.headers["set-cookie"]).toBeUndefined();
    expect(unknown.headers["set-cookie"]).toBeUndefined();
    // Nothing exists yet for the new address: signing in with the password just chosen fails like any wrong password.
    const login = await raw("/auth/login", { email: fresh, password: "another long password" });
    expect(login.statusCode).toBe(401);
    expect(login.json().error).toBe("invalid_credentials");
  });

  it("emails the real owner of a known address, without a sign-up link and without touching the account", async () => {
    const before = mailTo(existing).length;
    await raw("/auth/signup", signupBody(existing));
    const mails = mailTo(existing);
    expect(mails.length).toBe(before + 1);
    const note = mails.at(-1)!;
    expect(note.text).toMatch(/already has an account/i);
    expect(note.text).toMatch(/forgot-password/);
    expect(linkToken(note.text)).toBeUndefined();
    // The original password still works; nothing was changed by the attempt.
    expect((await raw("/auth/login", { email: existing, password: "correct horse battery" })).statusCode).toBe(200);
  });

  it("emails a new address a link that finishes the sign-up, once", async () => {
    const fresh = `dev019-link-${t.run}@test.varchasv.in`;
    await raw("/auth/signup", signupBody(fresh, { gstin: "27AAPFU0939F1ZV" }));
    const token = linkToken(mailTo(fresh).at(-1)!.text)!;
    expect(token).toBeTruthy();
    const done = await raw("/auth/signup/confirm", { token });
    expect(done.statusCode).toBe(201);
    expect(done.json()).toMatchObject({ tenantId: expect.any(String), companyId: expect.any(String) });
    const cookie = done.cookies.find((c) => c.name === "vsid")!;
    const me = await t.app.inject({ url: "/auth/me", headers: { cookie: `vsid=${cookie.value}` } });
    expect(me.json()).toMatchObject({ role: "owner", user: { email: fresh } });
    // The password chosen at sign-up is the one that works.
    expect((await raw("/auth/login", { email: fresh, password: "another long password" })).statusCode).toBe(200);
    // The link works once.
    expect((await raw("/auth/signup/confirm", { token })).json().error).toBe("invalid_or_expired_link");
    expect((await raw("/auth/signup/confirm", { token: "x".repeat(43) })).json().error).toBe("invalid_or_expired_link");
  });

  it("still checks what was typed, which says nothing about who has an account", async () => {
    const mismatch = await raw("/auth/signup", signupBody(`dev019-gst-${t.run}@test.varchasv.in`, { gstin: "29AAGCB7383J1Z4" }));
    expect(mismatch.statusCode).toBe(400);
    expect(mismatch.json().error).toBe("gstin_state_mismatch");
    expect((await raw("/auth/signup", { email: "not-an-email" })).statusCode).toBe(400);
  });
});
