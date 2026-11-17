import { Copy } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { VoucherTemplates, type Template } from "@/components/accounts/VoucherTemplates";
import { PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("voucherTemplates"))("title") };
}

/** Vouchers worked out once and reused. */
export default async function VoucherTemplatesPage() {
  const t = await getTranslations("voucherTemplates");
  const [rows, accounts, me] = await Promise.all([serverApi<Template[]>("/voucher-templates"), serverApi<{ id: string; name: string; archived: boolean }[]>("/accounts"), serverApi<Me>("/auth/me")]);
  return (
    <>
      <PageHeader icon={Copy} title={t("title")} subtitle={t("subtitle")} />
      <VoucherTemplates rows={rows} accounts={accounts.filter((a) => !a.archived).map((a) => ({ id: a.id, name: a.name }))} canCreate={me.permissions.includes("accounts.create")} canEdit={me.permissions.includes("accounts.edit")} />
    </>
  );
}
