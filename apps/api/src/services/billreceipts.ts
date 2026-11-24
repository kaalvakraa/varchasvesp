import { eq, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { dec, money } from "@varchasv/domain";
import { badRequest, conflict } from "../lib/errors.js";
import { canonicalJson } from "../lib/evidence.js";
import { withMutationReceipt } from "../lib/mutation-receipt.js";
import { resolveCompany, postVoucher } from "./accounting.js";
import { autoEmit } from "./comms.js";
import { outstanding } from "./returns.js";
import { assertPaymentNotHeld, type HoldOverride } from "./paymenthold.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

export interface BillReceiptInput {
  kind: "receivable" | "payable";
  partyId: string;
  /** The cash or bank account the money moved through. */
  accountId: string;
  date: string;
  amount: string;
  allocations: { billVoucherId: string; amount: string }[];
  narration?: string | undefined;
  reference?: string | undefined;
  clientId?: string | undefined;
  /** Lets a payment go to a supplier whose bill is on hold: the person must hold the approve right and give a reason. */
  overrideHold?: HoldOverride | undefined;
}

/** The party's open bills, as bill-wise settlement sees them (earlier allocations already taken off). */
export async function openBills(tx: Tx, kind: "receivable" | "payable", partyId: string, asOf: string) {
  const out = await outstanding(tx, undefined, kind, asOf, partyId);
  const row = out.rows[0];
  return { partyId, kind, advance: row?.advance ?? "0.00", bills: (row?.openItems ?? []).filter((o) => o.voucherId) };
}

/**
 * A receipt from a customer (or payment to a supplier) that names the bills it settles. The voucher is the
 * ordinary receipt or payment; the allocations are stored beside it. Any part of the amount not allocated
 * still settles the oldest bills first, exactly as before.
 */
export async function postBillReceipt(tx: Tx, actor: Actor, input: BillReceiptInput) {
  const company = await resolveCompany(tx);
  const allocations = input.allocations.map(a => ({billVoucherId: a.billVoucherId, amount: money(a.amount)}))
    .sort((a, b) => a.billVoucherId.localeCompare(b.billVoucherId));
  const payload = {...input, companyId: company.id, amount: money(input.amount), allocations,
    overrideHold: input.overrideHold ? {reason: input.overrideHold.reason} : undefined};
  return withMutationReceipt(tx, actor, "bill-receipt", input.clientId, payload, async () => {
    // Match postVoucher's lock order before reading mutable settlement balances.
    if (input.clientId) await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`${actor.tenantId}:voucher-client:${input.clientId}`}, 0))`);
    await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${`${company.id}:accounting-boundary`}, 0))`);
    const receipt = input.kind === "receivable";
    const voucherInput = {
      companyId: company.id, type: receipt ? "receipt" as const : "payment" as const, date: input.date,
      narration: input.narration, reference: input.reference, clientId: input.clientId,
      lines: receipt
        ? [{accountId: input.accountId, debit: money(input.amount)}, {accountId: input.partyId, credit: money(input.amount)}]
        : [{accountId: input.partyId, debit: money(input.amount)}, {accountId: input.accountId, credit: money(input.amount)}],
    };
    if (input.clientId) {
      const [prior] = await tx.select({id: tables.vouchers.id}).from(tables.vouchers).where(eq(tables.vouchers.clientId, input.clientId));
      if (prior) {
        // Older receipts predate mutation_receipts. Recover only when both the
        // original voucher facts and its persisted allocation evidence agree.
        const {voucher} = await postVoucher(tx, actor, voucherInput);
        const persisted = await tx.select({billVoucherId: tables.billAllocations.billVoucherId, amount: tables.billAllocations.amount})
          .from(tables.billAllocations).where(eq(tables.billAllocations.voucherId, voucher.id));
        const actual = persisted.map(a => ({...a, amount: money(a.amount)})).sort((a, b) => a.billVoucherId.localeCompare(b.billVoucherId));
        if (canonicalJson(actual) !== canonicalJson(allocations)) throw conflict("idempotency_conflict");
        const allocated = actual.reduce((n, a) => n.plus(a.amount), dec(0));
        return {voucher, allocated: money(allocated), onAccount: money(dec(input.amount).minus(allocated))};
      }
    }
    return postBillReceiptOnce(tx, actor, input, company, voucherInput);
  });
}

async function postBillReceiptOnce(tx: Tx, actor: Actor, input: BillReceiptInput, company: Awaited<ReturnType<typeof resolveCompany>>, voucherInput: Parameters<typeof postVoucher>[2]) {
  const total = dec(input.amount);
  if (!total.gt(0)) throw badRequest("amount_required");
  const allocated = input.allocations.reduce((s, a) => s.plus(a.amount), dec(0));
  if (allocated.gt(total)) throw badRequest("over_allocated");
  if (new Set(input.allocations.map((a) => a.billVoucherId)).size !== input.allocations.length) throw badRequest("bill_twice");

  const { bills } = await openBills(tx, input.kind, input.partyId, input.date);
  const open = new Map(bills.map((b) => [b.voucherId!, dec(b.amount)]));
  for (const a of input.allocations) {
    const left = open.get(a.billVoucherId);
    if (!left) throw badRequest("bill_not_open");
    if (dec(a.amount).gt(left)) throw badRequest("over_bill");
  }

  if (input.kind === "payable") {
    await assertPaymentNotHeld(tx, actor, { partyId: input.partyId, amount: total.toFixed(2), date: input.date, allocations: input.allocations, override: input.overrideHold, doc: input.reference ?? "bill_payment" });
  }
  const money2 = money(total);
  const receipt = input.kind === "receivable";
  const { voucher, replayed } = await postVoucher(tx, actor, voucherInput);
  if (!replayed && input.allocations.length) {
    await tx.insert(tables.billAllocations).values(input.allocations.map((a) => ({
      tenantId: actor.tenantId, companyId: company.id, voucherId: voucher.id, billVoucherId: a.billVoucherId, amount: money(a.amount),
    })));
  }
  if (!replayed && receipt) {
    const [party] = await tx.select({ name: tables.accounts.name }).from(tables.accounts).where(eq(tables.accounts.id, input.partyId));
    await autoEmit(tx, actor, "payment_received", { event: "payment_received", accountId: input.partyId, params: { name: party?.name ?? "", shop: company.name, amount: money2, date: input.date }, dedupeKey: `receipt:${voucher.id}`, channels: ["whatsapp", "sms"] });
  }
  return { voucher, allocated: money(allocated), onAccount: money(total.minus(allocated)) };
}
