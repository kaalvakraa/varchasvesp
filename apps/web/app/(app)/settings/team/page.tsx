import { getTranslations } from "next-intl/server";
import { TeamManager, type Invitation, type Member, type Role } from "@/components/team/TeamManager";
import { PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("team"))("title") };
}

export default async function TeamPage() {
  const t = await getTranslations("team");
  const [members, invitations, roles, me] = await Promise.all([
    serverApi<Member[]>("/members"), serverApi<Invitation[]>("/invitations"), serverApi<Role[]>("/roles"), serverApi<Me>("/auth/me"),
  ]);
  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <TeamManager members={members} invitations={invitations} roles={roles} myRole={me.role ?? ""} permissions={me.permissions} />
    </>
  );
}
