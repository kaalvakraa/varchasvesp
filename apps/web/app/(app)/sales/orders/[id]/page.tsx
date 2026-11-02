import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { CancelDocument } from "@/components/CancelDocument";
import { CloseOrder } from "@/components/purchase/CloseOrder";
import { DocDetail, type Doc } from "@/components/purchase/DocDetail";
import { serverApi, type Me } from "@/lib/server-api";

export default async function SalesOrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = await getTranslations();
  const [doc, me] = await Promise.all([serverApi<Doc & { customerReference: string | null }>(`/sales-orders/${id}`), serverApi<Me>("/auth/me")]);
  const open = doc.status === "open" || doc.status === "partial";
  const anyOut = doc.lines.some((l) => Number(l.deliveredQty) > 0 || Number(l.invoicedQty) > 0);
  const btn = "inline-flex h-10 items-center rounded-lg px-4 text-sm font-medium";
  return (
    <DocDetail doc={doc} title={t("sales.orders.title")} back="/sales/orders" extraColumns={["deliveredQty", "invoicedQty"]}
      subtitle={doc.customerReference ? `${t("sales.orders.customerRef")} ${doc.customerReference}` : undefined}>
      {open ? (
        <div className="mt-4 flex flex-wrap gap-3">
          {me.permissions.includes("sales.create") ? <Link href={`/sales/deliveries/new?orderId=${doc.id}`} className={`${btn} bg-primary text-on-primary hover:bg-primary-hover`}>{t("sales.orders.deliver")}</Link> : null}
          {me.permissions.includes("sales.create") ? <Link href={`/sales/delivery-orders/new?orderId=${doc.id}`} className={`${btn} border border-border bg-surface hover:bg-surface-2`}>{t("deliveryOrders.fromOrderButton")}</Link> : null}
          {me.permissions.includes("sales.create") ? <Link href={`/sales/invoices/new?orderId=${doc.id}`} className={`${btn} border border-border bg-surface hover:bg-surface-2`}>{t("sales.orders.invoice")}</Link> : null}
          {me.permissions.includes("sales.edit") ? <CloseOrder id={doc.id} path="/sales-orders" label={t("sales.orders.close")} /> : null}
        </div>
      ) : null}
      {open && !anyOut && me.permissions.includes("sales.cancel") ? <CancelDocument path={`/sales-orders/${doc.id}/cancel`} label={t("common.cancel")} /> : null}
    </DocDetail>
  );
}
