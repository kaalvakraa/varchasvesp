import { getTranslations } from "next-intl/server";
import { Billing } from "@/components/pos/Billing";
import { PageHeader } from "@/components/ui";
import { posData } from "@/lib/pos";
import type { Salesman } from "@/components/pos/Checkout";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("pos.billing"))("title") };
}

export default async function BillingPage({ searchParams }: { searchParams: Promise<{ voucher?: string }> }) {
  const { voucher } = await searchParams;
  const t = await getTranslations();
  const [d, salesmen, me] = await Promise.all([posData(), serverApi<Salesman[]>("/pos/salesmen"), serverApi<Me>("/auth/me")]);
  return (
    <>
      <PageHeader title={t("pos.billing.title")} />
      <Billing terminals={d.terminals} items={d.items} settings={d.settings} customers={d.customers} voucher={voucher && /^[A-Z2-9]{4,16}$/.test(voucher) ? voucher : undefined}
        salesmen={salesmen} canOverride={me.permissions.includes("sales.approve")} />
    </>
  );
}
