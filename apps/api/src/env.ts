import { z } from "zod";

const Env = z.object({
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  API_PORT: z.coerce.number().default(4100),
  // "0.0.0.0" (the default) accepts connections from other machines too, which a container needs to be reachable
  // through its port mapping. A single-PC install (the offline demo) has no such need and sets this to
  // "127.0.0.1" so nothing else on the same network can reach it.
  API_HOST: z.string().default("0.0.0.0"),
  // How far to believe X-Forwarded-For when working out where a request came from. Unset (the default) means
  // not at all: the address is the one the connection arrived on, which is right for a direct listener and
  // for the single-PC install. Set it only when a proxy you run sits in front of the API, because the header
  // is written by whoever is calling — trusting it where nothing overwrites it lets a caller invent an
  // address per request and hand itself a fresh bucket in every per-address rate limit, the sign-in limit
  // included. Accepts "true" (trust every hop, safe only when nothing but the proxy can reach the API) or a
  // comma-separated list of proxy addresses and CIDR ranges. A hop count is refused — see below for why.
  TRUST_PROXY: z.string().optional(),
  WEB_ORIGIN: z.string().default("http://localhost:3100"),
  SESSION_TTL_DAYS: z.coerce.number().default(30),
  NODE_ENV: z.string().default("development"),
  // 32 random bytes, base64. Encrypts stored secrets (GST portal sessions). Required in production.
  SECRETS_KEY: z.string().optional(),
  // CS-017: at least 32 random bytes, base64. Keys the audit trail (an HMAC per sealed entry). Required in production.
  AUDIT_HMAC_KEY: z.string().optional(),
  // Send email over SMTP, e.g. smtps://user:pass@smtp.example.com:465. Without it, emails go to the log.
  SMTP_URL: z.string().optional(),
  MAIL_FROM: z.string().default("Varchasv ERP <no-reply@varchasv.in>"),
  // Session cookies need HTTPS when true; defaults to on in production. Set false only to test over plain HTTP.
  COOKIE_SECURE: z.enum(["true", "false"]).optional(),
  // Requests per minute per session (or per IP when signed out) on routes without a limit of their own.
  RATE_LIMIT_PER_MINUTE: z.coerce.number().int().positive().default(600),
  // Database connections per API process. Keep it small on serverless hosts, where many instances run.
  DB_POOL_MAX: z.coerce.number().int().positive().default(10),
  // Lets a scheduler (Vercel Cron) call GET /cron/reports with "Authorization: Bearer <CRON_SECRET>".
  CRON_SECRET: z.string().min(16).optional(),
  // Open demo: when "true", POST /auth/demo signs anyone in as the demo user below, with no password, so a
  // public demo site needs no login. Leave unset for a real deployment; multi-tenant login is unaffected.
  DEMO_OPEN: z.enum(["true", "false"]).optional(),
  // The account /auth/demo signs in as when DEMO_OPEN is on. Must already exist (the demo seed creates it).
  DEMO_EMAIL: z.string().default("demo@varchasv.local"),
});

export function parseEnv(raw: Record<string, string | undefined>) {
  return Env.parse({ ...raw, DATABASE_URL: raw.APP_DATABASE_URL || raw.DATABASE_URL });
}

// Hosts that inject their own DATABASE_URL (as the database owner, e.g. the Vercel–Neon integration)
// get the app's restricted role through APP_DATABASE_URL instead.
export const env = parseEnv(process.env);
export const isProd = env.NODE_ENV === "production";
/** What to hand Fastify as `trustProxy`: false unless TRUST_PROXY says otherwise. */
export const trustProxy: boolean | string =
  env.TRUST_PROXY === undefined || env.TRUST_PROXY.trim() === "" ? false
  : env.TRUST_PROXY === "true" ? true
  : env.TRUST_PROXY === "false" ? false
  : env.TRUST_PROXY;
// A hop count is refused rather than carried through. Fastify answers one by trusting nothing at all (its
// lib/request.js getTrustProxyFn: a hop count cannot check who the immediate peer is, so it fails closed),
// which is the opposite of what writing TRUST_PROXY=1 asks for and would leave every client reported at the
// proxy's own address. Name the proxies instead.
if (typeof trustProxy === "string" && /^\d+$/.test(trustProxy.trim()))
  throw new Error("TRUST_PROXY takes true, false, or a comma-separated list of proxy addresses and CIDR ranges, not a hop count");
export const secureCookies = env.COOKIE_SECURE ? env.COOKIE_SECURE === "true" : isProd;
export const demoOpen = env.DEMO_OPEN === "true";
if (isProd && demoOpen) throw new Error("DEMO_OPEN must be disabled in production");
if (isProd && !env.SECRETS_KEY) throw new Error("SECRETS_KEY must be set in production");
// CS-010: without SECRETS_KEY, stored secrets are sealed with a key derived from a constant in this repository
// (lib/secrets.ts). That is tolerable only on a developer's own machine, so a database anywhere else needs a real
// key whatever NODE_ENV says, unless ALLOW_DEV_KEY=1 states the fallback is wanted.
const dbIsLocal = (() => {
  try { return /^(localhost|127(\.\d+){3}|\[?::1\]?)$/i.test(new URL(env.DATABASE_URL).hostname); } catch { return false; }
})();
if (!env.SECRETS_KEY && !dbIsLocal && process.env.ALLOW_DEV_KEY !== "1")
  throw new Error("SECRETS_KEY must be set when the database is not on this machine (or set ALLOW_DEV_KEY=1 to use the public development key)");
// CS-017: the audit trail's HMAC key (services/auditchain.ts), at least 32 random bytes, base64. The same policy as
// SECRETS_KEY: required in production, and wherever the database is not on this machine unless ALLOW_DEV_KEY=1; anywhere
// else a key derived from a constant in this repository is used, which proves nothing to anyone who has the repository.
// It must never change once a business's trail has been keyed with it: entries keyed with another key stop verifying.
if (env.AUDIT_HMAC_KEY && Buffer.from(env.AUDIT_HMAC_KEY, "base64").length < 32) throw new Error("AUDIT_HMAC_KEY must be at least 32 bytes, base64-encoded");
if (isProd && !env.AUDIT_HMAC_KEY) throw new Error("AUDIT_HMAC_KEY must be set in production");
if (!env.AUDIT_HMAC_KEY && !dbIsLocal && process.env.ALLOW_DEV_KEY !== "1")
  throw new Error("AUDIT_HMAC_KEY must be set when the database is not on this machine (or set ALLOW_DEV_KEY=1 to use the public development key)");
