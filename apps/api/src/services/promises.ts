import { and, desc, eq } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { audit } from "../lib/audit.js";
import { badRequest, notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

export const PROMISE_CHANNELS = ["whatsapp", "phone", "visit", "other"] as const;
export const PROMISE_STATUSES = ["open", "kept", "broken"] as const;

/** The promises made to customers, newest first; filtered to one order or one customer when asked. */
export async function listPromises(tx: Tx, filter: { orderId?: string | undefined; customerId?: string | undefined; status?: string | undefined }) {
  const where = [eq(tables.promises.kind, "delivery")];
  if (filter.orderId) where.push(eq(tables.promises.orderId, filter.orderId));
  if (filter.customerId) where.push(eq(tables.promises.customerId, filter.customerId));
  if (filter.status) where.push(eq(tables.promises.status, filter.status));
  return tx.select({
    id: tables.promises.id, customerId: tables.promises.customerId, customer: tables.accounts.name, orderId: tables.promises.orderId, channel: tables.promises.channel,
    promisedOn: tables.promises.promisedOn, text: tables.promises.text, status: tables.promises.status, by: tables.users.name, at: tables.promises.at,
  }).from(tables.promises)
    .innerJoin(tables.accounts, eq(tables.accounts.id, tables.promises.customerId))
    .leftJoin(tables.users, eq(tables.users.id, tables.promises.by))
    .where(where.length ? and(...where) : undefined).orderBy(desc(tables.promises.at)).limit(200);
}

/** Writes down what was said to a customer, and by what channel, so it can be checked later. An order, when given, must belong to that customer. */
export async function createPromise(tx: Tx, actor: Actor, input: { customerId: string; orderId?: string | undefined; channel: (typeof PROMISE_CHANNELS)[number]; promisedOn?: string | undefined; text: string; kind?: "delivery" | "payment" }) {
  const company = await resolveCompany(tx);
  const [customer] = await tx.select({ id: tables.accounts.id }).from(tables.accounts).where(and(eq(tables.accounts.id, input.customerId), eq(tables.accounts.companyId, company.id)));
  if (!customer) throw notFound();
  if (input.orderId) {
    const [o] = await tx.select({ customerId: tables.salesOrders.customerId }).from(tables.salesOrders).where(and(eq(tables.salesOrders.id, input.orderId), eq(tables.salesOrders.companyId, company.id)));
    if (!o) throw notFound();
    if (o.customerId !== input.customerId) throw badRequest("order_other_customer");
  }
  const [row] = await tx.insert(tables.promises).values({
    tenantId: actor.tenantId, companyId: company.id, customerId: input.customerId, orderId: input.orderId ?? null, channel: input.channel,
    promisedOn: input.promisedOn ?? null, text: input.text.trim(), by: actor.userId, kind: input.kind ?? "delivery",
  }).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "create", entity: "promise", entityId: row!.id, after: { customerId: input.customerId, orderId: input.orderId ?? null, channel: input.channel, promisedOn: input.promisedOn ?? null }, ip: actor.ip });
  return row!;
}

/** Marks a promise kept or broken, or moves its date. */
export async function updatePromise(tx: Tx, actor: Actor, id: string, input: { status?: (typeof PROMISE_STATUSES)[number] | undefined; promisedOn?: string | undefined; text?: string | undefined }) {
  const [p] = await tx.select().from(tables.promises).where(eq(tables.promises.id, id)).for("update");
  if (!p) throw notFound();
  const set: Partial<typeof tables.promises.$inferInsert> = { updatedAt: new Date() };
  if (input.status) set.status = input.status;
  if (input.promisedOn) set.promisedOn = input.promisedOn;
  if (input.text) set.text = input.text.trim();
  const [row] = await tx.update(tables.promises).set(set).where(eq(tables.promises.id, id)).returning();
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "promise", entityId: id, before: { status: p.status, promisedOn: p.promisedOn }, after: { status: row!.status, promisedOn: row!.promisedOn }, ip: actor.ip });
  return row!;
}
