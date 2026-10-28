import { Plus } from "lucide-react";
import Link from "next/link";
import { getFormatter, getTranslations } from "next-intl/server";
import { DateFilter } from "../DateFilter";
import { StatusBadge } from "../StatusBadge";
import { Card, PageHeader } from "../ui";
import { rupees, todayIso } from "@/lib/format";
import { LIST_LIMIT, range } from "@/lib/lists";
import { serverApi, type Me } from "@/lib/server-api";

interface Doc { id: string; number: string; date: string; customerName: string; status: string; total?: string; reason?: string; einvoiceStatus?: string; ewbStatus?: string; ewbNo?: string | null; validUntil?: string }

export type SalesKind = "quotations" | "proformas" | "orders" | "deliveries" | "invoices" | "creditNotes";
export const SALES_ENDPOINT: Record<SalesKind, string> = {
  quotations: "/quotations", proformas: "/quotations?kind=proforma", orders: "/sales-orders", deliveries: "/delivery-notes", invoices: "/sales-invoices", creditNotes: "/credit-notes",
};
export const SALES_PATH: Record<SalesKind, string> = {
  quotations: "/sales/quotations", proformas: "/sales/proformas", orders: "/sales/orders", deliveries: "/sales/deliveries", invoices: "/sales/invoices", creditNotes: "/sales/credit-notes",
};

export async function SalesList({ kind, from, to }: { kind: SalesKind; from?: string; to?: string }) {
  const t = await getTranslations();
  const format = await getFormatter();
  const [rows, me] = await Promise.all([serverApi<Doc[]>(`${SALES_ENDPOINT[kind]}${SALES_ENDPOINT[kind].includes("?") ? range(from, to).replace("?", "&") : range(from, to)}`), serverApi<Me>("/auth/me")]);
  const statusLabel = (s: string) => (t.has(`purchase.statuses.${s}`) ? t(`purchase.statuses.${s}`) : t(`sales.statuses.${s}`));
  const today = todayIso();
  // A quotation past its date shows as expired (it can still be converted if the customer agrees).
  const shown = (d: Doc) => (d.validUntil && d.validUntil < today && (d.status === "open" || d.status === "accepted") ? "expired" : d.status);
  const canNew = kind !== "creditNotes" && me.permissions.includes("sales.create");

  return (
    <>
      <PageHeader
        title={t(`sales.${kind}.title`)}
        subtitle={t(`sales.${kind}.subtitle`)}
        actions={canNew ? (
          <Link href={`${SALES_PATH[kind]}/new`} className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-on-primary hover:bg-primary-hover">
            <Plus className="size-4" aria-hidden />{t(`sales.${kind}.new`)}
          </Link>
        ) : null}
      />
      <div className="mb-4"><DateFilter from={from} to={to} /></div>
      <Card className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="text-left text-muted">
              <tr className="border-b border-border">
                <th className="px-5 py-3 font-medium">{t("common.date")}</th>
                <th className="px-5 py-3 font-medium">{t("vouchers.number")}</th>
                <th className="px-5 py-3 font-medium">{t("sales.customer")}</th>
                <th className="px-5 py-3 font-medium">{t("purchase.status")}</th>
                {kind === "invoices" ? <th className="px-5 py-3 font-medium">{t("einvoice.title")}</th> : null}
                {kind === "quotations" || kind === "proformas" ? <th className="px-5 py-3 font-medium">{t("sales.quotations.validUntil")}</th> : null}
                {kind === "deliveries" ? <th className="px-5 py-3 font-medium">{t("sales.deliveries.reason")}</th> : null}
                <th className="px-5 py-3 text-right font-medium">{kind === "deliveries" ? t("sales.deliveries.value") : t("purchase.total")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((d) => (
                <tr key={d.id} className="border-b border-border last:border-0 hover:bg-surface-2/60">
                  <td className="px-5 py-2.5 whitespace-nowrap">{format.dateTime(new Date(`${d.date}T00:00:00`), { dateStyle: "medium" })}</td>
                  <td className="px-5 py-2.5"><Link href={`${SALES_PATH[kind]}/${d.id}`} className="font-mono text-primary hover:underline">{d.number}</Link></td>
                  <td className="px-5 py-2.5">{d.customerName}</td>
                  <td className="px-5 py-2.5"><StatusBadge status={shown(d)} label={statusLabel(shown(d))} /></td>
                  {kind === "invoices" ? (
                    <td className="px-5 py-2.5 text-xs">
                      {d.einvoiceStatus && d.einvoiceStatus !== "not_required" ? t(`einvoice.status.${d.einvoiceStatus}`) : <span className="text-muted">—</span>}
                      {d.ewbStatus === "active" ? <span className="ml-2 text-muted">EWB</span> : null}
                    </td>
                  ) : null}
                  {kind === "quotations" || kind === "proformas" ? <td className="px-5 py-2.5 whitespace-nowrap">{d.validUntil ? format.dateTime(new Date(`${d.validUntil}T00:00:00`), { dateStyle: "medium" }) : ""}</td> : null}
                  {kind === "deliveries" ? <td className="px-5 py-2.5">{d.reason ? t(`sales.deliveries.reasons.${d.reason}`) : ""}</td> : null}
                  <td className="num px-5 py-2.5 text-right">{d.total && Number(d.total) ? rupees(d.total) : ""}</td>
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
