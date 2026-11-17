import { Inbox as InboxIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { DocumentInbox, type Inbox } from "@/components/accounts/DocumentInbox";
import { PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("docInbox"))("title") };
}

/** Bills, receipts, statements and notices that have arrived and still need someone to deal with them. */
export default async function DocumentInboxPage({ searchParams }: { searchParams: Promise<{ status?: string; kind?: string; ownerId?: string }> }) {
  const t = await getTranslations("docInbox");
  const sp = await searchParams;
  const filter = { status: sp.status ?? "", kind: sp.kind ?? "", ownerId: sp.ownerId ?? "" };
  const qs = new URLSearchParams(Object.entries(filter).filter(([, v]) => v)).toString();
  const me = await serverApi<Me>("/auth/me");
  const [inbox, members] = await Promise.all([
    serverApi<Inbox>(`/inbox${qs ? `?${qs}` : ""}`),
    me.permissions.includes("users.view") ? serverApi<{ userId: string; name: string }[]>("/members").catch(() => []) : Promise.resolve([]),
  ]);
  return (
    <>
      <PageHeader icon={InboxIcon} title={t("title")} subtitle={t("subtitle")} />
      <DocumentInbox inbox={inbox} members={members} filter={filter} can={{ create: me.permissions.includes("accounts.create"), edit: me.permissions.includes("accounts.edit") }} />
    </>
  );
}
