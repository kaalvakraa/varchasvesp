import { Plus } from "lucide-react";
import Link from "next/link";
import { getFormatter, getTranslations } from "next-intl/server";
import { DateFilter } from "../DateFilter";
import { StatusBadge } from "../StatusBadge";
import { Card, PageHeader } from "../ui";
import { rupees } from "@/lib/format";
import { LIST_LIMIT, range } from "@/lib/lists";
import { serverApi, type Me } from "@/lib/server-api";

interface Doc { id: string; number: string; date: string; supplierName: string; status: string; total?: string; supplierInvoiceNo?: string; supplierChallan?: string | null }
interface BillDraft { id: string; source: string; state: string; reading: { fields: { vendorName: string | null; invoiceNo: string | null } | null } | null }

/** List screen shared by purchase orders, goods receipts, bills and returns. */
export async function DocList({ kind, from, to, supplierId, creditNote }: { kind: "orders" | "receipts" | "bills" | "returns"; from?: string; to?: string; supplierId?: string; creditNote?: { ref: string; amount?: string } }) {
  const t = await getTranslations();
  const format = await getFormatter();
  const endpoint = { orders: "/purchase-orders", receipts: "/goods-receipts", bills: "/purchase-bills", returns: "/purchase-returns" }[kind];
  const query = new URLSearchParams(range(from, to).slice(1));
  if (supplierId && /^[0-9a-f-]{36}$/i.test(supplierId)) query.set("supplierId", supplierId);
  const [rows, me] = await Promise.all([serverApi<Doc[]>(`${endpoint}${query.size ? `?${query}` : ""}`), serverApi<Me>("/auth/me")]);
  const draftRows = kind === "bills" ? (await serverApi<{ drafts: BillDraft[] }>("/purchase-bill-drafts")).drafts : [];
  // A supplier's credit note being entered: each bill links to its own page with the credit note's number carried across.
  const billHref = (id: string) => `/purchase/${kind}/${id}${kind === "bills" && creditNote ? `?creditNote=${encodeURIComponent(creditNote.ref)}` : ""}`;
  const newHref = kind === "returns" ? null : `/purchase/${kind}/new`;
  const showTotal = kind !== "receipts";

  return (
    <>
      <PageHeader
        title={t(`purchase.${kind}.title`)}
        subtitle={t(`purchase.${kind}.subtitle`)}
        actions={newHref && me.permissions.includes("purchase.create") ? (
          <Link href={newHref} className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-on-primary hover:bg-primary-hover">
            <Plus className="size-4" aria-hidden />{t(`purchase.${kind}.new`)}
          </Link>
        ) : null}
      />
      {draftRows.length > 0 && <Card className="mb-4">
        <h2 className="mb-2 font-semibold">Supplier bill drafts</h2>
        <ul className="divide-y divide-border">
          {draftRows.map((draft) => <li key={draft.id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
            <span>{[draft.reading?.fields?.vendorName, draft.reading?.fields?.invoiceNo].filter(Boolean).join(" · ") || (draft.source === "android" ? "Android PDF" : "WhatsApp PDF")}</span>
            {draft.state === "queued"
              ? <span className="text-muted">Reading PDF</span>
              : <Link className="font-semibold text-primary underline" href={`/purchase/bills/new?draftId=${draft.id}`}>Review draft</Link>}
          </li>)}
        </ul>
      </Card>}
      {kind === "bills" && creditNote ? <p role="note" className="mb-3 text-sm text-muted">{t("purchase.bills.creditNoteHint", { ref: creditNote.ref || "-", amount: creditNote.amount ? rupees(creditNote.amount) : "-" })}</p> : null}
      <div className="mb-4"><DateFilter from={from} to={to} /></div>
      <Card className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="text-left text-muted">
              <tr className="border-b border-border">
                <th className="px-5 py-3 font-medium">{t("common.date")}</th>
                <th className="px-5 py-3 font-medium">{t("vouchers.number")}</th>
                <th className="px-5 py-3 font-medium">{t("purchase.supplier")}</th>
                {kind === "bills" ? <th className="px-5 py-3 font-medium">{t("purchase.bills.invoiceNo")}</th> : null}
                <th className="px-5 py-3 font-medium">{t("purchase.status")}</th>
                {showTotal ? <th className="px-5 py-3 text-right font-medium">{t("purchase.total")}</th> : null}
              </tr>
            </thead>
            <tbody>
              {rows.map((d) => (
                <tr key={d.id} className="border-b border-border last:border-0 hover:bg-surface-2/60">
                  <td className="px-5 py-2.5 whitespace-nowrap">{format.dateTime(new Date(`${d.date}T00:00:00`), { dateStyle: "medium" })}</td>
                  <td className="px-5 py-2.5"><Link href={billHref(d.id)} className="font-mono text-primary hover:underline">{d.number}</Link></td>
                  <td className="px-5 py-2.5">{d.supplierName}</td>
                  {kind === "bills" ? <td className="px-5 py-2.5 font-mono text-xs">{d.supplierInvoiceNo}</td> : null}
                  <td className="px-5 py-2.5"><StatusBadge status={d.status} label={t(`purchase.statuses.${d.status}`)} /></td>
                  {showTotal ? <td className="num px-5 py-2.5 text-right">{d.total ? rupees(d.total) : ""}</td> : null}
                </tr>
              ))}
              {!rows.length ? <tr><td colSpan={6} className="px-5 py-10 text-center text-muted">{t("vouchers.empty")}</td></tr> : null}
            </tbody>
          </table>
        </div>
      </Card>
      {rows.length >= LIST_LIMIT ? <p className="mt-3 text-sm text-muted">{t("common.listCapped", { count: LIST_LIMIT })}</p> : null}
    </>
  );
}
