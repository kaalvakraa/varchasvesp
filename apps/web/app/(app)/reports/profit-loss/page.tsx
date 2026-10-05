import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { DateFilter } from "@/components/DateFilter";
import { Card, PageHeader } from "@/components/ui";
import { localName, rupees, fyStart, todayIso } from "@/lib/format";
import { serverApi } from "@/lib/server-api";

interface Line { accountId: string; name: string; nameHi: string | null; amount: string }
interface PL { tradingIncome: Line[]; tradingExpense: Line[]; otherIncome: Line[]; otherExpense: Line[]; openingStock: string; closingStock: string; grossProfit: string; netProfit: string }

export async function generateMetadata() {
  return { title: (await getTranslations("nav"))("profitLoss") };
}

export default async function ProfitLossPage({ searchParams }: { searchParams: Promise<{ from?: string; to?: string }> }) {
  const sp = await searchParams;
  const to = sp.to ?? todayIso();
  const from = sp.from ?? fyStart(to);
  const t = await getTranslations();
  const locale = await getLocale();
  const pl = await serverApi<PL>(`/reports/profit-loss?from=${from}&to=${to}`);

  const section = (title: string, lines: Line[]) => (
    <tbody>
      <tr className="bg-surface-2/60"><td colSpan={2} className="px-5 py-2 text-xs font-semibold tracking-wide text-muted uppercase">{title}</td></tr>
      {lines.map((l) => (
        <tr key={l.accountId} className="border-b border-border">
          <td className="px-5 py-2">{localName(l, locale)}</td>
          <td className="num px-5 py-2 text-right">{rupees(l.amount)}</td>
        </tr>
      ))}
      {!lines.length ? <tr className="border-b border-border"><td colSpan={2} className="px-5 py-2 text-muted">—</td></tr> : null}
    </tbody>
  );
  const resultRow = (label: string, value: string, strong = false) => (
    <tbody>
      <tr className={`border-b border-border ${strong ? "text-base font-semibold" : "font-medium"}`}>
        <td className="px-5 py-3">{label}</td>
        <td className={`num px-5 py-3 text-right ${Number(value) < 0 ? "text-danger" : "text-success"}`}>{rupees(String(Math.abs(Number(value))))}</td>
      </tr>
    </tbody>
  );
  const net = Number(pl.netProfit);
  // Periodic inventory: closing stock adds to gross profit, opening stock reduces it.
  const stockRow = (label: string, value: string) =>
    Number(value) ? (
      <tbody>
        <tr className="border-b border-border">
          <td className="px-5 py-2"><Link href="/inventory/stock" className="hover:text-primary hover:underline">{label}</Link></td>
          <td className="num px-5 py-2 text-right">{rupees(value)}</td>
        </tr>
      </tbody>
    ) : null;

  return (
    <>
      <PageHeader title={t("nav.profitLoss")} actions={<DateFilter from={from} to={to} />} />
      <Card className="max-w-3xl p-0">
        <table className="w-full text-sm">
          {section(t("reports.tradingIncome"), pl.tradingIncome)}
          {stockRow(`${t("reports.closingStock")} (+)`, pl.closingStock)}
          {section(t("reports.tradingExpense"), pl.tradingExpense)}
          {stockRow(`${t("reports.openingStock")} (−)`, pl.openingStock)}
          {resultRow(Number(pl.grossProfit) < 0 ? `${t("reports.grossProfit")} (−)` : t("reports.grossProfit"), pl.grossProfit)}
          {section(t("reports.otherIncome"), pl.otherIncome)}
          {section(t("reports.otherExpense"), pl.otherExpense)}
          {resultRow(net < 0 ? t("reports.netLoss") : t("reports.netProfit"), pl.netProfit, true)}
        </table>
      </Card>
    </>
  );
}
