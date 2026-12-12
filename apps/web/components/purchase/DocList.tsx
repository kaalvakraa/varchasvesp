import { Plus } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { DataTable, type Column, type Row, type Tone } from "../data/DataTable";
import { DateFilter } from "../DateFilter";
import { Card, PageHeader } from "../ui";
import { rupees } from "@/lib/format";
import { LIST_LIMIT, range } from "@/lib/lists";
import { serverApi, type Me } from "@/lib/server-api";

interface Doc { id: string; number: string; date: string; supplierName: string; status: string; total?: string; supplierInvoiceNo?: string; supplierChallan?: string | null }
interface BillDraft { id: string; source: string; state: string; reading: { fields: { vendorName: string | null; invoiceNo: string | null } | null } | null }

/** List screen shared by purchase orders, goods receipts, bills and returns. */
export async function DocList({ kind, from, to, supplierId, creditNote }: { kind: "orders" | "receipts" | "bills" | "returns"; from?: string; to?: string; supplierId?: string; creditNote?: { ref: string; amount?: string } }) {
  const t = await getTranslations();
  const endpoint = { orders: "/purchase-orders", receipts: "/goods-receipts", bills: "/purchase-bills", returns: "/purchase-returns" }[kind];
  const query = new URLSearchParams(range(from, to).slice(1));
  if (supplierId && /^[0-9a-f-]{36}$/i.test(supplierId)) query.set("supplierId", supplierId);
  const [rows, me] = await Promise.all([serverApi<Doc[]>(`${endpoint}${query.size ? `?${query}` : ""}`), serverApi<Me>("/auth/me")]);
  const draftRows = kind === "bills" ? (await serverApi<{ drafts: BillDraft[] }>("/purchase-bill-drafts")).drafts : [];
  // A supplier's credit note being entered: each bill links to its own page with the credit note's number carried across.
  const billHref = (id: string) => `/purchase/${kind}/${id}${kind === "bills" && creditNote ? `?creditNote=${encodeURIComponent(creditNote.ref)}` : ""}`;
  const newHref = kind === "returns" ? null : `/purchase/${kind}/new`;
  const showTotal = kind !== "receipts";
  // Searchable, filterable and exportable like every other register.
  const columns: Column[] = [
    { key: "date", label: t("common.date"), type: "date" }, { key: "number", label: t("vouchers.number"), type: "link" }, { key: "supplier", label: t("purchase.supplier") },
    ...(kind === "bills" ? [{ key: "invoiceNo", label: t("purchase.bills.invoiceNo") }] : []),
    ...(kind === "receipts" ? [{ key: "challan", label: t("purchase.receipts.challan") }] : []),
    { key: "status", label: t("purchase.status"), type: "status" },
    ...(showTotal ? [{ key: "total", label: t("purchase.total"), type: "money" as const }] : []),
  ];
  const tone = (st: string): Tone => (st === "open" || st === "posted" ? "info" : st === "partial" ? "warning" : st === "received" || st === "billed" ? "success" : st === "cancelled" ? "danger" : "neutral");
  const data: Row[] = rows.map((d) => ({
    id: d.id, href: billHref(d.id), date: d.date, number: d.number, supplier: d.supplierName,
    ...(kind === "bills" ? { invoiceNo: d.supplierInvoiceNo ?? "" } : {}), ...(kind === "receipts" ? { challan: d.supplierChallan ?? "" } : {}),
    status: { label: t(`purchase.statuses.${d.status}`), tone: tone(d.status) },
    ...(showTotal ? { total: d.total ?? null } : {}),
  }));

  return (
    <>
      <PageHeader
        title={t(`purchase.${kind}.title`)}
        subtitle={t(`purchase.${kind}.subtitle`)}
        actions={newHref && me.permissions.includes("purchase.create") ? (
          <Link href={newHref} data-new-record className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-on-primary hover:bg-primary-hover">
            <Plus className="size-4" aria-hidden />{t(`purchase.${kind}.new`)}
          </Link>
        ) : null}
      />
      {draftRows.length > 0 && <Card className="mb-4">
        <h2 className="mb-2 font-semibold">{t("purchase.drafts.title")}</h2>
        <ul className="divide-y divide-border">
          {draftRows.map((draft) => <li key={draft.id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
            <span>{[draft.reading?.fields?.vendorName, draft.reading?.fields?.invoiceNo].filter(Boolean).join(" · ") || t(draft.source === "android" ? "purchase.drafts.android" : "purchase.drafts.whatsapp")}</span>
            {draft.state === "queued"
              ? <span className="text-muted">{t("purchase.drafts.reading")}</span>
              : <Link className="font-semibold text-primary underline" href={`/purchase/bills/new?draftId=${draft.id}`}>{t("purchase.drafts.review")}</Link>}
          </li>)}
        </ul>
      </Card>}
      {kind === "bills" && creditNote ? <p role="note" className="mb-3 text-sm text-muted">{t("purchase.bills.creditNoteHint", { ref: creditNote.ref || "-", amount: creditNote.amount ? rupees(creditNote.amount) : "-" })}</p> : null}
      <DataTable id={`purchase-${kind}`} title={t(`purchase.${kind}.title`)} columns={columns} rows={data} empty={{ title: t("vouchers.empty") }}
        filters={<DateFilter from={from} to={to} />} {...(rows.length >= LIST_LIMIT ? { limitNote: t("common.listCapped", { count: LIST_LIMIT }) } : {})} />
    </>
  );
}
