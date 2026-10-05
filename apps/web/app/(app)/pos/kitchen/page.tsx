import { getTranslations } from "next-intl/server";
import { Kitchen, type Kot } from "@/components/pos/Kitchen";
import { PageHeader } from "@/components/ui";
import { serverApi } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("pos.kitchen"))("title") };
}

export default async function KitchenPage() {
  const t = await getTranslations();
  const kots = await serverApi<Kot[]>("/pos/kitchen");
  return (
    <>
      <PageHeader title={t("pos.kitchen.title")} subtitle={t("pos.kitchen.subtitle")} />
      <Kitchen kots={kots} />
    </>
  );
}
