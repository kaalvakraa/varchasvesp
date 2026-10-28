import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { withTenant, type Db } from "@varchasv/db";
import { can, requireTenant } from "../plugins/auth.js";
import {
  addKot, billOrder, cancelOrder, closeSession, createBill, dailySummary, getBill, getOrder, getSession, kitchenQueue, listBills, listTables, listTerminals,
  loyaltyMember, openOrder, openSession, posSettings, savePosSettings, saveTable, saveTerminal, setKotStatus, voidBill,
  billByNumber, createPosReturn, listReturns, RETURN_GRADES, RETURN_REASONS,
} from "../services/pos.js";
import { resolveCompany } from "../services/accounting.js";
import { listSchemes, resolvedSchemes, saveScheme } from "../services/schemes.js";
import { SCHEME_KINDS } from "@varchasv/domain";

const IsoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "invalid_date");
const Qty = z.union([z.string().regex(/^\d+(\.\d{1,4})?$/, "invalid_qty"), z.number().positive()]).transform(String);
const Money = z.union([z.string().regex(/^\d+(\.\d{1,2})?$/, "invalid_amount"), z.number().nonnegative()]).transform(String);
const Pct = z.union([z.string().regex(/^\d+(\.\d{1,2})?$/, "invalid_pct"), z.number().min(0).max(100)]).transform(String);
const IdParam = z.object({ id: z.uuid() });
const Phone = z.string().regex(/^[6-9]\d{9}$/, "invalid_phone");
export const Payment = z.object({ mode: z.enum(["cash", "upi", "card", "credit"]), amount: Money, reference: z.string().trim().max(40).optional() });
export const BillFields = z.object({
  billDiscount: Money.optional(), serviceCharge: z.boolean().optional(), redeemPoints: z.number().int().min(0).optional(),
  customerPhone: Phone.optional(), customerName: z.string().trim().max(80).optional(), customerAccountId: z.uuid().optional(),
  // Empty when gift vouchers pay the whole bill.
  payments: z.array(Payment).max(6),
  couponCode: z.string().trim().min(1).max(20).optional(), cardNumber: z.string().trim().min(1).max(20).optional(), referredBy: Phone.optional(),
  giftVouchers: z.array(z.object({ code: z.string().trim().min(4).max(16), amount: Money })).max(5).optional(),
});
export const BillLine = z.object({ itemId: z.uuid(), qty: Qty, price: Money.optional(), discount: Money.optional() });

export async function posRoutes(app: FastifyInstance, { db }: { db: Db }) {
  const actor = (auth: { tenantId: string; user: { id: string } }, ip: string) => ({ tenantId: auth.tenantId, userId: auth.user.id, ip });
  const run = <T>(req: Parameters<typeof requireTenant>[0], fn: (tx: Parameters<Parameters<typeof withTenant>[2]>[0], a: ReturnType<typeof actor>) => Promise<T>) => {
    const auth = requireTenant(req);
    return withTenant(db, auth.tenantId, (tx) => fn(tx, actor(auth, req.ip)));
  };

  // Store schemes: the list to manage, and the switched-on ones resolved to item ids for the counter.
  const SchemeBody = z.object({
    name: z.string().trim().min(1).max(60), kind: z.enum(SCHEME_KINDS), startsOn: IsoDate.nullish(), endsOn: IsoDate.nullish(), active: z.boolean().optional(),
    scope: z.object({
      itemIds: z.array(z.uuid()).max(2000).optional(), styleIds: z.array(z.uuid()).max(500).optional(),
      brands: z.array(z.string().trim().max(60)).max(50).optional(), categories: z.array(z.string().trim().max(60)).max(50).optional(),
    }).optional(),
    pct: Pct.nullish(), amount: Money.nullish(), minValue: Money.nullish(),
    buy: z.number().int().min(1).max(50).nullish(), get: z.number().int().min(1).max(50).nullish(),
    slabs: z.array(z.object({ from: Money, pct: Pct })).max(10).nullish(),
    comboPrice: Money.nullish(), comboItems: z.array(z.object({ itemId: z.uuid(), qty: z.number().int().min(1).max(100) })).max(20).nullish(),
  });
  app.get("/schemes", { preHandler: can("sales.view") }, async (req) => run(req, (tx) => listSchemes(tx)));
  app.get("/pos/schemes", { preHandler: can("sales.view") }, async (req) => run(req, async (tx) => resolvedSchemes(tx, (await resolveCompany(tx)).id)));
  app.post("/schemes", { preHandler: can("sales.edit") }, async (req, reply) => {
    const body = SchemeBody.parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => saveScheme(tx, a, body)));
  });
  app.put("/schemes/:id", { preHandler: can("sales.edit") }, async (req) => {
    const body = SchemeBody.parse(req.body);
    return run(req, (tx, a) => saveScheme(tx, a, body, IdParam.parse(req.params).id));
  });

  app.get("/pos/settings", { preHandler: can("sales.view") }, async (req) => run(req, async (tx) => posSettings(tx, (await resolveCompany(tx)).id)));
  app.put("/pos/settings", { preHandler: can("sales.edit") }, async (req) => {
    const body = z.object({
      pricesIncludeTax: z.boolean().optional(), serviceChargePct: Pct.optional(), serviceChargeGstRate: Pct.optional(), restaurant: z.boolean().optional(),
      loyaltyEnabled: z.boolean().optional(), loyaltyPointsPer100: z.number().int().min(0).max(100).optional(), loyaltyPointValue: Money.optional(),
      loyaltyMaxRedeemPct: Pct.optional(), referralPoints: z.number().int().min(0).max(100000).optional(), receiptFooter: z.string().max(300).nullable().optional(),
    }).parse(req.body);
    return run(req, (tx, a) => savePosSettings(tx, a, body));
  });

  const Terminal = z.object({ name: z.string().trim().min(2).max(60), warehouseId: z.uuid().optional(), deviceId: z.uuid().nullable().optional(), archived: z.boolean().optional() });
  app.get("/pos/terminals", { preHandler: can("sales.view") }, async (req) => run(req, (tx) => listTerminals(tx)));
  app.post("/pos/terminals", { preHandler: can("sales.edit") }, async (req, reply) => reply.code(201).send(await run(req, (tx, a) => saveTerminal(tx, a, Terminal.parse(req.body)))));
  app.put("/pos/terminals/:id", { preHandler: can("sales.edit") }, async (req) => run(req, (tx, a) => saveTerminal(tx, a, Terminal.parse(req.body), IdParam.parse(req.params).id)));

  const Table = z.object({ name: z.string().trim().min(1).max(20), area: z.string().trim().max(30).optional(), seats: z.number().int().min(1).max(50).optional(), archived: z.boolean().optional() });
  app.get("/pos/tables", { preHandler: can("sales.view") }, async (req) => run(req, (tx) => listTables(tx)));
  app.post("/pos/tables", { preHandler: can("sales.edit") }, async (req, reply) => reply.code(201).send(await run(req, (tx, a) => saveTable(tx, a, Table.parse(req.body)))));
  app.put("/pos/tables/:id", { preHandler: can("sales.edit") }, async (req) => run(req, (tx, a) => saveTable(tx, a, Table.parse(req.body), IdParam.parse(req.params).id)));

  app.post("/pos/sessions", { preHandler: can("sales.create") }, async (req, reply) => {
    const body = z.object({ terminalId: z.uuid(), openingCash: Money.default("0") }).parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => openSession(tx, a, body.terminalId, body.openingCash)));
  });
  app.get("/pos/sessions/:id", { preHandler: can("sales.view") }, async (req) => run(req, (tx) => getSession(tx, IdParam.parse(req.params).id)));
  app.post("/pos/sessions/:id/close", { preHandler: can("sales.create") }, async (req) => {
    const { countedCash } = z.object({ countedCash: Money }).parse(req.body);
    return run(req, (tx, a) => closeSession(tx, a, IdParam.parse(req.params).id, countedCash));
  });

  app.get("/pos/bills", { preHandler: can("sales.view") }, async (req) => {
    const q = z.object({ date: IsoDate.optional(), terminalId: z.uuid().optional(), sessionId: z.uuid().optional() }).parse(req.query);
    return run(req, (tx) => listBills(tx, q));
  });
  app.get("/pos/bills/lookup", { preHandler: can("sales.view") }, async (req) => {
    const { number } = z.object({ number: z.string().trim().min(3).max(16) }).parse(req.query);
    return run(req, (tx) => billByNumber(tx, number));
  });
  // Returns and exchanges: goods back against a bill, refunded or given as store credit.
  app.post("/pos/returns", { preHandler: can("sales.create") }, async (req, reply) => {
    const body = z.object({
      billId: z.uuid(), terminalId: z.uuid(), refundMode: z.enum(["cash", "upi", "card", "voucher"]),
      lines: z.array(z.object({ lineId: z.uuid(), qty: Qty, reason: z.enum(RETURN_REASONS), grade: z.enum(RETURN_GRADES) })).min(1).max(300),
    }).parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => createPosReturn(tx, a, body)));
  });
  app.get("/pos/returns", { preHandler: can("sales.view") }, async (req) => {
    const q = z.object({ from: IsoDate.optional(), to: IsoDate.optional() }).parse(req.query);
    const today = new Date().toISOString().slice(0, 10);
    return run(req, (tx) => listReturns(tx, { from: q.from ?? today, to: q.to ?? today }));
  });
  app.get("/pos/bills/:id", { preHandler: can("sales.view") }, async (req) => run(req, (tx) => getBill(tx, IdParam.parse(req.params).id)));
  app.post("/pos/bills", { preHandler: can("sales.create") }, async (req, reply) => {
    const body = BillFields.extend({ terminalId: z.uuid(), lines: z.array(BillLine).min(1).max(300) }).parse(req.body);
    const r = await run(req, (tx, a) => createBill(tx, a, body));
    return reply.code(201).send({ ...r.bill, warnings: r.warnings });
  });
  app.post("/pos/bills/:id/void", { preHandler: can("sales.cancel") }, async (req) => {
    const { reason } = z.object({ reason: z.string().trim().min(3).max(300) }).parse(req.body);
    await run(req, (tx, a) => voidBill(tx, a, IdParam.parse(req.params).id, reason));
    return { ok: true };
  });
  app.get("/pos/summary", { preHandler: can("sales.view") }, async (req) => {
    const q = z.object({ date: IsoDate, terminalId: z.uuid().optional() }).parse(req.query);
    return run(req, (tx) => dailySummary(tx, q.date, q.terminalId));
  });
  app.get("/pos/loyalty/:phone", { preHandler: can("sales.view") }, async (req) => {
    const { phone } = z.object({ phone: Phone }).parse(req.params);
    return run(req, async (tx) => (await loyaltyMember(tx, phone)) ?? { phone, points: 0, name: null });
  });

  // ---- restaurant ----------------------------------------------------------------------------------
  app.post("/pos/orders", { preHandler: can("sales.create") }, async (req, reply) => {
    const body = z.object({ terminalId: z.uuid(), tableId: z.uuid().optional(), covers: z.number().int().min(1).max(100).optional() }).parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => openOrder(tx, a, body)));
  });
  app.get("/pos/orders/:id", { preHandler: can("sales.view") }, async (req) => run(req, (tx) => getOrder(tx, IdParam.parse(req.params).id)));
  app.post("/pos/orders/:id/kots", { preHandler: can("sales.create") }, async (req, reply) => {
    const { lines } = z.object({ lines: z.array(z.object({ itemId: z.uuid(), qty: Qty, note: z.string().trim().max(80).optional() })).min(1).max(100) }).parse(req.body);
    return reply.code(201).send(await run(req, (tx, a) => addKot(tx, a, IdParam.parse(req.params).id, lines)));
  });
  app.post("/pos/kots/:id/status", { preHandler: can("sales.create") }, async (req) => {
    const { status } = z.object({ status: z.enum(["preparing", "ready", "served", "cancelled"]) }).parse(req.body);
    await run(req, (tx) => setKotStatus(tx, IdParam.parse(req.params).id, status));
    return { ok: true };
  });
  app.get("/pos/kitchen", { preHandler: can("sales.view") }, async (req) => run(req, async (tx) => (await kitchenQueue(tx)).map((r) => ({ ...r.kot, table: r.table }))));
  app.post("/pos/orders/:id/bill", { preHandler: can("sales.create") }, async (req, reply) => {
    const body = BillFields.parse(req.body);
    const r = await run(req, (tx, a) => billOrder(tx, a, IdParam.parse(req.params).id, body));
    return reply.code(201).send({ ...r.bill, warnings: r.warnings });
  });
  app.post("/pos/orders/:id/cancel", { preHandler: can("sales.cancel") }, async (req) => {
    await run(req, (tx, a) => cancelOrder(tx, a, IdParam.parse(req.params).id));
    return { ok: true };
  });
}
