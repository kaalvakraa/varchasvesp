import { getTranslations } from "next-intl/server";
import { PurchaseForm } from "@/components/purchase/PurchaseForm";
import { PageHeader } from "@/components/ui";
import { homeState, inventorySetup, items, suppliers } from "@/lib/masters";

export async function generateMetadata() {
  return { title: (await getTranslations("purchase.orders"))("new") };
}

export default async function NewOrderPage() {
  const t = await getTranslations("purchase.orders");
  const [s, i, setup, home] = await Promise.all([suppliers(), items(), inventorySetup(), homeState()]);
  return (
    <>
      <PageHeader title={t("new")} />
      <PurchaseForm mode="order" suppliers={s} items={i} warehouses={setup.warehouses} homeState={home} />
    </>
  );
}
