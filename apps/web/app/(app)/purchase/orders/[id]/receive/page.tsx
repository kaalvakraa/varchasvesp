import { getTranslations } from "next-intl/server";
import { ScanReceive } from "@/components/purchase/ScanReceive";
import { PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";

export default async function ReceiveByScanPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = await getTranslations();
  const [order, me] = await Promise.all([serverApi<{ number: string }>(`/purchase-orders/${id}`), serverApi<Me>("/auth/me")]);
  return (
    <>
      <PageHeader title={t("scanReceive.title", { number: order.number })} subtitle={t("scanReceive.subtitle")} />
      <ScanReceive orderId={id} canApprove={me.permissions.includes("purchase.approve")} />
    </>
  );
}
