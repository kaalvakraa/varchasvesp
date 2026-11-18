import { CalendarClock } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Accruals, type Schedule } from "@/components/accounts/Accruals";
import { PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("accruals"))("title") };
}

/** Expenses accrued at a month end and reversed next month, and prepayments spread over the months they cover. */
export default async function AccrualsPage() {
  const t = await getTranslations("accruals");
  const [rows, accounts, me] = await Promise.all([serverApi<Schedule[]>("/accruals"), serverApi<{ id: string; name: string; archived: boolean }[]>("/accounts"), serverApi<Me>("/auth/me")]);
  return (
    <>
      <PageHeader icon={CalendarClock} title={t("title")} subtitle={t("subtitle")} />
      <Accruals rows={rows} accounts={accounts.filter((a) => !a.archived).map((a) => ({ id: a.id, name: a.name }))} canCreate={me.permissions.includes("accounts.create")} canEdit={me.permissions.includes("accounts.edit")} />
    </>
  );
}
