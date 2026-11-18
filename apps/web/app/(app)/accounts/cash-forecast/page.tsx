import { TrendingUp } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { CashForecast } from "@/components/accounts/CashForecast";
import { PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("cashForecast"))("title") };
}

/** Cash week by week for the next thirteen weeks, with what-ifs side by side. */
export default async function CashForecastPage() {
  const t = await getTranslations("cashForecast");
  const me = await serverApi<Me>("/auth/me");
  return (
    <>
      <PageHeader icon={TrendingUp} title={t("title")} subtitle={t("subtitle")} />
      <CashForecast canSave={me.permissions.includes("accounts.create")} />
    </>
  );
}
