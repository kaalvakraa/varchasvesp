import { Plus, Truck } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { DataTable, type Column, type Row } from "@/components/data/DataTable";
import { PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";

interface Transfer { id: string; number: string; date: string; from: string; to: string; status: string; pieces: string; received: string; short: string }

export async function generateMetadata() {
  return { title: (await getTranslations("transfers"))("title") };
}

/** Stock sent between warehouses: what is on the road, and what arrived against what left. Searchable, filterable and exportable like every other register. */
export default async function TransfersPage() {
  const t = await getTranslations("transfers");
  const [rows, me] = await Promise.all([serverApi<Transfer[]>("/stock-transfers"), serverApi<Me>("/auth/me")]);
  const columns: Column[] = [
    { key: "date", label: t("date"), type: "date" }, { key: "number", label: t("number"), type: "link" }, { key: "from", label: t("from") }, { key: "to", label: t("to") },
    { key: "status", label: t("statusLabel"), type: "status" }, { key: "sent", label: t("sent"), type: "count" }, { key: "received", label: t("received"), type: "count" }, { key: "short", label: t("short"), type: "count" },
  ];
  const data: Row[] = rows.map((r) => ({
    id: r.id, href: `/inventory/transfers/${r.id}`, date: r.date, number: r.number, from: r.from, to: r.to,
    status: { label: t(`status.${r.status}`), tone: r.status === "in_transit" ? "warning" : r.status === "received" ? (Number(r.short) > 0 ? "danger" : "success") : "neutral" },
    sent: Number(r.pieces), received: r.status === "received" ? Number(r.received) : null, short: r.status === "received" ? Number(r.short) : null,
  }));
  return (
    <>
      <PageHeader
        icon={Truck} title={t("title")} subtitle={t("subtitle")}
        actions={me.permissions.includes("inventory.create") ? (
          <Link href="/inventory/transfers/new" data-new-record className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-on-primary hover:bg-primary-hover"><Plus className="size-4" aria-hidden />{t("new")}</Link>
        ) : null}
      />
      <DataTable id="stock-transfers" title={t("title")} columns={columns} rows={data} empty={{ title: t("empty") }} />
    </>
  );
}
