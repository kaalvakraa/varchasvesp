import { Truck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ClaimsBoard } from "@/components/purchase/ClaimsBoard";
import { PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("supplierCycle"))("claims.title") };
}

/** Claims on suppliers for short and damaged goods. */
export default async function ClaimsPage() {
  const t = await getTranslations("supplierCycle");
  const me = await serverApi<Me>("/auth/me");
  return (
    <>
      <PageHeader icon={Truck} title={t("claims.title")} subtitle={t("claims.subtitle")} />
      <ClaimsBoard canEdit={me.permissions.includes("purchase.edit")} canApprove={me.permissions.includes("purchase.approve")} />
    </>
  );
}
