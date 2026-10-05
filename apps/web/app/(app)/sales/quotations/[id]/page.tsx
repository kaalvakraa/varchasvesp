import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { CancelDocument } from "@/components/CancelDocument";
import { DocDetail, type Doc } from "@/components/purchase/DocDetail";
import { QuotationStatus } from "@/components/sales/QuotationStatus";
import { todayIso } from "@/lib/format";
import { serverApi, type Me } from "@/lib/server-api";

type Quotation = Doc & { validUntil: string; convertedKind: "order" | "invoice" | null; convertedId: string | null; terms: string | null };

export default async function QuotationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = await getTranslations();
  const [doc, me] = await Promise.all([serverApi<Quotation>(`/quotations/${id}`), serverApi<Me>("/auth/me")]);
  const live = doc.status === "open" || doc.status === "accepted";
  const expired = live && doc.validUntil < todayIso();
  const can = (p: string) => me.permissions.includes(p);
  const btn = "inline-flex h-10 items-center rounded-lg px-4 text-sm font-medium";
  const validUntil = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" }).format(new Date(`${doc.validUntil}T00:00:00+05:30`));
  return (
    <DocDetail doc={{ ...doc, status: expired ? "expired" : doc.status }} title={t("sales.quotations.title")} back="/sales/quotations"
      subtitle={`${t("sales.quotations.validUntil")} ${validUntil}`}>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {live && can("sales.create") ? (
          <>
            <Link href={`/sales/orders/new?quotationId=${doc.id}`} className={`${btn} bg-primary text-on-primary hover:bg-primary-hover`}>{t("sales.quotations.toOrder")}</Link>
            <Link href={`/sales/invoices/new?quotationId=${doc.id}`} className={`${btn} border border-border bg-surface hover:bg-surface-2`}>{t("sales.quotations.toInvoice")}</Link>
          </>
        ) : null}
        <Link href={`/print/quotation/${doc.id}`} target="_blank" className={`${btn} border border-border bg-surface hover:bg-surface-2`}>{t("sales.quotations.print")}</Link>
        {live && can("sales.edit") ? <QuotationStatus id={doc.id} canAccept={doc.status === "open"} /> : null}
      </div>
      {doc.convertedKind && doc.convertedId ? (
        <p className="mt-3 text-sm">
          <Link href={`/sales/${doc.convertedKind === "order" ? "orders" : "invoices"}/${doc.convertedId}`} className="text-primary hover:underline">
            {t("sales.quotations.convertedTo", { kind: doc.convertedKind })} →
          </Link>
        </p>
      ) : null}
      {live && can("sales.cancel") ? <CancelDocument path={`/quotations/${doc.id}/cancel`} label={t("common.cancel")} /> : null}
    </DocDetail>
  );
}
