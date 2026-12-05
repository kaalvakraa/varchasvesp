import { getTranslations } from "next-intl/server";
import { SalesForm } from "@/components/sales/SalesForm";
import { Alert, FitScreen, PageHeader } from "@/components/ui";
import { customers, homeState, inventorySetup, items } from "@/lib/masters";
import { quotationDraft } from "@/lib/quotation-draft";
import { serverApi } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("sales.orders"))("new") };
}

export default async function NewSalesOrderPage({ searchParams }: { searchParams: Promise<{ quotationId?: string; inboundId?: string }> }) {
  const { quotationId, inboundId } = await searchParams;
  const t = await getTranslations("sales.orders");
  const [c, i, setup, home, quotation, inbound] = await Promise.all([
    customers(), items(), inventorySetup(), homeState(), quotationId ? quotationDraft(quotationId) : undefined,
    !quotationId && inboundId ? serverApi<{ customerId: string; lines: { itemId: string; qty: string; rate?: string; discount?: string }[]; unmatched: string[] }>(
      `/comms/inbound/${encodeURIComponent(inboundId)}/order-draft`,
    ) : undefined,
  ]);
  const initial = quotation ?? (inbound && {
    customerId: inbound.customerId,
    inboundId,
    lines: inbound.lines.map((line) => ({ ...line, rate: line.rate ?? i.find((item) => item.id === line.itemId)?.saleRate ?? "" })),
  });
  return (
    <FitScreen>
      <PageHeader title={t("new")} />
      {inbound && <Alert>{inbound.unmatched.length
        ? `Save this order as a draft for approval. Add or correct the unmatched lines in the order grid: ${inbound.unmatched.join("; ")}`
        : "Review the items, quantities and rates before saving this order as a draft for approval."}</Alert>}
      <SalesForm mode="order" customers={c} items={i} warehouses={setup.warehouses} homeState={home} {...(initial ? { initial } : {})} />
    </FitScreen>
  );
}
