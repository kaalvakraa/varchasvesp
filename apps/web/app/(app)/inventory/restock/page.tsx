import { PackageCheck } from "lucide-react";
import Link from "next/link";
import { Button, Card, Field, Input, PageHeader } from "@/components/ui";
import { rupees } from "@/lib/format";
import { serverApi } from "@/lib/server-api";

interface Row { itemId: string; name: string; sku: string | null; supplierId: string | null; supplier: string | null; onHand: string; reserved: string; incoming: string; perDay: string; qty: string; reason: string; unitCost: string; cashNeeded: string }
interface Report { asOf: string; coverDays: number; windowDays: number; rows: Row[]; totalCash: string; bySupplier: { supplierId: string | null; supplier: string | null; lines: number; cash: string }[] }

export const metadata = { title: "What to reorder" };

/** Items to order now, with the reason for each and the cash it needs, grouped by the supplier each was last bought from. */
export default async function RestockPage({ searchParams }: { searchParams: Promise<{ cover?: string; window?: string }> }) {
  const sp = await searchParams;
  const cover = Math.min(365, Math.max(1, Number(sp.cover) || 30));
  const win = Math.min(365, Math.max(7, Number(sp.window) || 30));
  const r = await serverApi<Report>(`/reports/restock-suggestions?coverDays=${cover}&windowDays=${win}`);
  const orderLink = (supplierId: string) =>
    `/purchase/orders/new?supplierId=${supplierId}&lines=${r.rows.filter((x) => x.supplierId === supplierId).slice(0, 40).map((x) => `${x.itemId}~${x.qty}~${x.unitCost}`).join(";")}`;
  return (
    <>
      <PageHeader icon={PackageCheck} title="What to reorder" subtitle="Items that will run out, how much to order, why, and the cash it needs." print />
      <form method="get" className="mb-4 flex flex-wrap items-end gap-3 print:hidden">
        <Field label="Days of stock to cover" htmlFor="rs-cover"><Input id="rs-cover" name="cover" type="number" min={1} max={365} defaultValue={cover} className="w-32" /></Field>
        <Field label="Days of sales to look at" htmlFor="rs-window"><Input id="rs-window" name="window" type="number" min={7} max={365} defaultValue={win} className="w-32" /></Field>
        <Button type="submit" variant="outline">Show</Button>
      </form>
      <div className="mb-4 flex flex-wrap gap-3">
        <Card className="p-4"><p className="text-sm text-muted">Cash needed for everything below</p><p className="num mt-1 text-2xl font-semibold">{rupees(r.totalCash)}</p></Card>
        {r.bySupplier.map((s) => (
          <Card key={s.supplierId ?? "none"} className="p-4">
            <p className="text-sm text-muted">{s.supplier ?? "No supplier yet"}</p><p className="num mt-1 text-lg font-semibold">{rupees(s.cash)}</p><p className="text-xs text-muted">{s.lines} {s.lines === 1 ? "item" : "items"}</p>
            {s.supplierId ? <Link href={orderLink(s.supplierId)} className="mt-2 inline-block text-sm text-primary hover:underline">Make purchase order</Link> : null}
          </Card>
        ))}
      </div>
      <Card className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm">
            <thead className="text-left text-xs text-muted"><tr className="border-b border-border">
              <th className="px-4 py-2 font-medium">Item</th><th className="px-3 py-2 font-medium">Supplier</th><th className="px-3 py-2 text-right font-medium">On hand</th><th className="px-3 py-2 text-right font-medium">Set aside</th><th className="px-3 py-2 text-right font-medium">On order</th>
              <th className="px-3 py-2 text-right font-medium">Sells a day</th><th className="px-3 py-2 text-right font-medium">Order</th><th className="px-3 py-2 text-right font-medium">Cash</th><th className="px-3 py-2 font-medium">Why</th>
            </tr></thead>
            <tbody>{r.rows.map((x) => (
              <tr key={x.itemId} className="border-b border-rule last:border-0 align-top">
                <td className="px-4 py-1.5">{x.name}</td><td className="px-3 py-1.5">{x.supplier ?? ""}</td><td className="num px-3 py-1.5 text-right">{Number(x.onHand)}</td><td className="num px-3 py-1.5 text-right">{Number(x.reserved)}</td><td className="num px-3 py-1.5 text-right">{Number(x.incoming)}</td>
                <td className="num px-3 py-1.5 text-right">{x.perDay}</td><td className="num px-3 py-1.5 text-right font-semibold">{x.qty}</td><td className="num px-3 py-1.5 text-right">{rupees(x.cashNeeded)}</td><td className="px-3 py-1.5 text-xs text-muted">{x.reason}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        {r.rows.length ? null : <p className="px-4 py-6 text-center text-muted">Nothing needs ordering for the next {cover} days.</p>}
      </Card>
    </>
  );
}
