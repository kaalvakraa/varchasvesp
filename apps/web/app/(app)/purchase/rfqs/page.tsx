import { FileQuestion } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { RfqList, type RfqRow } from "@/components/purchase/RfqList";
import { PageHeader } from "@/components/ui";
import { items, suppliers } from "@/lib/masters";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("rfq"))("title") };
}

/** Requests for quotation: several items asked of several suppliers at once, compared side by side, awarded and turned into orders. */
export default async function RfqsPage() {
  const t = await getTranslations("rfq");
  const [rows, list, sup, me] = await Promise.all([serverApi<RfqRow[]>("/purchase/rfqs"), items(), suppliers(), serverApi<Me>("/auth/me")]);
  return (
    <>
      <PageHeader icon={FileQuestion} title={t("title")} subtitle={t("subtitle")} />
      <RfqList rows={rows} items={list.filter((i) => i.kind === "goods" && !i.archived).map((i) => ({ id: i.id, name: i.name }))} suppliers={sup.map((s) => ({ id: s.id, name: s.name }))} canCreate={me.permissions.includes("purchase.create")} />
    </>
  );
}
