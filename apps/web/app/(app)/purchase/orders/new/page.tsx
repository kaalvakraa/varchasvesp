import { getTranslations } from "next-intl/server";
import { PurchaseForm } from "@/components/purchase/PurchaseForm";
import { FitScreen, PageHeader } from "@/components/ui";
import { homeState, inventorySetup, items, suppliers } from "@/lib/masters";

export async function generateMetadata() {
  return { title: (await getTranslations("purchase.orders"))("new") };
}

export default async function NewOrderPage({ searchParams }: { searchParams: Promise<{ supplierId?: string; itemId?: string; rate?: string; qty?: string; lines?: string; n?: string }> }) {
  const sp = await searchParams;
  const t = await getTranslations("purchase.orders");
  const [s, i, setup, home] = await Promise.all([suppliers(), items(), inventorySetup(), homeState()]);
  // Coming from a quote: the supplier, item and quoted rate are filled in, and the buyer only adds the quantity.
  const fromQuote = s.some((x) => x.id === sp.supplierId) && i.some((x) => x.id === sp.itemId);
  // Coming from the reorder list: one supplier and several items, each with a quantity and a rate.
  const num = /^\d+(\.\d+)?$/;
  const listed = (sp.lines ?? "").split(";").map((x) => x.split("~")).filter((x) => x.length === 3 && i.some((it) => it.id === x[0]) && num.test(x[1]!) && num.test(x[2]!)).map(([itemId, qty, rate]) => ({ itemId: itemId!, qty: qty!, rate: rate! }));
  const fromRestock = s.some((x) => x.id === sp.supplierId) && listed.length > 0;
  const initial = fromRestock ? { supplierId: sp.supplierId!, lines: listed } : fromQuote ? { supplierId: sp.supplierId!, lines: [{ itemId: sp.itemId!, qty: /^\d+(\.\d+)?$/.test(sp.qty ?? "") ? sp.qty! : "", rate: /^\d+(\.\d+)?$/.test(sp.rate ?? "") ? sp.rate! : "" }] } : undefined;
  return (
    <FitScreen>
      <PageHeader title={t("new")} />
      <PurchaseForm key={sp.n ?? "new"} mode="order" suppliers={s} items={i} warehouses={setup.warehouses} homeState={home} {...(initial ? { initial } : {})} />
    </FitScreen>
  );
}
