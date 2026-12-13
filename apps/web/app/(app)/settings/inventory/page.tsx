import { getTranslations } from "next-intl/server";
import { InventorySettings } from "@/components/inventory/InventorySettings";
import { PageHeader } from "@/components/ui";
import { inventorySetup } from "@/lib/masters";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("inventorySettings"))("title") };
}

export default async function InventorySettingsPage() {
  const t = await getTranslations("inventorySettings");
  const [setup, me] = await Promise.all([inventorySetup(), serverApi<Me>("/auth/me")]);
  // Warehouses belong to the first company, as /inventory/setup reads them. Branches need the company right; without it
  // the branch picker is left out rather than sending the reader to a no-access page.
  const branches = me.permissions.includes("company.view")
    ? ((await serverApi<{ branches: { id: string; name: string }[] }[]>("/companies"))[0]?.branches ?? []).map((b) => ({ id: b.id, name: b.name }))
    : [];
  return (
    <>
      <PageHeader title={t("title")} />
      <InventorySettings setup={setup} canChangeMethod={me.permissions.includes("inventory.approve")} canAddWarehouse={me.permissions.includes("inventory.create")} canEditWarehouse={me.permissions.includes("inventory.edit")} branches={branches} />
    </>
  );
}
