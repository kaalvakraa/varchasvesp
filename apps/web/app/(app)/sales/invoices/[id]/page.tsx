import { Printer } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { dec } from "@varchasv/domain";
import { CancelDocument } from "@/components/CancelDocument";
import { DocDetail, type Doc } from "@/components/purchase/DocDetail";
import { CreditNoteForm } from "@/components/sales/CreditNoteForm";
import { EinvoicePanel, type EinvoiceState } from "@/components/sales/EinvoicePanel";
import { InvoiceWarnings } from "@/components/sales/InvoiceWarnings";
import { SendWhatsApp } from "@/components/sharing/SendWhatsApp";
import { serverApi, type Me } from "@/lib/server-api";

type Invoice = Doc & EinvoiceState & { voucherId: string | null; dueOn: string | null; customerPhone: string | null; placeOfSupply: string; lines: (Doc["lines"][number] & { kind: string })[] };

export default async function InvoicePage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ w?: string }> }) {
  const { id } = await params;
  const { w } = await searchParams;
  const t = await getTranslations();
  const [inv, me] = await Promise.all([serverApi<Invoice>(`/sales-invoices/${id}`), serverApi<Me>("/auth/me")]);
  const posted = inv.status === "posted";
  const returnable = inv.lines.filter((l) => dec(l.qty).gt(l.returnedQty ?? "0"));
  let warnings: { code: string; lineNo?: number; detail?: string }[] = [];
  try { warnings = w ? JSON.parse(w) : []; } catch { /* ignore a mangled link */ }

  return (
    <DocDetail doc={inv} title={t("sales.invoices.title")} back="/sales/invoices" extraColumns={["returnedQty"]}
      subtitle={[`${t("sales.placeOfSupply")} ${inv.placeOfSupply}`, inv.dueOn ? `${t("sales.invoices.dueOn")} ${inv.dueOn}` : null].filter(Boolean).join(" · ")}>
      <InvoiceWarnings warnings={warnings} />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Link href={`/print/invoice/${inv.id}`} target="_blank" className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium hover:bg-surface-2">
          <Printer className="size-4" aria-hidden />{t("sales.invoices.print")}
        </Link>
        <Link href={`/print/packing-slip/${inv.id}`} target="_blank" className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium hover:bg-surface-2">
          <Printer className="size-4" aria-hidden />{t("sales.invoices.packingSlip")}
        </Link>
        <Link href={`/print/parcel-labels/${inv.id}`} target="_blank" className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium hover:bg-surface-2">
          <Printer className="size-4" aria-hidden />{t("parcelLabels.link")}
        </Link>
        <Link href={`/print/box-label/${inv.id}`} target="_blank" className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium hover:bg-surface-2">
          <Printer className="size-4" aria-hidden />{t("boxLabel.link")}
        </Link>
        {posted && me.permissions.includes("sales.create") ? <SendWhatsApp endpoint={`/sales-invoices/${inv.id}/send`} phone={inv.customerPhone} /> : null}
        {inv.voucherId ? <Link href={`/accounts/vouchers/${inv.voucherId}`} className="text-sm text-primary hover:underline">{t("nav.vouchers")} →</Link> : null}
      </div>
      <EinvoicePanel invoice={inv} canSubmit={me.permissions.includes("gst.submit")} canCancel={me.permissions.includes("gst.cancel")} hasGoods={inv.lines.some((l) => l.kind === "goods")} />
      {posted && returnable.length && me.permissions.includes("sales.create") ? (
        <CreditNoteForm invoiceId={inv.id} lines={returnable.map((l) => ({ id: l.id, itemName: l.itemName, itemNameHi: l.itemNameHi, max: dec(l.qty).minus(l.returnedQty ?? "0").toString(), rate: l.rate }))} />
      ) : null}
      {posted && inv.einvoiceStatus !== "generated" && me.permissions.includes("sales.cancel") ? <CancelDocument path={`/sales-invoices/${inv.id}/cancel`} label={t("common.cancel")} /> : null}
    </DocDetail>
  );
}
