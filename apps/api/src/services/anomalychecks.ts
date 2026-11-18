import { sql } from "drizzle-orm";
import { defineCheck, dec, money, outlierScore, recordingLagDays, rowsOutcome, seriesGaps, type Check, type CheckItem } from "@varchasv/domain";
import type { CheckCtx } from "./checks.js";

/**
 * Anomaly checks: rules and plain statistics over the books. They sit in the same registry as every other check, so they show on the
 * checks page, in the nightly run and in its history. Each says what it noticed and why in a sentence, and all are warnings: a finding is
 * a prompt to look, never a statement that something is wrong.
 */
const q = async <T extends Record<string, unknown>>(c: CheckCtx, query: ReturnType<typeof sql>) => [...(await c.tx.execute<T>(query))];
const addDays = (d: string, n: number) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);

/** Two payments or receipts for the same amount to the same party within three days of each other. */
const duplicatePayments = defineCheck<CheckCtx>("duplicatePayments", "warn", "books", async (c) => {
  const rows = await q<{ a: string; b: string; total: string; party: string; da: string; db: string }>(c, sql`
    select v1.number as a, v2.number as b, v1.total::text as total, v1.date::text as da, v2.date::text as db,
      (select ac.name from voucher_lines l1 join voucher_lines l2 on l2.account_id = l1.account_id join accounts ac on ac.id = l1.account_id
         join account_groups g on g.id = ac.group_id left join account_groups pg on pg.id = g.parent_id
       where l1.voucher_id = v1.id and l2.voucher_id = v2.id and g.key not in ('cash_in_hand', 'bank_accounts', 'bank_od') and coalesce(pg.key, '') not in ('bank_accounts', 'bank_od') limit 1) as party
    from vouchers v1 join vouchers v2 on v2.company_id = v1.company_id and v2.type = v1.type and v2.id > v1.id and v2.total = v1.total and abs(v2.date - v1.date) <= 3 and v2.status = 'posted'
    where v1.company_id = ${c.companyId} and v1.status = 'posted' and v1.type in ('payment', 'receipt') and v1.total > 0
      and v1.date between ${addDays(c.asOf, -90)}::date and ${c.asOf}::date
    order by v1.date desc limit 100`);
  return rowsOutcome(rows.filter((r) => r.party).map((r) => ({ ref: `${r.a}, ${r.b}`, detail: `${r.party}: ${r.da}, ${r.db}`, amount: money(r.total) })));
});

/** Entries recorded more than 30 days after the date they carry, in the last 90 days. */
const backdatedEntries = defineCheck<CheckCtx>("backdatedEntries", "warn", "books", async (c) => {
  const rows = await q<{ number: string; type: string; date: string; created: string; total: string }>(c, sql`
    select number, type, date::text, (created_at at time zone 'Asia/Kolkata')::date::text as created, total::text
    from vouchers where company_id = ${c.companyId} and status = 'posted' and date between ${addDays(c.asOf, -90)}::date and ${c.asOf}::date
      and (created_at at time zone 'Asia/Kolkata')::date - date > 30 order by date desc limit 100`);
  return rowsOutcome(rows.map((r) => ({ ref: r.number, detail: `${r.type}, dated ${r.date}, entered ${r.created} (${recordingLagDays(r.date, r.created)} days later)`, amount: money(r.total) })));
});

/** Numbers missing from a voucher series in the current financial year. Cancelled vouchers keep their number, so a gap means a number was skipped. */
const numberGaps = defineCheck<CheckCtx>("numberGaps", "warn", "books", async (c) => {
  const rows = await q<{ type: string; fy: string; number: string }>(c, sql`
    select v.type, fy.id::text as fy, v.number from vouchers v join fiscal_years fy on fy.id = v.fiscal_year_id
    where v.company_id = ${c.companyId} and ${c.asOf}::date between fy.starts_on and fy.ends_on and fy.company_id = ${c.companyId}
      and v.device_id is null and v.number ~ '[0-9]$'`);
  const series = new Map<string, string[]>();
  for (const r of rows) {
    const prefix = r.number.replace(/\d+$/, "");
    const key = `${r.type}|${prefix}`;
    (series.get(key) ?? series.set(key, []).get(key)!).push(r.number);
  }
  const items: CheckItem[] = [];
  for (const [key, numbers] of series) {
    const sample = numbers[0]!;
    const prefix = sample.replace(/\d+$/, "");
    const width = sample.length - prefix.length;
    for (const g of seriesGaps(numbers)) items.push({ ref: key.split("|")[0]!, detail: g.from === g.to ? `${prefix}${String(g.from).padStart(width, "0")} is missing` : `${prefix}${String(g.from).padStart(width, "0")} to ${prefix}${String(g.to).padStart(width, "0")} are missing` });
  }
  return rowsOutcome(items.slice(0, 100));
});

/** A debit to an expense ledger in the last 30 days that is more than three standard deviations above what that ledger usually sees (at least eight earlier debits in the year before). */
const amountOutliers = defineCheck<CheckCtx>("amountOutliers", "warn", "books", async (c) => {
  const hist = await q<{ account_id: string; name: string; amounts: string[] }>(c, sql`
    select e.account_id::text, a.name, array_agg(e.debit::text) as amounts
    from gl_entries e join vouchers v on v.id = e.voucher_id join accounts a on a.id = e.account_id join account_groups g on g.id = a.group_id
    where e.company_id = ${c.companyId} and g.nature = 'expense' and e.debit > 0 and not e.is_reversal and v.status = 'posted'
      and e.date between ${addDays(c.asOf, -395)}::date and ${addDays(c.asOf, -31)}::date group by e.account_id, a.name`);
  if (!hist.length) return rowsOutcome([]);
  const recent = await q<{ account_id: string; number: string; debit: string; date: string }>(c, sql`
    select e.account_id::text, v.number, e.debit::text, e.date::text from gl_entries e join vouchers v on v.id = e.voucher_id
    where e.company_id = ${c.companyId} and e.debit > 0 and not e.is_reversal and v.status = 'posted' and e.date between ${addDays(c.asOf, -30)}::date and ${c.asOf}::date
      and e.account_id in (${sql.join(hist.map((h) => sql`${h.account_id}::uuid`), sql`, `)}) order by e.date desc`);
  const items: CheckItem[] = [];
  for (const r of recent) {
    const h = hist.find((x) => x.account_id === r.account_id)!;
    const score = outlierScore(Number(r.debit), h.amounts.map(Number));
    if (score !== null) items.push({ ref: r.number, detail: `${h.name}: ${score} times the usual spread above its average (${money(dec(h.amounts.reduce((s, a) => s + Number(a), 0) / h.amounts.length))})`, amount: money(r.debit) });
  }
  return rowsOutcome(items.slice(0, 100));
});

/** A cash ledger whose running balance went below zero on some day: more cash paid out than the books say there was. */
const negativeCash = defineCheck<CheckCtx>("negativeCash", "warn", "books", async (c) => {
  const rows = await q<{ name: string; date: string; balance: string }>(c, sql`
    select name, date::text, balance::text from (
      select a.name, e.date, a.opening_balance + sum(sum(e.debit - e.credit)) over (partition by a.id order by e.date) as balance,
        row_number() over (partition by a.id order by e.date) as rn
      from accounts a join account_groups g on g.id = a.group_id join gl_entries e on e.account_id = a.id join vouchers v on v.id = e.voucher_id
      where a.company_id = ${c.companyId} and g.key = 'cash_in_hand' and v.status = 'posted' and not e.is_reversal and e.date <= ${c.asOf}::date
      group by a.id, a.name, a.opening_balance, e.date) t
    where balance < 0 order by date desc limit 50`);
  return rowsOutcome(rows.map((r) => ({ ref: r.name, detail: `Below zero on ${r.date}`, amount: money(r.balance) })));
});

export const ANOMALY_CHECKS: readonly Check<CheckCtx>[] = [duplicatePayments, backdatedEntries, numberGaps, amountOutliers, negativeCash];
