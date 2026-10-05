import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { CancelDocument } from "@/components/CancelDocument";
import { DocDetail, type Doc } from "@/components/purchase/DocDetail";
import { serverApi, type Me } from "@/lib/server-api";

export default async function ReceiptPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = await getTranslations();
  const [doc, me] = await Promise.all([serverApi<Doc & { supplierChallan: string | null }>(`/goods-receipts/${id}`), serverApi<Me>("/auth/me")]);
  const unbilled = doc.lines.some((l) => Number(l.billedQty) < Number(l.qty));
  const noneBilled = doc.lines.every((l) => Number(l.billedQty) === 0);
  return (
    <DocDetail doc={doc} kind="receipts" back="/purchase/receipts" extraColumns={["billedQty"]} subtitle={doc.supplierChallan ? `${t("purchase.receipts.challan")} ${doc.supplierChallan}` : undefined}>
      {doc.status !== "cancelled" && unbilled && me.permissions.includes("purchase.create") ? (
        <div className="mt-4">
          <Link href={`/purchase/bills/new?receiptId=${doc.id}`} className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-medium text-on-primary hover:bg-primary-hover">{t("purchase.receipts.bill")}</Link>
        </div>
      ) : null}
      {doc.status === "posted" && noneBilled && me.permissions.includes("purchase.cancel") ? <CancelDocument path={`/goods-receipts/${doc.id}/cancel`} label={t("common.cancel")} /> : null}
    </DocDetail>
  );
}
