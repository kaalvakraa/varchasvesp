import { randomBytes, scryptSync } from "node:crypto";
import { eq } from "drizzle-orm";
import { tables } from "@varchasv/db";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { argon2Available, hashPassword, needsRehash, verifyPassword } from "../src/lib/password.js";
import { testApp } from "./helpers.js";

// QA-D-012 / DEV-008: scrypt ran at N=2^15, r=8, p=1, below the OWASP minimum. OWASP lists equivalent minimum
// settings; N=2^15, r=8, p=3 is one of them and needs 32 MiB per hash (N=2^17 needs 128 MiB per concurrent login).
// Existing hashes keep working and are upgraded at the next successful sign-in.
// SEC-5: new hashes are Argon2id (OWASP: 19 MiB, 2 passes, 1 lane) from Node's crypto.argon2; scrypt hashes, old and
// current, are moved to Argon2id at sign-in.
const NEW_PREFIX = "$argon2id$v=19$m=19456,t=2,p=1$";

/** A hash in the old format, as every existing account has. */
const oldHash = (password: string) => {
  const salt = randomBytes(16);
  const key = scryptSync(password.normalize("NFKC"), salt, 64, { N: 2 ** 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
  return ["scrypt", 2 ** 15, 8, 1, salt.toString("base64"), key.toString("base64")].join("$");
};

describe("password hashing cost", () => {
  it("runs on a Node that has Argon2id (24.7 or later), as CI and the image do", () => {
    expect(argon2Available).toBe(true);
  });
  it("hashes new passwords with Argon2id at the OWASP setting, in PHC form", async () => {
    const h = await hashPassword("correct horse battery");
    expect(h.startsWith(NEW_PREFIX)).toBe(true);
    expect(h).toMatch(/^\$argon2id\$v=19\$m=19456,t=2,p=1\$[A-Za-z0-9+/]{22}\$[A-Za-z0-9+/]{43}$/);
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
  it("still accepts a current scrypt hash and moves it to Argon2id", async () => {
    const salt = randomBytes(16);
    const key = scryptSync("correct horse battery", salt, 64, { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 * 1024 });
    const h = ["scrypt", 2 ** 15, 8, 3, salt.toString("base64"), key.toString("base64")].join("$");
    expect(await verifyPassword("correct horse battery", h)).toBe(true);
    expect(needsRehash(h)).toBe(true);
  });
  it("refuses an Argon2id hash whose cost was raised past the cap, and flags a cheaper one", async () => {
    const h = await hashPassword("correct horse battery");
    expect(await verifyPassword("correct horse battery", h.replace("m=19456", "m=9999999"))).toBe(false);
    expect(await verifyPassword("correct horse battery", h.replace("t=2", "t=50"))).toBe(false);
    expect(needsRehash(h.replace("m=19456", "m=4096"))).toBe(true);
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
    expect(h.startsWith(NEW_PREFIX)).toBe(true);
    expect(await verifyPassword("correct horse battery", h)).toBe(true);
  });
});
