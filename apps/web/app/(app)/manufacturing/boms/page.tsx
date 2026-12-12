import { Plus } from "lucide-react";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { WorkCentres, type WorkCentre } from "@/components/mfg/Boms";
import { DataTable, type Column, type Row } from "@/components/data/DataTable";
import { PageHeader } from "@/components/ui";
import { localName } from "@/lib/format";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("mfg.boms"))("title") };
}

interface BomRow { id: string; itemId: string; itemName: string; itemNameHi: string | null; version: number; outputQty: string; isDefault: boolean; status: string; lines: number }

export default async function BomsPage() {
  const t = await getTranslations();
  const locale = await getLocale();
  const [boms, centres, me] = await Promise.all([serverApi<BomRow[]>("/boms"), serverApi<WorkCentre[]>("/work-centres"), serverApi<Me>("/auth/me")]);
  const columns: Column[] = [
    { key: "item", label: t("mfg.boms.item"), type: "link" }, { key: "version", label: t("mfg.boms.version") }, { key: "output", label: t("mfg.boms.outputQty"), type: "count" },
    { key: "lines", label: t("mfg.boms.component"), type: "count" }, { key: "status", label: t("mfg.orders.status"), type: "status" },
  ];
  const data: Row[] = boms.map((b) => ({
    id: b.id, href: `/manufacturing/boms/${b.id}`, item: localName({ name: b.itemName, nameHi: b.itemNameHi }, locale), version: `v${b.version}`, output: Number(b.outputQty), lines: b.lines,
    status: b.status === "archived" ? { label: t("mfg.boms.archived"), tone: "neutral" } : b.isDefault ? { label: t("mfg.boms.default"), tone: "success" } : { label: t("mfg.boms.active"), tone: "info" },
  }));
  return (
    <>
      <PageHeader title={t("mfg.boms.title")} subtitle={t("mfg.boms.subtitle")}
        actions={me.permissions.includes("inventory.create") ? (
          <Link href="/manufacturing/boms/new" data-new-record className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-on-primary hover:bg-primary-hover">
            <Plus className="size-4" aria-hidden />{t("mfg.boms.new")}
          </Link>
        ) : null} />
      <div className="flex flex-col gap-6">
        <DataTable id="boms" title={t("mfg.boms.title")} columns={columns} rows={data} empty={{ title: t("mfg.boms.none") }} />
        <WorkCentres key={centres.map((c) => `${c.id}:${c.name}:${c.costPerHour}:${c.archived}`).join()} rows={centres} canEdit={me.permissions.includes("inventory.edit")} />
      </div>
    </>
  );
}
