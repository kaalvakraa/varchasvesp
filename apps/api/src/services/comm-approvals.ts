import { randomBytes } from "node:crypto";
import { and, asc, eq, gt } from "drizzle-orm";
import { tables, withTenant, type Db, type Tx } from "@varchasv/db";
import { messenger } from "../integrations/messaging.js";
import { conflict, forbidden, notFound } from "../lib/errors.js";
import { hashToken } from "../lib/session.js";
import { resolveCompany } from "./accounting.js";
import { commSettings, contactKey } from "./comms.js";
import { decidePurchaseOrder } from "./purchasing.js";

const APPROVAL_MINUTES = 5;

async function orderSnapshot(tx: Tx, companyId: string, orderId: string) {
  const [order] = await tx.select().from(tables.purchaseOrders).where(and(
    eq(tables.purchaseOrders.id, orderId), eq(tables.purchaseOrders.companyId, companyId),
  )).for("update");
  if (!order) throw notFound();
  const lines = await tx.select().from(tables.purchaseOrderLines).where(eq(tables.purchaseOrderLines.orderId, orderId))
    .orderBy(asc(tables.purchaseOrderLines.lineNo));
  return { pending: order.approvalStatus === "pending" && order.status === "open", fingerprint: hashToken(JSON.stringify({ order, lines })) };
}

export function purchaseApprovalCode(text: string): string | null {
  return /^\s*APPROVE\s+([A-Za-z0-9_-]{22})\s*$/i.exec(text)?.[1] ?? null;
}

export async function issuePurchaseApproval(tx: Tx, identity: { tenantId: string; userId: string; sessionHash: string; role: string | null }, orderId: string) {
  if (identity.role !== "owner") throw forbidden("missing_permission");
  const settings = await commSettings(tx);
  const sender = contactKey("whatsapp", settings.ownerPhone ?? "");
  if (!sender || messenger.name !== "whatsapp" || settings.whatsappPhoneId !== process.env.WHATSAPP_PHONE_ID ||
    identity.tenantId !== process.env.WHATSAPP_TENANT_ID) throw conflict("whatsapp_approval_not_configured");
  const company = await resolveCompany(tx);
  const order = await orderSnapshot(tx, company.id, orderId);
  if (!order.pending) throw conflict("order_not_waiting");
  const code = randomBytes(16).toString("base64url");
  const expiresAt = new Date(Date.now() + APPROVAL_MINUTES * 60_000);
  await tx.insert(tables.commPurchaseApprovals).values({
    tokenHash: hashToken(code), tenantId: identity.tenantId, companyId: company.id, orderId,
    userId: identity.userId, sessionHash: identity.sessionHash, sender, fingerprint: order.fingerprint, expiresAt,
  });
  return { reply: `APPROVE ${code}`, expiresAt: expiresAt.toISOString() };
}

/** Called only for a verified provider webhook addressed to the installation's registered number. */
export async function applyPurchaseApproval(db: Db, input: { phoneId: string; from: string; code: string }) {
  const tenantId = process.env.WHATSAPP_TENANT_ID;
  const sender = contactKey("whatsapp", input.from);
  if (!tenantId || !sender || messenger.name !== "whatsapp" || input.phoneId !== process.env.WHATSAPP_PHONE_ID) return false;
  return withTenant(db, tenantId, async (tx) => {
    const tokenHash = hashToken(input.code);
    const [token] = await tx.select().from(tables.commPurchaseApprovals)
      .where(and(eq(tables.commPurchaseApprovals.tokenHash, tokenHash), eq(tables.commPurchaseApprovals.sender, sender))).for("update");
    if (!token || token.usedAt || token.expiresAt.getTime() <= Date.now()) return false;
    const settings = await commSettings(tx);
    if (settings.companyId !== token.companyId || settings.whatsappPhoneId !== input.phoneId ||
      contactKey("whatsapp", settings.ownerPhone ?? "") !== sender) return false;
    const [session] = await tx.select({ tokenHash: tables.sessions.tokenHash }).from(tables.sessions).where(and(
      eq(tables.sessions.tokenHash, token.sessionHash), eq(tables.sessions.tenantId, tenantId), eq(tables.sessions.userId, token.userId),
      gt(tables.sessions.expiresAt, new Date()),
    )).for("share");
    const [membership] = await tx.select({ key: tables.roles.key, permissions: tables.roles.permissions }).from(tables.memberships)
      .innerJoin(tables.roles, eq(tables.roles.id, tables.memberships.roleId))
      .where(and(eq(tables.memberships.tenantId, tenantId), eq(tables.memberships.userId, token.userId), eq(tables.memberships.status, "active"))).for("share");
    if (!session || membership?.key !== "owner" || !membership.permissions.includes("purchase.approve")) return false;
    const snapshot = await orderSnapshot(tx, token.companyId, token.orderId);
    if (!snapshot.pending || snapshot.fingerprint !== token.fingerprint) return false;
    await decidePurchaseOrder(tx, { tenantId, userId: token.userId }, token.orderId, "approve", "Approved using a verified WhatsApp reply", membership.key);
    await tx.update(tables.commPurchaseApprovals).set({ usedAt: new Date() }).where(eq(tables.commPurchaseApprovals.tokenHash, tokenHash));
    return true;
  });
}
