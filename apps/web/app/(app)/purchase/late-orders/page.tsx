import { Truck } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { DataTable, type Column, type Row } from "@/components/data/DataTable";
import { PageHeader } from "@/components/ui";
import { serverApi } from "@/lib/server-api";

interface Late { orderId: string; number: string; supplier: string; eta: string; daysLate: number; openQty: string; openValue: string; revisions: number }

export async function generateMetadata() {
  return { title: (await getTranslations("supplierCycle"))("late.title") };
}

/** Open purchase orders whose date, confirmed or asked, has passed with goods still to come. */
export default async function LateOrdersPage() {
  const t = await getTranslations();
  const rows = await serverApi<Late[]>("/purchase/late-orders");
  const columns: Column[] = [
    { key: "number", label: t("supplierCycle.late.number") },
    { key: "supplier", label: t("supplierCycle.late.supplier") },
    { key: "eta", label: t("supplierCycle.late.due") },
    { key: "daysLate", label: t("supplierCycle.late.daysLate"), type: "count" },
    { key: "openQty", label: t("supplierCycle.late.openQty"), type: "count" },
    { key: "openValue", label: t("supplierCycle.late.openValue"), type: "money" },
    { key: "revisions", label: t("supplierCycle.late.revisions"), type: "count" },
  ];
  const data: Row[] = rows.map((r) => ({ id: r.orderId, number: r.number, supplier: r.supplier, eta: r.eta, daysLate: r.daysLate, openQty: Number(r.openQty), openValue: Number(r.openValue), revisions: r.revisions }));
  return (
    <>
      <PageHeader icon={Truck} title={t("supplierCycle.late.title")} subtitle={t("supplierCycle.late.subtitle")} actions={<Link href="/purchase/orders" className="text-sm text-primary hover:underline">{t("supplierCycle.late.orders")}</Link>} />
      <DataTable id="late-purchase-orders" title={t("supplierCycle.late.title")} columns={columns} rows={data} empty={{ title: t("supplierCycle.late.empty") }} />
    </>
  );
}
