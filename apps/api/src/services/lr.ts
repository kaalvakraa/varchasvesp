import { and, desc, eq, gte, ilike, lte, or, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { businessDate, dec, findState, freightGst, money, reconcileFreight } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { cancelVoucher, postVoucher, resolveCompany } from "./accounting.js";
import { resolvePostingAccountIds } from "./ledgerparameters.js";
import { suggestLrFreight } from "./ratecards.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

export const LR_STATUS = ["booked", "in_transit", "delivered"] as const;
export type LrStatus = (typeof LR_STATUS)[number];

export interface LrInput {
  date?: string | undefined; transporter?: string | undefined; lrNumber?: string | undefined;
  invoiceId?: string | null | undefined; customerId?: string | null | undefined; destination?: string | null | undefined;
  packages?: number | undefined; weightKg?: string | null | undefined; freight?: string | undefined; freightBy?: "paid" | "to_pay" | undefined;
  deliveryNoteId?: string | null | undefined; freightBilled?: string | undefined; freightBilledTo?: "customer" | "transporter" | undefined; transporterBill?: string | null | undefined;
  status?: LrStatus | undefined; deliveredOn?: string | null | undefined; note?: string | null | undefined;
  /** GST charged on the freight (a percentage), and the state the transporter supplies it from. */
  freightGstRate?: string | undefined; freightStateCode?: string | null | undefined;
}

/** Consignments sent through transporters, newest first, with the invoice and customer they belong to. */
export async function listLr(tx: Tx, q: { from?: string | undefined; to?: string | undefined; status?: string | undefined; search?: string | undefined }) {
  const company = await resolveCompany(tx);
  const l = tables.lrEntries;
  const like = q.search ? `%${q.search.trim()}%` : null;
  return tx.select({
    id: l.id, date: l.date, transporter: l.transporter, lrNumber: l.lrNumber, destination: l.destination, packages: l.packages, weightKg: l.weightKg,
    freight: l.freight, freightGstRate: l.freightGstRate, freightStateCode: l.freightStateCode, freightTax: l.freightTax, rateCardId: l.rateCardId, freightBy: l.freightBy, voucherId: l.voucherId, deliveryNoteId: l.deliveryNoteId, freightBilled: l.freightBilled, freightBilledTo: l.freightBilledTo, transporterBill: l.transporterBill, status: l.status, deliveredOn: l.deliveredOn, note: l.note, invoiceId: l.invoiceId, customerId: l.customerId,
    invoiceNumber: tables.salesInvoices.number, customer: tables.accounts.name,
    daysOut: sql<number | null>`case when ${l.status} = 'delivered' then null else (${businessDate()}::date - ${l.date})::int end`,
  }).from(l)
    .leftJoin(tables.salesInvoices, eq(tables.salesInvoices.id, l.invoiceId))
    .leftJoin(tables.accounts, eq(tables.accounts.id, l.customerId))
    .where(and(
      eq(l.companyId, company.id),
      q.from ? gte(l.date, q.from) : undefined, q.to ? lte(l.date, q.to) : undefined,
      q.status ? eq(l.status, q.status) : undefined,
      like ? or(ilike(l.lrNumber, like), ilike(l.transporter, like), ilike(tables.accounts.name, like), ilike(tables.salesInvoices.number, like)) : undefined,
    ))
    .orderBy(desc(l.date), desc(l.createdAt)).limit(500);
}

export async function saveLr(tx: Tx, actor: Actor, input: LrInput, id?: string) {
  const company = await resolveCompany(tx);
  const l = tables.lrEntries;
  let customerId = input.customerId;
  if (input.invoiceId) {
    const [inv] = await tx.select({ customerId: tables.salesInvoices.customerId, status: tables.salesInvoices.status }).from(tables.salesInvoices)
      .where(and(eq(tables.salesInvoices.id, input.invoiceId), eq(tables.salesInvoices.companyId, company.id)));
    if (!inv) throw badRequest("unknown_invoice");
    if (inv.status === "cancelled") throw conflict("invoice_cancelled");
    customerId ??= inv.customerId;
  }
  if (input.deliveryNoteId) {
    const [note] = await tx.select({ customerId: tables.deliveryNotes.customerId, status: tables.deliveryNotes.status }).from(tables.deliveryNotes)
      .where(and(eq(tables.deliveryNotes.id, input.deliveryNoteId), eq(tables.deliveryNotes.companyId, company.id)));
    if (!note) throw badRequest("unknown_delivery_note");
    if (note.status === "cancelled") throw conflict("note_cancelled");
    customerId ??= note.customerId;
  }
  for (const [k, v] of [["freightBilled", input.freightBilled], ["transporterBill", input.transporterBill], ["freight", input.freight]] as const) {
    if (v != null && v !== "" && !dec(v).gte(0)) throw badRequest(`${k}_invalid`);
  }
  if (input.freightGstRate !== undefined && (!dec(input.freightGstRate).gte(0) || dec(input.freightGstRate).gt(40))) throw badRequest("freight_gst_rate_invalid");
  if (customerId) {
    const [a] = await tx.select({ id: tables.accounts.id }).from(tables.accounts).where(and(eq(tables.accounts.id, customerId), eq(tables.accounts.companyId, company.id)));
    if (!a) throw badRequest("unknown_account");
  }
  if (input.deliveredOn && input.date && input.deliveredOn < input.date) throw badRequest("delivered_before_sent");
  if (id) {
    const [cur] = await tx.select({ voucherId: l.voucherId }).from(l).where(and(eq(l.id, id), eq(l.companyId, company.id)));
    // Freight that is in the ledger changes only by taking it out first, so the books and the LR never disagree.
    if (cur?.voucherId && (input.freight !== undefined || input.freightBy !== undefined || input.freightBilled !== undefined || input.freightBilledTo !== undefined || input.freightGstRate !== undefined || input.freightStateCode !== undefined || input.date !== undefined)) throw conflict("freight_posted");
  }
  // A new LR for a challan whose cartons have been weighed takes the weight from them.
  let weightKg = input.weightKg;
  if (!id && weightKg === undefined && input.deliveryNoteId) weightKg = await cartonWeight(tx, input.deliveryNoteId);
  // A new LR with no freight typed takes it from the transporter's rate card, when one fits. What is typed always wins.
  let freight = input.freight, freightGstRate = input.freightGstRate, rateCardId: string | undefined;
  if (!id && (freight === undefined || freight === "") && input.date && input.transporter) {
    const hit = await suggestLrFreight(tx, { transporter: input.transporter, destination: input.destination ?? null, weightKg: weightKg ?? null, packages: input.packages ?? 1, date: input.date });
    if (hit) { freight = hit.freight; rateCardId = hit.cardId; freightGstRate ??= hit.gstRate; }
  }
  const values = {
    ...(input.date !== undefined ? { date: input.date } : {}),
    ...(input.transporter !== undefined ? { transporter: input.transporter.trim() } : {}),
    ...(input.lrNumber !== undefined ? { lrNumber: input.lrNumber.trim() } : {}),
    ...(input.invoiceId !== undefined ? { invoiceId: input.invoiceId } : {}),
    ...(customerId !== undefined ? { customerId } : {}),
    ...(input.destination !== undefined ? { destination: input.destination || null } : {}),
    ...(input.packages !== undefined ? { packages: input.packages } : {}),
    ...(weightKg !== undefined ? { weightKg: weightKg || null } : {}),
    ...(freight !== undefined ? { freight } : {}),
    ...(freightGstRate !== undefined ? { freightGstRate: dec(freightGstRate).toFixed(2) } : {}),
    ...(input.freightStateCode !== undefined ? { freightStateCode: input.freightStateCode || null } : {}),
    ...(rateCardId ? { rateCardId } : {}),
    ...(input.freightBy !== undefined ? { freightBy: input.freightBy } : {}),
    ...(input.deliveryNoteId !== undefined ? { deliveryNoteId: input.deliveryNoteId } : {}),
    ...(input.freightBilled !== undefined ? { freightBilled: money(input.freightBilled || "0") } : {}),
    ...(input.freightBilledTo !== undefined ? { freightBilledTo: input.freightBilledTo } : {}),
    ...(input.transporterBill !== undefined ? { transporterBill: input.transporterBill ? money(input.transporterBill) : null } : {}),
    ...(input.status !== undefined ? { status: input.status, deliveredOn: input.status === "delivered" ? input.deliveredOn ?? businessDate() : null } : {}),
    ...(input.note !== undefined ? { note: input.note || null } : {}),
  };
  const taken = (e: { cause?: { code?: string } }): never => { if (e?.cause?.code === "23505") throw badRequest("lr_taken"); throw e; };
  const [row] = id
    ? await tx.update(l).set(values).where(and(eq(l.id, id), eq(l.companyId, company.id))).returning().catch(taken)
    : await tx.insert(l).values({ ...values, tenantId: actor.tenantId, companyId: company.id, createdBy: actor.userId, date: input.date!, transporter: input.transporter!.trim(), lrNumber: input.lrNumber!.trim() }).returning().catch(taken);
  if (!row) throw notFound();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: id ? "update" : "create", entity: "lr_entry", entityId: row.id, after: values, ip: actor.ip ?? null });
  return row;
}

/** The consignment's freight three ways (recorded, charged on, the transporter's bill) and its cartons against its packages. */
export async function reconcileLr(tx: Tx, id: string) {
  const [l] = await tx.select().from(tables.lrEntries).where(eq(tables.lrEntries.id, id));
  if (!l) throw notFound();
  return reconciliationOf(tx, l);
}

async function reconciliationOf(tx: Tx, l: typeof tables.lrEntries.$inferSelect) {
  let boxCount: number | null = null;
  let challanFreight: string | null = null;
  if (l.deliveryNoteId) {
    const [c] = await tx.select({ n: sql<number>`count(*)::int` }).from(tables.packingBoxes).where(eq(tables.packingBoxes.deliveryNoteId, l.deliveryNoteId));
    boxCount = c?.n ? c.n : null;
    const [note] = await tx.select({ f: tables.deliveryNotes.freightCharges }).from(tables.deliveryNotes).where(eq(tables.deliveryNotes.id, l.deliveryNoteId));
    challanFreight = note ? dec(note.f).toFixed(2) : null;
  }
  // The transporter's bill carries the GST on the freight, so it is compared with the freight plus that tax.
  const gross = dec(l.freight).plus(dec(l.freight).times(l.freightGstRate).div(100).toDecimalPlaces(2));
  const r = reconcileFreight({
    recorded: gross.toFixed(2), billed: l.freightBilled, freightBy: l.freightBy as "paid" | "to_pay", transporterBill: l.transporterBill, packages: l.packages, boxCount,
  });
  return { id: l.id, lrNumber: l.lrNumber, transporter: l.transporter, date: l.date, billedTo: l.freightBilledTo, deliveryNoteId: l.deliveryNoteId, challanFreight, ...r };
}

/** Consignments in a period with their freight reconciliation, the ones that disagree first. */
export async function lrReconciliation(tx: Tx, q: { from?: string | undefined; to?: string | undefined }) {
  const company = await resolveCompany(tx);
  const rows = await tx.select().from(tables.lrEntries)
    .where(and(eq(tables.lrEntries.companyId, company.id), q.from ? gte(tables.lrEntries.date, q.from) : undefined, q.to ? lte(tables.lrEntries.date, q.to) : undefined))
    .orderBy(desc(tables.lrEntries.date)).limit(500);
  const out = [];
  for (const l of rows) out.push(await reconciliationOf(tx, l));
  return out.sort((a, b) => Number(a.ok) - Number(b.ok));
}

/** The weight of a challan's cartons, when every carton has been weighed. */
export async function cartonWeight(tx: Tx, deliveryNoteId: string): Promise<string | undefined> {
  const [w] = await tx.select({ n: sql<number>`count(*)::int`, weighed: sql<number>`count(${tables.packingBoxes.weightKg})::int`, kg: sql<string>`coalesce(sum(${tables.packingBoxes.weightKg}), 0)::text` })
    .from(tables.packingBoxes).where(eq(tables.packingBoxes.deliveryNoteId, deliveryNoteId));
  return w && w.n > 0 && w.weighed === w.n ? dec(w.kg).toFixed(3) : undefined;
}

/**
 * Books the freight of one LR. When we paid the freight (`paid`): Dr Freight Outward, Cr Freight Payable (settled when the transporter is paid). When the
 * customer pays the transporter on delivery (`to_pay`) there is nothing to book. With `includeRecovery`, freight charged on to the customer is also
 * booked: Dr the customer, Cr Freight Recovered; use that only when the freight is not already a line on the customer's invoice. Margin reports
 * deduct the freight we paid whether or not it has been posted here, so the books and the reports never depend on each other.
 */
export async function postLrFreight(tx: Tx, actor: Actor, id: string, opts: { includeRecovery?: boolean | undefined } = {}) {
  const company = await resolveCompany(tx);
  const [lr] = await tx.select().from(tables.lrEntries).where(and(eq(tables.lrEntries.id, id), eq(tables.lrEntries.companyId, company.id))).for("update");
  if (!lr) throw notFound();
  if (lr.voucherId) throw conflict("freight_already_posted");
  if (lr.freightBy !== "paid" || !dec(lr.freight).gt(0)) throw badRequest("no_freight_to_post");
  const recover = !!opts.includeRecovery && dec(lr.freightBilled).gt(0) && lr.freightBilledTo === "customer";
  if (opts.includeRecovery && recover && !lr.customerId) throw badRequest("recovery_needs_customer");
  // GST on the freight is input credit: CGST+SGST (UTGST in a Union Territory) when the transporter is in the business's state, IGST otherwise.
  const [branch] = await tx.select({ stateCode: tables.branches.stateCode }).from(tables.branches).where(and(eq(tables.branches.companyId, company.id), eq(tables.branches.isHeadOffice, true)));
  const businessState = branch?.stateCode ?? "";
  const tax = freightGst(lr.freight, lr.freightGstRate, lr.freightStateCode, businessState);
  const sgstKey = findState(businessState)?.ut ? "input_utgst" : "input_sgst";
  const taxed = dec(tax.total).gt(0);
  const keys = ["freight_outward", "freight_payable", ...(taxed ? (tax.intra ? ["input_cgst", sgstKey] : ["input_igst"]) : []), ...(recover ? ["freight_recovered"] : [])];
  const acc = await resolvePostingAccountIds(tx, company.id, keys);
  const payable = dec(lr.freight).plus(tax.total);
  const lines = [
    { accountId: acc.freight_outward!, debit: money(lr.freight), narration: `LR ${lr.lrNumber}` },
    ...(taxed && tax.intra ? [{ accountId: acc.input_cgst!, debit: tax.cgst, narration: `GST on LR ${lr.lrNumber}` }, { accountId: acc[sgstKey]!, debit: tax.sgst, narration: `GST on LR ${lr.lrNumber}` }] : []),
    ...(taxed && !tax.intra ? [{ accountId: acc.input_igst!, debit: tax.igst, narration: `GST on LR ${lr.lrNumber}` }] : []),
    { accountId: acc.freight_payable!, credit: money(payable), narration: lr.transporter },
    ...(recover ? [{ accountId: lr.customerId!, debit: money(lr.freightBilled), narration: `Freight on LR ${lr.lrNumber}` }, { accountId: acc.freight_recovered!, credit: money(lr.freightBilled), narration: `LR ${lr.lrNumber}` }] : []),
  ];
  const { voucher } = await postVoucher(tx, actor, { type: "journal", date: lr.date, narration: `Freight on LR ${lr.lrNumber} (${lr.transporter})`, reference: lr.lrNumber, lines });
  await tx.update(tables.lrEntries).set({ voucherId: voucher.id, freightTax: tax.total }).where(eq(tables.lrEntries.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "lr_entry", entityId: id, after: { freightPosted: voucher.number, amount: money(lr.freight), tax: tax.total, recovery: recover ? money(lr.freightBilled) : null }, ip: actor.ip ?? null });
  return { voucherId: voucher.id, number: voucher.number, freight: money(lr.freight), tax: tax.total, payable: money(payable), recovery: recover ? money(lr.freightBilled) : null };
}

/** Takes the freight out of the ledger again (the voucher is cancelled with a reason) so the LR can be changed. */
export async function unpostLrFreight(tx: Tx, actor: Actor, id: string, reason: string) {
  const company = await resolveCompany(tx);
  const [lr] = await tx.select().from(tables.lrEntries).where(and(eq(tables.lrEntries.id, id), eq(tables.lrEntries.companyId, company.id))).for("update");
  if (!lr) throw notFound();
  if (!lr.voucherId) throw conflict("freight_not_posted");
  await cancelVoucher(tx, actor, lr.voucherId, reason);
  await tx.update(tables.lrEntries).set({ voucherId: null, freightTax: "0" }).where(eq(tables.lrEntries.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "lr_entry", entityId: id, after: { freightPosted: null, reason }, ip: actor.ip ?? null });
}
