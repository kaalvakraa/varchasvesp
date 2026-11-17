import { Truck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { RateCards, type RateCardRow } from "@/components/sales/RateCards";
import { PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("rateCards"))("title") };
}

/** What each transporter charges to each destination: the rates a new LR suggests its freight from. */
export default async function RateCardsPage() {
  const t = await getTranslations("rateCards");
  const [rows, transporters, me] = await Promise.all([
    serverApi<RateCardRow[]>("/transporter-rates?includeArchived=true"),
    serverApi<{ name: string }[]>("/lookups/transporterMaster").catch(() => []),
    serverApi<Me>("/auth/me"),
  ]);
  return (
    <>
      <PageHeader icon={Truck} title={t("title")} subtitle={t("subtitle")} />
      <RateCards rows={rows} transporters={transporters.map((x) => x.name)} canEdit={me.permissions.includes("sales.edit")} />
    </>
  );
}
