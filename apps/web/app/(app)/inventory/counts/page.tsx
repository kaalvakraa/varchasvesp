import { getFormatter, getTranslations } from "next-intl/server";
import { StartCount } from "@/components/inventory/StockCounts";
import { DataTable, type Column, type Row as TableRow } from "@/components/data/DataTable";
import { PageHeader } from "@/components/ui";
import { inventorySetup } from "@/lib/masters";
import { serverApi, type Me } from "@/lib/server-api";

type Row = { id: string; number: string; name: string; store: string; status: string; items: number; pieces: string; createdAt: string };

export async function generateMetadata() {
  return { title: (await getTranslations("counts"))("title") };
}

/** Stock counts: start one, and the list of counts with where each stands. */
export default async function CountsPage() {
  const t = await getTranslations();
  const format = await getFormatter();
  const [rows, me, setup, scopes] = await Promise.all([
    serverApi<Row[]>("/stock-counts"), serverApi<Me>("/auth/me"), inventorySetup(),
    serverApi<{ brands: string[]; categories: string[]; styles: { id: string; code: string; name: string }[] }>("/stock-counts/scopes"),
  ]);
  const columns: Column[] = [
    { key: "number", label: t("counts.number"), type: "link" },
    { key: "name", label: t("counts.name") },
    { key: "store", label: t("stock.warehouse") },
    { key: "started", label: t("counts.started"), noSearch: true },
    { key: "pieces", label: t("counts.piecesCounted"), type: "qty" },
    { key: "state", label: t("counts.state"), type: "status" },
  ];
  const data: TableRow[] = rows.map((r) => ({
    id: r.id, href: `/inventory/counts/${r.id}`, number: r.number, name: r.name, store: r.store,
    started: format.dateTime(new Date(r.createdAt), { dateStyle: "medium", timeStyle: "short" }), pieces: r.pieces,
    state: { label: t(`counts.status.${r.status}`), tone: r.status === "approved" ? "success" : r.status === "cancelled" ? "danger" : r.status === "submitted" ? "warning" : "info" },
  }));
  return (
    <>
      <PageHeader title={t("counts.title")} subtitle={t("counts.subtitle")} />
      {me.permissions.includes("inventory.create") ? <div className="mb-4"><StartCount warehouses={setup.warehouses.filter((w) => !w.archived)} scopes={scopes} /></div> : null}
      <DataTable id="stock-counts" title={t("counts.title")} columns={columns} rows={data} empty={{ title: t("counts.none") }} />
    </>
  );
}
