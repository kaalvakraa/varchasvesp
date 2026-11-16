import { and, eq, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { dec, paymentHoldVerdict } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { HttpError, badRequest, forbidden } from "../lib/errors.js";
import { outstanding } from "./returns.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }
export interface HoldOverride { reason?: string | undefined; allowed: boolean }

/**
 * A bill on payment hold is not paid by a payment that was not made for it. This is the one place that rule lives, used by the bill-wise payment
 * and by the free-form payment voucher. A payment to a supplier with an open bill on hold needs every rupee set against named bills that are
 * not held; otherwise it is refused (409 `payment_on_hold`, naming the bills) unless the person has the approve right and gives a reason, which
 * is kept in the audit log.
 */
export async function assertPaymentNotHeld(
  tx: Tx, actor: Actor,
  p: { partyId: string; amount: string; date: string; allocations?: { billVoucherId: string; amount: string }[]; override?: HoldOverride | undefined; doc: string },
) {
  const heldRows = await tx.select({ voucherId: tables.purchaseBills.voucherId, number: tables.purchaseBills.number })
    .from(tables.purchaseBills)
    .where(and(eq(tables.purchaseBills.supplierId, p.partyId), eq(tables.purchaseBills.status, "posted"), eq(tables.purchaseBills.paymentHold, true)));
  const held = heldRows.filter((h): h is { voucherId: string; number: string } => !!h.voucherId);
  if (!held.length) return { overridden: false };
  const open = { bills: ((await outstanding(tx, undefined, "payable", p.date, p.partyId)).rows[0]?.openItems ?? []).filter((o) => o.voucherId) };
  const heldIds = new Set(held.map((h) => h.voucherId));
  const verdict = paymentHoldVerdict(p.amount, open.bills.map((b) => ({ voucherId: b.voucherId!, amount: b.amount, held: heldIds.has(b.voucherId!) })), p.allocations ?? []);
  if (!verdict.blocked) return { overridden: false };
  const numbers = held.filter((h) => verdict.heldBills.includes(h.voucherId)).map((h) => h.number).join(", ");
  if (!p.override) throw new HttpError(409, "payment_on_hold", `Held bills: ${numbers}`);
  if (!p.override.allowed) throw forbidden("hold_override_not_allowed");
  if ((p.override.reason ?? "").trim().length < 3) throw badRequest("override_reason_required");
  await audit(tx, {
    tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "payment_hold_override", entityId: p.partyId,
    after: { doc: p.doc, amount: p.amount, reason: p.override.reason!.trim(), bills: numbers, because: verdict.reason }, ip: actor.ip,
  });
  return { overridden: true };
}

/** The total a manual payment voucher pays each supplier: the debit lines on accounts under Sundry Creditors. */
export async function supplierDebits(tx: Tx, companyId: string, lines: { accountId: string; debit?: string | undefined }[]) {
  const ids = [...new Set(lines.filter((l) => l.debit && dec(l.debit).gt(0)).map((l) => l.accountId))];
  if (!ids.length) return [] as { partyId: string; amount: string }[];
  const rows = await tx.execute<{ id: string }>(sql`
    select a.id from accounts a join account_groups g on g.id = a.group_id left join account_groups p on p.id = g.parent_id
    where a.company_id = ${companyId} and a.id in (${sql.join(ids.map((i) => sql`${i}::uuid`), sql`, `)}) and (g.key = 'sundry_creditors' or p.key = 'sundry_creditors')`);
  const suppliers = new Set([...rows].map((r) => r.id));
  const sums = new Map<string, ReturnType<typeof dec>>();
  for (const l of lines) if (l.debit && suppliers.has(l.accountId)) sums.set(l.accountId, (sums.get(l.accountId) ?? dec(0)).plus(l.debit));
  return [...sums].map(([partyId, amount]) => ({ partyId, amount: amount.toFixed(2) }));
}
