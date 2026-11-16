import { FileQuestion } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { RfqBoard, type RfqData } from "@/components/purchase/RfqBoard";
import { PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("rfq"))("detail") };
}

export default async function RfqPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = await getTranslations("rfq");
  const [data, me] = await Promise.all([serverApi<RfqData>(`/purchase/rfqs/${id}`), serverApi<Me>("/auth/me")]);
  return (
    <>
      <PageHeader icon={FileQuestion} title={t("detail")} subtitle={data.number} />
      <RfqBoard data={data} canEdit={me.permissions.includes("purchase.edit")} canOrder={me.permissions.includes("purchase.create")} />
    </>
  );
}
