import { Scale } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { DateFilter } from "@/components/DateFilter";
import { Badge, Card, PageHeader } from "@/components/ui";
import { fyStart, rupees, todayIso } from "@/lib/format";
import { serverApi } from "@/lib/server-api";

interface Data {
  from: string; to: string; held: { count: number; total: string };
  rows: { billId: string; number: string; date: string; supplier: string; supplierInvoiceNo: string; total: string; paymentHold: boolean; holdReason: string | null; overrideReason: string | null;
    lines: { lineNo: number; flags: string[]; rateDifference: string; taxDifference: string; billedRate: string; orderRate: string | null; billedGstRate: string; orderGstRate: string | null; excessBilled: string }[] }[];
}

export async function generateMetadata() {
  return { title: (await getTranslations("supplierCycle"))("match.title") };
}

/** Supplier bills that do not agree with the order and the goods received, with the lines at fault. Open a bill to release it for payment. */
export default async function MatchExceptionsPage({ searchParams }: { searchParams: Promise<{ from?: string; to?: string }> }) {
  const sp = await searchParams;
  const to = sp.to ?? todayIso(), from = sp.from ?? fyStart(to);
  const t = await getTranslations();
  const data = await serverApi<Data>(`/purchase/match-exceptions?from=${from}&to=${to}`);
  return (
    <>
      <PageHeader icon={Scale} title={t("supplierCycle.match.title")} subtitle={t("supplierCycle.match.subtitle")} />
      <div className="mb-4"><DateFilter from={from} to={to} /></div>
      <p className="mb-3 text-sm">{t("supplierCycle.match.heldSummary", { count: data.held.count, total: rupees(data.held.total) })}</p>
      {data.rows.length === 0 ? <Card><p className="text-sm text-muted">{t("supplierCycle.match.empty")}</p></Card> : null}
      <div className="flex flex-col gap-3">
        {data.rows.map((b) => (
          <Card key={b.billId} className="p-0">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-2">
              <div className="flex flex-wrap items-center gap-3">
                <Link href={`/purchase/bills/${b.billId}`} className="font-medium text-primary hover:underline">{b.number}</Link>
                <span className="text-sm text-muted">{b.supplier} · {b.supplierInvoiceNo} · {b.date}</span>
                {b.paymentHold ? <Badge tone="danger">{t("supplierCycle.match.onHold")}</Badge> : <Badge tone="neutral">{t("supplierCycle.match.releasedBadge")}</Badge>}
              </div>
              <span className="num text-sm font-medium">{rupees(b.total)}</span>
            </div>
            <table className="w-full text-sm">
              <tbody>{b.lines.map((l) => (
                <tr key={l.lineNo} className="border-b border-rule last:border-0">
                  <td className="px-4 py-1.5">{t("supplierCycle.match.line", { n: l.lineNo })}</td>
                  <td className="px-3 py-1.5">{l.flags.map((f) => t(`supplierCycle.match.flag.${f}`)).join(", ")}</td>
                  <td className="num px-3 py-1.5 text-right text-muted">{l.orderRate ? `${rupees(l.orderRate)} → ${rupees(l.billedRate)}` : rupees(l.billedRate)}</td>
                  <td className="num px-3 py-1.5 text-right text-muted">{l.orderGstRate ? `${Number(l.orderGstRate)}% → ${Number(l.billedGstRate)}%` : ""}</td>
                </tr>
              ))}</tbody>
            </table>
            {b.overrideReason ? <p className="px-4 py-2 text-xs text-muted">{t("supplierCycle.match.released", { reason: b.overrideReason })}</p> : null}
          </Card>
        ))}
      </div>
    </>
  );
}
