import { randomBytes, scryptSync } from "node:crypto";
import { eq } from "drizzle-orm";
import { tables } from "@varchasv/db";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { hashPassword, needsRehash, verifyPassword } from "../src/lib/password.js";
import { testApp } from "./helpers.js";

// QA-D-012 / DEV-008: scrypt ran at N=2^15, r=8, p=1, below the OWASP minimum. OWASP lists equivalent minimum
// settings; N=2^15, r=8, p=3 is one of them and needs 32 MiB per hash (N=2^17 needs 128 MiB per concurrent login).
// Existing hashes keep working and are upgraded at the next successful sign-in.

/** A hash in the old format, as every existing account has. */
const oldHash = (password: string) => {
  const salt = randomBytes(16);
  const key = scryptSync(password.normalize("NFKC"), salt, 64, { N: 2 ** 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
  return ["scrypt", 2 ** 15, 8, 1, salt.toString("base64"), key.toString("base64")].join("$");
};

describe("password hashing cost", () => {
  it("hashes new passwords at an OWASP minimum setting", async () => {
    const h = await hashPassword("correct horse battery");
    expect(h.startsWith("scrypt$32768$8$3$")).toBe(true);
    expect(await verifyPassword("correct horse battery", h)).toBe(true);
    expect(await verifyPassword("wrong horse battery", h)).toBe(false);
    expect(needsRehash(h)).toBe(false);
  });
  it("still accepts an old hash, and says it needs upgrading", async () => {
    const h = oldHash("correct horse battery");
    expect(await verifyPassword("correct horse battery", h)).toBe(true);
    expect(needsRehash(h)).toBe(true);
    expect(needsRehash("bcrypt$whatever")).toBe(true);
  });
});

describe("upgrade on sign-in", () => {
  let t: Awaited<ReturnType<typeof testApp>>;
  let email = "";
  const stored = async () => (await t.ownerDb.db.select({ h: tables.users.passwordHash }).from(tables.users).where(eq(tables.users.email, email)))[0]!.h;
  beforeAll(async () => {
    t = await testApp();
    email = (await t.signup("pwcost")).email;
    await t.ownerDb.db.update(tables.users).set({ passwordHash: oldHash("correct horse battery") }).where(eq(tables.users.email, email));
  });
  afterAll(() => t?.close());

  it("a wrong password leaves the old hash alone", async () => {
    expect((await t.call("", "POST", "/auth/login", { email, password: "wrong horse battery" })).status).toBe(401);
    expect((await stored()).startsWith("scrypt$32768$8$1$")).toBe(true);
  });
  it("the right password signs in and replaces the hash with the stronger one", async () => {
    expect((await t.call("", "POST", "/auth/login", { email, password: "correct horse battery" })).status).toBe(200);
    const h = await stored();
    expect(h.startsWith("scrypt$32768$8$3$")).toBe(true);
    expect(await verifyPassword("correct horse battery", h)).toBe(true);
  });
});
