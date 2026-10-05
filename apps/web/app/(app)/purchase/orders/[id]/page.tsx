import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { CancelDocument } from "@/components/CancelDocument";
import { CloseOrder } from "@/components/purchase/CloseOrder";
import { DocDetail, type Doc } from "@/components/purchase/DocDetail";
import { serverApi, type Me } from "@/lib/server-api";

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = await getTranslations();
  const [doc, me] = await Promise.all([serverApi<Doc>(`/purchase-orders/${id}`), serverApi<Me>("/auth/me")]);
  const open = doc.status === "open" || doc.status === "partial";
  const anyReceived = doc.lines.some((l) => Number(l.receivedQty) > 0);
  const canCreate = me.permissions.includes("purchase.create");
  const btn = "inline-flex h-10 items-center rounded-lg px-4 text-sm font-medium";
  return (
    <DocDetail doc={doc} kind="orders" back="/purchase/orders" extraColumns={["receivedQty", "billedQty"]}>
      {open ? (
        <div className="mt-4 flex flex-wrap gap-3">
          {canCreate ? <Link href={`/purchase/receipts/new?orderId=${doc.id}`} className={`${btn} bg-primary text-on-primary hover:bg-primary-hover`}>{t("purchase.orders.receive")}</Link> : null}
          {canCreate ? <Link href={`/purchase/bills/new?orderId=${doc.id}`} className={`${btn} border border-border bg-surface hover:bg-surface-2`}>{t("purchase.orders.bill")}</Link> : null}
          {me.permissions.includes("purchase.edit") ? <CloseOrder id={doc.id} /> : null}
        </div>
      ) : null}
      {open && !anyReceived && me.permissions.includes("purchase.cancel") ? <CancelDocument path={`/purchase-orders/${doc.id}/cancel`} label={t("common.cancel")} /> : null}
    </DocDetail>
  );
}
