import { Library } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Hub } from "@/components/launcher/Hub";
import { PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("hub"))("mastersTitle") };
}

/** The records other work depends on: merchandise, parties, prices and rules, stores and counters. */
export default async function MastersHubPage() {
  const t = await getTranslations("hub");
  const me = await serverApi<Me>("/auth/me");
  return (
    <>
      <PageHeader icon={Library} title={t("mastersTitle")} subtitle={t("mastersSubtitle")} />
      <Hub permissions={me.permissions} groups={[
        { key: "merchandise", hrefs: ["/inventory/styles", "/inventory/items", "/inventory/styles/setup", "/inventory/catalogue"] },
        { key: "parties", hrefs: ["/accounts/chart", "/hr/employees"] },
        { key: "commercial", hrefs: ["/sales/price-lists", "/pos/schemes", "/pos/vouchers", "/sales/commission", "/settings/gst"] },
        { key: "operational", hrefs: ["/settings/inventory", "/settings/pos", "/manufacturing/boms", "/settings/expenses", "/settings/number-series"] },
      ]} />
    </>
  );
}
