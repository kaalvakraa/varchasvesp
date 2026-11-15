import { PackageX } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { DataTable, type Column, type Row } from "@/components/data/DataTable";
import { PageHeader } from "@/components/ui";
import { serverApi } from "@/lib/server-api";

interface BackorderLine { lineId: string; orderId: string; orderNumber: string; customer: string | null; deliverBy: string | null; short: string; covered: string; unmet: string; promisedOn: string | null; undated: boolean; source: string | null; manualPromise: { promisedOn: string; note: string | null } | null }
interface Backorders {
  items: { itemId: string; item: string; color: string | null; size: string | null; wanted: string; customers: number; neededBy: string | null; freeNow: string; incoming: string; incomingFrom: string | null; shortAfterFree: string; coveredByIncoming: boolean; unmet: string; lines: BackorderLine[] }[];
}

export async function generateMetadata() {
  return { title: (await getTranslations("backorders"))("title") };
}

/** What open orders want that no stock has been set aside for, with what is free and what is already on order from suppliers. */
export default async function BackordersPage() {
  const t = await getTranslations();
  const data = await serverApi<Backorders>("/reports/backorders");
  const columns: Column[] = [
    { key: "item", label: t("backorders.item"), type: "text" },
    { key: "wanted", label: t("backorders.wanted"), type: "count" },
    { key: "customers", label: t("backorders.customers"), type: "count" },
    { key: "neededBy", label: t("backorders.neededBy"), type: "date" },
    { key: "free", label: t("backorders.free"), type: "count" },
    { key: "incoming", label: t("backorders.incoming"), type: "count" },
    { key: "incomingFrom", label: t("backorders.firstArrival"), type: "date" },
    { key: "action", label: t("backorders.action"), type: "status" },
  ];
  const rows: Row[] = data.items.map((i) => ({
    id: i.itemId, item: i.item, wanted: Number(i.wanted), customers: i.customers, neededBy: i.neededBy, free: Number(i.freeNow), incoming: Number(i.incoming), incomingFrom: i.incomingFrom,
    action: i.coveredByIncoming ? { label: t("backorders.covered"), tone: "success" } : { label: t("backorders.buy"), tone: "danger" },
  }));
  const lineColumns: Column[] = [
    { key: "order", label: t("backorders.order"), type: "text" },
    { key: "customer", label: t("backorders.customer"), type: "text" },
    { key: "item", label: t("backorders.item"), type: "text" },
    { key: "deliverBy", label: t("backorders.deliverBy"), type: "date" },
    { key: "short", label: t("backorders.wanted"), type: "count" },
    { key: "covered", label: t("backorders.covered"), type: "count" },
    { key: "promisedOn", label: t("backorders.promisedOn"), type: "date" },
    { key: "state", label: t("backorders.action"), type: "status" },
  ];
  const lineRows: Row[] = data.items.flatMap((i) => i.lines.map((l) => ({
    id: l.lineId, order: l.orderNumber, customer: l.customer ?? "", item: i.item, deliverBy: l.deliverBy, short: Number(l.short), covered: Number(l.covered),
    promisedOn: l.manualPromise?.promisedOn ?? l.promisedOn,
    state: Number(l.unmet) > 0 ? { label: t("backorders.unmet", { n: Number(l.unmet) }), tone: "danger" } : l.undated ? { label: t("backorders.noDate"), tone: "warning" } : { label: t("backorders.coveredShort"), tone: "success" },
  })));
  return (
    <>
      <PageHeader icon={PackageX} title={t("backorders.title")} subtitle={t("backorders.subtitle")} />
      <DataTable id="backorders" title={t("backorders.title")} columns={columns} rows={rows} empty={{ title: t("backorders.empty") }} />
      {lineRows.length ? <div className="mt-6"><DataTable id="backorder-lines" title={t("backorders.byOrder")} columns={lineColumns} rows={lineRows} empty={{ title: t("backorders.empty") }} /></div> : null}
      <p className="mt-3 text-xs text-muted">{t("backorders.note")}</p>
    </>
  );
}
