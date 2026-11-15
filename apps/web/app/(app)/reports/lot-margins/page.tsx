import { Layers } from "lucide-react";
import Link from "next/link";
import { DateFilter } from "@/components/DateFilter";
import { Card, PageHeader } from "@/components/ui";
import { fyStart, rupees, todayIso } from "@/lib/format";
import { serverApi } from "@/lib/server-api";

interface Report {
  from: string; to: string; page: number; pageSize: number; total: number; uncostedQty: string;
  rows: { lotId: string; item: string; warehouse: string; receivedOn: string; batchNo: string | null; receipt: string | null; qtyReceived: string; unitCost: string; landedTotal: string; qtyRemaining: string; soldQty: string; costOfSold: string; revenue: string; margin: string; marginPct: string | null }[];
}

export const metadata = { title: "Margin by lot" };

/** Each lot of stock received, what is left of it, and what the goods sold out of it cost and earned, oldest lot first. */
export default async function LotMarginsPage({ searchParams }: { searchParams: Promise<{ from?: string; to?: string; page?: string }> }) {
  const sp = await searchParams;
  const to = sp.to ?? todayIso();
  const from = sp.from ?? fyStart(to);
  const page = Math.max(1, Number(sp.page) || 1);
  const r = await serverApi<Report>(`/reports/lot-margins?from=${from}&to=${to}&page=${page}&pageSize=50`);
  const pages = Math.max(1, Math.ceil(r.total / r.pageSize));
  const link = (p: number) => `/reports/lot-margins?from=${from}&to=${to}&page=${p}`;
  return (
    <>
      <PageHeader icon={Layers} title="Margin by lot" subtitle="What each lot of stock cost, with freight and other inward charges, and what the goods sold out of it earned." actions={<DateFilter from={from} to={to} />} print />
      {Number(r.uncostedQty) > 0 ? <p className="mb-3 rounded-lg border border-warning/40 bg-warning-soft px-4 py-2 text-sm">{Number(r.uncostedQty)} pieces went out in this period with no lot behind them (stock was below zero), so their cost is not counted here.</p> : null}
      <Card className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-sm">
            <thead className="text-left text-xs text-muted"><tr className="border-b border-border">
              <th className="px-4 py-2 font-medium">Item</th><th className="px-3 py-2 font-medium">Received</th><th className="px-3 py-2 font-medium">Receipt</th><th className="px-3 py-2 font-medium">Batch</th><th className="px-3 py-2 font-medium">Store</th>
              <th className="px-3 py-2 text-right font-medium">Pieces</th><th className="px-3 py-2 text-right font-medium">Cost per piece</th><th className="px-3 py-2 text-right font-medium">Freight in cost</th><th className="px-3 py-2 text-right font-medium">Left</th>
              <th className="px-3 py-2 text-right font-medium">Sold</th><th className="px-3 py-2 text-right font-medium">Cost of sold</th><th className="px-3 py-2 text-right font-medium">Sales</th><th className="px-3 py-2 text-right font-medium">Margin</th>
            </tr></thead>
            <tbody>{r.rows.map((x) => (
              <tr key={x.lotId} className="border-b border-rule last:border-0">
                <td className="px-4 py-1.5">{x.item}</td><td className="px-3 py-1.5">{x.receivedOn}</td><td className="px-3 py-1.5">{x.receipt ?? ""}</td><td className="px-3 py-1.5">{x.batchNo ?? ""}</td><td className="px-3 py-1.5">{x.warehouse}</td>
                <td className="num px-3 py-1.5 text-right">{Number(x.qtyReceived)}</td><td className="num px-3 py-1.5 text-right">{rupees(x.unitCost)}</td><td className="num px-3 py-1.5 text-right">{rupees(x.landedTotal)}</td><td className="num px-3 py-1.5 text-right">{Number(x.qtyRemaining)}</td>
                <td className="num px-3 py-1.5 text-right">{Number(x.soldQty)}</td><td className="num px-3 py-1.5 text-right">{rupees(x.costOfSold)}</td><td className="num px-3 py-1.5 text-right">{rupees(x.revenue)}</td>
                <td className={`num px-3 py-1.5 text-right ${Number(x.margin) < 0 ? "text-danger" : ""}`}>{Number(x.soldQty) ? `${rupees(x.margin)}${x.marginPct ? ` (${x.marginPct}%)` : ""}` : ""}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        {r.rows.length ? null : <p className="px-4 py-6 text-center text-muted">No lots were received or sold in this period.</p>}
        {pages > 1 ? <nav className="flex items-center justify-between border-t border-border px-4 py-2 text-sm" aria-label="Pages">
          {page > 1 ? <Link href={link(page - 1)} className="text-primary hover:underline">Previous</Link> : <span />}
          <span className="text-muted">Page {page} of {pages}</span>
          {page < pages ? <Link href={link(page + 1)} className="text-primary hover:underline">Next</Link> : <span />}
        </nav> : null}
      </Card>
    </>
  );
}
