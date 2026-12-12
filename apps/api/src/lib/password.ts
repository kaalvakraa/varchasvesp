import * as nodeCrypto from "node:crypto";
import { randomBytes, scrypt, timingSafeEqual, type ScryptOptions } from "node:crypto";

// New passwords are hashed with Argon2id from Node's own crypto module (no native add-on to build on Windows or CI), at
// the OWASP Password Storage Cheat Sheet's first recommended setting: 19 MiB of memory, 2 passes, 1 lane. The stored
// form is the standard PHC string ($argon2id$v=19$m=19456,t=2,p=1$salt$hash, unpadded base64), so other tools can read it.
//
// Node gained crypto.argon2 in 24.7. On an older Node the server keeps hashing with scrypt, as before, rather than refuse
// to start (an Argon2id hash cannot be checked there, so run every server on the same Node). Existing scrypt hashes
// always verify, and are replaced with Argon2id at the next successful sign-in.
const ARGON2 = { memory: 19_456, passes: 2, parallelism: 1, tagLength: 32 } as const;
// Highest cost accepted when verifying a stored hash, so a tampered row cannot make one sign-in burn memory or CPU.
const ARGON2_MAX = { memory: 262_144, passes: 10, parallelism: 8 } as const;

// QA-D-012 / DEV-008: N=2^15, r=8, p=3 is one of OWASP's equivalent scrypt minimums (32 MiB per hash).
const SCRYPT = { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 * 1024 } satisfies ScryptOptions;
const SCRYPT_MAX_COST = 2 ** 17 * 8 * 4;
const SCRYPT_KEYLEN = 64;

type Argon2Cost = { memory: number; passes: number; parallelism: number; tagLength: number };
type Argon2Fn = (algorithm: "argon2id", params: Argon2Cost & { message: string; nonce: Buffer }, cb: (err: Error | null, key: Buffer) => void) => void;
const argon2 = (nodeCrypto as unknown as { argon2?: Argon2Fn }).argon2;

/** True when this Node has Argon2id, so new hashes use it. */
export const argon2Available = typeof argon2 === "function";

const b64 = (b: Buffer) => b.toString("base64").replace(/=+$/, "");

const deriveArgon2 = (password: string, salt: Buffer, cost: Argon2Cost) =>
  new Promise<Buffer>((resolve, reject) =>
    argon2!("argon2id", { message: password.normalize("NFKC"), nonce: salt, ...cost }, (err, key) => (err ? reject(err) : resolve(key))),
  );

const deriveScrypt = (password: string, salt: Buffer, opts: ScryptOptions) =>
  new Promise<Buffer>((resolve, reject) =>
    scrypt(password.normalize("NFKC"), salt, SCRYPT_KEYLEN, opts, (err, key) => (err ? reject(err) : resolve(key))),
  );

/** Argon2id in PHC form where Node has it; otherwise scrypt$N$r$p$salt$hash (base64). */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  if (argon2Available) {
    const key = await deriveArgon2(password, salt, ARGON2);
    return `$argon2id$v=19$m=${ARGON2.memory},t=${ARGON2.passes},p=${ARGON2.parallelism}$${b64(salt)}$${b64(key)}`;
  }
  const key = await deriveScrypt(password, salt, SCRYPT);
  return ["scrypt", SCRYPT.N, SCRYPT.r, SCRYPT.p, salt.toString("base64"), key.toString("base64")].join("$");
}

/** The cost and salt of a PHC Argon2id string, or null when it is not one this server will check. */
function parseArgon2(stored: string) {
  const m = /^\$argon2id\$v=19\$m=(\d{1,7}),t=(\d{1,3}),p=(\d{1,2})\$([A-Za-z0-9+/]{11,})\$([A-Za-z0-9+/]{22,})$/.exec(stored);
  if (!m) return null;
  const [memory, passes, parallelism] = [Number(m[1]), Number(m[2]), Number(m[3])];
  if (passes < 1 || parallelism < 1 || memory < 8 * parallelism) return null;
  if (memory > ARGON2_MAX.memory || passes > ARGON2_MAX.passes || parallelism > ARGON2_MAX.parallelism) return null;
  return { memory, passes, parallelism, salt: Buffer.from(m[4]!, "base64"), hash: Buffer.from(m[5]!, "base64") };
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  if (stored.startsWith("$argon2id$")) {
    const p = parseArgon2(stored);
    if (!p || !argon2Available) return false;
    const key = await deriveArgon2(password, p.salt, { memory: p.memory, passes: p.passes, parallelism: p.parallelism, tagLength: p.hash.length });
    return key.length === p.hash.length && timingSafeEqual(key, p.hash);
  }
  const [alg, n, r, p, salt, hash] = stored.split("$");
  if (alg !== "scrypt" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "base64");
  const N = Number(n), R = Number(r), P = Number(p);
  if (!(N > 1 && R > 0 && P > 0) || N * R * P > SCRYPT_MAX_COST) return false;
  const key = await deriveScrypt(password, Buffer.from(salt, "base64"), { N, r: R, p: P, maxmem: Math.max(SCRYPT.maxmem, 256 * N * R) });
  return key.length === expected.length && timingSafeEqual(key, expected);
}

/** True when a stored hash should be replaced at the next sign-in: another algorithm, or less work than new hashes get. */
export function needsRehash(stored: string): boolean {
  if (stored.startsWith("$argon2id$")) {
    const p = parseArgon2(stored);
    if (!p) return true;
    return p.memory < ARGON2.memory || p.passes < ARGON2.passes || p.hash.length < ARGON2.tagLength;
  }
  if (argon2Available) return true;
  const [alg, n, r, p] = stored.split("$");
  if (alg !== "scrypt") return true;
  return Number(n) * Number(r) * Number(p) < SCRYPT.N * SCRYPT.r * SCRYPT.p || Number(r) < SCRYPT.r;
}
