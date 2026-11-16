import type { Tx } from "@varchasv/db";
import { businessDate } from "@varchasv/domain";
import { checkContext, runIntegrity } from "./checks.js";

export interface IntegrityItem { ref: string; detail: string; amount?: string }
export interface IntegrityCheck {
  key: string;
  /** error: the books cannot be right; warn: worth a look, may be a real situation. */
  severity: "error" | "warn";
  ok: boolean;
  /** The size of the difference where there is one (rupees, or a count for record checks). */
  difference: string | null;
  count: number;
  items: IntegrityItem[];
}

/**
 * Do the books agree with themselves? Every voucher balances, the trial balance balances, each posted
 * invoice and bill matches what it put in the party's account, cancelled vouchers net to nothing, customers'
 * and suppliers' balances match the ledger, and the gift voucher liability matches the vouchers still unspent.
 * Nothing here changes data: it only lists differences with the records behind them. The checks themselves live in `checks.ts`.
 */
export async function integrityChecks(tx: Tx, asOf = businessDate()): Promise<{ asOf: string; ok: boolean; checks: IntegrityCheck[] }> {
  const results = await runIntegrity(await checkContext(tx, asOf));
  const checks: IntegrityCheck[] = results.map((r) => ({ key: r.key, severity: r.severity, ok: r.ok, difference: r.difference, count: r.count, items: r.items }));
  return { asOf, ok: checks.every((c) => c.ok || c.severity === "warn"), checks };
}
