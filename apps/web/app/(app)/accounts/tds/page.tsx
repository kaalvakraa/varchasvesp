import { getTranslations } from "next-intl/server";
import { Tds, type Challan, type Deduction } from "@/components/accounts/Tds";
import { PageHeader } from "@/components/ui";
import { todayIso } from "@/lib/format";
import { cashBankAccounts, customers, suppliers } from "@/lib/masters";
import { serverApi, type Me } from "@/lib/server-api";
import { fiscalYearOf, type TcsSection, type TdsSection } from "@varchasv/domain";

export async function generateMetadata() {
  return { title: (await getTranslations("tds"))("title") };
}

export default async function TdsPage({ searchParams }: { searchParams: Promise<{ fy?: string }> }) {
  const t = await getTranslations("tds");
  const fy = (await searchParams).fy ?? fiscalYearOf(todayIso()).label;
  const [sections, tcsSections, deductions, challans, banks, ss, cs, me] = await Promise.all([
    serverApi<TdsSection[]>("/tds/sections"), serverApi<TcsSection[]>("/tcs/sections"), serverApi<Deduction[]>(`/tds/deductions?fy=${fy}`), serverApi<Challan[]>(`/tds/challans?fy=${fy}`),
    cashBankAccounts(), suppliers(), customers(), serverApi<Me>("/auth/me"),
  ]);
  const payees = [...ss, ...cs].map((p) => ({ id: p.id, name: p.name })).sort((a, b) => a.name.localeCompare(b.name));
  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <Tds fy={fy} sections={sections} tcsSections={tcsSections} deductions={deductions} challans={challans} banks={banks} payees={payees} canEdit={me.permissions.includes("accounts.create")} />
    </>
  );
}
