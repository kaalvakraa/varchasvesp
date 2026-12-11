import { randomBytes, scrypt, timingSafeEqual, type ScryptOptions } from "node:crypto";

// scrypt from Node's standard library: memory-hard, no native add-on to build on Windows/CI.
// QA-D-012 / DEV-008: N=2^15, r=8, p=3 is one of the OWASP Password Storage Cheat Sheet's equivalent minimum
// settings (alongside N=2^17, r=8, p=1). Node computes the p lanes one after another, so it needs 32 MiB per hash
// where N=2^17 needs 128 MiB for every concurrent sign-in. Older hashes (p=1) still verify and are upgraded at sign-in.
const PARAMS = { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 * 1024 } satisfies ScryptOptions;
// Highest cost accepted when verifying a stored hash, so a tampered row cannot make one sign-in burn memory or CPU.
const MAX_VERIFY_COST = 2 ** 17 * 8 * 4;
const KEYLEN = 64;

const derive = (password: string, salt: Buffer, opts: ScryptOptions) =>
  new Promise<Buffer>((resolve, reject) =>
    scrypt(password.normalize("NFKC"), salt, KEYLEN, opts, (err, key) => (err ? reject(err) : resolve(key))),
  );

/** Format: scrypt$N$r$p$salt$hash (base64). */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await derive(password, salt, PARAMS);
  return ["scrypt", PARAMS.N, PARAMS.r, PARAMS.p, salt.toString("base64"), key.toString("base64")].join("$");
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [alg, n, r, p, salt, hash] = stored.split("$");
  if (alg !== "scrypt" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "base64");
  const N = Number(n), R = Number(r), P = Number(p);
  if (!(N > 1 && R > 0 && P > 0) || N * R * P > MAX_VERIFY_COST) return false;
  const key = await derive(password, Buffer.from(salt, "base64"), { N, r: R, p: P, maxmem: Math.max(PARAMS.maxmem, 256 * N * R) });
  return key.length === expected.length && timingSafeEqual(key, expected);
}

/** True when a stored hash was made with less work than new hashes get (or another algorithm): re-hash it at the next sign-in. */
export function needsRehash(stored: string): boolean {
  const [alg, n, r, p] = stored.split("$");
  if (alg !== "scrypt") return true;
  return Number(n) * Number(r) * Number(p) < PARAMS.N * PARAMS.r * PARAMS.p || Number(r) < PARAMS.r;
}
