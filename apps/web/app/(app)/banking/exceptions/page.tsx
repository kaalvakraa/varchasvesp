import { ListChecks } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ExceptionQueue, type Queue } from "@/components/banking/ExceptionQueue";
import { PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("bankQueue"))("title") };
}

/** Bank lines nobody has explained yet, oldest first, with an owner and a reason for each and the voucher suggested for it. */
export default async function BankExceptionsPage({ searchParams }: { searchParams: Promise<{ accountId?: string; ownerId?: string; bucket?: string }> }) {
  const t = await getTranslations("bankQueue");
  const sp = await searchParams;
  const filter = { accountId: sp.accountId ?? "", ownerId: sp.ownerId ?? "", bucket: sp.bucket ?? "" };
  const qs = new URLSearchParams(Object.entries(filter).filter(([, v]) => v)).toString();
  const me = await serverApi<Me>("/auth/me");
  const [queue, banks, accounts, members] = await Promise.all([
    serverApi<Queue>(`/banking/exceptions${qs ? `?${qs}` : ""}`),
    serverApi<{ id: string; name: string }[]>("/banking/accounts"),
    serverApi<{ id: string; name: string; archived: boolean }[]>("/accounts"),
    me.permissions.includes("users.view") ? serverApi<{ userId: string; name: string }[]>("/members").catch(() => []) : Promise.resolve([]),
  ]);
  const has = (p: string) => me.permissions.includes(p);
  return (
    <>
      <PageHeader icon={ListChecks} title={t("title")} subtitle={t("subtitle")} />
      <ExceptionQueue
        queue={queue} banks={banks.map((b) => ({ id: b.id, name: b.name }))} members={members}
        ledgers={accounts.filter((a) => !a.archived).map((a) => ({ id: a.id, name: a.name }))} filter={filter}
        can={{ edit: has("banking.edit"), create: has("banking.create"), approve: has("banking.approve"), export: has("banking.export") }}
      />
    </>
  );
}
