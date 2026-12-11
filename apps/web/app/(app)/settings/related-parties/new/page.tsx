import { Handshake } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { RelatedPartyForm } from "@/components/settings/RelatedPartyForm";
import { Card, PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("relatedParties"))("newTitle") };
}

/** A new entry in the related-party contracts register (Form MBP-4). Companies only, and only for those who may edit the company's records. */
export default async function NewRelatedPartyPage() {
  const t = await getTranslations("relatedParties");
  const [me, reg] = await Promise.all([serverApi<Me>("/auth/me"), serverApi<{ applies: boolean }>("/related-party-contracts")]);
  const back = <Link href="/settings/related-parties" className="text-sm font-semibold text-primary hover:underline">{t("back")}</Link>;
  return (
    <>
      <PageHeader icon={Handshake} title={t("newTitle")} subtitle={t("subtitle")} actions={back} />
      {!reg.applies ? <Card><p className="text-sm text-muted">{t("notCompany")}</p></Card>
        : !me.permissions.includes("company.edit") ? <Card><p className="text-sm text-muted">{t("noRight")}</p></Card>
        : <RelatedPartyForm />}
    </>
  );
}
