import { Plus } from "lucide-react";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { DataTable, type Column, type Row } from "@/components/data/DataTable";
import { PageHeader } from "@/components/ui";
import { localName } from "@/lib/format";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("mfg.orders"))("title") };
}

interface Order { id: string; number: string; date: string; itemName: string; itemNameHi: string | null; qty: string; producedQty: string; rejectedQty: string; status: string }
const TONE = { planned: "neutral", released: "info", completed: "success", cancelled: "danger" } as const;

/** Production orders, newest first: a register that can be searched, sorted, filtered by status and exported. */
export default async function ProductionOrdersPage() {
  const t = await getTranslations();
  const locale = await getLocale();
  const [rows, me] = await Promise.all([serverApi<Order[]>("/production-orders"), serverApi<Me>("/auth/me")]);
  const columns: Column[] = [
    { key: "date", label: t("common.date"), type: "date" }, { key: "number", label: t("vouchers.number"), type: "link" }, { key: "item", label: t("mfg.orders.item") },
    { key: "qty", label: t("mfg.orders.qty"), type: "count" }, { key: "produced", label: t("mfg.orders.produced"), type: "count" },
    { key: "rejected", label: t("mfg.orders.rejectedQty"), type: "count" }, { key: "status", label: t("mfg.orders.status"), type: "status" },
  ];
  const data: Row[] = rows.map((o) => ({
    id: o.id, href: `/manufacturing/orders/${o.id}`, date: o.date, number: o.number, item: localName({ name: o.itemName, nameHi: o.itemNameHi }, locale),
    qty: Number(o.qty), produced: Number(o.producedQty), rejected: Number(o.rejectedQty),
    status: { label: t(`mfg.orders.statuses.${o.status}`), tone: TONE[o.status as keyof typeof TONE] ?? "neutral" },
  }));
  return (
    <>
      <PageHeader title={t("mfg.orders.title")} subtitle={t("mfg.orders.subtitle")}
        actions={me.permissions.includes("inventory.create") ? (
          <Link href="/manufacturing/orders/new" data-new-record className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-on-primary hover:bg-primary-hover">
            <Plus className="size-4" aria-hidden />{t("mfg.orders.new")}
          </Link>
        ) : null} />
      <DataTable id="production-orders" title={t("mfg.orders.title")} columns={columns} rows={data} empty={{ title: t("mfg.orders.none") }} {...(rows.length >= 300 ? { limitNote: t("mfg.orders.limitNote") } : {})} />
    </>
  );
}
