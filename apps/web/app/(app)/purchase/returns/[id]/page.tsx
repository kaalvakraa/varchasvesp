import { getTranslations } from "next-intl/server";
import { CancelDocument } from "@/components/CancelDocument";
import { DocDetail, type Doc } from "@/components/purchase/DocDetail";
import { loadPurchaseFlow, PurchaseFlowBar } from "@/components/purchase/PurchaseFlowBar";
import { PurchaseWarnings } from "@/components/purchase/PurchaseWarnings";
import { parseSavedWarnings } from "@/lib/saved-warnings";
import { documentTitle, serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return documentTitle(`/purchase-returns/${encodeURIComponent((await params).id)}`);
}

export default async function ReturnPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ w?: string }> }) {
  const { id } = await params;
  const { w } = await searchParams;
  const t = await getTranslations();
  const [doc, me, flow] = await Promise.all([serverApi<Doc & { reason: string; supplierNoteNo: string | null }>(`/purchase-returns/${id}`), serverApi<Me>("/auth/me"), loadPurchaseFlow("return", id)]);
  return (
    <DocDetail doc={{ ...doc, narration: doc.reason }} kind="returns" back="/purchase/returns" {...(doc.supplierNoteNo ? { subtitle: `${t("purchase.returns.supplierNoteNo")} ${doc.supplierNoteNo}` } : {})} flow={<PurchaseFlowBar flow={flow} kind="return" docId={doc.id} />}>
      <PurchaseWarnings warnings={parseSavedWarnings(w)} />
      {doc.status === "posted" && me.permissions.includes("purchase.cancel") ? <CancelDocument path={`/purchase-returns/${doc.id}/cancel`} label={t("common.cancel")} /> : null}
    </DocDetail>
  );
}
