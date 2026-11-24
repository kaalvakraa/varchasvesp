import {createHash} from "node:crypto";
import {sql} from "drizzle-orm";
import type {Tx} from "@varchasv/db";
import {conflict} from "./errors.js";
import {canonicalJson} from "./evidence.js";

/** The receipt and financial mutation commit together. A lost response may be
 * replayed by the same tenant/user; changing its meaning must never be accepted.
 */
export async function withMutationReceipt<T>(tx: Tx, actor: {tenantId: string; userId: string}, scope: string, key: string | undefined, payload: unknown, mutate: () => Promise<T>): Promise<T> {
  if (!key) return mutate();
  const hash = createHash("sha256").update(canonicalJson(payload)).digest("hex");
  const identity = JSON.stringify([actor.tenantId, actor.userId, scope, key]);
  await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${identity}, 0))`);
  const [prior] = await tx.execute<{payload_hash: string; result: T}>(sql`select payload_hash,result from mutation_receipts where tenant_id=${actor.tenantId}::uuid and user_id=${actor.userId}::uuid and scope=${scope} and request_key=${key}`);
  if (prior) {
    if (prior.payload_hash !== hash) throw conflict("idempotency_conflict");
    return prior.result;
  }
  const result = await mutate();
  await tx.execute(sql`insert into mutation_receipts(tenant_id,user_id,scope,request_key,payload_hash,result) values (${actor.tenantId}::uuid,${actor.userId}::uuid,${scope},${key},${hash},${JSON.stringify(result)}::jsonb)`);
  return result;
}
