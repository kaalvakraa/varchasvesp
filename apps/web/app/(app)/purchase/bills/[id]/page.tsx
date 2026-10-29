import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { dec } from "@varchasv/domain";
import { CancelDocument } from "@/components/CancelDocument";
import { DocDetail, type Doc } from "@/components/purchase/DocDetail";
import { ReturnForm } from "@/components/purchase/ReturnForm";
import { serverApi, type Me } from "@/lib/server-api";

type Bill = Doc & { supplierInvoiceNo: string; supplierInvoiceDate: string; reverseCharge: boolean; voucherId: string | null };

export default async function BillPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = await getTranslations();
  const [bill, me] = await Promise.all([serverApi<Bill>(`/purchase-bills/${id}`), serverApi<Me>("/auth/me")]);
  const returnable = bill.lines.filter((l) => dec(l.qty).gt(l.returnedQty ?? "0"));
  const posted = bill.status === "posted";
  return (
    <DocDetail doc={bill} kind="bills" back="/purchase/bills" extraColumns={["returnedQty"]}
      subtitle={`${t("purchase.bills.invoiceNo")} ${bill.supplierInvoiceNo}${bill.reverseCharge ? " · RCM" : ""}`}>
      <p className="mt-3 flex flex-wrap gap-4 text-sm">
        {bill.voucherId ? <Link href={`/accounts/vouchers/${bill.voucherId}`} className="text-primary hover:underline">{t("nav.vouchers")} →</Link> : null}
        {posted ? <Link href={`/inventory/labels?bill=${bill.id}`} className="text-primary hover:underline">{t("labels.forBill")} →</Link> : null}
      </p>
      {posted && returnable.length && me.permissions.includes("purchase.create") ? (
        <ReturnForm billId={bill.id} lines={returnable.map((l) => ({ id: l.id, itemName: l.itemName, itemNameHi: l.itemNameHi, max: dec(l.qty).minus(l.returnedQty ?? "0").toString() }))} />
      ) : null}
      {posted && me.permissions.includes("purchase.cancel") ? <CancelDocument path={`/purchase-bills/${bill.id}/cancel`} label={t("common.cancel")} /> : null}
    </DocDetail>
  );
}
