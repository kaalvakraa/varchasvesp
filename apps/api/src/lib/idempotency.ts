import { AsyncLocalStorage } from "node:async_hooks";
import { createHash } from "node:crypto";
import type { FastifyInstance, FastifyRequest } from "fastify";
import { sql } from "drizzle-orm";
import { setTenantTxInterceptor, type Tx } from "@varchasv/db";
import { HttpError, badRequest, conflict } from "./errors.js";
import { canonicalJson } from "./evidence.js";
import {replayEncode,replayDecode} from './replay-codec.js';

/**
 * Retry protection for every request that changes the books, one implementation for all of them.
 *
 * A client that sends `Idempotency-Key` (a stable value it made before the first attempt and keeps until it has an answer) gets this guarantee for the request:
 * - the same key with the same content returns the saved result and has no second effect, however late the retry comes and whatever has happened to the
 *   document since (settled, cancelled, changed);
 * - the same key with different content is refused (409 idempotency_conflict), never executed;
 * - two copies arriving together are serialised on the key, so one runs and the other waits and then gets its result;
 * - the receipt is written in the same database transaction as the effect, so there is no state in which the effect committed and the receipt did not (a retry would
 *   repeat it) or the receipt committed and the effect did not (a retry would be answered with something that never happened).
 *
 * The key is scoped to the business, the signed-in user and the operation (method, route and company), and receipts are kept without expiry: a financial
 * operation that was applied is recognised however long afterwards a device replays it. Retry keys do not replace the business duplicate checks (document
 * numbers, source caps, unique references), which stay in force for a client that sends no key.
 *
 * How it works: a request hook records the key and a hash of the request content; withTenant calls `interceptTenantTx` for each transaction the request
 * opens (counted in order, so a handler that opens two gets two receipts). Results are stored as JSON, which is also how they reach the caller.
 */

interface Held { tenantId: string; userId: string; scope: string; key: string; payloadHash: string; seq: number }
const holder = new AsyncLocalStorage<{ held?: Held }>();

const MUTATING = new Set(["POST", "PUT", "PATCH", "DELETE"]);
/**
 * Operations with their own protection or no business effect for a signed-in user: the device batch (each operation carries its own id), sign-in and session
 * routes, and the read-only report builder. The report routes are POST only because their query is a body; they change nothing, so they must not be receipted —
 * a cached replay would otherwise serve a result the caller may no longer be allowed to see, since the dataset permission is checked inside the handler.
 */
// The outbox worker owns its claim and dispatch fence. Replaying its individual
// transactions would reuse a claim and could repeat an external send.
const EXEMPT = [/^\/sync(\/|$)/, /^\/auth\//, /^\/comms\/(webhook|process$)/, /^\/iclock\//, /^\/reports\/builder\/(run|csv)$/];
const KEY_SHAPE = /^[A-Za-z0-9._:-]{8,80}$/;
const sha = (s: string) => createHash("sha256").update(s).digest("hex");

/**
 * DEV-004, phased in (owner decision, 8 Dec 2026). `IDEMPOTENCY_REQUIRED`:
 *  - unset (the default): the key is accepted and not insisted on; every create (POST) that arrives without one is logged
 *    ("create request without idempotency key": route, kind of client, business, company) so the clients that still send
 *    none can be found and fixed before the key is made mandatory;
 *  - `critical` (phase 2, not switched on yet): mandatory for device and offline clients on every operation above, and for
 *    every client on the routes that create money documents (FINANCIAL_CREATES);
 *  - `all`: mandatory on every operation above.
 */
const requiredMode = () => process.env.IDEMPOTENCY_REQUIRED;
/** Routes that create a money document: a retried request without a key would post it twice. */
const FINANCIAL_CREATES = new Set([
  "/vouchers", "/sales-invoices", "/purchase-bills", "/purchase-returns", "/credit-notes", "/debit-notes", "/pos/bills", "/pos/returns",
  "/expenses/claims", "/payroll-runs", "/statutory/payments", "/finance/cheques", "/gift-vouchers", "/brokerage-bills", "/loans/:id/receipts",
  "/banking/settlements", "/recurring-vouchers/run", "/accruals/post-due", "/bill-receipts",
]);

/**
 * Which kind of client sent the request. The offline app signs in with a bearer token (it has no cookie jar) and its HTTP
 * library announces itself as "Dart/..."; a client may also say so in `x-client`. A browser sends the session cookie.
 */
export function clientType(req: Pick<FastifyRequest, "headers">): "device" | "browser" | "other" {
  const h = req.headers;
  const declared = String(h["x-client"] ?? "").toLowerCase();
  if (["app", "device", "offline", "mobile"].includes(declared)) return "device";
  if (declared === "web") return "browser";
  if (/^bearer\s/i.test(String(h.authorization ?? "")) && !h.cookie) return "device";
  const ua = String(h["user-agent"] ?? "");
  if (/^Dart\//.test(ua)) return "device";
  if (/Mozilla\//.test(ua) || h.cookie) return "browser";
  return "other";
}

function keyRequired(req: FastifyRequest, route: string) {
  const mode = requiredMode();
  if (mode === "all") return true;
  if (mode === "critical") return clientType(req) === "device" || (req.method === "POST" && FINANCIAL_CREATES.has(route));
  return false;
}

const scopeOf = (req: FastifyRequest) => {
  const body = req.body && typeof req.body === "object" ? (req.body as Record<string, unknown>) : {};
  const query = (req.query ?? {}) as Record<string, unknown>;
  const company = String(query.companyId ?? body.companyId ?? "");
  return "http:" + sha(`${req.method} ${req.routeOptions?.url ?? req.url}|${company}`).slice(0, 16);
};

export function registerIdempotency(app: FastifyInstance) {
  app.addHook("onRequest", (_req, _reply, done) => { holder.run({}, done); });
  app.addHook("preHandler", async (req) => {
    if (!MUTATING.has(req.method)) return;
    const auth = req.auth as { tenantId?: string; user?: { id: string } } | undefined;
    if (!auth?.user) return;
    const route = req.routeOptions?.url ?? req.url;
    const actorScoped = req.method === 'POST' && route === '/tenants';
    if ((!actorScoped && req.headers['x-request-tenant'] !== undefined && req.headers['x-request-tenant'] !== auth.tenantId)
      || (req.headers['x-request-user'] !== undefined && req.headers['x-request-user'] !== auth.user.id)) throw conflict('idempotency_context_changed');
    if (!auth.tenantId) return;
    if (EXEMPT.some((e) => e.test(route))) return;
    const raw = req.headers["idempotency-key"];
    const key = Array.isArray(raw) ? raw[0] : raw;
    if (!key) {
      if (req.method === "POST") {
        const body = req.body && typeof req.body === "object" ? (req.body as Record<string, unknown>) : {};
        const query = (req.query ?? {}) as Record<string, unknown>;
        const company = query.companyId ?? body.companyId;
        req.log.info({ idempotency: "missing_key", method: req.method, route, client: clientType(req), tenantId: auth.tenantId, companyId: typeof company === "string" ? company : null }, "create request without idempotency key");
      }
      if (keyRequired(req, route)) throw new HttpError(428, "idempotency_key_required");
      return;
    }
    if (!KEY_SHAPE.test(key)) throw badRequest("invalid_idempotency_key");
    const store = holder.getStore();
    if (!store) return;
    store.held = {
      tenantId: auth.tenantId, userId: auth.user.id, scope: scopeOf(req), key, seq: 0,
      payloadHash: sha(canonicalJson({ params: req.params, query: req.query, body: req.body })),
    };
  });
  setTenantTxInterceptor(interceptTenantTx);
}

/** Runs one tenant transaction's work once per key: replays the saved result, or runs it and saves the result with it. */
export async function interceptTenantTx<T>(tx: Tx, tenantId: string, fn: (tx: Tx) => Promise<T>): Promise<T> {
  const h = holder.getStore()?.held;
  if (!h || h.tenantId !== tenantId) return fn(tx);
  const requestKey = `${h.key}#${h.seq++}`;
  await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${JSON.stringify([h.tenantId, h.userId, h.scope, requestKey])}, 0))`);
  const [prior] = await tx.execute<{ payload_hash: string; result: unknown }>(sql`
    select payload_hash, result from mutation_receipts where tenant_id = ${h.tenantId}::uuid and user_id = ${h.userId}::uuid and scope = ${h.scope} and request_key = ${requestKey}`);
  if (prior) {
    if (prior.payload_hash !== h.payloadHash) throw conflict("idempotency_conflict");
    const saved = prior.result as { __unreplayable?: boolean } | null;
    // A result that cannot be written as JSON could not be saved. The effect happened; repeating it would be wrong and the answer is gone, so say so.
    if (saved && typeof saved === "object" && saved.__unreplayable) throw conflict("already_applied_result_unavailable");
    return replayDecode(prior.result) as T;
  }
  const result = await fn(tx);
  let stored: string;
  try { stored = JSON.stringify(replayEncode(result)); } catch { stored = JSON.stringify({ __unreplayable: true }); }
  await tx.execute(sql`insert into mutation_receipts(tenant_id, user_id, scope, request_key, payload_hash, result)
    values (${h.tenantId}::uuid, ${h.userId}::uuid, ${h.scope}, ${requestKey}, ${h.payloadHash}, ${stored}::jsonb)`);
  return result;
}
