import { sql, type SQL } from "drizzle-orm";
import type { Tx } from "@varchasv/db";

/** Financial source records, independent of display labels and checklist pagination.
 * Deliberately conservative: any change in these company records requires review again.
 * Review/signoff/audit rows are excluded so recording a review does not invalidate itself.
 */
const SOURCES = ["accounts", "account_groups", "vouchers", "gl_entries", "stock_ledger", "stock_reporting_policies", "expense_claims", "payroll_runs", "bank_lines", "goods_receipts", "delivery_notes", "purchase_orders", "supplier_claims", "purchase_bills", "sales_invoices", "pos_terminals", "stock_transfers", "assets", "depreciation_runs"] as const;
export async function closeSourceEvidence(tx: Tx, companyId: string): Promise<string> {
  const digest = (source: string, table: string, filter: SQL) => sql`select ${source}::text as source,
    encode(sha256(convert_to(coalesce(string_agg(encode(sha256(convert_to(to_jsonb(r)::text, 'UTF8')), 'hex'), '' order by encode(sha256(convert_to(to_jsonb(r)::text, 'UTF8')), 'hex')), ''), 'UTF8')), 'hex') as digest
    from ${sql.identifier(table)} r where ${filter}`;
  const queries = SOURCES.map(table => digest(table, table, sql`r.company_id = ${companyId}::uuid`));
  queries.push(digest("expense_lines", "expense_lines", sql`r.claim_id in (select id from expense_claims where company_id=${companyId}::uuid)`));
  queries.push(digest("payslips", "payslips", sql`r.run_id in (select id from payroll_runs where company_id=${companyId}::uuid)`));
  queries.push(digest("pos_sessions", "pos_sessions", sql`r.terminal_id in (select id from pos_terminals where company_id=${companyId}::uuid)`));
  queries.push(digest("bank_matches", "bank_matches", sql`r.account_id in (select id from accounts where company_id=${companyId}::uuid)`));
  const suspenseIds = sql`select a.id from accounts a join account_groups g on g.id=a.group_id where a.company_id=${companyId}::uuid and lower(g.name) like '%suspense%'`;
  queries.push(digest("suspense_accounts", "accounts", sql`r.id in (${suspenseIds})`));
  queries.push(digest("suspense_entries", "gl_entries", sql`r.account_id in (${suspenseIds})`));
  const rows = await tx.execute<{source: string; digest: string}>(sql`${sql.join(queries, sql` union all `)} order by source`);
  return JSON.stringify(rows.map(r => [r.source, r.digest]));
}
