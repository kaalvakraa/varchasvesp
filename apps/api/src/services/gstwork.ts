import { and, asc, desc, eq, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { businessDate, dec, money } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { outstanding } from "./returns.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

const MM = (period: string) => `${period.slice(5, 7)}${period.slice(0, 4)}`; // YYYY-MM to MMYYYY
const pad = (n: number) => String(n).padStart(2, "0");
const addMonths = (period: string, n: number) => {
  const d = new Date(Date.UTC(Number(period.slice(0, 4)), Number(period.slice(5, 7)) - 1 + n, 1));
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}`;
};
const daysBetween = (a: string, b: string) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);

export async function gstWorkSettings(tx: Tx) {
  const company = await resolveCompany(tx);
  const [s] = await tx.select().from(tables.gstSettings).where(eq(tables.gstSettings.companyId, company.id));
  return { qrmp: s?.qrmp ?? false, einvoiceEnabled: s?.einvoiceEnabled ?? false };
}

export async function setQrmp(tx: Tx, actor: Actor, qrmp: boolean) {
  const company = await resolveCompany(tx);
  await tx.insert(tables.gstSettings).values({ companyId: company.id, tenantId: actor.tenantId, qrmp }).onConflictDoUpdate({ target: tables.gstSettings.companyId, set: { qrmp } });
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "gst_settings", entityId: company.id, after: { qrmp }, ip: actor.ip });
}

// ---- filing calendar ------------------------------------------------------------------------------------

export interface CalendarItem { returnType: string; period: string; label: string; dueOn: string; status: "filed" | "uploaded" | "overdue" | "due" | "upcoming"; arn: string | null; daysLeft: number }

/**
 * The returns coming due, month by month, with where each one stands. GSTR-1 is due on the 11th (or the 13th after a quarter under the quarterly
 * scheme), GSTR-3B on the 20th (the 22nd under it) and the annual return on 31 December. Nothing shows as filed without an acknowledgement
 * number from a filing that went through.
 */
export async function filingCalendar(tx: Tx, today = businessDate(), months = 6) {
  const company = await resolveCompany(tx);
  const { qrmp } = await gstWorkSettings(tx);
  const filings = await tx.select().from(tables.gstFilings).where(eq(tables.gstFilings.companyId, company.id));
  const items: CalendarItem[] = [];
  const stateOf = (type: string, period: string, dueOn: string): Pick<CalendarItem, "status" | "arn" | "daysLeft"> => {
    const f = filings.find((x) => x.returnType === type && x.period === MM(period));
    const daysLeft = daysBetween(today, dueOn);
    if (f?.status === "filed" && f.arn) return { status: "filed", arn: f.arn, daysLeft };
    if (f?.status === "uploaded") return { status: daysLeft < 0 ? "overdue" : "uploaded", arn: null, daysLeft };
    return { status: daysLeft < 0 ? "overdue" : daysLeft <= 7 ? "due" : "upcoming", arn: null, daysLeft };
  };
  const thisMonth = today.slice(0, 7);
  // Returns for the months from three back (still open if unfiled) to the coming ones.
  for (let k = -3; k < months; k++) {
    const period = addMonths(thisMonth, k - 1); // return period; the due date falls in the next month
    const next = addMonths(period, 1);
    const quarterEnd = [3, 6, 9, 12].includes(Number(period.slice(5, 7)));
    if (!qrmp || quarterEnd) {
      const due = `${next}-${qrmp ? "13" : "11"}`;
      items.push({ returnType: "GSTR1", period, label: qrmp ? "GSTR-1 (quarter)" : "GSTR-1", dueOn: due, ...stateOf("GSTR1", period, due) });
    }
    const due3b = `${next}-${qrmp ? "22" : "20"}`;
    items.push({ returnType: "GSTR3B", period, label: "GSTR-3B", dueOn: due3b, ...stateOf("GSTR3B", period, due3b) });
  }
  // The annual return for the last finished financial year.
  const fyEnd = Number(today.slice(5, 7)) >= 4 ? Number(today.slice(0, 4)) : Number(today.slice(0, 4)) - 1;
  const annualDue = `${fyEnd}-12-31`;
  items.push({ returnType: "GSTR9", period: `${fyEnd - 1}-03`, label: `GSTR-9 (${fyEnd - 1}-${String(fyEnd).slice(2)})`, dueOn: annualDue, ...stateOf("GSTR9", `${fyEnd - 1}-03`, annualDue) });
  items.sort((a, b) => a.dueOn.localeCompare(b.dueOn) || a.label.localeCompare(b.label));
  return { today, qrmp, items, overdue: items.filter((i) => i.status === "overdue").length };
}

// ---- GSTR-2B ----------------------------------------------------------------------------------------------

const norm = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^0+/, "");
const toIso = (d: string) => (/^\d{2}-\d{2}-\d{4}$/.test(d) ? `${d.slice(6)}-${d.slice(3, 5)}-${d.slice(0, 2)}` : d);
const num = (v: unknown) => (v === undefined || v === null || v === "" ? "0" : String(v));

interface RawDoc { inum?: string; ntnum?: string; dt?: string; txval?: unknown; igst?: unknown; cgst?: unknown; sgst?: unknown; cess?: unknown; itcavl?: string; rsn?: string }
interface Parsed { ctin: string; name: string | null; kind: "invoice" | "note"; docNo: string; docDate: string; taxable: string; igst: string; cgst: string; sgst: string; cess: string; itc: boolean; reason: string | null }

/** Reads a GSTR-2B JSON as downloaded from the portal: the B2B invoices and the credit and debit notes, with whether the credit is available. */
export function parse2B(json: unknown): { period: string | null; gstin: string | null; docs: Parsed[] } {
  const root = (json as { data?: Record<string, unknown> })?.data ?? (json as Record<string, unknown>);
  if (!root || typeof root !== "object") throw badRequest("not_a_gstr2b");
  const doc = (root.docdata as Record<string, unknown> | undefined) ?? root;
  const docs: Parsed[] = [];
  const read = (list: unknown, kind: Parsed["kind"], key: "inv" | "nt") => {
    for (const sup of (Array.isArray(list) ? list : []) as { ctin?: string; trdnm?: string; inv?: RawDoc[]; nt?: RawDoc[] }[]) {
      if (!sup.ctin) continue;
      for (const d of (sup[key] ?? []) as RawDoc[]) {
        const no = d.inum ?? d.ntnum;
        if (!no || !d.dt) continue;
        docs.push({ ctin: sup.ctin.toUpperCase(), name: sup.trdnm ?? null, kind, docNo: no, docDate: toIso(d.dt), taxable: num(d.txval), igst: num(d.igst), cgst: num(d.cgst), sgst: num(d.sgst), cess: num(d.cess), itc: (d.itcavl ?? "Y") !== "N", reason: d.rsn ?? null });
      }
    }
  };
  read(doc.b2b, "invoice", "inv");
  read(doc.cdnr, "note", "nt");
  const rtnprd = (root.rtnprd as string | undefined) ?? null;
  return { period: rtnprd && /^\d{6}$/.test(rtnprd) ? rtnprd : null, gstin: (root.gstin as string | undefined) ?? null, docs };
}

const TOL = dec("1");

/** Loads a statement for a return period (replacing an earlier load), then matches every row to a purchase bill by supplier GSTIN and invoice number. */
export async function import2B(tx: Tx, actor: Actor, json: unknown, periodOverride?: string | undefined) {
  const company = await resolveCompany(tx);
  const parsed = parse2B(json);
  const period = periodOverride ?? parsed.period;
  if (!period || !/^\d{6}$/.test(period)) throw badRequest("period_required");
  if (!parsed.docs.length) throw badRequest("empty_statement");
  await tx.delete(tables.gstr2bImports).where(and(eq(tables.gstr2bImports.companyId, company.id), eq(tables.gstr2bImports.period, period)));
  const [imp] = await tx.insert(tables.gstr2bImports).values({ tenantId: actor.tenantId, companyId: company.id, period, gstin: parsed.gstin, rows: parsed.docs.length, importedBy: actor.userId }).returning();
  await tx.insert(tables.gstr2bRows).values(parsed.docs.map((d) => ({
    tenantId: actor.tenantId, importId: imp!.id, ctin: d.ctin, supplierName: d.name, kind: d.kind, docNo: d.docNo.slice(0, 40), docDate: d.docDate, taxable: money(d.taxable), igst: money(d.igst), cgst: money(d.cgst),
    sgst: money(d.sgst), cess: money(d.cess), itcAvailable: d.itc, reason: d.reason?.slice(0, 120) ?? null,
  })));
  const summary = await rematch(tx, imp!.id);
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "gstr2b_import", entityId: imp!.id, after: { period, rows: parsed.docs.length, ...summary }, ip: actor.ip });
  return { importId: imp!.id, period, ...summary };
}

/** Matches each statement row to a bill: same supplier GSTIN and the same invoice number once punctuation and leading zeros are ignored. */
async function rematch(tx: Tx, importId: string) {
  const company = await resolveCompany(tx);
  const rows = await tx.select().from(tables.gstr2bRows).where(eq(tables.gstr2bRows.importId, importId));
  const bills = await tx.select({ b: tables.purchaseBills, gstin: tables.accounts.gstin }).from(tables.purchaseBills)
    .innerJoin(tables.accounts, eq(tables.accounts.id, tables.purchaseBills.supplierId)).where(and(eq(tables.purchaseBills.companyId, company.id), eq(tables.purchaseBills.status, "posted")));
  const byKey = new Map(bills.filter((x) => x.gstin).map((x) => [`${x.gstin}|${norm(x.b.supplierInvoiceNo)}`, x.b]));
  let matched = 0; let diffs = 0; let unmatched = 0;
  for (const r of rows) {
    const bill = byKey.get(`${r.ctin}|${norm(r.docNo)}`);
    if (!bill) {
      await tx.update(tables.gstr2bRows).set({ billId: null, match: "unmatched", diff: null }).where(eq(tables.gstr2bRows.id, r.id));
      unmatched += 1;
      continue;
    }
    const d: Record<string, string> = {};
    for (const f of ["taxable", "igst", "cgst", "sgst", "cess"] as const) {
      const delta = dec(r[f]).minus(bill[f]);
      if (delta.abs().gt(TOL)) d[f] = money(delta);
    }
    const ok = Object.keys(d).length === 0;
    await tx.update(tables.gstr2bRows).set({ billId: bill.id, match: ok ? "matched" : "amount_diff", diff: ok ? null : d }).where(eq(tables.gstr2bRows.id, r.id));
    if (ok) matched += 1; else diffs += 1;
  }
  return { matched, amountDiff: diffs, unmatched };
}

export async function list2BImports(tx: Tx) {
  const company = await resolveCompany(tx);
  return tx.select().from(tables.gstr2bImports).where(eq(tables.gstr2bImports.companyId, company.id)).orderBy(desc(tables.gstr2bImports.importedAt));
}

/**
 * The reconciliation for a period: statement rows against the books (matched, different amounts, in the statement but not booked), the bills
 * booked for the month that the statement does not show (credit at risk), and the credit the statement itself marks as not available.
 */
export async function reconcile2B(tx: Tx, period: string) {
  const company = await resolveCompany(tx);
  const [imp] = await tx.select().from(tables.gstr2bImports).where(and(eq(tables.gstr2bImports.companyId, company.id), eq(tables.gstr2bImports.period, period)));
  if (!imp) throw notFound("no_statement");
  const rows = await tx.select().from(tables.gstr2bRows).where(eq(tables.gstr2bRows.importId, imp.id)).orderBy(asc(tables.gstr2bRows.ctin), asc(tables.gstr2bRows.docDate));
  const taxOf = (r: { igst: string; cgst: string; sgst: string; cess: string }) => dec(r.igst).plus(r.cgst).plus(r.sgst).plus(r.cess);
  const seen = new Set(rows.map((r) => r.billId).filter(Boolean));
  const start = `${period.slice(2)}-${period.slice(0, 2)}-01`;
  const end = new Date(Date.UTC(Number(period.slice(2)), Number(period.slice(0, 2)), 0)).toISOString().slice(0, 10);
  const booked = await tx.select({ b: tables.purchaseBills, name: tables.accounts.name, gstin: tables.accounts.gstin }).from(tables.purchaseBills)
    .innerJoin(tables.accounts, eq(tables.accounts.id, tables.purchaseBills.supplierId))
    .where(and(eq(tables.purchaseBills.companyId, company.id), eq(tables.purchaseBills.status, "posted"), sql`${tables.purchaseBills.date} between ${start}::date and ${end}::date`));
  const missing = booked.filter((x) => x.gstin && !seen.has(x.b.id) && !x.b.reverseCharge && taxOf(x.b).gt(0));
  const row = (r: (typeof rows)[number]) => ({ id: r.id, ctin: r.ctin, supplier: r.supplierName, kind: r.kind, docNo: r.docNo, docDate: r.docDate, taxable: r.taxable, tax: money(taxOf(r)), itcAvailable: r.itcAvailable, reason: r.reason, match: r.match, diff: r.diff, decision: r.decision, decisionNote: r.decisionNote });
  const claimable = rows.filter((r) => r.itcAvailable && r.match === "matched").reduce((t, r) => t.plus(taxOf(r)), dec(0));
  return {
    period, importedAt: imp.importedAt.toISOString(),
    totals: {
      statementRows: rows.length, matched: rows.filter((r) => r.match === "matched").length, amountDiff: rows.filter((r) => r.match === "amount_diff").length,
      notBooked: rows.filter((r) => r.match === "unmatched").length, notInStatement: missing.length,
      creditClaimable: money(claimable), creditNotAvailable: money(rows.filter((r) => !r.itcAvailable).reduce((t, r) => t.plus(taxOf(r)), dec(0))),
      creditAtRisk: money(missing.reduce((t, x) => t.plus(taxOf(x.b)), dec(0))),
    },
    exceptions: rows.filter((r) => r.match !== "matched").map(row),
    ineligible: rows.filter((r) => !r.itcAvailable).map(row),
    notInStatement: missing.map((x) => ({ billId: x.b.id, number: x.b.number, supplier: x.name, gstin: x.gstin, invoiceNo: x.b.supplierInvoiceNo, date: x.b.date, tax: money(taxOf(x.b)) })),
  };
}

/** Records what was decided about a statement row that does not match: accepted as it is, or queried with the supplier. */
export async function decide2B(tx: Tx, actor: Actor, rowId: string, decision: "accepted" | "queried", note: string) {
  if (!note.trim()) throw badRequest("note_required");
  const [r] = await tx.update(tables.gstr2bRows).set({ decision, decisionNote: note.trim(), decidedBy: actor.userId }).where(eq(tables.gstr2bRows.id, rowId)).returning();
  if (!r) throw notFound();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "gstr2b_row", entityId: rowId, after: { decision, doc: r.docNo, note: note.trim() }, ip: actor.ip });
}

// ---- e-invoice reporting window and Rule 37 -------------------------------------------------------------

/**
 * Invoices that should have an e-invoice but do not yet. A business with turnover over Rs 10 crore must report within 30 days of the invoice
 * date, after which the invoice cannot be reported at all, so the list is sorted by days left.
 */
export async function einvoiceAlerts(tx: Tx, today = businessDate()) {
  const company = await resolveCompany(tx);
  const { einvoiceEnabled } = await gstWorkSettings(tx);
  if (!einvoiceEnabled) return { enabled: false, items: [] as { number: string; date: string; customer: string; status: string; daysLeft: number; total: string }[], expired: 0 };
  const rows = await tx.select({ si: tables.salesInvoices, customer: tables.accounts.name }).from(tables.salesInvoices).innerJoin(tables.accounts, eq(tables.accounts.id, tables.salesInvoices.customerId))
    .where(and(eq(tables.salesInvoices.companyId, company.id), eq(tables.salesInvoices.status, "posted"), sql`${tables.salesInvoices.einvoiceStatus} in ('pending', 'failed')`)).orderBy(asc(tables.salesInvoices.date));
  const items = rows.map((r) => ({ number: r.si.number, date: r.si.date, customer: r.customer, status: r.si.einvoiceStatus, daysLeft: 30 - daysBetween(r.si.date, today), total: r.si.total }));
  return { enabled: true, items, expired: items.filter((i) => i.daysLeft < 0).length };
}

/**
 * Rule 37: credit taken on a purchase must be paid back with interest if the supplier is not paid within 180 days of the invoice date.
 * Lists bills still unpaid past 120 days (a warning) and past 180 days (reversal due), with the tax on the unpaid part.
 */
export async function rule37(tx: Tx, asOf = businessDate()) {
  const company = await resolveCompany(tx);
  const open = await outstanding(tx, company.id, "payable", asOf);
  const bills = await tx.select({ b: tables.purchaseBills, name: tables.accounts.name }).from(tables.purchaseBills).innerJoin(tables.accounts, eq(tables.accounts.id, tables.purchaseBills.supplierId))
    .where(and(eq(tables.purchaseBills.companyId, company.id), eq(tables.purchaseBills.status, "posted")));
  const byNumber = new Map(bills.map((x) => [x.b.number, x]));
  const out: { number: string; supplier: string; invoiceDate: string; ageDays: number; unpaid: string; creditAtStake: string; state: "reverse" | "warning" }[] = [];
  for (const party of open.rows) {
    for (const o of party.openItems) {
      const bill = byNumber.get(o.number);
      if (!bill || bill.b.reverseCharge) continue;
      const tax = dec(bill.b.igst).plus(bill.b.cgst).plus(bill.b.sgst).plus(bill.b.utgst).plus(bill.b.cess);
      if (!tax.gt(0) || !dec(bill.b.total).gt(0)) continue;
      const age = daysBetween(bill.b.supplierInvoiceDate, asOf);
      if (age <= 120) continue;
      out.push({ number: bill.b.number, supplier: bill.name, invoiceDate: bill.b.supplierInvoiceDate, ageDays: age, unpaid: money(o.amount), creditAtStake: money(tax.times(o.amount).div(bill.b.total)), state: age > 180 ? "reverse" : "warning" });
    }
  }
  out.sort((a, b) => b.ageDays - a.ageDays);
  return { asOf, items: out, reverseTotal: money(out.filter((x) => x.state === "reverse").reduce((t, x) => t.plus(x.creditAtStake), dec(0))) };
}
