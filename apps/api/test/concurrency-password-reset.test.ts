import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// A reset link is single-use. The check used to be a plain unlocked SELECT outside the transaction,
// and the UPDATE that spends the link never had its affected-row count read, so several requests
// arriving together could each set the password and answer ok. One of them must win and the rest
// must be refused.

let t: Awaited<ReturnType<typeof testApp>>;

beforeAll(async () => { t = await testApp(); });
afterAll(() => t.close());

const linkFor = async (email: string) => {
  await t.call("", "POST", "/auth/password/forgot", { email });
  return t.mailer.sent.at(-1)!.text.match(/reset-password\/(\S+)/)![1];
};

describe("one reset link cannot be spent twice at once", () => {
  it("accepts exactly one of six simultaneous uses of the same link", async () => {
    const s = await t.signup("pwresetrace");
    const token = await linkFor(s.email);

    const results = await Promise.all(
      Array.from({ length: 6 }, (_, i) => t.call("", "POST", "/auth/password/reset", { token, password: `a fresh password ${i}` })),
    );

    expect(results.filter((r) => r.status >= 500)).toEqual([]);
    expect(results.filter((r) => r.status === 200)).toHaveLength(1);
    expect(results.filter((r) => r.body?.error === "invalid_or_expired_link")).toHaveLength(5);
  });

  it("still spends every other outstanding link for that user when one is used", async () => {
    const s = await t.signup("pwresetothers");
    const first = await linkFor(s.email);
    const second = await linkFor(s.email);

    expect((await t.call("", "POST", "/auth/password/reset", { token: second, password: "the second link wins" })).status).toBe(200);
    expect((await t.call("", "POST", "/auth/password/reset", { token: first, password: "the first is spent" })).body.error).toBe("invalid_or_expired_link");
    expect((await t.call("", "POST", "/auth/login", { email: s.email, password: "the second link wins" })).status).toBe(200);
  });
});
