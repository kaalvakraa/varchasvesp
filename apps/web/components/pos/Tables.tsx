"use client";

import { ArrowLeft, CheckCircle2, Printer, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useFormatter, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { rupees } from "@/lib/format";
import { StatusBadge } from "../StatusBadge";
import { Alert, Button, Card, Field, Input } from "../ui";
import { OpenShift, TerminalPicker, useTerminal, type Terminal } from "./Billing";
import { addToCart, CartTable, Checkout, ItemSearch, POS_NS, type Bill, type CartLine, type PosItem, type PosSettings } from "./Checkout";

export interface PosTable { id: string; name: string; area: string | null; seats: number; order: { id: string; covers: number; openedAt: string; amount: string } | null }
interface Order {
  id: string; covers: number; status: string; terminalId: string;
  kots: { id: string; number: number; status: string; createdAt: string; lines: { itemId: string; name: string; qty: string; note?: string }[] }[];
  lines: { itemId: string; name: string; qty: string }[];
}

export function Tables({ tables, terminals, items, settings, customers }: { tables: PosTable[]; terminals: Terminal[]; items: PosItem[]; settings: PosSettings; customers: { id: string; name: string; nameHi: string | null }[] }) {
  const t = useTranslations();
  const router = useRouter();
  const { terminal, usable, choose } = useTerminal(terminals.filter((x) => !x.deviceId));
  const [openId, setOpenId] = useState<string | null>(null);
  const [seating, setSeating] = useState<PosTable | null>(null);
  const [covers, setCovers] = useState("2");
  const [error, setError] = useState<string | null>(null);

  if (!tables.length) return <Alert>{t("pos.tables.noTables")}</Alert>;
  if (!terminal) return <Alert>{t("pos.billing.chooseTerminal")}</Alert>;
  const current = tables.find((x) => x.id === openId);
  if (current?.order) return <OrderPanel key={current.order.id} table={current} orderId={current.order.id} items={items} settings={settings} customers={customers} onBack={() => { setOpenId(null); router.refresh(); }} />;

  async function seat(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await api("/pos/orders", { body: { terminalId: terminal!.id, tableId: seating!.id, covers: Number(covers) || 1 } });
      setOpenId(seating!.id);
      setSeating(null);
      router.refresh();
    } catch (err) { setError(errorText(t, err, POS_NS)); }
  }
  const areas = [...new Set(tables.map((x) => x.area ?? ""))];
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <TerminalPicker usable={usable} value={terminal.id} onChange={choose} />
        {!terminal.openSession ? <span className="text-sm text-muted">{t("pos.errors.session_not_open")}</span> : null}
      </div>
      {!terminal.openSession ? <OpenShift terminal={terminal} /> : null}
      {seating ? (
        <Card className="max-w-md">
          <form onSubmit={seat} className="flex flex-col gap-4">
            <h2 className="font-semibold">{seating.name}</h2>
            <Field label={t("pos.tables.covers")} htmlFor="tb-covers"><Input id="tb-covers" value={covers} onChange={(e) => setCovers(e.target.value.replace(/\D/g, ""))} inputMode="numeric" className="num" autoFocus /></Field>
            {error ? <Alert>{error}</Alert> : null}
            <div className="flex gap-3"><Button type="submit">{t("pos.tables.open")}</Button><Button type="button" variant="ghost" onClick={() => setSeating(null)}>{t("common.cancel")}</Button></div>
          </form>
        </Card>
      ) : null}
      {areas.map((area) => (
        <section key={area} className="flex flex-col gap-2">
          {area ? <h2 className="text-sm font-semibold tracking-wide text-muted uppercase">{area}</h2> : null}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6 2xl:grid-cols-8">
            {tables.filter((x) => (x.area ?? "") === area).map((x) => (
              <button key={x.id} type="button" onClick={() => (x.order ? setOpenId(x.id) : setSeating(x))}
                className={`flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border-2 p-3 text-center transition ${x.order ? "border-primary bg-primary-soft" : "border-border bg-surface hover:border-primary"}`}>
                <span className="text-xl font-semibold">{x.name}</span>
                {x.order ? (
                  <>
                    <span className="num text-sm font-medium text-primary">{rupees(x.order.amount)}</span>
                    <span className="flex items-center gap-1 text-xs text-muted"><Users className="size-3" aria-hidden />{x.order.covers}</span>
                  </>
                ) : <span className="text-xs text-muted">{t("pos.tables.free")} · {x.seats}</span>}
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function OrderPanel({ table, orderId, items, settings, customers, onBack }: { table: PosTable; orderId: string; items: PosItem[]; settings: PosSettings; customers: { id: string; name: string; nameHi: string | null }[]; onBack: () => void }) {
  const t = useTranslations();
  const format = useFormatter();
  const [order, setOrder] = useState<Order | null>(null);
  const [draft, setDraft] = useState<CartLine[]>([]);
  const [billing, setBilling] = useState(false);
  const [done, setDone] = useState<Bill | null>(null);
  const [error, setError] = useState<string | null>(null);
  const load = () => api<Order>(`/pos/orders/${orderId}`).then(setOrder).catch((err) => setError(errorText(t, err, POS_NS)));
  useEffect(() => { void load(); }, [orderId]); // eslint-disable-line react-hooks/exhaustive-deps

  async function sendKot() {
    setError(null);
    try {
      await api(`/pos/orders/${orderId}/kots`, { body: { lines: draft.map((l) => ({ itemId: l.itemId, qty: l.qty, ...(l.note ? { note: l.note } : {}) })) } });
      setDraft([]);
      await load();
    } catch (err) { setError(errorText(t, err, POS_NS)); }
  }
  async function cancelKot(id: string) {
    setError(null);
    try { await api(`/pos/kots/${id}/status`, { body: { status: "cancelled" } }); await load(); } catch (err) { setError(errorText(t, err, POS_NS)); }
  }
  async function cancelOrder() {
    setError(null);
    try { await api(`/pos/orders/${orderId}/cancel`, { body: {} }); onBack(); } catch (err) { setError(errorText(t, err, POS_NS)); }
  }

  if (done) {
    return (
      <Card className="flex flex-col items-center gap-4 py-10 text-center">
        <CheckCircle2 className="size-12 text-success" aria-hidden />
        <p className="text-xl font-semibold">{t("pos.billing.done", { number: done.number })}</p>
        <p className="num text-3xl font-semibold">{rupees(done.total)}</p>
        {Number(done.change) > 0 ? <p className="text-lg text-success">{t("pos.billing.change")}: <span className="num">{rupees(done.change)}</span></p> : null}
        <div className="flex gap-3">
          <a href={`/print/receipt/${done.id}`} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium hover:bg-surface-2"><Printer className="size-4" aria-hidden />{t("pos.billing.print")}</a>
          <Button onClick={onBack}>{t("pos.tables.title")}</Button>
        </div>
      </Card>
    );
  }
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Button variant="ghost" onClick={onBack} className="-ml-3"><ArrowLeft className="size-4" aria-hidden />{t("pos.tables.title")}</Button>
        <h2 className="text-xl font-semibold">{table.name}</h2>
        {order ? <span className="flex items-center gap-1 text-sm text-muted"><Users className="size-4" aria-hidden />{order.covers}</span> : null}
      </div>
      {error ? <Alert>{error}</Alert> : null}
      <div className="grid gap-4 lg:grid-cols-[1fr_440px]">
        <Card>
          {billing ? (
            <Checkout lines={(order?.lines ?? []).map((l) => ({ itemId: l.itemId, qty: l.qty }))} items={items} settings={settings} customers={customers}
              submit={(body) => api<Bill>(`/pos/orders/${orderId}/bill`, { body })} onDone={setDone} />
          ) : <ItemSearch items={items.filter((i) => !i.archived)} onAdd={(id) => setDraft(addToCart(draft, id))} />}
        </Card>
        <Card className="flex flex-col gap-4">
          {draft.length ? (
            <div className="flex flex-col gap-3 rounded-lg border border-dashed border-primary p-3">
              <CartTable lines={draft} items={items} onChange={setDraft} notes />
              <Button onClick={sendKot}>{t("pos.tables.kot")}</Button>
            </div>
          ) : null}
          <h3 className="font-semibold">{t("pos.tables.kots")}</h3>
          {order?.kots.map((k) => (
            <div key={k.id} className={`rounded-lg border border-border p-3 text-sm ${k.status === "cancelled" ? "opacity-50" : ""}`}>
              <div className="mb-1 flex items-center justify-between">
                <span className="font-mono font-semibold">KOT {k.number}</span>
                <span className="flex items-center gap-2">
                  <span className="text-xs text-muted">{format.dateTime(new Date(k.createdAt), { timeStyle: "short" })}</span>
                  <StatusBadge status={k.status === "served" ? "completed" : k.status === "cancelled" ? "cancelled" : "open"} label={t(`pos.kitchen.statuses.${k.status}`)} />
                </span>
              </div>
              {k.lines.map((l, i) => <div key={i} className="flex justify-between"><span>{l.name}{l.note ? <span className="text-xs text-muted"> · {l.note}</span> : null}</span><span className="num">× {Number(l.qty)}</span></div>)}
              {k.status !== "served" && k.status !== "cancelled" && !billing ? <button type="button" onClick={() => cancelKot(k.id)} className="mt-1 text-xs text-danger hover:underline">{t("common.cancel")}</button> : null}
            </div>
          ))}
          {order?.lines.length ? (
            <div className="flex flex-col gap-2">
              {!billing ? <Button onClick={() => setBilling(true)} disabled={!!draft.length}>{t("pos.tables.bill")}</Button> : <Button variant="ghost" onClick={() => setBilling(false)}>{t("pos.tables.addItems")}</Button>}
            </div>
          ) : order && !order.kots.some((k) => k.status === "served") ? <Button variant="ghost" className="text-danger" onClick={cancelOrder}>{t("pos.tables.cancel")}</Button> : null}
        </Card>
      </div>
    </div>
  );
}
