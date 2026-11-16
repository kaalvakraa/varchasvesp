import { Boxes } from "lucide-react";
import type { Availability } from "@varchasv/domain";
import { DataTable, type Column, type Row } from "@/components/data/DataTable";
import { Alert, Button, Input, PageHeader, Select } from "@/components/ui";
import { todayIso } from "@/lib/format";
import { items } from "@/lib/masters";
import { serverApi, type Me } from "@/lib/server-api";

export const metadata = { title: "Dated availability" };
interface Result { rows: (Availability & { itemId: string; name: string; sku: string | null; color: string | null; size: string | null })[] }

export default async function AvailabilityPage({ searchParams }: { searchParams: Promise<{ itemId?: string; asOf?: string }> }) {
  const sp = await searchParams;
  const today = todayIso();
  const asOf = sp.asOf ?? today;
  const me = await serverApi<Me>("/auth/me");
  if (me.warehouseScope?.length) return <>
    <PageHeader icon={Boxes} title="Dated availability" />
    <Alert>Dated availability requires access to all warehouses because reservations and incoming orders are company-wide. Ask your administrator for the appropriate access, or use Stock summary for an assigned warehouse.</Alert>
  </>;
  const list = (await items()).filter((i) => !i.archived && i.kind === "goods");
  const item = list.find((i) => i.id === sp.itemId);
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(asOf) && !Number.isNaN(Date.parse(`${asOf}T00:00:00Z`)) && new Date(`${asOf}T00:00:00Z`).toISOString().slice(0, 10) === asOf && asOf >= today;
  const result = item && validDate ? await serverApi<Result>(`/availability?${new URLSearchParams({ itemIds: item.id, asOf })}`) : null;
  const columns: Column[] = [
    { key: "item", label: "Item", type: "text" },
    ...[["onHand", "On hand now"], ["held", "Quality hold"], ["reserved", "Reserved"], ["free", "Free now"], ["incomingByAsOf", "Incoming by date"], ["availableOnDate", "Available on date"], ["undatedIncoming", "Undated incoming"], ["staleIncoming", "Overdue unconfirmed"]].map(([key, label]) => ({ key: key!, label: label!, type: "count" as const })),
  ];
  const rows: Row[] = (result?.rows ?? []).map((r) => ({ id: r.itemId, item: [r.name, r.sku, r.color, r.size].filter(Boolean).join(" / "), ...Object.fromEntries(["onHand", "held", "reserved", "free", "incomingByAsOf", "availableOnDate", "undatedIncoming", "staleIncoming"].map((key) => [key, Number(r[key as keyof Availability])])) }));
  const arrivals: Row[] = (result?.rows ?? []).flatMap((r) => r.incomingByDate.map((lot) => ({ id: `${r.itemId}:${lot.date}`, date: lot.date, quantity: Number(lot.qty) })));
  return <>
    <PageHeader icon={Boxes} title="Dated availability" subtitle="Company-wide stock available to promise, using current reservations and dated incoming goods." />
    <form className="mb-4 flex flex-wrap items-end gap-3">
      <label className="flex min-w-0 flex-col gap-1 text-sm"><span>Item</span><Select name="itemId" defaultValue={item?.id ?? ""} required className="w-full max-w-64"><option value="">Choose an item</option>{list.map((i) => <option key={i.id} value={i.id}>{i.name}{i.sku ? ` / ${i.sku}` : ""}</option>)}</Select></label>
      <label className="flex flex-col gap-1 text-sm"><span>Promise date</span><Input name="asOf" type="date" min={today} defaultValue={asOf} required /></label>
      <Button type="submit" variant="outline">Apply</Button>
    </form>
    {!validDate ? <Alert>Choose today or a future date. For historical stock, use Stock summary.</Alert> : null}
    {sp.itemId && !item ? <Alert>Choose an active goods item from this company.</Alert> : null}
    <DataTable id="dated-availability" title="Stock position" columns={columns} rows={rows} empty={{ title: item ? "No availability rows" : "Choose an item to view availability" }} />
    {arrivals.length ? <div className="mt-6"><DataTable id="dated-arrivals" title="Incoming by date" columns={[{ key: "date", label: "Arrival date", type: "date" }, { key: "quantity", label: "Quantity", type: "count" }]} rows={arrivals} empty={{ title: "No dated incoming goods" }} /></div> : null}
    <p className="mt-3 text-xs text-muted">Quantities use the item's base unit. Available on date is free stock plus eligible incoming by that date. It is a projection, not a reservation or historical balance. Undated and overdue unconfirmed incoming are excluded. Full company access is required.</p>
  </>;
}
