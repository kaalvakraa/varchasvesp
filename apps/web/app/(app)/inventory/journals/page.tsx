import { Plus } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { DataTable, type Column, type Row } from "@/components/data/DataTable";
import { PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";

interface Journal { id: string; number: string; date: string; kind: string; narration: string | null; status: string; lineCount: number }

export async function generateMetadata() {
  return { title: (await getTranslations("sj"))("title") };
}

/** Stock journals, newest first: a register that can be searched, filtered by kind or status, and exported. */
export default async function StockJournalsPage() {
  const t = await getTranslations();
  const [rows, me] = await Promise.all([serverApi<Journal[]>("/stock-journals"), serverApi<Me>("/auth/me")]);
  const columns: Column[] = [
    { key: "date", label: t("common.date"), type: "date" }, { key: "number", label: t("vouchers.number"), type: "link" }, { key: "kind", label: t("items.kind") },
    { key: "narration", label: t("common.narration") }, { key: "lines", label: t("sj.lines"), type: "count" }, { key: "status", label: t("purchase.status"), type: "status" },
  ];
  const data: Row[] = rows.map((j) => ({
    id: j.id, href: `/inventory/journals/${j.id}`, date: j.date, number: j.number, kind: t(`sj.kinds.${j.kind}`), narration: j.narration, lines: j.lineCount,
    status: { label: t(`purchase.statuses.${j.status}`), tone: j.status === "cancelled" ? "danger" : "success" },
  }));
  return (
    <>
      <PageHeader
        title={t("sj.title")}
        subtitle={t("sj.subtitle")}
        actions={me.permissions.includes("inventory.create") ? (
          <Link href="/inventory/journals/new" data-new-record className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-on-primary hover:bg-primary-hover">
            <Plus className="size-4" aria-hidden />{t("sj.new")}
          </Link>
        ) : null}
      />
      <DataTable id="stock-journals" title={t("sj.title")} columns={columns} rows={data} empty={{ title: t("vouchers.empty") }} {...(rows.length >= 200 ? { limitNote: t("sj.limitNote") } : {})} />
    </>
  );
}
