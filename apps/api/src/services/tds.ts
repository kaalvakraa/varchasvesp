import { and, asc, desc, eq, gte, inArray, lte, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { dec, fiscalYearFor, fiscalYearOf, money, tdsOn, tdsQuarter, tdsSection, type TdsResult } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { cancelVoucher, ensureTemplateAccounts, postVoucher, resolveCompany } from "./accounting.js";
import { payrollSettings } from "./hr.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

/** Customers and suppliers: the accounts a payment can be made to with tax held back. */
async function assertParty(tx: Tx, accountId: string) {
  const [a] = await tx.select().from(tables.accounts).where(eq(tables.accounts.id, accountId));
  if (!a) throw badRequest("unknown_account");
  if (a.archived) throw badRequest("account_archived");
  const [g] = await tx.execute<{ key: string | null; parent: string | null }>(sql`
    select g.key, (select p.key from account_groups p where p.id = g.parent_id) as parent from account_groups g where g.id = ${a.groupId}`);
  const party = ["sundry_debtors", "sundry_creditors"];
  if (!(party.includes(g?.key ?? "") || party.includes(g?.parent ?? ""))) throw badRequest("not_a_party");
  return a;
}

/** A PAN's fourth letter says who holds it: P is an individual, H a Hindu undivided family. */
const isIndividual = (pan: string | null) => !!pan && (pan[3] === "P" || pan[3] === "H");

/** What tax a payment would attract, given what the payee was already paid this year under the section. */
export async function previewDeduction(tx: Tx, input: { deducteeId: string; section: string; date: string; base: string; rate?: string | null | undefined }): Promise<TdsResult & { priorBase: string; section: string; individual: boolean }> {
  const sec = tdsSection(input.section);
  if (!sec) throw badRequest("unknown_section");
  if (!dec(input.base).gt(0)) throw badRequest("invalid_amount");
  const payee = await assertParty(tx, input.deducteeId);
  const fy = fiscalYearOf(input.date);
  const [prior] = await tx.select({ base: sql<string>`coalesce(sum(${tables.tdsDeductions.base}), 0)`, taxed: sql<string>`coalesce(sum(${tables.tdsDeductions.taxableBase}), 0)` }).from(tables.tdsDeductions)
    .where(and(eq(tables.tdsDeductions.deducteeId, payee.id), eq(tables.tdsDeductions.section, sec.code), eq(tables.tdsDeductions.status, "posted"), gte(tables.tdsDeductions.date, fy.start), lte(tables.tdsDeductions.date, fy.end)));
  const individual = isIndividual(payee.pan);
  const r = tdsOn(sec, { base: input.base, priorBase: prior!.base, priorTaxedBase: prior!.taxed, individual, hasPan: !!payee.pan, rateOverride: input.rate ?? null });
  return { ...r, priorBase: money(prior!.base), section: sec.code, individual };
}

/**
 * Holds tax back from a payment: Dr the payee (so less is owed to them), Cr TDS payable. The row stays on record even when no tax is due
 * yet, because it counts toward the payee's yearly limit.
 */
export async function recordDeduction(tx: Tx, actor: Actor, input: { deducteeId: string; section: string; date: string; base: string; rate?: string | null | undefined; note?: string | null | undefined }) {
  const company = await resolveCompany(tx);
  const p = await previewDeduction(tx, input);
  let voucherId: string | null = null;
  if (dec(p.tds).gt(0)) {
    await ensureTemplateAccounts(tx, actor.tenantId, company.id, ["tds_payable"]);
    const [payable] = await tx.select({ id: tables.accounts.id }).from(tables.accounts).where(and(eq(tables.accounts.companyId, company.id), eq(tables.accounts.key, "tds_payable")));
    const payee = await assertParty(tx, input.deducteeId);
    const { voucher } = await postVoucher(tx, actor, {
      companyId: company.id, type: "journal", date: input.date, reference: `TDS ${p.section}`,
      narration: `TDS ${p.section} at ${Number(p.rate)}% on ${payee.name}${input.note ? ` (${input.note})` : ""}`,
      lines: [{ accountId: input.deducteeId, debit: p.tds }, { accountId: payable!.id, credit: p.tds }],
    });
    voucherId = voucher.id;
  }
  const [row] = await tx.insert(tables.tdsDeductions).values({
    tenantId: actor.tenantId, companyId: company.id, deducteeId: input.deducteeId, section: p.section, date: input.date, base: money(input.base), taxableBase: p.taxableBase,
    rate: p.rate, tds: p.tds, noPan: p.noPan, voucherId, note: input.note ?? null, createdBy: actor.userId,
  }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "tds_deduction", entityId: row!.id, after: { section: p.section, base: row!.base, tds: row!.tds }, ip: actor.ip });
  return row!;
}

export async function cancelDeduction(tx: Tx, actor: Actor, id: string, reason: string) {
  const [d] = await tx.select().from(tables.tdsDeductions).where(eq(tables.tdsDeductions.id, id)).for("update");
  if (!d) throw notFound();
  if (d.status === "cancelled") throw conflict("already_cancelled");
  if (d.challanId) throw conflict("tds_deposited");
  if (d.voucherId) await cancelVoucher(tx, actor, d.voucherId, reason);
  await tx.update(tables.tdsDeductions).set({ status: "cancelled" }).where(eq(tables.tdsDeductions.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "cancel", entity: "tds_deduction", entityId: id, after: { reason }, ip: actor.ip });
}

export async function listDeductions(tx: Tx, filter: { fy?: string | undefined; quarter?: number | undefined } = {}) {
  const fy = filter.fy ? fiscalYearFor(Number(filter.fy.slice(0, 4))) : null;
  const rows = await tx.select({ d: tables.tdsDeductions, name: tables.accounts.name, pan: tables.accounts.pan }).from(tables.tdsDeductions)
    .innerJoin(tables.accounts, eq(tables.accounts.id, tables.tdsDeductions.deducteeId))
    .where(fy ? and(gte(tables.tdsDeductions.date, fy.start), lte(tables.tdsDeductions.date, fy.end)) : undefined)
    .orderBy(desc(tables.tdsDeductions.date), desc(tables.tdsDeductions.createdAt));
  return rows.filter((r) => !filter.quarter || tdsQuarter(r.d.date) === filter.quarter)
    .map((r) => ({ id: r.d.id, deducteeId: r.d.deducteeId, deductee: r.name, pan: r.pan, section: r.d.section, date: r.d.date, base: r.d.base, taxableBase: r.d.taxableBase, rate: r.d.rate, tds: r.d.tds, noPan: r.d.noPan, challanId: r.d.challanId, status: r.d.status, note: r.d.note }));
}

// ---- challans -------------------------------------------------------------------------------------------

/** Tax deposited: Dr TDS payable, Cr the bank. The deductions named are filed under this challan. */
export async function recordChallan(tx: Tx, actor: Actor, input: { paidOn: string; amount: string; accountId: string; bsrCode: string; challanSerial: string; deductionIds?: string[] | undefined }) {
  if (!dec(input.amount).gt(0)) throw badRequest("invalid_amount");
  if (!/^\d{7}$/.test(input.bsrCode) || !/^\d{1,8}$/.test(input.challanSerial)) throw badRequest("challan_details_required");
  const company = await resolveCompany(tx);
  await ensureTemplateAccounts(tx, actor.tenantId, company.id, ["tds_payable"]);
  const [payable] = await tx.select({ id: tables.accounts.id }).from(tables.accounts).where(and(eq(tables.accounts.companyId, company.id), eq(tables.accounts.key, "tds_payable")));
  const ids = input.deductionIds ?? [];
  if (ids.length) {
    const linked = await tx.select({ id: tables.tdsDeductions.id, challanId: tables.tdsDeductions.challanId, status: tables.tdsDeductions.status, companyId: tables.tdsDeductions.companyId })
      .from(tables.tdsDeductions).where(inArray(tables.tdsDeductions.id, ids));
    if (linked.length !== ids.length || linked.some((d) => d.companyId !== company.id || d.status !== "posted" || d.challanId)) throw badRequest("unknown_deduction");
  }
  const { voucher } = await postVoucher(tx, actor, {
    companyId: company.id, type: "payment", date: input.paidOn, reference: `TDS challan ${input.challanSerial}`,
    narration: `TDS deposited (BSR ${input.bsrCode}, challan ${input.challanSerial})`,
    lines: [{ accountId: payable!.id, debit: money(input.amount) }, { accountId: input.accountId, credit: money(input.amount) }],
  });
  const [row] = await tx.insert(tables.tdsChallans).values({
    tenantId: actor.tenantId, companyId: company.id, paidOn: input.paidOn, amount: money(input.amount), accountId: input.accountId, bsrCode: input.bsrCode, challanSerial: input.challanSerial,
    voucherId: voucher.id, createdBy: actor.userId,
  }).returning();
  if (ids.length) await tx.update(tables.tdsDeductions).set({ challanId: row!.id }).where(inArray(tables.tdsDeductions.id, ids));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "tds_challan", entityId: row!.id, after: { amount: row!.amount, bsr: input.bsrCode, deductions: ids.length }, ip: actor.ip });
  return row!;
}

export async function cancelChallan(tx: Tx, actor: Actor, id: string, reason: string) {
  const [c] = await tx.select().from(tables.tdsChallans).where(eq(tables.tdsChallans.id, id)).for("update");
  if (!c) throw notFound();
  if (c.status === "cancelled") throw conflict("already_cancelled");
  if (c.voucherId) await cancelVoucher(tx, actor, c.voucherId, reason);
  await tx.update(tables.tdsDeductions).set({ challanId: null }).where(eq(tables.tdsDeductions.challanId, id));
  await tx.update(tables.tdsChallans).set({ status: "cancelled" }).where(eq(tables.tdsChallans.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "cancel", entity: "tds_challan", entityId: id, after: { reason }, ip: actor.ip });
}

export async function listChallans(tx: Tx, fy?: string | undefined) {
  const range = fy ? fiscalYearFor(Number(fy.slice(0, 4))) : null;
  return tx.select().from(tables.tdsChallans).where(range ? and(gte(tables.tdsChallans.paidOn, range.start), lte(tables.tdsChallans.paidOn, range.end)) : undefined).orderBy(desc(tables.tdsChallans.paidOn));
}

// ---- Form 26Q ---------------------------------------------------------------------------------------------

/**
 * The quarterly return for tax deducted on payments other than salary: the challans and, under each, the payees and what was deducted.
 * Agent commission TDS (194H) from brokerage bills is included. Exported for the NSDL Return Preparation Utility, which makes the file for TIN-NSDL.
 */
export async function form26q(tx: Tx, fy: string, quarter: 1 | 2 | 3 | 4, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const settings = await payrollSettings(tx, company.id);
  const year = fiscalYearFor(Number(fy.slice(0, 4)));
  const startMonth = 4 + (quarter - 1) * 3;
  const month = (m: number) => ((m - 1) % 12) + 1;
  const first = `${month(startMonth) >= 4 ? year.startYear : year.startYear + 1}-${String(month(startMonth)).padStart(2, "0")}-01`;
  const lastMonth = month(startMonth + 2);
  const lastYear = lastMonth >= 4 ? year.startYear : year.startYear + 1;
  const last = new Date(Date.UTC(lastYear, lastMonth, 0)).toISOString().slice(0, 10);

  const own = await tx.select({ d: tables.tdsDeductions, name: tables.accounts.name, pan: tables.accounts.pan }).from(tables.tdsDeductions)
    .innerJoin(tables.accounts, eq(tables.accounts.id, tables.tdsDeductions.deducteeId))
    .where(and(eq(tables.tdsDeductions.companyId, company.id), eq(tables.tdsDeductions.status, "posted"), gte(tables.tdsDeductions.date, first), lte(tables.tdsDeductions.date, last)))
    .orderBy(asc(tables.tdsDeductions.date));
  const commission = await tx.select({ b: tables.brokerageBills, name: tables.accounts.name, pan: tables.accounts.pan }).from(tables.brokerageBills)
    .innerJoin(tables.accounts, eq(tables.accounts.id, tables.brokerageBills.agentId))
    .where(and(eq(tables.brokerageBills.companyId, company.id), eq(tables.brokerageBills.status, "posted"), gte(tables.brokerageBills.date, first), lte(tables.brokerageBills.date, last)));
  const challans = await tx.select().from(tables.tdsChallans).where(and(eq(tables.tdsChallans.companyId, company.id), eq(tables.tdsChallans.status, "posted"), gte(tables.tdsChallans.paidOn, first), lte(tables.tdsChallans.paidOn, last)))
    .orderBy(asc(tables.tdsChallans.paidOn));
  const challanOf = (id: string | null) => challans.find((c) => c.id === id) ?? null;

  const deductees = [
    ...own.map((r) => ({ source: "tds" as const, name: r.name, pan: r.pan, section: r.d.section, date: r.d.date, amountPaid: r.d.base, taxableBase: r.d.taxableBase, rate: r.d.rate, tds: r.d.tds,
      bsrCode: challanOf(r.d.challanId)?.bsrCode ?? null, challanSerial: challanOf(r.d.challanId)?.challanSerial ?? null, depositedOn: challanOf(r.d.challanId)?.paidOn ?? null })),
    ...commission.filter((r) => dec(r.b.tds).gt(0)).map((r) => ({ source: "commission" as const, name: r.name, pan: r.pan, section: "194H", date: r.b.date, amountPaid: r.b.amount, taxableBase: r.b.amount, rate: r.b.tdsRate, tds: r.b.tds,
      bsrCode: null, challanSerial: null, depositedOn: null })),
  ].filter((d) => dec(d.tds).gt(0));

  const warnings: { code: string; detail: string }[] = [];
  if (!settings.tan) warnings.push({ code: "tan_missing", detail: "" });
  for (const d of deductees) if (!d.pan) warnings.push({ code: "pan_missing", detail: d.name });
  const deducted = deductees.reduce((t, d) => t.plus(d.tds), dec(0));
  const deposited = challans.reduce((t, c) => t.plus(c.amount), dec(0));
  if (!deducted.eq(deposited)) warnings.push({ code: "deposit_mismatch", detail: `${money(deducted)} / ${money(deposited)}` });
  return {
    fy, quarter, from: first, to: last, tan: settings.tan, deductor: company.legalName ?? company.name, pan: company.pan,
    challans: challans.map((c) => ({ id: c.id, paidOn: c.paidOn, amount: c.amount, bsrCode: c.bsrCode, challanSerial: c.challanSerial })),
    deductees, totals: { deducted: money(deducted), deposited: money(deposited) }, warnings,
  };
}

const csvLine = (cells: (string | number | null | undefined)[]) => cells.map((c) => {
  const v = String(c ?? "");
  return /[",\n]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v;
}).join(",");

export function form26qCsv(r: Awaited<ReturnType<typeof form26q>>) {
  const rows = [
    csvLine(["Deductee PAN", "Deductee name", "Section", "Date of payment", "Amount paid", "Amount taxed", "Rate %", "TDS", "BSR code", "Challan serial", "Date of deposit"]),
    ...r.deductees.map((d) => csvLine([d.pan, d.name, d.section, d.date, d.amountPaid, d.taxableBase, d.rate, d.tds, d.bsrCode, d.challanSerial, d.depositedOn])),
  ].join("\n");
  const challans = [
    csvLine(["BSR code", "Challan serial", "Date of deposit", "Amount"]),
    ...r.challans.map((c) => csvLine([c.bsrCode, c.challanSerial, c.paidOn, c.amount])),
  ].join("\n");
  return { deductees: { filename: `26Q_${r.fy}_Q${r.quarter}_deductees.csv`, content: rows }, challans: { filename: `26Q_${r.fy}_Q${r.quarter}_challans.csv`, content: challans } };
}
