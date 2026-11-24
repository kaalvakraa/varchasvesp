import { getTranslations } from "next-intl/server";
import { FiscalYearLocks, type FiscalYear } from "@/components/accounts/FiscalYearLocks";
import { PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";
import {StockReportingPolicy, type StockPolicyReview} from "@/components/accounts/StockReportingPolicy";
import {OpenFinancialYear} from '@/components/accounts/OpenFinancialYear';

export async function generateMetadata() {
  return { title: (await getTranslations("fy"))("title") };
}

export default async function FinancialYearsPage() {
  const t = await getTranslations("fy");
  const [years, me, policy] = await Promise.all([serverApi<FiscalYear[]>("/fiscal-years"), serverApi<Me>("/auth/me"), serverApi<StockPolicyReview>("/accounts/stock-reporting-policy")]);
  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      {me.permissions.includes('accounts.approve')?<OpenFinancialYear/>:null}
      <FiscalYearLocks years={years} canLock={me.permissions.includes("accounts.approve")} />
      <div className="mt-6 max-w-3xl"><StockReportingPolicy initial={policy} canApprove={me.permissions.includes("accounts.approve")} /></div>
    </>
  );
}
