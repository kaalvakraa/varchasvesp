import { getTranslations } from "next-intl/server";
import { Billing } from "@/components/pos/Billing";
import { PageHeader } from "@/components/ui";
import { posData } from "@/lib/pos";

export async function generateMetadata() {
  return { title: (await getTranslations("pos.billing"))("title") };
}

export default async function BillingPage({ searchParams }: { searchParams: Promise<{ voucher?: string }> }) {
  const { voucher } = await searchParams;
  const t = await getTranslations();
  const d = await posData();
  return (
    <>
      <PageHeader title={t("pos.billing.title")} />
      <Billing terminals={d.terminals} items={d.items} settings={d.settings} customers={d.customers} voucher={voucher && /^[A-Z2-9]{4,16}$/.test(voucher) ? voucher : undefined} />
    </>
  );
}
