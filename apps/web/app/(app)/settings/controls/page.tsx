import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Controls } from "@/components/settings/Controls";
import { PageHeader } from "@/components/ui";
import { customers, suppliers } from "@/lib/masters";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("controls"))("title") };
}

export default async function ControlsPage() {
  const t = await getTranslations("controls");
  const [me, cs, ss] = await Promise.all([serverApi<Me>("/auth/me"), customers(), suppliers()]);
  const parties = [...cs, ...ss].map((p) => ({ id: p.id, name: p.name })).sort((a, b) => a.name.localeCompare(b.name));
  // CS-018: the related-party contracts register (Form MBP-4) is offered only when the compliance profile says the business is a company.
  const register = me.permissions.includes("company.view")
    ? await serverApi<{ applies: boolean }>("/related-party-contracts").catch(() => null) : null;
  const tr = await getTranslations("relatedParties");
  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")}
        actions={register?.applies ? <Link href="/settings/related-parties" className="text-sm font-semibold text-primary hover:underline">{tr("open")}</Link> : undefined} />
      <Controls parties={parties} canEdit={me.permissions.includes("users.edit")} canMark={me.permissions.includes("accounts.edit")} />
    </>
  );
}
