import { TrendingUp } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { LoanForecast, type Capex, type Commitments, type Loan } from "@/components/accounts/LoanForecast";
import { PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("forecast"))("title") };
}

/** Loans and planned capital spending, and the cash they will take each month. */
export default async function LoanForecastPage() {
  const t = await getTranslations("forecast");
  const [loans, capex, forecast, accounts, me] = await Promise.all([
    serverApi<Loan[]>("/loans"), serverApi<Capex[]>("/capex-plans"), serverApi<Commitments>("/forecast/commitments?months=12"),
    serverApi<{ id: string; name: string; archived: boolean }[]>("/accounts"), serverApi<Me>("/auth/me"),
  ]);
  return (
    <>
      <PageHeader icon={TrendingUp} title={t("title")} subtitle={t("subtitle")} />
      <LoanForecast loans={loans} capex={capex} forecast={forecast} ledgers={accounts.filter((a) => !a.archived).map((a) => ({ id: a.id, name: a.name }))} canCreate={me.permissions.includes("accounts.create")} canEdit={me.permissions.includes("accounts.edit")} />
    </>
  );
}
