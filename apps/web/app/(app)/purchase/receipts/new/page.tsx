import { getTranslations } from "next-intl/server";
import { dec } from "@varchasv/domain";
import type { Doc } from "@/components/purchase/DocDetail";
import { ReceiptForm } from "@/components/purchase/ReceiptForm";
import { Alert, FitScreen, PageHeader } from "@/components/ui";
import { inventorySetup, items, suppliers } from "@/lib/masters";
import { serverApi } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("purchase.receipts"))("new") };
}

type OrderDoc = Doc & { supplierId: string; lines: (Doc["lines"][number] & { itemId: string })[] };

export default async function NewReceiptPage({ searchParams }: { searchParams: Promise<{ orderId?: string; inboundId?: string; n?: string }> }) {
  const { orderId, inboundId, n } = await searchParams;
  const referenced = !orderId && inboundId ? await serverApi<{ orderId: string | null }>(`/comms/inbound/${encodeURIComponent(inboundId)}/purchase-order`) : null;
  const matchedOrderId = orderId ?? referenced?.orderId;
  const t = await getTranslations("purchase.receipts");
  const [s, i, setup, order] = await Promise.all([
    suppliers(), items(), inventorySetup(), matchedOrderId ? serverApi<OrderDoc>(`/purchase-orders/${matchedOrderId}`) : Promise.resolve(null),
  ]);
  // From an order: every line still due, at its net cost (rate after discount).
  const initial = order ? {
    supplierId: order.supplierId, orderId: order.id, orderNumber: order.number,
    lines: order.lines
      .map((l) => ({ l, due: dec(l.qty).minus(l.receivedQty ?? "0") }))
      .filter(({ due }) => due.gt(0))
      .map(({ l, due }) => ({ itemId: l.itemId, qty: due.toString(), maxQty: due.toString(), orderLineId: l.id, rate: dec(l.taxable ?? "0").div(l.qty).toDecimalPlaces(4).toString() })),
  } : undefined;
  return (
    <FitScreen>
      <PageHeader title={t("new")} />
      {inboundId && <Alert>{order
        ? "Review the quantities against the supplier's delivery document before saving."
        : "A unique purchase order could not be matched to the sender. Choose the supplier and enter the delivery details."}</Alert>}
      <ReceiptForm key={n ?? "new"} bands={await serverApi<{ fromRate: string; markupPct: string; markdown1Pct: string; markdown2Pct: string }[]>("/margin-bands")} suppliers={s} items={i} warehouses={setup.warehouses.filter((w) => !w.archived)} {...(initial ? { initial } : {})} />
    </FitScreen>
  );
}
