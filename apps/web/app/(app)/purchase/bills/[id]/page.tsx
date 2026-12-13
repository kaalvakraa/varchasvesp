import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { dec } from "@varchasv/domain";
import { CancelDocument } from "@/components/CancelDocument";
import { BillMatchStatus } from "@/components/purchase/BillMatchStatus";
import { DocDetail, type Doc } from "@/components/purchase/DocDetail";
import { loadPurchaseFlow, PurchaseFlowBar } from "@/components/purchase/PurchaseFlowBar";
import { PurchaseWarnings } from "@/components/purchase/PurchaseWarnings";
import { ReturnForm } from "@/components/purchase/ReturnForm";
import { paySupplierHref } from "@/lib/purchase-flow";
import { parseSavedWarnings } from "@/lib/saved-warnings";
import { documentTitle, serverApi, type Me } from "@/lib/server-api";

type Bill = Doc & { supplierInvoiceNo: string; supplierInvoiceDate: string; reverseCharge: boolean; voucherId: string | null; matchStatus: "unchecked" | "matched" | "exception"; paymentHold: boolean; holdReason: string | null; holdOverrideReason: string | null };

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return documentTitle(`/purchase-bills/${encodeURIComponent((await params).id)}`);
}

export default async function BillPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ creditNote?: string; w?: string }> }) {
  const { id } = await params;
  const { creditNote, w } = await searchParams;
  const t = await getTranslations();
  const [bill, me, flow, shortages] = await Promise.all([serverApi<Bill>(`/purchase-bills/${id}`), serverApi<Me>("/auth/me"), loadPurchaseFlow("bill", id), serverApi<{ billLineId: string; itemName: string; itemNameHi: string | null; available: string }[]>(`/purchase-bills/${id}/shortages`)]);
  const returnable = bill.lines.filter((l) => dec(l.qty).gt(l.returnedQty ?? "0"));
  const posted = bill.status === "posted";
  const payHref = flow ? paySupplierHref(flow) : null;
  return (
    <DocDetail doc={bill} kind="bills" back="/purchase/bills" extraColumns={["returnedQty"]} flow={<PurchaseFlowBar flow={flow} kind="bill" docId={bill.id} permissions={me.permissions} />}
      subtitle={`${t("purchase.bills.invoiceNo")} ${bill.supplierInvoiceNo}${bill.reverseCharge ? " · RCM" : ""}`}>
      <PurchaseWarnings warnings={parseSavedWarnings(w)} />
      {posted ? <BillMatchStatus bill={{ id: bill.id, matchStatus: bill.matchStatus, paymentHold: bill.paymentHold, holdReason: bill.holdReason, holdOverrideReason: bill.holdOverrideReason }} canRelease={me.permissions.includes("purchase.approve")} /> : null}
      {posted && payHref && me.permissions.includes("accounts.create") ? (
        <div className="mt-4">
          <Link href={payHref} className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-medium text-on-primary hover:bg-primary-hover">{t("purchaseFlow.action.paySupplier")}</Link>
        </div>
      ) : null}
      <p className="mt-3 flex flex-wrap gap-4 text-sm">
        {bill.voucherId ? <Link href={`/accounts/vouchers/${bill.voucherId}`} className="text-primary hover:underline">{t("nav.vouchers")} →</Link> : null}
        {posted ? <Link href={`/inventory/labels?bill=${bill.id}`} className="text-primary hover:underline">{t("labels.forBill")} →</Link> : null}
      </p>
      {posted && returnable.length && me.permissions.includes("purchase.create") ? (
        <ReturnForm billId={bill.id} {...(creditNote ? { defaultNoteNo: creditNote.slice(0, 60), defaultOpen: true } : {})} lines={returnable.map((l) => ({ id: l.id, itemName: l.itemName, itemNameHi: l.itemNameHi, max: dec(l.qty).minus(l.returnedQty ?? "0").toString() }))} />
      ) : null}
      {posted && shortages.length && me.permissions.includes("purchase.create") ? (
        <ReturnForm shortage billId={bill.id} lines={shortages.map((x) => ({ id: x.billLineId, itemName: x.itemName, itemNameHi: x.itemNameHi, max: x.available }))} />
      ) : null}
      {posted && me.permissions.includes("purchase.cancel") ? <CancelDocument path={`/purchase-bills/${bill.id}/cancel`} label={t("common.cancel")} /> : null}
    </DocDetail>
  );
}
