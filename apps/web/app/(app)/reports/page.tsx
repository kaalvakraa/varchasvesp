import { FileChartColumn } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Hub } from "@/components/launcher/Hub";
import { PageHeader } from "@/components/ui";
import { serverApi, type Me } from "@/lib/server-api";

export async function generateMetadata() {
  return { title: (await getTranslations("hub"))("reportsTitle") };
}

/** Every report in one place, by what it answers. Entries stay in their own sections. */
export default async function ReportsHubPage() {
  const t = await getTranslations("hub");
  const me = await serverApi<Me>("/auth/me");
  return (
    <>
      <PageHeader icon={FileChartColumn} title={t("reportsTitle")} subtitle={t("reportsSubtitle")} />
      <Hub permissions={me.permissions} groups={[
        { key: "sales", hrefs: ["/reports/sales-register", "/reports/colour-size", "/insights", "/pos/bills"] },
        { key: "stock", hrefs: ["/inventory/stock", "/reports/stock-cost-coverage", "/reports/stock-ledger-reconciliation", "/reports/stock-ageing", "/inventory/counts"] },
        { key: "accounts", hrefs: ["/reports/receivables", "/reports/payables", "/reports/interest", "/reports/trial-balance", "/reports/profit-loss", "/reports/balance-sheet", "/accounts/vouchers"] },
        { key: "tax", hrefs: ["/gst/returns", "/hr/statutory", "/assets/income-tax"] },
        { key: "audit", hrefs: ["/reports/checks", "/settings/audit-log"] },
        { key: "custom", hrefs: ["/reports/builder", "/reports/saved"] },
      ]} />
    </>
  );
}
