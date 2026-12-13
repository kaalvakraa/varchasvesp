import { sql } from "drizzle-orm";
import type { Tx } from "@varchasv/db";
import { assertUniqueKeys, compareFigures, compareOutcome, dec, defineCheck, money, registerStockRow, rowsOutcome, runChecks, tdsDepositDueDate, type Check, type CheckItem } from "@varchasv/domain";
import { accountBalances, resolveCompany } from "./accounting.js";
import { bridge, stockReportingPolicy } from "./accounting-policy.js";
import { reservedByItem, stockCostCoverage, stockPositions, stockSummary } from "./inventory.js";
import { lrReconciliation } from "./lr.js";
import { outstanding } from "./returns.js";
import { stockPostingCheck } from "./stockreset.js";
import { ANOMALY_CHECKS } from "./anomalychecks.js";
import { RECON_CHECKS } from "./reconext.js";

/**
 * Every check the system knows how to run, in one registry. The integrity page, the month-end checklist and the nightly run all read
 * from here, so a check is written once. A check only reads: it lists what disagrees and leaves the fix to a person.
 */
export interface CheckCtx {
  tx: Tx;
  company: Awaited<ReturnType<typeof resolveCompany>>;
  companyId: string;
  /** The date the books are checked as of. */
  asOf: string;
  /** The first day of the period being closed; the first of the month of `asOf` in a general run. */
  from: string;
  /** The last day of the period being closed; the same as `asOf` in a general run. */
  to: string;
}

export async function checkContext(tx: Tx, asOf: string, range?: { from: string; to: string }): Promise<CheckCtx> {
  const company = await resolveCompany(tx);
  return { tx, company, companyId: company.id, asOf, from: range?.from ?? `${asOf.slice(0, 7)}-01`, to: range?.to ?? asOf };
}

const q = async <T extends Record<string, unknown>>(ctx: CheckCtx, query: ReturnType<typeof sql>) => [...(await ctx.tx.execute<T>(query))];
type Def = Check<CheckCtx>;

// ---- Books: the ledger agrees with itself and with the documents ---------------------------------------------------

const vouchersBalance = defineCheck<CheckCtx>("vouchersBalance", "error", "books", async (c) => {
  const rows = await q<{ number: string; type: string; diff: string }>(c, sql`
    select v.number, v.type, sum(e.debit) - sum(e.credit) as diff
    from vouchers v join gl_entries e on e.voucher_id = v.id and not e.is_reversal
    where v.company_id = ${c.companyId} and v.status = 'posted'
    group by v.id having sum(e.debit) <> sum(e.credit) order by v.date desc`);
  return rowsOutcome(rows.map((r) => ({ ref: r.number, detail: r.type, amount: money(r.diff) })));
});

const trialBalance = defineCheck<CheckCtx>("trialBalance", "error", "books", async (c) => {
  const [tb] = await q<{ diff: string }>(c, sql`
    select (select coalesce(sum(opening_balance), 0) from accounts where company_id = ${c.companyId})
         + (select coalesce(sum(e.debit - e.credit), 0) from gl_entries e join vouchers v on v.id = e.voucher_id where e.company_id = ${c.companyId} and v.status = 'posted' and not e.is_reversal) as diff`);
  const diff = dec(tb?.diff ?? "0").minus("0");
  return compareOutcome(diff.isZero() ? null : money(diff));
});

const invoicesMatchLedger = defineCheck<CheckCtx>("invoicesMatchLedger", "error", "books", async (c) => {
  const rows = await q<{ number: string; total: string; ledger: string }>(c, sql`
    select si.number, si.total, coalesce(sum(e.debit - e.credit), 0) as ledger
    from sales_invoices si left join gl_entries e on e.voucher_id = si.voucher_id and e.account_id = si.customer_id and not e.is_reversal
    where si.company_id = ${c.companyId} and si.status = 'posted' and si.voucher_id is not null
    group by si.id having si.total <> coalesce(sum(e.debit - e.credit), 0) order by si.date desc`);
  return rowsOutcome(rows.map((r) => ({ ref: r.number, detail: `${money(r.total)} / ${money(r.ledger)}`, amount: money(dec(r.total).minus(r.ledger)) })));
});

const billsMatchLedger = defineCheck<CheckCtx>("billsMatchLedger", "error", "books", async (c) => {
  const rows = await q<{ number: string; total: string; ledger: string }>(c, sql`
    select pb.number, pb.total, coalesce(sum(e.credit - e.debit), 0) as ledger
    from purchase_bills pb left join gl_entries e on e.voucher_id = pb.voucher_id and e.account_id = pb.supplier_id and not e.is_reversal
    where pb.company_id = ${c.companyId} and pb.status = 'posted' and pb.voucher_id is not null and not pb.reverse_charge
    group by pb.id having pb.total <> coalesce(sum(e.credit - e.debit), 0) order by pb.date desc`);
  return rowsOutcome(rows.map((r) => ({ ref: r.number, detail: `${money(r.total)} / ${money(r.ledger)}`, amount: money(dec(r.total).minus(r.ledger)) })));
});

const documentsPosted = defineCheck<CheckCtx>("documentsPosted", "error", "books", async (c) => {
  const rows = await q<{ number: string; kind: string }>(c, sql`
    select number, 'sales' as kind from sales_invoices where company_id = ${c.companyId} and status = 'posted' and voucher_id is null
    union all select number, 'purchase' from purchase_bills where company_id = ${c.companyId} and status = 'posted' and voucher_id is null
   `);
  return rowsOutcome(rows.map((r) => ({ ref: r.number, detail: r.kind })));
});

const cancelledReversed = defineCheck<CheckCtx>("cancelledReversed", "error", "books", async (c) => {
  const rows = await q<{ number: string; account: string; diff: string }>(c, sql`
    select v.number, a.name as account, sum(e.debit - e.credit) as diff
    from vouchers v join gl_entries e on e.voucher_id = v.id join accounts a on a.id = e.account_id
    where v.company_id = ${c.companyId} and v.status = 'cancelled'
    group by v.id, a.id having sum(e.debit - e.credit) <> 0 order by v.date desc`);
  return rowsOutcome(rows.map((r) => ({ ref: r.number, detail: r.account, amount: money(r.diff) })));
});

const receivablesMatch = defineCheck<CheckCtx>("receivablesMatch", "error", "books", async (c) => {
  const cid = c.companyId;
  const [ledger] = await q<{ balance: string }>(c, sql`
    select coalesce(sum(a.opening_balance), 0) + coalesce((select sum(e.debit - e.credit) from gl_entries e join vouchers v on v.id = e.voucher_id
      where e.account_id in (select a2.id from accounts a2 join account_groups g2 on g2.id = a2.group_id left join account_groups p2 on p2.id = g2.parent_id where a2.company_id = ${cid} and (g2.key = 'sundry_debtors' or p2.key = 'sundry_debtors'))
        and v.status = 'posted' and not e.is_reversal and e.date <= ${c.asOf}::date), 0) as balance
    from accounts a join account_groups g on g.id = a.group_id left join account_groups p on p.id = g.parent_id
    where a.company_id = ${cid} and (g.key = 'sundry_debtors' or p.key = 'sundry_debtors')`);
  const rec = await outstanding(c.tx, cid, "receivable", c.asOf);
  const diff = dec(rec.total).minus(ledger?.balance ?? "0");
  return compareOutcome(diff.isZero() ? null : money(diff));
});

const payablesMatch = defineCheck<CheckCtx>("payablesMatch", "error", "books", async (c) => {
  const cid = c.companyId;
  const [ledger] = await q<{ balance: string }>(c, sql`
    select -(coalesce(sum(a.opening_balance), 0) + coalesce((select sum(e.debit - e.credit) from gl_entries e join vouchers v on v.id = e.voucher_id
      where e.account_id in (select a2.id from accounts a2 join account_groups g2 on g2.id = a2.group_id left join account_groups p2 on p2.id = g2.parent_id where a2.company_id = ${cid} and (g2.key = 'sundry_creditors' or p2.key = 'sundry_creditors'))
        and v.status = 'posted' and not e.is_reversal and e.date <= ${c.asOf}::date), 0)) as balance
    from accounts a join account_groups g on g.id = a.group_id left join account_groups p on p.id = g.parent_id
    where a.company_id = ${cid} and (g.key = 'sundry_creditors' or p.key = 'sundry_creditors')`);
  const pay = await outstanding(c.tx, cid, "payable", c.asOf);
  const diff = dec(pay.total).minus(ledger?.balance ?? "0");
  return compareOutcome(diff.isZero() ? null : money(diff));
});

const giftVoucherLiability = defineCheck<CheckCtx>("giftVoucherLiability", "error", "books", async (c) => {
  const cid = c.companyId;
  const [gv] = await q<{ unspent: string; ledger: string }>(c, sql`
    select coalesce((select sum(balance) from gift_vouchers where company_id = ${cid} and status = 'active'), 0) as unspent,
           coalesce((select sum(e.credit - e.debit) from gl_entries e join vouchers v on v.id = e.voucher_id join accounts a on a.id = e.account_id
             where e.company_id = ${cid} and a.key = 'gift_vouchers' and v.status = 'posted' and not e.is_reversal), 0)
           + coalesce((select -opening_balance from accounts where company_id = ${cid} and key = 'gift_vouchers'), 0) as ledger`);
  const diff = dec(gv?.ledger ?? "0").minus(gv?.unspent ?? "0");
  return compareOutcome(diff.isZero() ? null : money(diff));
});

// GST: the tax on each posted invoice is what the output tax accounts were credited in its voucher.
const gstMatchesInvoices = defineCheck<CheckCtx>("gstMatchesInvoices", "error", "books", async (c) => {
  const rows = await q<{ number: string; tax: string; ledger: string }>(c, sql`
    select si.number, (si.cgst + si.sgst + si.utgst + si.igst + si.cess) as tax,
           coalesce(sum(e.credit - e.debit) filter (where a.key like 'output\_%'), 0) as ledger
    from sales_invoices si
    left join gl_entries e on e.voucher_id = si.voucher_id and not e.is_reversal
    left join accounts a on a.id = e.account_id
    where si.company_id = ${c.companyId} and si.status = 'posted' and si.voucher_id is not null
    group by si.id having (si.cgst + si.sgst + si.utgst + si.igst + si.cess) <> coalesce(sum(e.credit - e.debit) filter (where a.key like 'output\_%'), 0)
    order by si.date desc`);
  return rowsOutcome(rows.map((r) => ({ ref: r.number, detail: `${money(r.tax)} / ${money(r.ledger)}`, amount: money(dec(r.tax).minus(r.ledger)) })));
});

// Payroll: a finalised run credited Salary payable with its net pay, and a paid run debited it by the same amount.
const payrollMatchesLedger = defineCheck<CheckCtx>("payrollMatchesLedger", "error", "books", async (c) => {
  const rows = await q<{ period: string; stage: string; net: string; ledger: string }>(c, sql`
    select r.period, 'finalised' as stage, r.net_pay as net,
           coalesce((select sum(e.credit - e.debit) from gl_entries e join accounts a on a.id = e.account_id where e.voucher_id = r.voucher_id and a.key = 'salary_payable' and not e.is_reversal), 0) as ledger
    from payroll_runs r where r.company_id = ${c.companyId} and r.status in ('finalized', 'paid') and r.voucher_id is not null
    union all
    select r.period, 'paid', r.net_pay,
           coalesce((select sum(e.debit - e.credit) from gl_entries e join accounts a on a.id = e.account_id where e.voucher_id = r.payment_voucher_id and a.key = 'salary_payable' and not e.is_reversal), 0)
    from payroll_runs r where r.company_id = ${c.companyId} and r.status = 'paid' and r.payment_voucher_id is not null`);
  return rowsOutcome(rows.filter((r) => !dec(r.net).eq(r.ledger)).map((r) => ({ ref: r.period, detail: `${r.stage}: ${money(r.net)} / ${money(r.ledger)}`, amount: money(dec(r.net).minus(r.ledger)) })));
});

const negativeStockBooks = defineCheck<CheckCtx>("negativeStock", "warn", "books", async (c) => {
  const rows = await q<{ item: string; warehouse: string; qty: string }>(c, sql`
    select i.name as item, w.name as warehouse, sum(s.qty_in - s.qty_out) as qty
    from stock_ledger s join items i on i.id = s.item_id join warehouses w on w.id = s.warehouse_id
    where s.company_id = ${c.companyId} group by i.id, w.id having sum(s.qty_in - s.qty_out) < 0 order by sum(s.qty_in - s.qty_out)`);
  return rowsOutcome(rows.map((r) => ({ ref: r.item, detail: r.warehouse, amount: String(Number(r.qty)) })));
});

/** Do the books agree with themselves? The order is the order they are shown on the integrity page. */
export const INTEGRITY_CHECKS: readonly Def[] = [
  vouchersBalance, trialBalance, invoicesMatchLedger, billsMatchLedger, documentsPosted, cancelledReversed, receivablesMatch, payablesMatch,
  giftVoucherLiability, gstMatchesInvoices, payrollMatchesLedger, negativeStockBooks,
];

// ---- Month end: what is half-done, unreconciled, or on the wrong side of the cut-off ---------------------------------

const draftPayroll = defineCheck<CheckCtx>("draftPayroll", "error", "documents", async (c) => {
  const rows = await q<{ period: string }>(c, sql`select period from payroll_runs where company_id = ${c.companyId} and status = 'draft' and period <= ${c.to.slice(0, 7)}`);
  return rowsOutcome(rows.map((r) => ({ ref: r.period, detail: "draft" })));
});
const openClaims = defineCheck<CheckCtx>("openClaims", "warn", "documents", async (c) => {
  const rows = await q<{ number: string; title: string }>(c, sql`select number, title from expense_claims where company_id = ${c.companyId} and status in ('draft', 'submitted') and date <= ${c.to}::date`);
  return rowsOutcome(rows.map((r) => ({ ref: r.number, detail: r.title })));
});
const unpostedInvoices = defineCheck<CheckCtx>("unpostedInvoices", "error", "documents", async (c) => {
  const rows = await q<{ number: string }>(c, sql`
    select number from sales_invoices where company_id = ${c.companyId} and status = 'posted' and voucher_id is null and date between ${c.from}::date and ${c.to}::date`);
  return rowsOutcome(rows.map((r) => ({ ref: r.number, detail: "no voucher" })));
});
const unmatchedBank = defineCheck<CheckCtx>("unmatchedBank", "warn", "reconcile", async (c) => {
  const rows = await q<{ date: string; narration: string | null; amount: string }>(c, sql`
    select date::text, description as narration, (credit + debit)::text as amount from bank_lines where company_id = ${c.companyId} and status = 'unmatched' and date <= ${c.to}::date order by date desc`);
  return rowsOutcome(rows.map((r) => ({ ref: r.date, detail: `${r.narration ?? ""} ${money(r.amount)}`.trim() })));
});
/**
 * The other half of a bank reconciliation, and the half the checklist used to miss: entries in the books that no statement line could
 * have cleared, because no statement has been imported for their month. `unmatchedBank` counts statement lines nobody has matched; this
 * counts book entries with no statement period behind them, which is what leaves a bank unreconciled at a close (QA-C-005/006).
 * An error since QA-3 of the 12 Dec fix list (QA-C-006 asked "warn or block"): a month cannot be closed with bank entries no statement covers
 * until a statement is imported for them or a person signs the line off with a note saying why - the same way every other blocking line clears.
 */
const bankNotCovered = defineCheck<CheckCtx>("bankNotCovered", "error", "reconcile", async (c) => {
  const rows = await q<{ name: string; n: number; total: string }>(c, sql`
    with bank as (
      select a.id, a.name, (select min(s.from_date) from bank_statements s where s.account_id = a.id) as covered_from
        from accounts a
        join account_groups g on g.id = a.group_id
        left join account_groups p on p.id = g.parent_id
       where a.company_id = ${c.companyId} and not a.archived
         and (g.key in ('bank_accounts', 'bank_od') or p.key in ('bank_accounts', 'bank_od'))
    ), uncleared as (
      select b.name, v.id, sum(e.debit - e.credit) as net
        from bank b
        join gl_entries e on e.account_id = b.id
        join vouchers v on v.id = e.voucher_id
       where v.status = 'posted' and not e.is_reversal and v.date <= ${c.to}::date
         and (b.covered_from is null or v.date < b.covered_from)
         and not exists (select 1 from bank_matches m join bank_lines l on l.id = m.bank_line_id
                          where m.account_id = b.id and m.voucher_id = v.id and l.date <= ${c.to}::date)
       group by b.name, v.id
      having sum(e.debit - e.credit) <> 0
    )
    select name, count(*)::int as n, sum(abs(net))::text as total from uncleared group by name order by name`);
  return rowsOutcome(rows.map((r) => ({ ref: r.name, detail: `${r.n} entries, ${money(r.total)} with no statement period` })));
});
const suspense = defineCheck<CheckCtx>("suspense", "error", "reconcile", async (c) => {
  const rows = (await accountBalances(c.tx, c.companyId, null, c.to)).filter((r) => r.groupName.toLowerCase().includes("suspense") && !dec(r.closing).isZero());
  return { ...rowsOutcome(rows.map((r) => ({ ref: r.name, detail: money(r.closing) }))), amount: rows.length ? money(rows.reduce((t, r) => t.plus(r.closing), dec(0))) : null };
});
const cashVariance = defineCheck<CheckCtx>("cashVariance", "error", "reconcile", async (c) => {
  const rows = await q<{ code: string; day: string; difference: string }>(c, sql`
    select t.code, (s.opened_at at time zone 'Asia/Kolkata')::date::text as day, s.difference::text from pos_sessions s join pos_terminals t on t.id = s.terminal_id
    where t.company_id = ${c.companyId} and s.status = 'closed' and s.difference <> 0 and s.variance_signed_by is null and (s.opened_at at time zone 'Asia/Kolkata')::date <= ${c.to}::date`);
  return rowsOutcome(rows.map((r) => ({ ref: `${r.code} ${r.day}`, detail: money(r.difference) })));
});
const openShifts = defineCheck<CheckCtx>("openShifts", "warn", "reconcile", async (c) => {
  const rows = await q<{ code: string; day: string }>(c, sql`
    select t.code, (s.opened_at at time zone 'Asia/Kolkata')::date::text as day from pos_sessions s join pos_terminals t on t.id = s.terminal_id where t.company_id = ${c.companyId} and s.status = 'open' and (s.opened_at at time zone 'Asia/Kolkata')::date < ${c.to}::date`);
  return rowsOutcome(rows.map((r) => ({ ref: r.code, detail: `open since ${r.day}` })));
});
const goodsInTransit = defineCheck<CheckCtx>("goodsInTransit", "warn", "cutoff", async (c) => {
  const rows = await q<{ number: string; date: string }>(c, sql`select number, date::text from stock_transfers where company_id = ${c.companyId} and status = 'in_transit' and date <= ${c.to}::date order by date`);
  return rowsOutcome(rows.map((r) => ({ ref: r.number, detail: r.date })));
});
const receivedNotBilled = defineCheck<CheckCtx>("receivedNotBilled", "warn", "cutoff", async (c) => {
  const rows = await q<{ number: string; date: string }>(c, sql`select number, date::text from goods_receipts where company_id = ${c.companyId} and status = 'posted' and date <= ${c.to}::date order by date`);
  return rowsOutcome(rows.map((r) => ({ ref: r.number, detail: r.date })));
});
const dispatchedNotBilled = defineCheck<CheckCtx>("dispatchedNotBilled", "warn", "cutoff", async (c) => {
  const rows = await q<{ number: string; date: string }>(c, sql`
    select number, date::text from delivery_notes where company_id = ${c.companyId} and status = 'posted' and reason = 'supply' and date <= ${c.to}::date order by date`);
  return rowsOutcome(rows.map((r) => ({ ref: r.number, detail: r.date })));
});
const latePurchaseOrders = defineCheck<CheckCtx>("latePurchaseOrders", "warn", "cutoff", async (c) => {
  const rows = await q<{ number: string; eta: string }>(c, sql`
    select o.number, coalesce(o.confirmed_on, o.expected_on)::text as eta from purchase_orders o
    where o.company_id = ${c.companyId} and o.status in ('open', 'partial') and o.approval_status = 'approved' and coalesce(o.confirmed_on, o.expected_on) < ${c.to}::date
      and exists (select 1 from purchase_order_lines l where l.order_id = o.id and l.qty > l.received_qty) order by 2`);
  return rowsOutcome(rows.map((r) => ({ ref: r.number, detail: `due ${r.eta}` })));
});
const supplierClaimsOverdue = defineCheck<CheckCtx>("supplierClaimsOverdue", "warn", "cutoff", async (c) => {
  const rows = await q<{ number: string; deadline: string }>(c, sql`
    select r.number, c.deadline::text from supplier_claims c join goods_receipts r on r.id = c.receipt_id where c.company_id = ${c.companyId} and c.status = 'open' and c.deadline < ${c.to}::date order by c.deadline`);
  return rowsOutcome(rows.map((r) => ({ ref: r.number, detail: `claim due ${r.deadline}` })));
});
const billsOnHold = defineCheck<CheckCtx>("billsOnHold", "warn", "cutoff", async (c) => {
  const rows = await q<{ number: string; reason: string | null }>(c, sql`
    select number, hold_reason as reason from purchase_bills where company_id = ${c.companyId} and status = 'posted' and payment_hold and date <= ${c.to}::date order by date`);
  return rowsOutcome(rows.map((r) => ({ ref: r.number, detail: r.reason ?? "does not match" })));
});
const negativeStockAtCutoff = defineCheck<CheckCtx>("negativeStock", "warn", "books", async (c) => {
  const rows = await q<{ item: string; warehouse: string; qty: string }>(c, sql`
    select i.name as item, w.name as warehouse, sum(s.qty_in - s.qty_out)::text as qty from stock_ledger s join items i on i.id = s.item_id join warehouses w on w.id = s.warehouse_id
    where s.company_id = ${c.companyId} and s.date <= ${c.to}::date group by i.id, w.id having sum(s.qty_in - s.qty_out) < 0`);
  return rowsOutcome(rows.map((r) => ({ ref: r.item, detail: `${r.warehouse}: ${Number(r.qty)}` })));
});
// Q11: positive stock carried at a provisional cost (sold before bought, or opened without a rate) cannot stay
// nil-valued over the cut-off. It blocks the close until a real cost reaches the ledger or it is signed off.
const provisionalCostAtCutoff = defineCheck<CheckCtx>("provisionalCost", "warn", "books", async (c) => {
  const cov = await stockCostCoverage(c.tx, c.company, c.to);
  return rowsOutcome(cov.rows.filter((r) => r.provisional).map((r) => ({
    ref: r.name, detail: `${r.warehouse}: ${Number(r.qty)} @ provisional ${r.provisionalRate}`, amount: r.provisionalValue ?? undefined,
  })));
});
/** The integrity checks as one line of the month-end list: the ones that are errors and fail. */
const integrityAtCutoff = defineCheck<CheckCtx>("integrity", "error", "books", async (c) => {
  const results = await runIntegrity({ ...c, asOf: c.to });
  const broken = results.filter((r) => !r.ok && r.severity === "error");
  return rowsOutcome(broken.map((r) => ({ ref: r.key, detail: r.difference ?? String(r.count) })));
});
const depreciation = defineCheck<CheckCtx>("depreciation", "warn", "books", async (c) => {
  const [dep] = await q<{ n: number; due: number }>(c, sql`
    select (select count(*)::int from assets where company_id = ${c.companyId} and status = 'active') as n,
           (select count(*)::int from depreciation_runs where company_id = ${c.companyId} and status = 'posted' and to_date >= ${c.to}::date) as due`);
  return rowsOutcome(dep && dep.n > 0 && dep.due === 0 ? [{ ref: c.to.slice(0, 7), detail: "no depreciation run reaches this month end" }] : []);
});

/**
 * Tax deducted whose day for reaching the government has gone by with the money still in TDS payable. Interest
 * runs under section 201(1A) at 1.5% for every month or part of a month from the day it was due, so the month
 * cannot sensibly be closed without seeing it.
 *
 * A deposit counts the way Form 26Q counts it: by what a posted challan has been allocated to this deduction.
 * A deduction that only points at a challan (`challan_id`) without an allocation is the older evidence, and the
 * challan's own paid date is taken as the deposit; where that pointer leads nowhere the evidence-gap report
 * (`/tds/evidence-gaps`) is what asks for it to be repaired, so it is not called overdue twice here.
 */
const tdsDepositOverdue = defineCheck<CheckCtx>("tdsDepositOverdue", "error", "cutoff", async (c) => {
  const rows = await q<{ payee: string; section: string; date: string; tds: string; deposited: string; legacy_paid: string | null }>(c, sql`
    select a.name as payee, d.section, d.date::text as date, d.tds::text as tds,
           coalesce((select sum(al.amount) from tax_challan_allocations al
                     join tds_challans ch on ch.id = al.challan_id
                     where al.deduction_id = d.id and ch.status = 'posted'), 0)::text as deposited,
           lch.paid_on::text as legacy_paid
    from tds_deductions d
    join accounts a on a.id = d.deductee_id
    left join tds_challans lch on lch.id = d.challan_id and lch.status = 'posted'
    where d.company_id = ${c.companyId} and d.status = 'posted' and d.tds > 0 and d.date <= ${c.to}::date
    order by d.date, a.name`);
  const items: CheckItem[] = [];
  for (const r of rows) {
    if (r.legacy_paid) continue;
    const outstanding = dec(r.tds).minus(r.deposited);
    if (outstanding.lte(0)) continue;
    const due = tdsDepositDueDate(r.date);
    // The due date is the last day the deposit is still in time, so the month is only short of it after it.
    if (c.to <= due) continue;
    items.push({ ref: r.payee, detail: `${r.section} deducted ${r.date}, due ${due}: ${money(outstanding)} not deposited`, amount: money(outstanding) });
  }
  return rowsOutcome(items, items.length ? money(items.reduce((n, i) => n.plus(i.amount!), dec(0))) : null);
});

/** The month-end checklist, in the order it is shown. */
export const CLOSE_CHECKS: readonly Def[] = [
  draftPayroll, openClaims, unpostedInvoices, unmatchedBank, bankNotCovered, suspense, cashVariance, openShifts, goodsInTransit, receivedNotBilled, dispatchedNotBilled,
  latePurchaseOrders, supplierClaimsOverdue, billsOnHold, tdsDepositOverdue, negativeStockAtCutoff, provisionalCostAtCutoff, integrityAtCutoff, depreciation,
];

// ---- Supply chain: promises, picking, packing, freight, purchase matching -------------------------------------------

/** More stock promised to orders than there is to give. Reserving is locked per item now, so this finds what got in another way (an edit, an import, stock written off). */
const doublePromises = defineCheck<CheckCtx>("doublePromises", "error", "supply", async (c) => {
  const [reserved, summary] = await Promise.all([reservedByItem(c.tx, c.companyId), stockSummary(c.tx, c.company, c.asOf, undefined, true)]);
  const items: CheckItem[] = [];
  for (const r of summary.rows) {
    const held = reserved.get(r.itemId);
    if (!held || held.lte(0)) continue;
    const usable = dec(r.qty).minus(r.heldQty ?? "0");
    const usableNow = usable.gt(0) ? usable : dec(0);
    if (held.lte(usableNow)) continue;
    const orders = await q<{ number: string }>(c, sql`
      select distinct o.number from stock_reservations r join sales_order_lines l on l.id = r.order_line_id join sales_orders o on o.id = l.order_id
      where r.company_id = ${c.companyId} and r.item_id = ${r.itemId} and not r.released and o.status in ('open', 'partial') order by o.number limit 4`);
    items.push({ ref: r.name, detail: `promised ${held.toFixed(0)}, usable ${usableNow.toFixed(0)}: ${orders.map((o) => o.number).join(", ")}`, amount: held.minus(usableNow).toFixed(0) });
  }
  return rowsOutcome(items);
});

/**
 * Where the stock is has to add up: quality-hold pieces cannot exceed what is on hand, and every transfer on the road has left its source
 * for exactly the quantity it carries and not yet arrived.
 */
const reservationIdentity = defineCheck<CheckCtx>("reservationIdentity", "error", "supply", async (c) => {
  const summary = await stockSummary(c.tx, c.company, c.asOf, undefined, true);
  const items: CheckItem[] = [];
  for (const r of summary.rows) {
    if (dec(r.heldQty ?? "0").gt(0) && dec(r.qty).minus(r.heldQty ?? "0").lt(0)) {
      items.push({ ref: r.name, detail: `on hand ${dec(r.qty).toFixed(0)}, on quality hold ${dec(r.heldQty!).toFixed(0)}`, amount: dec(r.qty).minus(r.heldQty!).toFixed(0) });
    }
  }
  const road = await q<{ number: string; item: string; qty: string; moved: string }>(c, sql`
    select t.number, i.name as item, l.qty::text as qty,
      coalesce((select sum(m.qty_out - m.qty_in) from stock_ledger m where m.source_type = 'stock_transfer' and m.source_id = t.id and m.item_id = l.item_id), 0)::text as moved
    from stock_transfers t join stock_transfer_lines l on l.transfer_id = t.id join items i on i.id = l.item_id
    where t.company_id = ${c.companyId} and t.status = 'in_transit'`);
  for (const r of road) if (!dec(r.qty).eq(r.moved)) items.push({ ref: r.number, detail: `${r.item}: carries ${dec(r.qty).toFixed(0)}, left the source ${dec(r.moved).toFixed(0)}`, amount: dec(r.qty).minus(r.moved).toFixed(0) });
  return rowsOutcome(items);
});

/** A date given to a customer that rests on goods which will not arrive, or has passed with the line still unfilled. */
const staleAvailability = defineCheck<CheckCtx>("staleAvailability", "warn", "supply", async (c) => {
  const onOrder = await q<{ sales: string; po: string; why: string }>(c, sql`
    select distinct so.number as sales, o.number as po,
      case when o.status in ('cancelled', 'closed') then 'order ' || o.status
           when o.approval_status <> 'approved' then 'order not approved'
           else 'overdue, never confirmed' end as why
    from order_line_promises p
    join sales_order_lines sl on sl.id = p.order_line_id join sales_orders so on so.id = sl.order_id
    join purchase_order_lines pl on pl.id = p.po_line_id join purchase_orders o on o.id = pl.order_id
    where p.company_id = ${c.companyId} and p.source = 'po' and so.status in ('open', 'partial') and sl.qty > greatest(sl.delivered_qty, sl.invoiced_qty) and pl.qty > pl.received_qty
      and (o.status in ('cancelled', 'closed') or o.approval_status <> 'approved' or (o.confirmed_on is null and o.expected_on < ${c.asOf}::date))
    order by 1`);
  const passed = await q<{ sales: string; promised: string }>(c, sql`
    select so.number as sales, min(p.promised_on)::text as promised
    from order_line_promises p join sales_order_lines sl on sl.id = p.order_line_id join sales_orders so on so.id = sl.order_id
    where p.company_id = ${c.companyId} and so.status in ('open', 'partial') and sl.qty > greatest(sl.delivered_qty, sl.invoiced_qty) and p.promised_on < ${c.asOf}::date
    group by so.number order by 2`);
  return rowsOutcome([
    ...onOrder.map((r) => ({ ref: r.sales, detail: `promised from ${r.po}: ${r.why}` })),
    ...passed.map((r) => ({ ref: r.sales, detail: `promised ${r.promised}, still not filled` })),
  ]);
});

/** A finished pick list that came up short, or whose picked pieces were not all packed. */
const pickPackVariance = defineCheck<CheckCtx>("pickPackVariance", "warn", "supply", async (c) => {
  const rows = await q<{ number: string; item: string; to_pick: string; picked: string; packed: string; boxed: boolean; accepted_short: boolean }>(c, sql`
    select p.number, i.name as item, l.to_pick::text, l.picked::text,
      coalesce((select sum(a.qty) from pack_allocations a where a.pick_line_id = l.id), 0)::text as packed,
      exists (select 1 from packing_boxes b where b.pick_list_id = p.id) as boxed, p.accepted_short
    from pick_lists p join pick_list_lines l on l.list_id = p.id join items i on i.id = l.item_id
    where p.company_id = ${c.companyId} and p.status = 'done' order by p.completed_at desc nulls last`);
  const items: CheckItem[] = [];
  for (const r of rows) {
    if (dec(r.picked).lt(r.to_pick)) items.push({ ref: r.number, detail: `${r.item}: picked ${dec(r.picked).toFixed(0)} of ${dec(r.to_pick).toFixed(0)}${r.accepted_short ? " (accepted short)" : ""}`, amount: dec(r.to_pick).minus(r.picked).toFixed(0) });
    else if (r.boxed && !dec(r.packed).eq(r.picked)) items.push({ ref: r.number, detail: `${r.item}: picked ${dec(r.picked).toFixed(0)}, packed ${dec(r.packed).toFixed(0)}`, amount: dec(r.picked).minus(r.packed).toFixed(0) });
  }
  return rowsOutcome(items);
});

/** Freight charged, freight recorded on the LR and the transporter's bill disagree, or the cartons do not match the packages on the LR. */
const freightMismatch = defineCheck<CheckCtx>("freightMismatch", "warn", "supply", async (c) => {
  const rows = (await lrReconciliation(c.tx, {})).filter((r) => !r.ok);
  return rowsOutcome(rows.map((r) => ({ ref: `${r.transporter} ${r.lrNumber}`, detail: r.flags.join(", "), amount: r.difference })));
});

/** Goods shipped and not yet billed, counted line by line in pieces rather than by the status of the whole challan. */
const unbilledDispatchQty = defineCheck<CheckCtx>("unbilledDispatchQty", "warn", "supply", async (c) => {
  const rows = await q<{ number: string; date: string; item: string; remaining: string }>(c, sql`
    select n.number, n.date::text, i.name as item, (l.qty - l.invoiced_qty - l.returned_qty)::text as remaining
    from delivery_note_lines l join delivery_notes n on n.id = l.note_id join items i on i.id = l.item_id
    where n.company_id = ${c.companyId} and n.status = 'posted' and n.reason = 'supply' and n.date <= ${c.asOf}::date and l.qty - l.invoiced_qty - l.returned_qty > 0
    order by n.date`);
  return rowsOutcome(rows.map((r) => ({ ref: r.number, detail: `${r.item}: ${dec(r.remaining).toFixed(0)} sent, not billed (${r.date})`, amount: dec(r.remaining).toFixed(0) })));
});

/** More pieces billed on an order line than were ever sent. */
const billedNotDispatched = defineCheck<CheckCtx>("billedNotDispatched", "error", "supply", async (c) => {
  const rows = await q<{ number: string; item: string; invoiced: string; delivered: string }>(c, sql`
    select o.number, i.name as item, l.invoiced_qty::text as invoiced, l.delivered_qty::text as delivered
    from sales_order_lines l join sales_orders o on o.id = l.order_id join items i on i.id = l.item_id
    where o.company_id = ${c.companyId} and o.status <> 'cancelled' and l.invoiced_qty > l.delivered_qty order by o.date`);
  return rowsOutcome(rows.map((r) => ({ ref: r.number, detail: `${r.item}: billed ${dec(r.invoiced).toFixed(0)}, sent ${dec(r.delivered).toFixed(0)}`, amount: dec(r.invoiced).minus(r.delivered).toFixed(0) })));
});

/** Supplier bills that disagree with the order or the receipt and are still held for payment. */
const threeWayBreaks = defineCheck<CheckCtx>("threeWayBreaks", "warn", "supply", async (c) => {
  const rows = await q<{ number: string; supplier: string; total: string; reason: string | null }>(c, sql`
    select b.number, a.name as supplier, b.total::text, b.hold_reason as reason
    from purchase_bills b join accounts a on a.id = b.supplier_id
    where b.company_id = ${c.companyId} and b.status = 'posted' and b.match_status = 'exception' and b.payment_hold order by b.date`);
  return rowsOutcome(rows.map((r) => ({ ref: r.number, detail: `${r.supplier}: ${r.reason ?? "does not match the order or receipt"}`, amount: money(r.total) })));
});

/** A posted invoice or counter bill whose stock movement is not what its lines say. */
const stockPosting = defineCheck<CheckCtx>("stockPosting", "warn", "supply", async (c) => {
  const r = await stockPostingCheck(c.tx);
  return rowsOutcome(r.documents.map((d) => ({ ref: d.number, detail: `${d.kind}: lines ${d.expected}, moved ${d.moved}`, amount: dec(d.expected).minus(d.moved).toFixed(0) })));
});

/** The stock register's value against the Stock in hand accounts (a rupee of rounding is allowed). */
const stockVsLedger = defineCheck<CheckCtx>("stockVsLedger", "warn", "reconcile", async (c) => {
  const [stock, balances] = await Promise.all([stockSummary(c.tx, c.company, c.asOf), accountBalances(c.tx, c.companyId, null, c.asOf)]);
  const ledger = balances.filter((b) => b.groupKey === "stock_in_hand").reduce((s, b) => s.plus(b.closing), dec(0));
  // Under the register basis the ledger moves only at each closing-stock journal, so the check is on the opening bridge,
  // exactly as the reconciliation overview reads it.
  const policy = await stockReportingPolicy(c.tx, c.companyId, c.asOf, false);
  const row = policy.basis === "register" && policy.effectiveFrom
    ? registerStockRow(stock.totalValue, ledger, { effectiveFrom: policy.effectiveFrom, ...(await bridge(c.tx, c.companyId, policy.effectiveFrom)) })
    : compareFigures("stock", stock.totalValue, ledger);
  return compareOutcome(row.state === "ok" ? null : row.difference, row.state === "ok" ? [] : [{ ref: "Stock in hand", detail: `register ${row.left}, ledger ${row.right}`, amount: row.difference ?? undefined }]);
});

/** In a godown that has bins, what the bins hold of an item should equal what the stock register says is there. */
const binsMatchStock = defineCheck<CheckCtx>("binsMatchStock", "warn", "supply", async (c) => {
  const withBins = await q<{ warehouse_id: string; name: string }>(c, sql`
    select distinct w.id::text as warehouse_id, w.name from warehouse_bins b join warehouses w on w.id = b.warehouse_id where b.company_id = ${c.companyId} and not b.archived`);
  if (!withBins.length) return rowsOutcome([]);
  const held = await q<{ warehouse_id: string; item_id: string; name: string; qty: string }>(c, sql`
    select b.warehouse_id::text as warehouse_id, s.item_id::text as item_id, i.name, sum(s.qty)::text as qty
    from bin_stock s join warehouse_bins b on b.id = s.bin_id join items i on i.id = s.item_id where b.company_id = ${c.companyId} group by b.warehouse_id, s.item_id, i.name`);
  const stock = (await stockPositions(c.tx, c.company, c.asOf, {})).filter((p) => withBins.some((w) => w.warehouse_id === p.warehouseId));
  const names = new Map(withBins.map((w) => [w.warehouse_id, w.name]));
  const itemNames = new Map((await q<{ id: string; name: string }>(c, sql`select id::text, name from items where company_id = ${c.companyId}`)).map((i) => [i.id, i.name]));
  const key = (w: string, i: string) => `${w}|${i}`;
  const inBins = new Map(held.map((h) => [key(h.warehouse_id, h.item_id), h]));
  const items: CheckItem[] = [];
  const seen = new Set<string>();
  for (const p of stock) {
    const k = key(p.warehouseId, p.itemId);
    seen.add(k);
    const have = dec(inBins.get(k)?.qty ?? 0);
    const diff = have.minus(p.qty);
    if (!diff.isZero()) items.push({ ref: `${names.get(p.warehouseId) ?? ""}`, detail: `${itemNames.get(p.itemId) ?? p.itemId}: stock ${dec(p.qty).toFixed(0)}, bins ${have.toFixed(0)}`, amount: diff.toFixed(4) });
  }
  for (const h of held) {
    if (seen.has(key(h.warehouse_id, h.item_id))) continue;
    items.push({ ref: `${names.get(h.warehouse_id) ?? ""}`, detail: `${h.name}: stock 0, bins ${dec(h.qty).toFixed(0)}`, amount: dec(h.qty).toFixed(4) });
  }
  return rowsOutcome(items);
});

export const SUPPLY_CHECKS: readonly Def[] = [
  doublePromises, reservationIdentity, staleAvailability, pickPackVariance, binsMatchStock, freightMismatch, unbilledDispatchQty, billedNotDispatched, threeWayBreaks, stockPosting, stockVsLedger,
];

/** Everything, once each. The month-end copies of negativeStock and the embedded integrity line are left out; their own checks stand in. */
export const ALL_CHECKS: readonly Def[] = [
  ...INTEGRITY_CHECKS,
  ...CLOSE_CHECKS.filter((c) => c.key !== "negativeStock" && c.key !== "integrity"),
  ...SUPPLY_CHECKS,
  ...ANOMALY_CHECKS,
  ...RECON_CHECKS,
];

for (const set of [INTEGRITY_CHECKS, CLOSE_CHECKS, SUPPLY_CHECKS, ANOMALY_CHECKS, RECON_CHECKS, ALL_CHECKS]) assertUniqueKeys(set);

/** The month-end "integrity" line runs the integrity set; it is defined above and called only when the checklist runs. */
export const runIntegrity = (ctx: CheckCtx) => runChecks(INTEGRITY_CHECKS, ctx, { limit: 20 });
