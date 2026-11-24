import { sql } from "drizzle-orm";
import type { Tx } from "@varchasv/db";

/**
 * Finds a row that must exist once per business (a financial year, a document series, a holding warehouse) and makes it on first use.
 *
 * Looking first and inserting after is not safe when two requests arrive together: each sees nothing, each inserts, and the second is stopped by the unique
 * index (a failed request) or, where there is no index, both succeed (two rows). The normal case, where the row exists, takes no lock. When it is missing the
 * request waits for a lock named by `key`, looks again (the request that held the lock has committed by then, and a new statement sees its row), and only
 * then creates it. The lock is released with the transaction.
 */
export async function findOrCreateOnce<T>(tx: Tx, key: string, find: () => Promise<T | undefined>, create: () => Promise<T>): Promise<T> {
  const hit = await find();
  if (hit !== undefined) return hit;
  await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`singleton:${key}`}, 0))`);
  const again = await find();
  return again !== undefined ? again : create();
}
