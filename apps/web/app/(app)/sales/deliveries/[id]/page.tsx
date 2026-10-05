import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { CancelDocument } from "@/components/CancelDocument";
import { DocDetail, type Doc } from "@/components/purchase/DocDetail";
import { serverApi, type Me } from "@/lib/server-api";

export default async function DeliveryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = await getTranslations();
  const [doc, me] = await Promise.all([serverApi<Doc>(`/delivery-notes/${id}`), serverApi<Me>("/auth/me")]);
  const uninvoiced = doc.lines.some((l) => Number(l.invoicedQty) < Number(l.qty));
  const noneInvoiced = doc.lines.every((l) => Number(l.invoicedQty) === 0);
  return (
    <DocDetail doc={doc} title={t("sales.deliveries.title")} back="/sales/deliveries" extraColumns={["invoicedQty"]}>
      {doc.status !== "cancelled" && uninvoiced && me.permissions.includes("sales.create") ? (
        <div className="mt-4">
          <Link href={`/sales/invoices/new?deliveryId=${doc.id}`} className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-medium text-on-primary hover:bg-primary-hover">{t("sales.deliveries.invoice")}</Link>
        </div>
      ) : null}
      {doc.status === "posted" && noneInvoiced && me.permissions.includes("sales.cancel") ? <CancelDocument path={`/delivery-notes/${doc.id}/cancel`} label={t("common.cancel")} /> : null}
    </DocDetail>
  );
}
