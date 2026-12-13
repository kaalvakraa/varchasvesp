import { AlertTriangle, Warehouse } from "lucide-react";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { DataTable, type Column, type Row as TableRow } from "@/components/data/DataTable";
import { Button, Card, Input, PageHeader, Select } from "@/components/ui";
import { fyStart, localName, todayIso } from "@/lib/format";
import { inventorySetup } from "@/lib/masters";
import { serverApi } from "@/lib/server-api";

interface Row {
  itemId: string; name: string; nameHi: string | null; sku: string | null; uom: string; archived: boolean;
  qty: string; value: string; rate: string; reorderLevel: string | null; belowReorder: boolean; openOrderCommitmentQty?: string;
  heldQty?: string; reservedQty?: string; freeToReserveQty?: string; incomingQty?: string; availableQty?: string; oversold?: boolean;
}
interface Summary { method: string; rows: Row[]; totalValue: string }
interface ReorderRow extends Row { suggestedQty: string; purchaseRate: string }

export async function generateMetadata() {
  return { title: (await getTranslations("stock"))("title") };
}

const qty = (v: string, uom: string) => `${Number(v).toLocaleString("en-IN", { maximumFractionDigits: 3 })} ${uom}`;

export default async function StockPage({ searchParams }: { searchParams: Promise<{ asOf?: string; warehouseId?: string }> }) {
  const sp = await searchParams;
  const asOf = sp.asOf ?? todayIso();
  const t = await getTranslations();
  const locale = await getLocale();
  const showCommitments = asOf === todayIso() && !sp.warehouseId;
  const qs = new URLSearchParams({ asOf, ...(sp.warehouseId ? { warehouseId: sp.warehouseId } : {}), ...(showCommitments ? { includeCommitments: "true" } : {}) });
  const [summary, reorder, setup] = await Promise.all([
    serverApi<Summary>(`/reports/stock-summary?${qs}`), serverApi<ReorderRow[]>("/reports/reorder"), inventorySetup(),
  ]);
  const rows = summary.rows.filter((r) => !r.archived || Number(r.qty) !== 0);
  const method = summary.method === "fifo" ? t("stock.methodFifo") : t("stock.methodAverage");
  const warehouseName = sp.warehouseId ? setup.warehouses.find((w) => w.id === sp.warehouseId)?.name ?? "" : "";
  const columns: Column[] = [
    { key: "name", label: t("items.name"), type: "link" },
    { key: "sku", label: t("items.sku"), hidden: true },
    { key: "uom", label: t("items.uom") },
    { key: "qty", label: t("stock.qty"), type: "qty" },
    ...(showCommitments ? [
      { key: "held", label: t("stock.held"), type: "qty" },
      { key: "promised", label: t("stock.promised"), type: "qty" },
      { key: "reserved", label: t("stock.reserved"), type: "qty" },
      { key: "available", label: t("stock.available"), type: "qty" },
      { key: "incoming", label: t("stock.incoming"), type: "qty" },
    ] satisfies Column[] : []),
    { key: "rate", label: t("stock.rate"), type: "money", noTotal: true },
    { key: "value", label: t("stock.value"), type: "money" },
    { key: "flag", label: t("purchase.status"), type: "status" },
  ];
  // A figure of zero shows as a dash, as the old table did for the commitment columns.
  const some = (v: string | undefined) => (v && Number(v) ? v : null);
  const data: TableRow[] = rows.map((r) => ({
    id: r.itemId, href: `/inventory/items/${r.itemId}?from=${fyStart(asOf)}&to=${asOf}`,
    name: localName(r, locale), sku: r.sku, uom: r.uom, qty: r.qty,
    ...(showCommitments ? { held: some(r.heldQty), promised: some(r.openOrderCommitmentQty), reserved: some(r.reservedQty), available: r.availableQty ?? "0", incoming: some(r.incomingQty) } : {}),
    rate: r.rate, value: r.value,
    flag: r.oversold ? { label: t("stock.oversold"), tone: "danger" }
      : Number(r.qty) < 0 ? { label: t("stock.belowZero"), tone: "danger" }
        : r.belowReorder ? { label: t("stock.belowReorder"), tone: "warning" } : null,
  }));

  return (
    <>
      <PageHeader icon={Warehouse} print title={t("stock.title")} subtitle={t("stock.subtitle", { method })} />
      {reorder.length ? (
        <Card id="reorder" className="mb-6 scroll-mt-6 border-accent/40 bg-accent-soft">
          <h2 className="flex items-center gap-2 font-semibold"><AlertTriangle className="size-4 text-accent" aria-hidden />{t("stock.reorderTitle")}</h2>
          <ul className="mt-2 grid gap-1 text-sm md:grid-cols-2 2xl:grid-cols-3">
            {reorder.map((r) => (
              <li key={r.itemId} className="flex justify-between gap-4">
                <Link href={`/inventory/items/${r.itemId}`} className="hover:underline">{localName(r, locale)}</Link>
                <span className="num text-muted">{qty(r.qty, r.uom)} → {t("stock.suggested")} {qty(r.suggestedQty, r.uom)}</span>
              </li>
            ))}
          </ul>
        </Card>
      ) : null}
      <DataTable
        id="stock-summary"
        title={t("stock.title")}
        note={`${t("common.asOf")} ${asOf}${warehouseName ? ` · ${warehouseName}` : ""} · ${method}`}
        filters={(
          <form className="flex flex-wrap items-end gap-3">
            <label className="flex flex-col gap-1 text-sm">
              <span className="text-muted">{t("common.asOf")}</span>
              <Input type="date" name="asOf" defaultValue={asOf} className="w-44" />
            </label>
            <label className="flex flex-col gap-1 text-sm">
              <span className="text-muted">{t("stock.warehouse")}</span>
              <Select name="warehouseId" defaultValue={sp.warehouseId ?? ""} className="w-56">
                <option value="">{t("stock.allWarehouses")}</option>
                {setup.warehouses.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
              </Select>
            </label>
            <Button type="submit" variant="outline">{t("common.apply")}</Button>
          </form>
        )}
        columns={columns}
        rows={data}
        empty={{ title: t("items.empty") }}
      />
      {showCommitments ? <p className="mt-3 text-sm text-muted">{t("stock.availabilityNote")}</p> : null}
    </>
  );
}
