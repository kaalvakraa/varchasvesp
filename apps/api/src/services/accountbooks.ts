import { sql } from "drizzle-orm";
import type { Tx } from "@varchasv/db";
import { dec, money } from "@varchasv/domain";
import { badRequest, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";

/** Group keys whose accounts are "cash" and "bank" for the books below (sub-groups included). */
const KEYS = { cash: ["cash_in_hand"], bank: ["bank_accounts", "bank_od"] } as const;
export type BookKind = keyof typeof KEYS;

const groupFilter = (keys: readonly string[]) => sql`(g.key in (${sql.join(keys.map((k) => sql`${k}`), sql`, `)}) or p.key in (${sql.join(keys.map((k) => sql`${k}`), sql`, `)}))`;

/** Posted, non-reversal entries only: a cancelled voucher and its reversal drop out together. */
const LIVE = sql`v.status = 'posted' and not e.is_reversal`;

/**
 * Cash book or bank book: for every cash (or bank) account, opening, receipts, payments and closing for
 * the period, and the same by day with a running balance.
 */
export async function cashBook(tx: Tx, kind: BookKind, from: string, to: string) {
  const company = await resolveCompany(tx);
  const accts = await tx.execute<{ id: string; name: string; opening: string }>(sql`
    select a.id, a.name, a.opening_balance as opening from accounts a
    join account_groups g on g.id = a.group_id left join account_groups p on p.id = g.parent_id
    where a.company_id = ${company.id} and ${groupFilter(KEYS[kind])} order by a.name`);
  if (!accts.length) return { kind, from, to, accounts: [], days: [], opening: "0.00", receipts: "0.00", payments: "0.00", closing: "0.00" };
  const ids = sql.join([...accts].map((a) => sql`${a.id}::uuid`), sql`, `);
  const rows = await tx.execute<{ account_id: string; date: string; debit: string; credit: string }>(sql`
    select e.account_id, e.date, e.debit, e.credit from gl_entries e join vouchers v on v.id = e.voucher_id
    where e.account_id in (${ids}) and ${LIVE} and e.date <= ${to}::date`);
  const byAcct = new Map([...accts].map((a) => [a.id, { id: a.id, name: a.name, opening: dec(a.opening), receipts: dec(0), payments: dec(0) }]));
  const daily = new Map<string, { receipts: ReturnType<typeof dec>; payments: ReturnType<typeof dec> }>();
  for (const r of rows) {
    const a = byAcct.get(r.account_id)!;
    const d = String(r.date);
    if (d < from) { a.opening = a.opening.plus(r.debit).minus(r.credit); continue; }
    a.receipts = a.receipts.plus(r.debit);
    a.payments = a.payments.plus(r.credit);
    const day = daily.get(d) ?? { receipts: dec(0), payments: dec(0) };
    day.receipts = day.receipts.plus(r.debit);
    day.payments = day.payments.plus(r.credit);
    daily.set(d, day);
  }
  const accounts = [...byAcct.values()].map((a) => ({ id: a.id, name: a.name, opening: money(a.opening), receipts: money(a.receipts), payments: money(a.payments), closing: money(a.opening.plus(a.receipts).minus(a.payments)) }));
  const opening = [...byAcct.values()].reduce((s, a) => s.plus(a.opening), dec(0));
  let run = opening;
  const days = [...daily.entries()].sort(([x], [y]) => (x < y ? -1 : 1)).map(([date, v]) => {
    run = run.plus(v.receipts).minus(v.payments);
    return { date, receipts: money(v.receipts), payments: money(v.payments), closing: money(run) };
  });
  const receipts = [...daily.values()].reduce((s, d) => s.plus(d.receipts), dec(0));
  const payments = [...daily.values()].reduce((s, d) => s.plus(d.payments), dec(0));
  return { kind, from, to, accounts, days, opening: money(opening), receipts: money(receipts), payments: money(payments), closing: money(run) };
}

/** Month by month debit, credit and closing for every account of one group (and its sub-groups). */
export async function groupMonthSummary(tx: Tx, groupId: string, from: string, to: string) {
  const company = await resolveCompany(tx);
  const [group] = await tx.execute<{ id: string; name: string }>(sql`select id, name from account_groups where id = ${groupId} and company_id = ${company.id}`);
  if (!group) throw notFound();
  const accts = await tx.execute<{ id: string; name: string; opening: string }>(sql`
    select a.id, a.name, a.opening_balance as opening from accounts a
    join account_groups g on g.id = a.group_id left join account_groups p on p.id = g.parent_id
    where a.company_id = ${company.id} and (g.id = ${groupId} or p.id = ${groupId}) order by a.name`);
  const months: string[] = [];
  for (let d = new Date(`${from.slice(0, 7)}-01T00:00:00Z`); d.toISOString().slice(0, 10) <= to; d.setUTCMonth(d.getUTCMonth() + 1)) months.push(d.toISOString().slice(0, 7));
  if (months.length > 36) throw badRequest("range_too_long");
  let opening = accts.reduce((s, a) => s.plus(a.opening), dec(0));
  const rows: Record<string, { debit: ReturnType<typeof dec>; credit: ReturnType<typeof dec> }> = {};
  if (accts.length) {
    const ids = sql.join([...accts].map((a) => sql`${a.id}::uuid`), sql`, `);
    const entries = await tx.execute<{ month: string; debit: string; credit: string }>(sql`
      select to_char(e.date, 'YYYY-MM') as month, sum(e.debit) as debit, sum(e.credit) as credit from gl_entries e join vouchers v on v.id = e.voucher_id
      where e.account_id in (${ids}) and ${LIVE} and e.date <= ${to}::date group by 1`);
    for (const e of entries) {
      if (e.month < from.slice(0, 7)) opening = opening.plus(e.debit).minus(e.credit);
      else rows[e.month] = { debit: dec(e.debit), credit: dec(e.credit) };
    }
  }
  let run = opening;
  const out = months.map((m) => {
    const r = rows[m] ?? { debit: dec(0), credit: dec(0) };
    run = run.plus(r.debit).minus(r.credit);
    return { month: m, debit: money(r.debit), credit: money(r.credit), closing: money(run) };
  });
  return { group: group.name, from, to, opening: money(opening), months: out, accounts: accts.length };
}

/** What was paid out of cash and bank on expense accounts in the period, by expense account. */
export async function cashBankExpense(tx: Tx, from: string, to: string) {
  const company = await resolveCompany(tx);
  const keys = [...KEYS.cash, ...KEYS.bank];
  const rows = await tx.execute<{ account_id: string; name: string; group_name: string; amount: string; vouchers: string }>(sql`
    select x.account_id, a.name, ag.name as group_name, sum(x.debit) as amount, count(distinct x.voucher_id) as vouchers
    from gl_entries x
    join vouchers v on v.id = x.voucher_id
    join accounts a on a.id = x.account_id
    join account_groups ag on ag.id = a.group_id
    where x.company_id = ${company.id} and ${sql`v.status = 'posted' and not x.is_reversal`} and x.date between ${from}::date and ${to}::date
      and ag.nature = 'expense' and x.debit > 0
      and exists (
        select 1 from gl_entries c join accounts ca on ca.id = c.account_id
        join account_groups cg on cg.id = ca.group_id left join account_groups cp on cp.id = cg.parent_id
        where c.voucher_id = x.voucher_id and not c.is_reversal and c.credit > 0
          and (cg.key in (${sql.join(keys.map((k) => sql`${k}`), sql`, `)}) or cp.key in (${sql.join(keys.map((k) => sql`${k}`), sql`, `)})))
    group by x.account_id, a.name, ag.name order by sum(x.debit) desc`);
  const list = [...rows].map((r) => ({ accountId: r.account_id, name: r.name, group: r.group_name, amount: money(r.amount), vouchers: Number(r.vouchers) }));
  return { from, to, rows: list, total: money(list.reduce((s, r) => s.plus(r.amount), dec(0))) };
}

/**
 * Ledger cash movement, with group classifications only where the voucher's
 * entries establish the counterpart. Compound ambiguities remain visible for
 * review; their ledger net still reconciles without inferred gross flows.
 */
export async function cashFlow(tx: Tx, from: string, to: string) {
  const company = await resolveCompany(tx);
  const keys = [...KEYS.cash, ...KEYS.bank];
  const inList = sql.join(keys.map((k) => sql`${k}`), sql`, `);
  const rows = await tx.execute<{ record_type: string; group_name: string; nature: string; money_in: string; money_out: string; voucher_id: string; number: string; date: string; cash_debit: string; cash_credit: string; review_reason: string | null; net: string }>(sql`
    with legs as (
      select e.voucher_id, v.number, v.date, ag.name as group_name, ag.nature, e.debit, e.credit,
        (coalesce(ag.key, '') in (${inList}) or coalesce(ap.key, '') in (${inList})) as cash,
        e.debit - e.credit as movement
      from gl_entries e join vouchers v on v.id = e.voucher_id
      join accounts a on a.id = e.account_id join account_groups ag on ag.id = a.group_id
      left join account_groups ap on ap.id = ag.parent_id
      where e.company_id = ${company.id} and v.status = 'posted' and not e.is_reversal
        and e.date between ${from}::date and ${to}::date
    ), cash_totals as (
      select voucher_id, max(number) as number, max(date) as date, sum(debit) as cash_debit, sum(credit) as cash_credit, sum(movement) as net
      from legs where cash group by voucher_id
    ), evidence as (
      select c.*,
        case when c.cash_debit > 0 and c.cash_credit > 0 then 'mixed_cash_directions'
          when count(distinct (l.group_name, l.nature)) filter (where (c.net > 0 and l.credit > 0) or (c.net < 0 and l.debit > 0)) > 1
            and bool_or((c.net > 0 and l.debit > 0) or (c.net < 0 and l.credit > 0)) then 'competing_noncash_legs'
          else null end as review_reason
      from cash_totals c join legs l on l.voucher_id = c.voucher_id
      where not l.cash and (l.debit > 0 or l.credit > 0)
      group by c.voucher_id, c.number, c.date, c.cash_debit, c.cash_credit, c.net
    ), counterparts as (
      select l.voucher_id, l.group_name, l.nature, c.net,
        greatest(case when c.net > 0 then -sum(l.movement) else sum(l.movement) end, 0) as weight
      from legs l join evidence c on c.voucher_id = l.voucher_id
      where not l.cash and c.net <> 0 and c.review_reason is null group by l.voucher_id, l.group_name, l.nature, c.net
    ), weighted as (
      select *, count(*) over (partition by voucher_id) as counterpart_count from counterparts where weight > 0
    )
    select 'group' as record_type, group_name, nature,
      coalesce(sum(case when net > 0 then case when counterpart_count = 1 then net else weight end else 0 end), 0) as money_in,
      coalesce(sum(case when net < 0 then case when counterpart_count = 1 then -net else weight end else 0 end), 0) as money_out,
      null::uuid as voucher_id, null::text as number, null::date as date, null::numeric as cash_debit, null::numeric as cash_credit,
      null::text as review_reason, null::numeric as net
    from weighted where weight > 0 group by group_name, nature
    union all
    select 'review', null, null, 0, 0, voucher_id, number, date, cash_debit, cash_credit, review_reason, net
    from evidence where review_reason is not null
    union all
    select 'ledger', null, null, 0, 0, null, null, null, null, null, null, coalesce(sum(net), 0) from cash_totals
    order by nature, group_name, date, number`);
  const list = [...rows].filter(r => r.record_type === 'group').map((r) => ({ group: r.group_name, nature: r.nature, moneyIn: money(r.money_in), moneyOut: money(r.money_out), net: money(dec(r.money_in).minus(r.money_out)) }));
  const reviewVouchers = [...rows].filter(r => r.record_type === 'review').map(r => ({id: r.voucher_id, number: r.number, date: String(r.date), cashDebit: money(r.cash_debit), cashCredit: money(r.cash_credit), net: money(r.net), reason: r.review_reason}));
  const sum = (k: "moneyIn" | "moneyOut") => money(list.reduce((s, r) => s.plus(r[k]), dec(0)));
  const classifiedNet = list.reduce((s, r) => s.plus(r.net), dec(0));
  const reviewNet = reviewVouchers.reduce((s, r) => s.plus(r.net), dec(0));
  const ledgerNet = [...rows].find(r => r.record_type === 'ledger')!.net;
  return { from, to, rows: list, moneyIn: sum("moneyIn"), moneyOut: sum("moneyOut"), net: money(ledgerNet),
    classifiedNet: money(classifiedNet), reviewNet: money(reviewNet), reviewCount: reviewVouchers.length, reviewVouchers,
    status: reviewVouchers.length ? "review_required" : "classified", basis: "ledger_cash_movement_with_classification_evidence" };
}

/** Purchases on which GST is paid by us (reverse charge): the register that feeds the GSTR-3B RCM section. */
export async function rcmRegister(tx: Tx, from: string, to: string) {
  const company = await resolveCompany(tx);
  const rows = await tx.execute<{ id: string; number: string; date: string; supplier: string; gstin: string | null; invoice_no: string; invoice_date: string; taxable: string; cgst: string; sgst: string; utgst: string; igst: string; cess: string; total: string }>(sql`
    select b.id, b.number, b.date, a.name as supplier, a.gstin, b.supplier_invoice_no as invoice_no, b.supplier_invoice_date as invoice_date,
           b.taxable, b.cgst, b.sgst, b.utgst, b.igst, b.cess, b.total
    from purchase_bills b join accounts a on a.id = b.supplier_id
    where b.company_id = ${company.id} and b.reverse_charge and b.status = 'posted' and b.date between ${from}::date and ${to}::date
    order by b.date, b.number`);
  const list = [...rows].map((r) => ({
    id: r.id, number: r.number, date: String(r.date), supplier: r.supplier, gstin: r.gstin, invoiceNo: r.invoice_no, invoiceDate: String(r.invoice_date),
    taxable: money(r.taxable), cgst: money(r.cgst), sgst: money(dec(r.sgst).plus(r.utgst)), igst: money(r.igst), cess: money(r.cess), total: money(r.total),
  }));
  const sum = (k: "taxable" | "cgst" | "sgst" | "igst" | "cess") => money(list.reduce((s, r) => s.plus(r[k]), dec(0)));
  return { from, to, rows: list, totals: { taxable: sum("taxable"), cgst: sum("cgst"), sgst: sum("sgst"), igst: sum("igst"), cess: sum("cess") } };
}

/** Which bills each bill-wise receipt or payment settled, newest first. */
export async function billAdjustments(tx: Tx, from: string, to: string) {
  const company = await resolveCompany(tx);
  const rows = await tx.execute<{ id: string; rv_number: string; rv_date: string; rv_type: string; bill_number: string; bill_date: string; party: string; amount: string }>(sql`
    select al.id, rv.number as rv_number, rv.date as rv_date, rv.type as rv_type, bv.number as bill_number, bv.date as bill_date,
           a.name as party, al.amount
    from bill_allocations al
    join vouchers rv on rv.id = al.voucher_id and rv.status = 'posted'
    join vouchers bv on bv.id = al.bill_voucher_id
    left join sales_invoices si on si.voucher_id = bv.id
    left join purchase_bills pb on pb.voucher_id = bv.id
    left join accounts a on a.id = coalesce(si.customer_id, pb.supplier_id)
    where al.company_id = ${company.id} and rv.date between ${from}::date and ${to}::date
    order by rv.date desc, rv.number desc, bv.date`);
  const list = [...rows].map((r) => ({ id: r.id, voucher: r.rv_number, date: String(r.rv_date), kind: r.rv_type, bill: r.bill_number, billDate: String(r.bill_date), party: r.party, amount: money(r.amount) }));
  return { from, to, rows: list, total: money(list.reduce((s, r) => s.plus(r.amount), dec(0))) };
}
