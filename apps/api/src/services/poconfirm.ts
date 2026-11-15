import { eq } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { audit } from "../lib/audit.js";
import { conflict, notFound } from "../lib/errors.js";

/**
 * Records the date a supplier has confirmed for an open purchase order, or clears it. Availability counts incoming goods on this date
 * in place of the expected date, and an order past its expected date still counts while a confirmed date stands.
 */
export async function setConfirmedDate(tx: Tx, actor: { tenantId: string; userId: string; ip?: string | undefined }, orderId: string, confirmedOn: string | null) {
  const [po] = await tx.select().from(tables.purchaseOrders).where(eq(tables.purchaseOrders.id, orderId)).for("update");
  if (!po) throw notFound();
  if (po.status !== "open" && po.status !== "partial") throw conflict("order_not_open");
  await tx.update(tables.purchaseOrders).set({ confirmedOn }).where(eq(tables.purchaseOrders.id, orderId));
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "purchase_order", entityId: orderId, before: { confirmedOn: po.confirmedOn }, after: { confirmedOn }, ip: actor.ip });
  return { id: orderId, confirmedOn };
}
