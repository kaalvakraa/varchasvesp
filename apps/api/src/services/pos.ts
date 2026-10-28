import { and, asc, desc, eq, gte, inArray, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import {
  applySchemes, dec, promoDiscounts, findState, fiscalYearOf, loyaltyEarned, loyaltyRedeemable, money, posBill, settlePayments, type Dec, type LoyaltyRule, type PosPayment,
} from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest, conflict, notFound } from "../lib/errors.js";
import { assertPeriodOpen, cancelVoucher, ensureTemplateAccounts, fiscalYearForDate, postVoucher, resolveCompany } from "./accounting.js";
import { assertGstr1Open } from "./filing.js";
import { currentRate, documentNumber, ensureInventory, explodePacks, postMoves, reverseMoves, type Move } from "./inventory.js";
import { saleMoves } from "./manufacturing.js";
import { resolvedSchemes } from "./schemes.js";
import { couponRule, newVoucherCode, recordRedemptions, takeGiftVouchers, undoPromos, usableCard, usableCoupon } from "./vouchers.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }
type Company = Awaited<ReturnType<typeof resolveCompany>>;
type Terminal = typeof tables.posTerminals.$inferSelect;

const POS_ACCOUNTS = ["cash", "upi_clearing", "card_clearing", "gift_vouchers", "sales", "sales_returns", "output_cgst", "output_sgst", "output_utgst", "output_cess", "round_off", "cash_short_excess"];
const posError = (e: unknown): never => { throw badRequest(e instanceof Error ? e.message : "invalid_bill"); };
const today = () => new Date().toISOString().slice(0, 10);

export const terminalSeries = (t: Pick<Terminal, "code">) => ({ docType: `pos_${t.code}`, name: `POS bills ${t.code}`, pattern: `${t.code}/{FY}/{SEQ:5}` });

async function accounts(tx: Tx, company: Company) {
  await ensureTemplateAccounts(tx, company.tenantId, company.id, POS_ACCOUNTS);
  const rows = await tx.select({ id: tables.accounts.id, key: tables.accounts.key }).from(tables.accounts)
    .where(and(eq(tables.accounts.companyId, company.id), inArray(tables.accounts.key, POS_ACCOUNTS)));
  return Object.fromEntries(rows.map((r) => [r.key!, r.id])) as Record<string, string>;
}

// ---- settings, terminals, tables -----------------------------------------------------------------------

export async function posSettings(tx: Tx, companyId: string) {
  const [s] = await tx.select().from(tables.posSettings).where(eq(tables.posSettings.companyId, companyId));
  return s ?? {
    companyId, pricesIncludeTax: true, serviceChargePct: "0.00", serviceChargeGstRate: "5.00", restaurant: false, loyaltyEnabled: false,
    loyaltyPointsPer100: 1, loyaltyPointValue: "1.00", loyaltyMaxRedeemPct: "20.00", receiptFooter: null,
  };
}

export async function savePosSettings(tx: Tx, actor: Actor, input: Partial<Omit<typeof tables.posSettings.$inferInsert, "companyId" | "tenantId">>) {
  const company = await resolveCompany(tx);
  const { companyId: _c, ...current } = await posSettings(tx, company.id) as typeof tables.posSettings.$inferSelect;
  const values = { ...current, ...input, tenantId: actor.tenantId };
  const [row] = await tx.insert(tables.posSettings).values({ companyId: company.id, ...values })
    .onConflictDoUpdate({ target: tables.posSettings.companyId, set: values }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "pos_settings", entityId: company.id, after: input, ip: actor.ip });
  return row!;
}

export async function listTerminals(tx: Tx, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const rows = await tx.select({ t: tables.posTerminals, warehouse: tables.warehouses.name, device: tables.devices.name }).from(tables.posTerminals)
    .innerJoin(tables.warehouses, eq(tables.warehouses.id, tables.posTerminals.warehouseId))
    .leftJoin(tables.devices, eq(tables.devices.id, tables.posTerminals.deviceId))
    .where(eq(tables.posTerminals.companyId, company.id)).orderBy(asc(tables.posTerminals.code));
  const open = rows.length ? await tx.select().from(tables.posSessions).where(and(inArray(tables.posSessions.terminalId, rows.map((r) => r.t.id)), eq(tables.posSessions.status, "open"))) : [];
  return rows.map((r) => ({ ...r.t, warehouse: r.warehouse, device: r.device, openSession: open.find((s) => s.terminalId === r.t.id) ?? null }));
}

export async function saveTerminal(tx: Tx, actor: Actor, input: { name: string; warehouseId?: string | undefined; deviceId?: string | null | undefined; archived?: boolean | undefined }, id?: string) {
  const company = await resolveCompany(tx);
  await ensureInventory(tx, actor.tenantId, company.id);
  if (input.warehouseId) {
    const [w] = await tx.select().from(tables.warehouses).where(eq(tables.warehouses.id, input.warehouseId));
    if (!w || w.companyId !== company.id) throw badRequest("unknown_warehouse");
  }
  if (input.deviceId) {
    const [d] = await tx.select().from(tables.devices).where(eq(tables.devices.id, input.deviceId));
    if (!d || d.revokedAt) throw badRequest("unknown_device");
  }
  if (id) {
    const [row] = await tx.update(tables.posTerminals).set({ name: input.name, ...(input.warehouseId ? { warehouseId: input.warehouseId } : {}), ...(input.deviceId !== undefined ? { deviceId: input.deviceId } : {}), archived: !!input.archived })
      .where(and(eq(tables.posTerminals.id, id), eq(tables.posTerminals.companyId, company.id))).returning();
    if (!row) throw notFound();
    return row;
  }
  const [{ n }] = (await tx.execute<{ n: number }>(sql`select count(*)::int as n from pos_terminals where company_id = ${company.id}`)) as unknown as [{ n: number }];
  const [wh] = await tx.select().from(tables.warehouses).where(and(eq(tables.warehouses.companyId, company.id), eq(tables.warehouses.isDefault, true)));
  const [row] = await tx.insert(tables.posTerminals).values({
    tenantId: actor.tenantId, companyId: company.id, code: `T${n + 1}`, name: input.name, warehouseId: input.warehouseId ?? wh!.id, deviceId: input.deviceId ?? null,
  }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "pos_terminal", entityId: row!.id, after: { code: row!.code, name: input.name }, ip: actor.ip });
  return row!;
}

export async function listTables(tx: Tx, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const rows = await tx.select().from(tables.posTables).where(and(eq(tables.posTables.companyId, company.id), eq(tables.posTables.archived, false))).orderBy(asc(tables.posTables.area), asc(tables.posTables.name));
  const open = await tx.select().from(tables.posOrders).where(and(eq(tables.posOrders.companyId, company.id), eq(tables.posOrders.status, "open")));
  const items = await tx.select({ id: tables.items.id, rate: tables.items.saleRate }).from(tables.items).where(eq(tables.items.companyId, company.id));
  const out = [];
  for (const t of rows) {
    const o = open.find((x) => x.tableId === t.id);
    let amount = dec(0);
    if (o) for (const l of await orderLines(tx, o.id)) amount = amount.plus(dec(l.qty).times(items.find((i) => i.id === l.itemId)?.rate ?? 0));
    out.push({ ...t, order: o ? { id: o.id, covers: o.covers, openedAt: o.openedAt, amount: money(amount) } : null });
  }
  return out;
}

export async function saveTable(tx: Tx, actor: Actor, input: { name: string; area?: string | undefined; seats?: number | undefined; archived?: boolean | undefined }, id?: string) {
  const company = await resolveCompany(tx);
  const values = { name: input.name, area: input.area ?? null, seats: input.seats ?? 4, archived: !!input.archived };
  const [row] = id
    ? await tx.update(tables.posTables).set(values).where(and(eq(tables.posTables.id, id), eq(tables.posTables.companyId, company.id))).returning()
    : await tx.insert(tables.posTables).values({ tenantId: actor.tenantId, companyId: company.id, ...values }).returning();
  if (!row) throw notFound();
  return row;
}

// ---- sessions ---------------------------------------------------------------------------------------------

async function loadTerminal(tx: Tx, id: string) {
  const [t] = await tx.select().from(tables.posTerminals).where(eq(tables.posTerminals.id, id));
  if (!t) throw badRequest("unknown_terminal");
  if (t.archived) throw conflict("terminal_archived");
  return t;
}

export async function openSession(tx: Tx, actor: Actor, terminalId: string, openingCash: string) {
  const t = await loadTerminal(tx, terminalId);
  if (t.deviceId) throw conflict("device_terminal");
  const [open] = await tx.select({ id: tables.posSessions.id }).from(tables.posSessions).where(and(eq(tables.posSessions.terminalId, terminalId), eq(tables.posSessions.status, "open")));
  if (open) throw conflict("session_already_open");
  const [s] = await tx.insert(tables.posSessions).values({ tenantId: actor.tenantId, terminalId, openedBy: actor.userId, openingCash: money(openingCash) }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "pos_session", entityId: s!.id, after: { terminal: t.code, openingCash: s!.openingCash }, ip: actor.ip });
  return s!;
}

async function sessionTotals(tx: Tx, sessionId: string) {
  const bills = await tx.select().from(tables.posBills).where(and(eq(tables.posBills.sessionId, sessionId), eq(tables.posBills.status, "paid")));
  const by = (mode: string) => bills.reduce((s, b) => s.plus(b.payments.filter((p) => p.mode === mode).reduce((t, p) => t.plus(p.amount), dec(0))), dec(0));
  const change = bills.reduce((s, b) => s.plus(b.change), dec(0));
  // Refunds for goods returned during the shift leave the drawer (or go back on UPI or card).
  const rets = await tx.select({ mode: tables.posReturns.refundMode, total: tables.posReturns.total }).from(tables.posReturns).where(eq(tables.posReturns.sessionId, sessionId));
  const refund = (mode: string) => rets.filter((r) => r.mode === mode).reduce((s, r) => s.plus(r.total), dec(0));
  return {
    bills: String(bills.length), total: money(bills.reduce((s, b) => s.plus(b.total), dec(0))),
    cash: money(by("cash").minus(change).minus(refund("cash"))), upi: money(by("upi").minus(refund("upi"))), card: money(by("card").minus(refund("card"))), credit: money(by("credit")),
    returns: money(rets.reduce((s, r) => s.plus(r.total), dec(0))),
  };
}

/**
 * Closing a shift: cash expected = opening float + cash taken (less change given). The counted cash
 * is compared, and any shortage or excess is posted to Cash Short / Excess.
 */
export async function closeSession(tx: Tx, actor: Actor, sessionId: string, countedCash: string) {
  const [s] = await tx.select().from(tables.posSessions).where(eq(tables.posSessions.id, sessionId)).for("update");
  if (!s) throw notFound();
  if (s.status !== "open") throw conflict("session_closed");
  const t = await loadTerminal(tx, s.terminalId);
  const totals = await sessionTotals(tx, sessionId);
  const expected = dec(s.openingCash).plus(totals.cash);
  const diff = dec(countedCash).minus(expected);
  let voucherId: string | null = null;
  if (!diff.isZero()) {
    const company = await resolveCompany(tx, t.companyId);
    const acc = await accounts(tx, company);
    const amt = money(diff.abs());
    const lines = diff.lt(0)
      ? [{ accountId: acc.cash_short_excess!, debit: amt }, { accountId: acc.cash!, credit: amt }]
      : [{ accountId: acc.cash!, debit: amt }, { accountId: acc.cash_short_excess!, credit: amt }];
    voucherId = (await postVoucher(tx, actor, { companyId: company.id, type: "journal", date: today(), narration: `Cash ${diff.lt(0) ? "short" : "excess"} at ${t.code} ${t.name}`, lines })).voucher.id;
  }
  const [row] = await tx.update(tables.posSessions).set({
    status: "closed", closedBy: actor.userId, closedAt: new Date(), expectedCash: money(expected), countedCash: money(countedCash), difference: money(diff), totals, voucherId,
  }).where(eq(tables.posSessions.id, sessionId)).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "pos_session", entityId: sessionId, after: { expected: money(expected), counted: money(countedCash) }, ip: actor.ip });
  return row!;
}

export async function getSession(tx: Tx, id: string) {
  const [s] = await tx.select().from(tables.posSessions).where(eq(tables.posSessions.id, id));
  if (!s) throw notFound();
  return { ...s, live: s.status === "open" ? await sessionTotals(tx, id) : s.totals };
}

// ---- bills ------------------------------------------------------------------------------------------------

export interface BillInput {
  id?: string | undefined; terminalId: string; sessionId?: string | undefined; orderId?: string | undefined; date?: string | undefined;
  lines: { itemId: string; qty: string; price?: string | undefined; discount?: string | undefined }[];
  billDiscount?: string | undefined; serviceCharge?: boolean | undefined; redeemPoints?: number | undefined;
  customerPhone?: string | undefined; customerName?: string | undefined; customerAccountId?: string | undefined;
  payments: PosPayment[];
  /** Schemes a device already took off its lines (the server applies schemes only to lines without a discount). */
  schemes?: { schemeId: string; name: string; discount: string }[] | undefined;
  /** Online counters only: a coupon code, a discount card, gift vouchers paying part of the bill, and who referred a new member. */
  couponCode?: string | undefined; cardNumber?: string | undefined; giftVouchers?: { code: string; amount: string }[] | undefined; referredBy?: string | undefined;
  /** Offline devices: the number the device printed, and its totals to check against. */
  number?: string | undefined; deviceTotal?: string | undefined; deviceId?: string | undefined;
}

/**
 * A retail bill: tax taken out of (or added to) the prices, bill discount and loyalty points as a price
 * reduction, optional service charge, payment check, then one sales voucher per bill
 * (Dr cash / UPI / card / customer; Cr Sales and output GST) and the goods (or a dish's ingredients)
 * leaving the terminal's warehouse. Points are earned on what was paid.
 */
export async function createBill(tx: Tx, actor: Actor, input: BillInput) {
  if (input.id) {
    const [again] = await tx.select().from(tables.posBills).where(eq(tables.posBills.id, input.id));
    if (again) return { bill: again, warnings: [], replayed: true };
  }
  const t = await loadTerminal(tx, input.terminalId);
  const company = await resolveCompany(tx, t.companyId);
  const settings = await posSettings(tx, company.id);
  const date = input.date ?? today();
  let sessionId: string | null = null;
  if (t.deviceId) {
    if (!input.deviceId || input.deviceId !== t.deviceId) throw badRequest("terminal_on_other_device");
    if (!input.number) throw badRequest("number_required");
  } else {
    const [s] = await tx.select().from(tables.posSessions).where(and(eq(tables.posSessions.terminalId, t.id), eq(tables.posSessions.status, "open")));
    if (!s || (input.sessionId && input.sessionId !== s.id)) throw conflict("session_not_open");
    sessionId = s.id;
  }
  await assertGstr1Open(tx, company.id, date);
  assertPeriodOpen(await fiscalYearForDate(tx, actor.tenantId, company, date), date);
  if (!input.lines.length) throw badRequest("no_lines");
  const its = await tx.select().from(tables.items).where(inArray(tables.items.id, [...new Set(input.lines.map((l) => l.itemId))]));
  const lines = input.lines.map((l) => {
    const it = its.find((i) => i.id === l.itemId);
    if (!it || it.companyId !== company.id) throw badRequest("unknown_item");
    if (it.archived) throw badRequest("item_archived");
    if (!dec(l.qty).gt(0)) throw badRequest("qty_must_be_positive");
    return { it, qty: l.qty, price: l.price ?? money(it.saleRate), discount: l.discount ?? "0", gstRate: it.gstRate, cessRate: it.cessRate };
  });
  // Store schemes on the lines without a discount of their own.
  const offers = applySchemes(lines.map((l) => ({ itemId: l.it.id, qty: l.qty, price: l.price, discount: l.discount })), await resolvedSchemes(tx, company.id), date);
  lines.forEach((l, i) => { if (dec(offers.discounts[i]!).gt(0)) l.discount = offers.discounts[i]!; });
  const schemesApplied = [...(input.schemes ?? []).map((s) => ({ schemeId: s.schemeId, name: s.name, discount: money(s.discount) })), ...offers.applied];
  const opts = {
    inclusive: settings.pricesIncludeTax, billDiscount: input.billDiscount ?? "0", date,
    serviceChargePct: input.serviceCharge === false ? "0" : settings.serviceChargePct, serviceChargeGstRate: settings.serviceChargeGstRate,
  };
  const priced = lines.map((l) => ({ qty: l.qty, price: l.price, gstRate: l.gstRate, cessRate: l.cessRate, discount: l.discount, gstSlab: l.it.gstSlab, slabPieces: l.it.slabPieces }));

  // Discount card, then coupon: price reductions on the bill (after schemes and any bill discount).
  const promos: typeof tables.posBills.$inferInsert["promos"] = {};
  if (input.couponCode || input.cardNumber) {
    if (t.deviceId) throw badRequest("online_only");
    const coupon = input.couponCode ? await usableCoupon(tx, company.id, input.couponCode, date, true) : null;
    const card = input.cardNumber ? await usableCard(tx, company.id, input.cardNumber, date) : null;
    let pre;
    try { pre = posBill(priced, opts); } catch (e) { posError(e); }
    let off;
    try { off = promoDiscounts(dec(pre!.total).minus(pre!.serviceCharge.total), card ? { pct: card.pct } : null, coupon ? couponRule(coupon) : null); } catch (e) { throw badRequest((e as Error).message); }
    opts.billDiscount = money(dec(opts.billDiscount).plus(off.card).plus(off.coupon));
    if (card) promos.card = { id: card.id, number: card.number, discount: off.card };
    if (coupon) promos.coupon = { id: coupon.id, code: coupon.code, discount: off.coupon };
  }

  // Loyalty: points redeemed are a price reduction; points are earned on the amount paid.
  const rule: LoyaltyRule = { pointsPer100: settings.loyaltyPointsPer100, pointValue: settings.loyaltyPointValue, maxRedeemPct: settings.loyaltyMaxRedeemPct };
  let member: typeof tables.loyaltyMembers.$inferSelect | undefined;
  if (input.customerPhone && !/^[6-9]\d{9}$/.test(input.customerPhone)) throw badRequest("invalid_phone");
  if (settings.loyaltyEnabled && input.customerPhone) {
    [member] = await tx.select().from(tables.loyaltyMembers).where(and(eq(tables.loyaltyMembers.companyId, company.id), eq(tables.loyaltyMembers.phone, input.customerPhone))).for("update");
    if (!member) {
      // A new member's referrer (an existing member) earns the referral points.
      let referredBy: string | null = null;
      if (input.referredBy && input.referredBy !== input.customerPhone && settings.referralPoints > 0) {
        const [ref] = await tx.update(tables.loyaltyMembers).set({ points: sql`${tables.loyaltyMembers.points} + ${settings.referralPoints}`, lifetimePoints: sql`${tables.loyaltyMembers.lifetimePoints} + ${settings.referralPoints}` })
          .where(and(eq(tables.loyaltyMembers.companyId, company.id), eq(tables.loyaltyMembers.phone, input.referredBy))).returning({ phone: tables.loyaltyMembers.phone });
        referredBy = ref?.phone ?? null;
      }
      [member] = await tx.insert(tables.loyaltyMembers).values({ tenantId: actor.tenantId, companyId: company.id, phone: input.customerPhone, name: input.customerName ?? null, referredBy }).returning();
    }
  }
  let redeemValue = "0";
  const redeem = input.redeemPoints ?? 0;
  if (redeem > 0) {
    if (!member) throw badRequest("loyalty_not_available");
    let before;
    try { before = posBill(priced, opts); } catch (e) { posError(e); }
    const allowed = loyaltyRedeemable(member.points, before!.total, rule);
    if (redeem > allowed.points) throw badRequest("too_many_points");
    redeemValue = money(dec(rule.pointValue).times(redeem));
  }
  let bill;
  try { bill = posBill(priced, { ...opts, billDiscount: money(dec(opts.billDiscount).plus(redeemValue)) }); } catch (e) { posError(e); }
  const b = bill!;
  // Gift vouchers pay first; the rest is settled in cash, UPI, card or on account.
  if (input.giftVouchers?.length && t.deviceId) throw badRequest("online_only");
  const gvs = input.giftVouchers?.length ? await takeGiftVouchers(tx, company.id, input.giftVouchers, date) : [];
  const gvTotal = gvs.reduce((s, g) => s.plus(g.amount), dec(0));
  if (gvTotal.gt(b.total)) throw badRequest("voucher_more_than_bill");
  if (gvs.length) promos.vouchers = gvs.map((g) => ({ id: g.row.id, code: g.row.code, amount: g.amount }));
  let pay;
  try { pay = settlePayments(dec(b.total).minus(gvTotal), input.payments); } catch (e) { posError(e); }
  if (dec(pay!.credit).gt(0)) {
    if (!input.customerAccountId) throw badRequest("customer_required_for_credit");
    const [cust] = await tx.select({ a: tables.accounts, key: tables.accountGroups.key }).from(tables.accounts)
      .innerJoin(tables.accountGroups, eq(tables.accountGroups.id, tables.accounts.groupId)).where(eq(tables.accounts.id, input.customerAccountId));
    if (!cust || cust.a.companyId !== company.id || cust.key !== "sundry_debtors") throw badRequest("not_a_customer");
  }
  const mismatch = input.deviceTotal && !dec(input.deviceTotal).eq(b.total) ? { deviceTotal: input.deviceTotal, serverTotal: b.total } : null;

  // Number: the terminal's series, or the one the device printed.
  let number: string;
  if (t.deviceId) {
    const fy = fiscalYearOf(date);
    if (!input.number!.startsWith(`${t.code}/${fy.short}/`)) throw badRequest("invalid_bill_number");
    number = input.number!;
    const [dup] = await tx.select({ id: tables.posBills.id }).from(tables.posBills).where(and(eq(tables.posBills.companyId, company.id), eq(tables.posBills.number, number)));
    if (dup) throw conflict("bill_number_taken");
  } else {
    number = await documentNumber(tx, actor, company, date, terminalSeries(t));
  }

  const acc = await accounts(tx, company);
  const [branch] = await tx.select().from(tables.branches).where(and(eq(tables.branches.companyId, company.id), eq(tables.branches.isHeadOffice, true)));
  const ut = !!findState(branch!.stateCode)?.ut;
  const vLines: { accountId: string; debit?: string; credit?: string }[] = [];
  for (const [mode, key] of [["cash", "cash"], ["upi", "upi_clearing"], ["card", "card_clearing"]] as const) {
    if (dec(pay![mode]).gt(0)) vLines.push({ accountId: acc[key]!, debit: pay![mode] });
  }
  if (dec(pay!.credit).gt(0)) vLines.push({ accountId: input.customerAccountId!, debit: pay!.credit });
  if (gvTotal.gt(0)) vLines.push({ accountId: acc.gift_vouchers!, debit: money(gvTotal) });
  vLines.push({ accountId: acc.sales!, credit: b.taxable });
  if (dec(b.cgst).gt(0)) vLines.push({ accountId: acc.output_cgst!, credit: b.cgst }, { accountId: acc[ut ? "output_utgst" : "output_sgst"]!, credit: b.sgst });
  if (dec(b.cess).gt(0)) vLines.push({ accountId: acc.output_cess!, credit: b.cess });
  const ro = dec(b.roundOff);
  if (!ro.isZero()) vLines.push(ro.gt(0) ? { accountId: acc.round_off!, credit: money(ro) } : { accountId: acc.round_off!, debit: money(ro.abs()) });
  const { voucher } = await postVoucher(tx, actor, { companyId: company.id, type: "sales", documentNumber: number, date, narration: `POS ${t.code}${input.customerName ? ` · ${input.customerName}` : ""}`, lines: vLines });

  const earned = member ? loyaltyEarned(dec(b.total).minus(pay!.credit).minus(gvTotal), rule) : 0;
  const [row] = await tx.insert(tables.posBills).values({
    ...(input.id ? { id: input.id } : {}), tenantId: actor.tenantId, companyId: company.id, terminalId: t.id, sessionId, orderId: input.orderId ?? null, number, date,
    customerPhone: input.customerPhone ?? null, customerName: input.customerName ?? null, customerAccountId: input.customerAccountId ?? null,
    pricesIncludeTax: settings.pricesIncludeTax, taxable: b.taxable, cgst: b.cgst, sgst: b.sgst, cess: b.cess, discount: b.discount, serviceCharge: b.serviceCharge.taxable,
    roundOff: b.roundOff, total: b.total, payments: input.payments.map((p) => ({ mode: p.mode, amount: money(p.amount), ...(p.reference ? { reference: p.reference } : {}) })),
    change: pay!.change, taxByRate: b.taxByRate, schemes: schemesApplied, promos, loyaltyEarned: earned, loyaltyRedeemed: redeem, voucherId: voucher.id,
    source: t.deviceId ? "device" : "web", mismatch, createdBy: actor.userId,
  }).returning();
  await tx.insert(tables.posBillLines).values(lines.map((l, i) => ({
    tenantId: actor.tenantId, billId: row!.id, lineNo: i + 1, itemId: l.it.id, name: l.it.name, hsn: l.it.hsn, qty: dec(l.qty).toFixed(4), price: money(l.price),
    gstRate: b.lines[i]!.gstRate, cessRate: l.cessRate, discount: b.lines[i]!.discount, taxable: b.lines[i]!.taxable, cgst: b.lines[i]!.cgst, sgst: b.lines[i]!.sgst, cess: b.lines[i]!.cess, total: b.lines[i]!.total,
  })));
  const moves = await saleMoves(tx, company.id, lines.filter((l) => l.it.kind === "goods").map((l) => ({ itemId: l.it.id, qty: dec(l.qty).toFixed(4), warehouseId: t.warehouseId })), date);
  const { warnings } = await postMoves(tx, company, "pos_bill", row!.id, moves);
  if (gvs.length) await recordRedemptions(tx, actor.tenantId, row!.id, date, gvs);
  if (promos.coupon) await tx.update(tables.coupons).set({ used: sql`${tables.coupons.used} + 1` }).where(eq(tables.coupons.id, promos.coupon.id));
  if (member) {
    await tx.update(tables.loyaltyMembers).set({ points: member.points - redeem + earned, lifetimePoints: member.lifetimePoints + earned, ...(input.customerName && !member.name ? { name: input.customerName } : {}) })
      .where(eq(tables.loyaltyMembers.id, member.id));
  }
  if (input.orderId) await tx.update(tables.posOrders).set({ status: "billed", billId: row!.id }).where(eq(tables.posOrders.id, input.orderId));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "pos_bill", entityId: row!.id, after: { number, total: b.total, ...(mismatch ? { mismatch } : {}) }, ip: actor.ip });
  return { bill: row!, warnings: warnings.map((w) => ({ code: "negative_stock", detail: w.itemId })), replayed: false };
}

/** Voiding a bill (same day, before its shift is closed): reverses the voucher, stock and points. */
export async function voidBill(tx: Tx, actor: Actor, id: string, reason: string) {
  const [b] = await tx.select().from(tables.posBills).where(eq(tables.posBills.id, id)).for("update");
  if (!b) throw notFound();
  if (b.status === "void") throw conflict("already_cancelled");
  if (b.date !== today()) throw conflict("void_same_day_only");
  if (b.sessionId) {
    const [s] = await tx.select().from(tables.posSessions).where(eq(tables.posSessions.id, b.sessionId));
    if (s?.status !== "open") throw conflict("session_closed");
  }
  await assertGstr1Open(tx, b.companyId, b.date);
  if (b.voucherId) await cancelVoucher(tx, actor, b.voucherId, reason);
  await reverseMoves(tx, "pos_bill", id);
  await undoPromos(tx, b);
  if (b.customerPhone && (b.loyaltyEarned || b.loyaltyRedeemed)) {
    await tx.update(tables.loyaltyMembers).set({
      points: sql`${tables.loyaltyMembers.points} - ${b.loyaltyEarned} + ${b.loyaltyRedeemed}`, lifetimePoints: sql`${tables.loyaltyMembers.lifetimePoints} - ${b.loyaltyEarned}`,
    }).where(and(eq(tables.loyaltyMembers.companyId, b.companyId), eq(tables.loyaltyMembers.phone, b.customerPhone)));
  }
  if (b.orderId) await tx.update(tables.posOrders).set({ status: "open", billId: null }).where(eq(tables.posOrders.id, b.orderId));
  await tx.update(tables.posBills).set({ status: "void", voidReason: reason }).where(eq(tables.posBills.id, id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "cancel", entity: "pos_bill", entityId: id, after: { reason }, ip: actor.ip });
}

export async function listBills(tx: Tx, q: { date?: string | undefined; terminalId?: string | undefined; sessionId?: string | undefined }, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  return tx.select().from(tables.posBills).where(and(
    eq(tables.posBills.companyId, company.id), q.date ? eq(tables.posBills.date, q.date) : undefined,
    q.terminalId ? eq(tables.posBills.terminalId, q.terminalId) : undefined, q.sessionId ? eq(tables.posBills.sessionId, q.sessionId) : undefined,
  )).orderBy(desc(tables.posBills.createdAt)).limit(500);
}

export async function getBill(tx: Tx, id: string) {
  const [b] = await tx.select().from(tables.posBills).where(eq(tables.posBills.id, id));
  if (!b) throw notFound();
  const lines = await tx.select().from(tables.posBillLines).where(eq(tables.posBillLines.billId, id)).orderBy(asc(tables.posBillLines.lineNo));
  const company = await resolveCompany(tx, b.companyId);
  const [branch] = await tx.select().from(tables.branches).where(and(eq(tables.branches.companyId, company.id), eq(tables.branches.isHeadOffice, true)));
  const [terminal] = await tx.select().from(tables.posTerminals).where(eq(tables.posTerminals.id, b.terminalId));
  const settings = await posSettings(tx, company.id);
  const member = b.customerPhone ? (await tx.select().from(tables.loyaltyMembers).where(and(eq(tables.loyaltyMembers.companyId, company.id), eq(tables.loyaltyMembers.phone, b.customerPhone))))[0] : undefined;
  return {
    ...b, lines, terminal: terminal ? { code: terminal.code, name: terminal.name } : null, footer: settings.receiptFooter,
    company: { name: company.legalName ?? company.name }, branch: branch ? { gstin: branch.gstin, address: branch.address, stateCode: branch.stateCode } : null,
    loyaltyBalance: member?.points ?? null,
  };
}

export async function loyaltyMember(tx: Tx, phone: string, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const [m] = await tx.select().from(tables.loyaltyMembers).where(and(eq(tables.loyaltyMembers.companyId, company.id), eq(tables.loyaltyMembers.phone, phone)));
  return m ?? null;
}

/** A day's sales at the counters: bills, takings by mode, tax by rate and the best sellers. */
export async function dailySummary(tx: Tx, date: string, terminalId?: string, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const bills = await tx.select().from(tables.posBills).where(and(eq(tables.posBills.companyId, company.id), eq(tables.posBills.date, date), terminalId ? eq(tables.posBills.terminalId, terminalId) : undefined));
  const paid = bills.filter((b) => b.status === "paid");
  const rets = await tx.select({ mode: tables.posReturns.refundMode, total: tables.posReturns.total }).from(tables.posReturns)
    .where(and(eq(tables.posReturns.companyId, company.id), eq(tables.posReturns.date, date), terminalId ? eq(tables.posReturns.terminalId, terminalId) : undefined));
  const refunded = (m: string) => rets.filter((r) => r.mode === m).reduce((s, r) => s.plus(r.total), dec(0));
  const byMode = (m: string) => money(paid.reduce((s, b) => s.plus(b.payments.filter((p) => p.mode === m).reduce((t, p) => t.plus(p.amount), dec(0))), dec(0))
    .minus(m === "cash" ? paid.reduce((s, b) => s.plus(b.change), dec(0)) : 0).minus(refunded(m)));
  const rates = new Map<string, { taxable: ReturnType<typeof dec>; tax: ReturnType<typeof dec> }>();
  for (const b of paid) for (const r of b.taxByRate) {
    const cur = rates.get(r.rate) ?? { taxable: dec(0), tax: dec(0) };
    rates.set(r.rate, { taxable: cur.taxable.plus(r.taxable), tax: cur.tax.plus(r.cgst).plus(r.sgst).plus(r.cess) });
  }
  const top = paid.length ? await tx.execute<{ name: string; qty: string; amount: string }>(sql`
    select l.name, sum(l.qty)::text as qty, sum(l.total)::text as amount from pos_bill_lines l
    where l.bill_id in (${sql.join(paid.map((b) => sql`${b.id}::uuid`), sql`, `)}) group by l.name order by sum(l.total) desc limit 10`) : [];
  return {
    date, bills: paid.length, voided: bills.length - paid.length, total: money(paid.reduce((s, b) => s.plus(b.total), dec(0))),
    discount: money(paid.reduce((s, b) => s.plus(b.discount), dec(0))), returns: money(rets.reduce((s, r) => s.plus(r.total), dec(0))),
    cash: byMode("cash"), upi: byMode("upi"), card: byMode("card"), credit: byMode("credit"),
    taxByRate: [...rates.entries()].sort((a, b) => Number(a[0]) - Number(b[0])).map(([rate, v]) => ({ rate, taxable: money(v.taxable), tax: money(v.tax) })),
    topItems: [...top].map((t) => ({ name: t.name, qty: dec(t.qty).toString(), amount: money(t.amount) })),
  };
}

// ---- restaurant: table orders and KOTs -------------------------------------------------------------

export async function openOrder(tx: Tx, actor: Actor, input: { terminalId: string; tableId?: string | undefined; covers?: number | undefined }) {
  const t = await loadTerminal(tx, input.terminalId);
  if (input.tableId) {
    const [table] = await tx.select().from(tables.posTables).where(eq(tables.posTables.id, input.tableId));
    if (!table || table.companyId !== t.companyId) throw badRequest("unknown_table");
    const [busy] = await tx.select({ id: tables.posOrders.id }).from(tables.posOrders).where(and(eq(tables.posOrders.tableId, input.tableId), eq(tables.posOrders.status, "open")));
    if (busy) throw conflict("table_occupied");
  }
  const [o] = await tx.insert(tables.posOrders).values({ tenantId: actor.tenantId, companyId: t.companyId, tableId: input.tableId ?? null, terminalId: t.id, covers: input.covers ?? 1, openedBy: actor.userId }).returning();
  return o!;
}

async function loadOpenOrder(tx: Tx, id: string) {
  const [o] = await tx.select().from(tables.posOrders).where(eq(tables.posOrders.id, id)).for("update");
  if (!o) throw notFound();
  if (o.status !== "open") throw conflict("order_not_open");
  return o;
}

/** A kitchen order ticket: numbered from 1 each day. */
export async function addKot(tx: Tx, actor: Actor, orderId: string, lines: { itemId: string; qty: string; note?: string | undefined }[]) {
  const o = await loadOpenOrder(tx, orderId);
  if (!lines.length) throw badRequest("no_lines");
  const its = await tx.select().from(tables.items).where(inArray(tables.items.id, [...new Set(lines.map((l) => l.itemId))]));
  const [{ n }] = (await tx.execute<{ n: number }>(sql`
    select coalesce(max(k.number), 0)::int as n from kots k join pos_orders o on o.id = k.order_id
    where o.company_id = ${o.companyId} and k.created_at >= date_trunc('day', now() at time zone 'Asia/Kolkata') at time zone 'Asia/Kolkata'`)) as unknown as [{ n: number }];
  const [k] = await tx.insert(tables.kots).values({
    tenantId: actor.tenantId, orderId, number: n + 1, createdBy: actor.userId,
    lines: lines.map((l) => {
      const it = its.find((i) => i.id === l.itemId);
      if (!it || it.companyId !== o.companyId) throw badRequest("unknown_item");
      if (!dec(l.qty).gt(0)) throw badRequest("qty_must_be_positive");
      return { itemId: it.id, name: it.name, qty: dec(l.qty).toString(), ...(l.note ? { note: l.note } : {}) };
    }),
  }).returning();
  return k!;
}

export async function setKotStatus(tx: Tx, id: string, status: "preparing" | "ready" | "served" | "cancelled") {
  const [k] = await tx.select().from(tables.kots).where(eq(tables.kots.id, id)).for("update");
  if (!k) throw notFound();
  if (k.status === "cancelled") throw conflict("kot_cancelled");
  if (status === "cancelled" && k.status === "served") throw conflict("kot_served");
  await tx.update(tables.kots).set({ status }).where(eq(tables.kots.id, id));
}

async function orderLines(tx: Tx, orderId: string) {
  const ks = await tx.select().from(tables.kots).where(eq(tables.kots.orderId, orderId));
  const qty = new Map<string, { name: string; qty: ReturnType<typeof dec> }>();
  for (const k of ks.filter((x) => x.status !== "cancelled")) for (const l of k.lines) {
    const cur = qty.get(l.itemId) ?? { name: l.name, qty: dec(0) };
    qty.set(l.itemId, { name: cur.name, qty: cur.qty.plus(l.qty) });
  }
  return [...qty.entries()].map(([itemId, v]) => ({ itemId, name: v.name, qty: v.qty.toString() }));
}

export async function getOrder(tx: Tx, id: string) {
  const [o] = await tx.select().from(tables.posOrders).where(eq(tables.posOrders.id, id));
  if (!o) throw notFound();
  const kotList = await tx.select().from(tables.kots).where(eq(tables.kots.orderId, id)).orderBy(asc(tables.kots.createdAt));
  return { ...o, kots: kotList, lines: await orderLines(tx, id) };
}

/** Kitchen display: today's tickets that aren't served or cancelled. */
export async function kitchenQueue(tx: Tx, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  return tx.select({ kot: tables.kots, table: tables.posTables.name }).from(tables.kots)
    .innerJoin(tables.posOrders, eq(tables.posOrders.id, tables.kots.orderId)).leftJoin(tables.posTables, eq(tables.posTables.id, tables.posOrders.tableId))
    .where(and(eq(tables.posOrders.companyId, company.id), inArray(tables.kots.status, ["new", "preparing", "ready"]), gte(tables.kots.createdAt, new Date(Date.now() - 24 * 3600_000))))
    .orderBy(asc(tables.kots.createdAt));
}

export async function billOrder(tx: Tx, actor: Actor, orderId: string, input: Omit<BillInput, "terminalId" | "orderId" | "lines">) {
  const o = await loadOpenOrder(tx, orderId);
  const lines = await orderLines(tx, orderId);
  if (!lines.length) throw badRequest("no_lines");
  return createBill(tx, actor, { ...input, terminalId: o.terminalId, orderId, lines: lines.map((l) => ({ itemId: l.itemId, qty: l.qty })) });
}

export async function cancelOrder(tx: Tx, actor: Actor, orderId: string) {
  const o = await loadOpenOrder(tx, orderId);
  const ks = await tx.select().from(tables.kots).where(eq(tables.kots.orderId, orderId));
  if (ks.some((k) => k.status === "served")) throw conflict("order_has_served_items");
  await tx.update(tables.kots).set({ status: "cancelled" }).where(eq(tables.kots.orderId, orderId));
  await tx.update(tables.posOrders).set({ status: "cancelled" }).where(eq(tables.posOrders.id, o.id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "cancel", entity: "pos_order", entityId: orderId, ip: actor.ip });
}



// ---- Returns and exchanges at the counter --------------------------------------------------------

export const RETURN_REASONS = ["size", "colour", "defect", "damaged", "not_liked", "other"] as const;
export const RETURN_GRADES = ["A", "B", "C"] as const;
export const returnSeries = (t: Pick<Terminal, "code">) => ({ docType: `pos_return_${t.code}`, name: `POS returns ${t.code}`, pattern: `${t.code}R/{FY}/{SEQ:5}` });
const DAMAGED_STORE = "Damaged and seconds";

export interface ReturnInput {
  billId: string; terminalId: string;
  lines: { lineId: string; qty: string; reason: (typeof RETURN_REASONS)[number]; grade: (typeof RETURN_GRADES)[number] }[];
  /** voucher: store credit as a gift voucher, which then pays for the exchange. */
  refundMode: "cash" | "upi" | "card" | "voucher";
}

async function damagedStore(tx: Tx, company: Company) {
  const [w] = await tx.select().from(tables.warehouses).where(and(eq(tables.warehouses.companyId, company.id), sql`lower(${tables.warehouses.name}) = ${DAMAGED_STORE.toLowerCase()}`));
  if (w) return w.id;
  const [n] = await tx.insert(tables.warehouses).values({ tenantId: company.tenantId, companyId: company.id, name: DAMAGED_STORE }).returning();
  return n!.id;
}

/**
 * Goods back against a bill: a B2C credit note at the bill's own prices and tax (a share of each line),
 * refunded to the nearest rupee in cash, UPI or card, or as store credit. Condition A goes back to the
 * counter's store at the cost it left at; B and C go to the damaged and seconds store.
 */
export async function createPosReturn(tx: Tx, actor: Actor, input: ReturnInput) {
  const [bill] = await tx.select().from(tables.posBills).where(eq(tables.posBills.id, input.billId)).for("update");
  if (!bill) throw notFound();
  if (bill.status !== "paid") throw conflict("bill_void");
  const t = await loadTerminal(tx, input.terminalId);
  if (t.companyId !== bill.companyId) throw badRequest("unknown_terminal");
  if (t.deviceId) throw badRequest("online_only");
  const [session] = await tx.select().from(tables.posSessions).where(and(eq(tables.posSessions.terminalId, t.id), eq(tables.posSessions.status, "open")));
  if (!session) throw conflict("session_not_open");
  const company = await resolveCompany(tx, bill.companyId);
  const date = today();
  await assertGstr1Open(tx, company.id, date);
  assertPeriodOpen(await fiscalYearForDate(tx, actor.tenantId, company, date), date);

  const billLines = await tx.select().from(tables.posBillLines).where(eq(tables.posBillLines.billId, bill.id)).for("update");
  const back = input.lines.filter((l) => dec(l.qty).gt(0));
  if (!back.length) throw badRequest("no_lines");
  if (new Set(back.map((l) => l.lineId)).size !== back.length) throw badRequest("duplicate_line");
  const its = await tx.select().from(tables.items).where(inArray(tables.items.id, [...new Set(billLines.map((l) => l.itemId))]));
  const lines = back.map((r) => {
    const l = billLines.find((x) => x.id === r.lineId);
    if (!l) throw badRequest("unknown_bill_line");
    if (dec(r.qty).gt(dec(l.qty).minus(l.returnedQty))) throw badRequest("over_return");
    // The returned share of what the line was charged (its discounts and the bill's spread into it).
    const share = dec(r.qty).div(l.qty);
    const part = (v: string) => money(dec(v).times(share));
    const taxable = part(l.taxable), cgst = part(l.cgst), sgst = part(l.sgst), cess = part(l.cess);
    return {
      line: l, item: its.find((i) => i.id === l.itemId)!, grade: r.grade,
      row: {
        billLineId: l.id, itemId: l.itemId, name: l.name, hsn: l.hsn, qty: dec(r.qty).toFixed(4), gstRate: l.gstRate, reason: r.reason, grade: r.grade,
        taxable, cgst, sgst, cess, total: money(dec(taxable).plus(cgst).plus(sgst).plus(cess)),
      },
    };
  });
  const sum = (k: "taxable" | "cgst" | "sgst" | "cess" | "total") => lines.reduce((s, l) => s.plus(l.row[k]), dec(0));
  const total = sum("total");
  const refund = total.toDecimalPlaces(0);
  const roundOff = refund.minus(total);

  const number = await documentNumber(tx, actor, company, date, returnSeries(t));
  const acc = await accounts(tx, company);
  const [branch] = await tx.select().from(tables.branches).where(and(eq(tables.branches.companyId, company.id), eq(tables.branches.isHeadOffice, true)));
  const ut = !!findState(branch!.stateCode)?.ut;
  const refundAcc = { cash: acc.cash!, upi: acc.upi_clearing!, card: acc.card_clearing!, voucher: acc.gift_vouchers! }[input.refundMode];
  const vLines: { accountId: string; debit?: string; credit?: string }[] = [{ accountId: acc.sales_returns!, debit: money(sum("taxable")) }];
  if (sum("cgst").gt(0)) vLines.push({ accountId: acc.output_cgst!, debit: money(sum("cgst")) }, { accountId: acc[ut ? "output_utgst" : "output_sgst"]!, debit: money(sum("sgst")) });
  if (sum("cess").gt(0)) vLines.push({ accountId: acc.output_cess!, debit: money(sum("cess")) });
  if (!roundOff.isZero()) vLines.push(roundOff.gt(0) ? { accountId: acc.round_off!, debit: money(roundOff) } : { accountId: acc.round_off!, credit: money(roundOff.abs()) });
  vLines.push({ accountId: refundAcc, credit: money(refund) });
  const { voucher } = await postVoucher(tx, actor, { companyId: company.id, type: "credit_note", documentNumber: number, date, narration: `Return against ${bill.number}`, lines: vLines });

  let giftVoucherId: string | null = null;
  let voucherCode: string | null = null;
  if (input.refundMode === "voucher") {
    voucherCode = await newVoucherCode(tx, company.id);
    const expires = new Date(`${date}T00:00:00Z`);
    expires.setUTCFullYear(expires.getUTCFullYear() + 1);
    const [gv] = await tx.insert(tables.giftVouchers).values({
      tenantId: actor.tenantId, companyId: company.id, code: voucherCode, value: money(refund), balance: money(refund), issuedOn: date, expiresOn: expires.toISOString().slice(0, 10),
      paidBy: "return", customerPhone: bill.customerPhone, customerName: bill.customerName, voucherId: voucher.id, createdBy: actor.userId,
    }).returning();
    giftVoucherId = gv!.id;
  }
  const [ret] = await tx.insert(tables.posReturns).values({
    tenantId: actor.tenantId, companyId: company.id, terminalId: t.id, sessionId: session.id, billId: bill.id, number, date, lines: lines.map((l) => l.row),
    taxable: money(sum("taxable")), cgst: money(sum("cgst")), sgst: money(sum("sgst")), cess: money(sum("cess")), roundOff: money(roundOff), total: money(refund),
    refundMode: input.refundMode, giftVoucherId, voucherId: voucher.id, createdBy: actor.userId,
  }).returning();

  // Stock back: good pieces to the counter's store, the rest to the damaged and seconds store, at the cost they left at.
  const damaged = lines.some((l) => l.grade !== "A" && l.item.kind === "goods" && !l.item.recipeOnSale) ? await damagedStore(tx, company) : null;
  const moves = await explodePacks(tx, lines.filter((l) => l.item.kind === "goods" && !l.item.recipeOnSale)
    .map((l): Move => ({ itemId: l.item.id, warehouseId: l.grade === "A" ? t.warehouseId : damaged!, date, qtyIn: l.row.qty })));
  for (const m of moves) {
    const [out] = await tx.select({ rate: tables.stockLedger.rate }).from(tables.stockLedger)
      .where(and(eq(tables.stockLedger.sourceType, "pos_bill"), eq(tables.stockLedger.sourceId, bill.id), eq(tables.stockLedger.itemId, m.itemId))).limit(1);
    m.rate = out?.rate ?? (await currentRate(tx, company, m.itemId, t.warehouseId, date));
  }
  await postMoves(tx, company, "pos_return", ret!.id, moves);
  for (const l of lines) await tx.update(tables.posBillLines).set({ returnedQty: sql`${tables.posBillLines.returnedQty} + ${l.row.qty}` }).where(eq(tables.posBillLines.id, l.line.id));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "pos_return", entityId: ret!.id, after: { number, bill: bill.number, total: ret!.total, refundMode: input.refundMode }, ip: actor.ip });
  return { ...ret!, voucherCode };
}

/** A bill by its printed number, with how much of each line can still come back. */
export async function billByNumber(tx: Tx, number: string, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const [b] = await tx.select({ id: tables.posBills.id }).from(tables.posBills).where(and(eq(tables.posBills.companyId, company.id), sql`upper(${tables.posBills.number}) = ${number.trim().toUpperCase()}`));
  if (!b) throw notFound();
  return getBill(tx, b.id);
}

/** Returns over a period, with counts by reason and condition. */
export async function listReturns(tx: Tx, q: { from: string; to: string }, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const rows = await tx.select({ r: tables.posReturns, bill: tables.posBills.number }).from(tables.posReturns)
    .innerJoin(tables.posBills, eq(tables.posBills.id, tables.posReturns.billId))
    .where(and(eq(tables.posReturns.companyId, company.id), gte(tables.posReturns.date, q.from), sql`${tables.posReturns.date} <= ${q.to}::date`))
    .orderBy(desc(tables.posReturns.createdAt));
  const tally = (k: "reason" | "grade") => {
    const m = new Map<string, { qty: Dec; value: Dec }>();
    for (const { r } of rows) for (const l of r.lines) {
      const cur = m.get(l[k]) ?? { qty: dec(0), value: dec(0) };
      m.set(l[k], { qty: cur.qty.plus(l.qty), value: cur.value.plus(l.total) });
    }
    return [...m.entries()].map(([key, v]) => ({ key, qty: v.qty.toString(), value: money(v.value) })).sort((a, b) => Number(b.value) - Number(a.value));
  };
  return {
    from: q.from, to: q.to, total: money(rows.reduce((s, x) => s.plus(x.r.total), dec(0))),
    byReason: tally("reason"), byGrade: tally("grade"),
    returns: rows.map((x) => ({ ...x.r, billNumber: x.bill })),
  };
}
