import { afterEach, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

it("refuses to start production with open demo sign-in", async () => {
  vi.stubEnv("NODE_ENV", "production");
  vi.stubEnv("SECRETS_KEY", Buffer.alloc(32).toString("base64"));
  vi.stubEnv("DEMO_OPEN", "true");

  await expect(import("../src/env.js")).rejects.toThrow("DEMO_OPEN");
});

it("allows production with open demo sign-in disabled", async () => {
  vi.stubEnv("NODE_ENV", "production");
  vi.stubEnv("SECRETS_KEY", Buffer.alloc(32).toString("base64"));
  vi.stubEnv("AUDIT_HMAC_KEY", Buffer.alloc(32, 1).toString("base64"));
  vi.stubEnv("DEMO_OPEN", "false");

  await expect(import("../src/env.js")).resolves.toMatchObject({ demoOpen: false });
});

it("allows the development demo to opt in", async () => {
  vi.stubEnv("NODE_ENV", "development");
  vi.stubEnv("DEMO_OPEN", "true");

  await expect(import("../src/env.js")).resolves.toMatchObject({ demoOpen: true });
});

// QA-D-024. DATABASE_URL used to default to a development connection string with its password and the dev
// port compiled in, so an API started without one quietly connected to whatever answered there instead of
// refusing. It now has no default; this pins that.
it("refuses to start without a database address rather than falling back to one", async () => {
  // Both, because parseEnv prefers APP_DATABASE_URL (the restricted role) and falls back to DATABASE_URL.
  vi.stubEnv("APP_DATABASE_URL", "");
  vi.stubEnv("DATABASE_URL", "");

  await expect(import("../src/env.js")).rejects.toThrow("DATABASE_URL is required");
});

it("believes no forwarded address unless the deployment asks", async () => {
  await expect(import("../src/env.js")).resolves.toMatchObject({ trustProxy: false });
});

it("trusts every hop when told to", async () => {
  vi.stubEnv("TRUST_PROXY", "true");

  await expect(import("../src/env.js")).resolves.toMatchObject({ trustProxy: true });
});

it("takes a list of proxy addresses as it stands", async () => {
  vi.stubEnv("TRUST_PROXY", "10.0.0.1, 10.0.0.0/8");

  await expect(import("../src/env.js")).resolves.toMatchObject({ trustProxy: "10.0.0.1, 10.0.0.0/8" });
});

// Fastify answers a hop count by trusting nothing at all (lib/request.js getTrustProxyFn: a hop count cannot
// check the immediate peer, so it fails closed). Carrying the number through would leave an operator who wrote
// TRUST_PROXY=1 with the opposite of what they asked for, and every client reported at the proxy's address.
it("refuses a bare hop count rather than quietly trusting nothing", async () => {
  vi.stubEnv("TRUST_PROXY", "1");

  await expect(import("../src/env.js")).rejects.toThrow("TRUST_PROXY");
});

// CS-010: without SECRETS_KEY, secrets are sealed with a key derived from a constant in the source, i.e. anyone
// with the repository can open them. That is only acceptable on a developer's own machine, so outside production
// too it is refused unless the database is local, or ALLOW_DEV_KEY=1 says the fallback is wanted.
it("refuses the built-in development key when the database is not on this machine", async () => {
  vi.stubEnv("NODE_ENV", "development");
  vi.stubEnv("SECRETS_KEY", "");
  vi.stubEnv("APP_DATABASE_URL", "postgres://app:x@db.example.com:5432/varchasv");
  await expect(import("../src/env.js")).rejects.toThrow("SECRETS_KEY");
});

it("allows the built-in development key with a local database, or when explicitly allowed", async () => {
  vi.stubEnv("NODE_ENV", "development");
  vi.stubEnv("SECRETS_KEY", "");
  vi.stubEnv("APP_DATABASE_URL", "postgres://app:x@127.0.0.1:5432/varchasv");
  await expect(import("../src/env.js")).resolves.toBeTruthy();
  vi.resetModules();
  vi.stubEnv("APP_DATABASE_URL", "postgres://app:x@db.example.com:5432/varchasv");
  vi.stubEnv("ALLOW_DEV_KEY", "1");
  await expect(import("../src/env.js")).resolves.toBeTruthy();
});

// CS-017: the audit trail's HMAC key follows the SECRETS_KEY policy: required in production and wherever the database
// is not on this machine (unless ALLOW_DEV_KEY=1), and a short key is refused.
it("refuses production without the audit trail key", async () => {
  vi.stubEnv("NODE_ENV", "production");
  vi.stubEnv("SECRETS_KEY", Buffer.alloc(32).toString("base64"));
  vi.stubEnv("AUDIT_HMAC_KEY", "");
  await expect(import("../src/env.js")).rejects.toThrow("AUDIT_HMAC_KEY");
});

it("refuses the development audit key with a remote database unless explicitly allowed, and a short key anywhere", async () => {
  vi.stubEnv("NODE_ENV", "development");
  vi.stubEnv("SECRETS_KEY", Buffer.alloc(32).toString("base64"));
  vi.stubEnv("AUDIT_HMAC_KEY", "");
  vi.stubEnv("APP_DATABASE_URL", "postgres://app:x@db.example.com:5432/varchasv");
  await expect(import("../src/env.js")).rejects.toThrow("AUDIT_HMAC_KEY");
  vi.resetModules();
  vi.stubEnv("ALLOW_DEV_KEY", "1");
  await expect(import("../src/env.js")).resolves.toBeTruthy();
  vi.resetModules();
  vi.stubEnv("AUDIT_HMAC_KEY", Buffer.alloc(16).toString("base64"));
  await expect(import("../src/env.js")).rejects.toThrow("AUDIT_HMAC_KEY must be at least 32 bytes");
});
