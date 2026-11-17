import { ClipboardCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { CloseCockpit, type Cockpit } from "@/components/accounts/CloseCockpit";
import { PageHeader } from "@/components/ui";
import { todayIso } from "@/lib/format";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("closeCockpit"))("title") };
}

/** The month-end close as a whole: steps with owners and due dates, working papers with a reviewer, and what the books are still waiting on. */
export default async function CloseCockpitPage({ searchParams }: { searchParams: Promise<{ period?: string }> }) {
  const t = await getTranslations("closeCockpit");
  const sp = await searchParams;
  const period = sp.period && /^\d{4}-\d{2}$/.test(sp.period) ? sp.period : todayIso().slice(0, 7);
  const me = await serverApi<Me>("/auth/me");
  const [cockpit, members] = await Promise.all([
    serverApi<Cockpit>(`/close/cockpit?period=${period}`),
    me.permissions.includes("users.view") ? serverApi<{ userId: string; name: string }[]>("/members").catch(() => []) : Promise.resolve([]),
  ]);
  const has = (p: string) => me.permissions.includes(p);
  return (
    <>
      <PageHeader icon={ClipboardCheck} title={t("title")} subtitle={t("subtitle")} />
      <CloseCockpit cockpit={cockpit} members={members} meId={me.user.id} can={{ edit: has("accounts.edit"), create: has("accounts.create"), approve: has("accounts.approve") }} />
    </>
  );
}
