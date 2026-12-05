import { sql } from "drizzle-orm";
import type { Tx } from "@varchasv/db";

export const WHATSAPP_RECEIPT_STATUSES = ["sent", "delivered", "read", "failed"] as const;
type WhatsAppReceiptStatus = (typeof WHATSAPP_RECEIPT_STATUSES)[number];

export async function lockDeliveryReceipt(tx: Tx, providerId: string, sender?: { tenantId: string; phoneId: string }) {
  const scope = sender ? `whatsapp-receipt:${sender.tenantId}:${sender.phoneId}:` : "comm-receipt:";
  await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${scope + providerId}, 0))`);
}

export async function reconcileDeliveryReceipt(tx: Tx, providerId: string, phoneId?: string) {
  const statement = phoneId ? sql`reconcile_whatsapp_receipt(${phoneId}, ${providerId})` : sql`reconcile_comm_receipt(${providerId})`;
  const rows = await tx.execute<{ status: WhatsAppReceiptStatus | null }>(sql`select ${statement} as status`);
  return rows[0]?.status ?? null;
}

export async function retainWhatsAppReceipt(tx: Tx, sender: { tenantId: string; phoneId: string }, receipt: {
  id: string; status: WhatsAppReceiptStatus; occurredAt: Date; error: string | null;
}) {
  await lockDeliveryReceipt(tx, receipt.id, sender);
  await tx.execute(sql`
    insert into comm_whatsapp_receipts (tenant_id, sender_id, provider_id, status, occurred_at, error)
    values (${sender.tenantId}, ${sender.phoneId}, ${receipt.id}, ${receipt.status}, ${receipt.occurredAt.toISOString()}::timestamptz, ${receipt.error})
    on conflict (tenant_id, sender_id, provider_id, status) do update
    set occurred_at = excluded.occurred_at, error = excluded.error
    where excluded.occurred_at < comm_whatsapp_receipts.occurred_at
  `);
  return reconcileDeliveryReceipt(tx, receipt.id, sender.phoneId);
}
