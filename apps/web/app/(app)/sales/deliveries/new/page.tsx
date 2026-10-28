import { getTranslations } from "next-intl/server";
import { dec } from "@varchasv/domain";
import type { Doc } from "@/components/purchase/DocDetail";
import { DeliveryForm } from "@/components/sales/DeliveryForm";
import { PageHeader } from "@/components/ui";
import { customers, inventorySetup, items } from "@/lib/masters";
import { serverApi } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("sales.deliveries"))("new") };
}

export default async function NewDeliveryPage({ searchParams }: { searchParams: Promise<{ orderId?: string; reason?: string }> }) {
  const { orderId, reason } = await searchParams;
  const t = await getTranslations("sales.deliveries");
  const [c, i, setup, order] = await Promise.all([
    customers(), items(), inventorySetup(), orderId ? serverApi<Doc & { customerId: string }>(`/sales-orders/${orderId}`) : Promise.resolve(null),
  ]);
  // From an order: goods lines still to go out.
  const initial = order ? {
    customerId: order.customerId, orderId: order.id, orderNumber: order.number,
    lines: order.lines
      .filter((l) => (l as { kind?: string }).kind !== "service")
      .map((l) => ({ l, due: dec(l.qty).minus(l.deliveredQty ?? "0") }))
      .filter(({ due }) => due.gt(0))
      .map(({ l, due }) => ({ itemId: l.itemId, qty: due.toString(), maxQty: due.toString(), orderLineId: l.id })),
  } : undefined;
  return (
    <>
      <PageHeader title={reason === "approval" ? t("newApproval") : t("new")} />
      <DeliveryForm customers={c} items={i} warehouses={setup.warehouses.filter((w) => !w.archived)} {...(initial ? { initial } : {})} reason={reason} />
    </>
  );
}
