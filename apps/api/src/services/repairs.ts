import { and, desc, eq, inArray } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { businessDate, canMove, dec, money } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { ensureTemplateAccounts, postVoucher, resolveCompany } from "./accounting.js";
import { documentNumber } from "./inventory.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

const SERIES = { docType: "repair_job", name: "Repair jobs", pattern: "RP/{FY}/{SEQ:5}" };
export type Spare = { name: string; qty: string; cost: string };

/** The accounts a repair posts to: where money lands (cash unless a bank is named), the deposits held for customers, and the income. */
async function repairAccounts(tx: Tx, actor: Actor, companyId: string, paidInto?: string | undefined) {
  await ensureTemplateAccounts(tx, actor.tenantId, companyId, ["cash", "repair_deposits", "repair_income"]);
  const rows = await tx.select({ id: tables.accounts.id, key: tables.accounts.key }).from(tables.accounts)
    .where(and(eq(tables.accounts.companyId, companyId), inArray(tables.accounts.key, ["cash", "repair_deposits", "repair_income"])));
  const by = Object.fromEntries(rows.map((r) => [r.key!, r.id])) as Record<string, string>;
  if (paidInto) {
    const [a] = await tx.select({ id: tables.accounts.id }).from(tables.accounts).where(and(eq(tables.accounts.id, paidInto), eq(tables.accounts.companyId, companyId)));
    if (!a) throw badRequest("unknown_account");
  }
  return { money: paidInto ?? by.cash!, deposits: by.repair_deposits!, income: by.repair_income! };
}

export interface RepairInput {
  receivedOn: string; customerName: string; customerPhone?: string | undefined; itemDescription: string; complaint?: string | undefined; warranty?: boolean | undefined;
  deposit?: string | undefined; promisedOn?: string | undefined;
  /** Cash or bank account the deposit was taken into (cash when empty). */
  paidInto?: string | undefined;
}

/** Takes a repair in at the desk. */
export async function createRepair(tx: Tx, actor: Actor, input: RepairInput) {
  const company = await resolveCompany(tx);
  if (input.deposit && dec(input.deposit).isNegative()) throw badRequest("invalid_amount");
  const number = await documentNumber(tx, actor, company, input.receivedOn, SERIES);
  const [row] = await tx.insert(tables.repairJobs).values({
    tenantId: actor.tenantId, companyId: company.id, number, receivedOn: input.receivedOn, customerName: input.customerName, customerPhone: input.customerPhone ?? null,
    itemDescription: input.itemDescription, complaint: input.complaint ?? null, warranty: input.warranty ?? false, deposit: money(input.deposit ?? "0"), promisedOn: input.promisedOn ?? null, createdBy: actor.userId,
  }).returning();
  // A deposit is money held for the customer: Dr cash or bank, Cr Repair deposits (a liability until the job is delivered or cancelled).
  if (dec(input.deposit ?? 0).gt(0)) {
    const acc = await repairAccounts(tx, actor, company.id, input.paidInto);
    const { voucher } = await postVoucher(tx, actor, {
      companyId: company.id, type: "repair", documentNumber: `${number}/D`, date: input.receivedOn, narration: `Deposit for repair ${number} (${input.customerName})`,
      lines: [{ accountId: acc.money, debit: money(input.deposit!) }, { accountId: acc.deposits, credit: money(input.deposit!) }],
    });
    await tx.update(tables.repairJobs).set({ depositVoucherId: voucher.id }).where(eq(tables.repairJobs.id, row!.id));
  }
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "repair_job", entityId: row!.id, after: { number, customer: input.customerName }, ip: actor.ip });
  return row!;
}

export type RepairAction =
  | { action: "estimate"; estimate: string; diagnosis?: string | undefined }
  | { action: "approve" }
  | { action: "decline"; reason: string }
  | { action: "start"; diagnosis?: string | undefined }
  | { action: "ready"; finalCharge?: string | undefined; spares?: Spare[] | undefined }
  | { action: "deliver"; date: string; paidInto?: string | undefined }
  | { action: "cancel"; reason: string };

const TARGET: Record<RepairAction["action"], string> = { estimate: "estimated", approve: "approved", decline: "declined", start: "in_repair", ready: "ready", deliver: "delivered", cancel: "cancelled" };

/** Moves a repair along its written path (see the repairJob lifecycle); anything else is refused. */
export async function actOnRepair(tx: Tx, actor: Actor, id: string, input: RepairAction) {
  const [r] = await tx.select().from(tables.repairJobs).where(eq(tables.repairJobs.id, id)).for("update");
  if (!r) throw notFound();
  const to = TARGET[input.action];
  // A repair under warranty needs no estimate and goes straight to the bench; any other waits for an approved estimate.
  const allowed = canMove("repairJob", r.status, to) && !(input.action === "start" && r.status === "received" && !r.warranty);
  if (!allowed) throw conflict("repair_cannot_move");
  const set: Partial<typeof tables.repairJobs.$inferInsert> = { status: to };
  if (input.action === "estimate") {
    if (r.warranty) throw badRequest("warranty_needs_no_estimate");
    if (!dec(input.estimate).gte(0)) throw badRequest("invalid_amount");
    set.estimate = money(input.estimate);
    if (input.diagnosis !== undefined) set.diagnosis = input.diagnosis;
  }
  if (input.action === "start" && input.diagnosis !== undefined) set.diagnosis = input.diagnosis;
  if (input.action === "decline" || input.action === "cancel") set.reason = input.reason;
  if (input.action === "ready") {
    if (input.spares) {
      for (const s of input.spares) if (!dec(s.qty).gt(0) || dec(s.cost).isNegative()) throw badRequest("invalid_spare");
      set.spares = input.spares;
    }
    // Under warranty the customer pays nothing; otherwise the charge defaults to the approved estimate.
    set.finalCharge = r.warranty ? "0.00" : money(input.finalCharge ?? r.estimate ?? "0");
  }
  if (input.action === "deliver") {
    if (input.date < r.receivedOn) throw badRequest("delivered_before_received");
    set.deliveredOn = input.date;
  }
  const deposit = dec(r.deposit);
  // Delivery books the charge as income, uses the deposit against it and takes (or hands back) the difference.
  if (input.action === "deliver") {
    const charge = dec(r.finalCharge ?? 0);
    if (charge.gt(0) || deposit.gt(0)) {
      const acc = await repairAccounts(tx, actor, r.companyId, input.paidInto);
      const lines: { accountId: string; debit?: string; credit?: string }[] = [];
      if (deposit.gt(0)) lines.push({ accountId: acc.deposits, debit: money(deposit) });
      if (charge.gt(deposit)) lines.push({ accountId: acc.money, debit: money(charge.minus(deposit)) });
      if (charge.gt(0)) lines.push({ accountId: acc.income, credit: money(charge) });
      if (deposit.gt(charge)) lines.push({ accountId: acc.money, credit: money(deposit.minus(charge)) });
      const { voucher } = await postVoucher(tx, actor, { companyId: r.companyId, type: "repair", documentNumber: `${r.number}/S`, date: input.date, narration: `Repair ${r.number} delivered to ${r.customerName}`, lines });
      set.settleVoucherId = voucher.id;
    }
  }
  // A repair declined or cancelled gives the deposit back.
  if ((input.action === "decline" || input.action === "cancel") && deposit.gt(0)) {
    const acc = await repairAccounts(tx, actor, r.companyId);
    const { voucher } = await postVoucher(tx, actor, {
      companyId: r.companyId, type: "repair", documentNumber: `${r.number}/R`, date: businessDate() > r.receivedOn ? businessDate() : r.receivedOn, narration: `Deposit returned for repair ${r.number}`,
      lines: [{ accountId: acc.deposits, debit: money(deposit) }, { accountId: acc.money, credit: money(deposit) }],
    });
    set.settleVoucherId = voucher.id;
  }
  const [row] = await tx.update(tables.repairJobs).set(set).where(eq(tables.repairJobs.id, id)).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "repair_job", entityId: id, before: { status: r.status }, after: { status: to }, ip: actor.ip });
  return row!;
}

export async function listRepairs(tx: Tx, q: { status?: string | undefined; search?: string | undefined }) {
  const company = await resolveCompany(tx);
  const rows = await tx.select().from(tables.repairJobs).where(and(eq(tables.repairJobs.companyId, company.id), q.status ? eq(tables.repairJobs.status, q.status) : undefined))
    .orderBy(desc(tables.repairJobs.receivedOn), desc(tables.repairJobs.createdAt)).limit(300);
  const term = q.search?.trim().toLowerCase();
  return term ? rows.filter((r) => [r.number, r.customerName, r.customerPhone ?? "", r.itemDescription].some((x) => x.toLowerCase().includes(term))) : rows;
}

export async function getRepair(tx: Tx, id: string) {
  const [r] = await tx.select().from(tables.repairJobs).where(eq(tables.repairJobs.id, id));
  if (!r) throw notFound();
  return r;
}

/** Repairs not yet delivered, with how many days they have waited and whether the promised date has passed. */
export async function openRepairs(tx: Tx, today: string) {
  const company = await resolveCompany(tx);
  const rows = await tx.select().from(tables.repairJobs).where(eq(tables.repairJobs.companyId, company.id));
  return rows.filter((r) => !["delivered", "declined", "cancelled"].includes(r.status)).map((r) => ({
    id: r.id, number: r.number, customerName: r.customerName, status: r.status, receivedOn: r.receivedOn, promisedOn: r.promisedOn,
    waitingDays: Math.round((Date.parse(`${today}T00:00:00Z`) - Date.parse(`${r.receivedOn}T00:00:00Z`)) / 86_400_000), overdue: !!r.promisedOn && r.promisedOn < today,
  })).sort((a, b) => b.waitingDays - a.waitingDays);
}
