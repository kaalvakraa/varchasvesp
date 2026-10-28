"use client";

import { CheckCircle2, Printer } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { rupees } from "@/lib/format";
import { Alert, Button, Card, Field, Input, Select } from "../ui";
import { addToCart, CartTable, Checkout, ItemSearch, POS_NS, type Bill, type CartLine, type PosItem, type PosSettings } from "./Checkout";

export interface Terminal {
  id: string; code: string; name: string; warehouseId: string; warehouse: string; deviceId: string | null; device: string | null; archived: boolean;
  openSession: { id: string; openingCash: string; openedAt: string } | null;
}
type Totals = { bills: string; total: string; cash: string; upi: string; card: string; credit: string };
const KEY = "varchasv.pos.terminal";

/** Chosen counter, remembered on this browser. */
export function useTerminal(terminals: Terminal[]) {
  const usable = terminals.filter((x) => !x.archived);
  const [id, setId] = useState(usable[0]?.id ?? "");
  useEffect(() => {
    try { const saved = localStorage.getItem(KEY); if (saved && usable.some((x) => x.id === saved)) setId(saved); } catch { /* storage blocked */ }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const choose = (v: string) => { setId(v); try { localStorage.setItem(KEY, v); } catch { /* storage blocked */ } };
  return { terminal: usable.find((x) => x.id === id) ?? null, usable, choose };
}

export function TerminalPicker({ usable, value, onChange }: { usable: Terminal[]; value: string; onChange: (v: string) => void }) {
  const t = useTranslations();
  return (
    <Select value={value} onChange={(e) => onChange(e.target.value)} aria-label={t("pos.billing.terminal")} className="w-56">
      {usable.map((x) => <option key={x.id} value={x.id}>{x.code} · {x.name}</option>)}
    </Select>
  );
}

function ShiftBar({ terminal }: { terminal: Terminal }) {
  const t = useTranslations();
  const router = useRouter();
  const s = terminal.openSession!;
  const [live, setLive] = useState<Totals | null>(null);
  const [closing, setClosing] = useState(false);
  const [counted, setCounted] = useState("");
  const [closed, setClosed] = useState<{ expectedCash: string; countedCash: string; difference: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const refresh = () => api<{ live: Totals }>(`/pos/sessions/${s.id}`).then((r) => setLive(r.live)).catch(() => undefined);
  useEffect(() => { void refresh(); }, [s.id]); // eslint-disable-line react-hooks/exhaustive-deps

  async function close(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try { setClosed(await api(`/pos/sessions/${s.id}/close`, { body: { countedCash: counted } })); } catch (err) { setError(errorText(t, err, POS_NS)); }
  }
  if (closed) {
    return (
      <Card className="flex flex-wrap items-center gap-6">
        <span>{t("pos.billing.expected")}: <b className="num">{rupees(closed.expectedCash)}</b></span>
        <span>{t("pos.billing.countedCash")}: <b className="num">{rupees(closed.countedCash)}</b></span>
        <span className={Number(closed.difference) < 0 ? "text-danger" : Number(closed.difference) > 0 ? "text-success" : ""}>{t("pos.billing.difference")}: <b className="num">{rupees(closed.difference)}</b></span>
        <Button variant="outline" onClick={() => router.refresh()}>{t("pos.billing.openShift")}</Button>
      </Card>
    );
  }
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
      <span className="text-muted">{t("pos.billing.shiftTotals")}</span>
      {live ? (
        <>
          <span>{t("pos.billing.bills")}: <b className="num">{live.bills}</b></span>
          <span>{t("pos.billing.total")}: <b className="num">{rupees(live.total)}</b></span>
          <span>{t("pos.billing.modes.cash")}: <b className="num">{rupees(live.cash)}</b></span>
          <span>{t("pos.billing.modes.upi")}: <b className="num">{rupees(live.upi)}</b></span>
          <span>{t("pos.billing.modes.card")}: <b className="num">{rupees(live.card)}</b></span>
        </>
      ) : null}
      {closing ? (
        <form onSubmit={close} className="flex items-center gap-2">
          <Input value={counted} onChange={(e) => setCounted(e.target.value)} placeholder={t("pos.billing.countedCash")} aria-label={t("pos.billing.countedCash")} inputMode="decimal" className="num h-9 w-40" required autoFocus />
          <Button type="submit" variant="danger" className="h-9">{t("pos.billing.closeShift")}</Button>
          <Button type="button" variant="ghost" className="h-9" onClick={() => setClosing(false)}>{t("common.cancel")}</Button>
        </form>
      ) : <Button variant="outline" className="h-9" onClick={() => setClosing(true)}>{t("pos.billing.closeShift")}</Button>}
      {error ? <Alert>{error}</Alert> : null}
    </div>
  );
}

export function OpenShift({ terminal }: { terminal: Terminal }) {
  const t = useTranslations();
  const router = useRouter();
  const [cash, setCash] = useState("");
  const [error, setError] = useState<string | null>(null);
  async function open(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try { await api("/pos/sessions", { body: { terminalId: terminal.id, openingCash: cash || "0" } }); router.refresh(); } catch (err) { setError(errorText(t, err, POS_NS)); }
  }
  return (
    <Card className="max-w-md">
      <form onSubmit={open} className="flex flex-col gap-4">
        <Field label={t("pos.billing.openingCash")} htmlFor="sh-cash"><Input id="sh-cash" value={cash} onChange={(e) => setCash(e.target.value)} inputMode="decimal" className="num" autoFocus /></Field>
        {error ? <Alert>{error}</Alert> : null}
        <div><Button type="submit">{t("pos.billing.openShift")}</Button></div>
      </form>
    </Card>
  );
}

export function Billing({ terminals, items, settings, customers, voucher }: { terminals: Terminal[]; items: PosItem[]; settings: PosSettings; customers: { id: string; name: string; nameHi: string | null }[]; voucher?: string | undefined }) {
  const t = useTranslations();
  const { terminal, usable, choose } = useTerminal(terminals);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [done, setDone] = useState<Bill | null>(null);
  const [round, setRound] = useState(0);

  if (!usable.length) return <Alert>{t("pos.billing.chooseTerminal")} → <a href="/settings/pos" className="underline">{t("pos.settings.title")}</a></Alert>;
  const header = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <TerminalPicker usable={usable} value={terminal?.id ?? ""} onChange={(v) => { choose(v); setCart([]); setDone(null); }} />
      {terminal?.openSession && !terminal.deviceId ? <ShiftBar key={`${terminal.id}-${round}`} terminal={terminal} /> : null}
    </div>
  );
  if (!terminal) return header;
  if (terminal.deviceId) return <div className="flex flex-col gap-4">{header}<Alert>{t("pos.billing.deviceTerminal")}</Alert></div>;
  if (!terminal.openSession) return <div className="flex flex-col gap-4">{header}<OpenShift terminal={terminal} /></div>;
  const sellable = items.filter((i) => !i.archived);
  return (
    <div className="flex flex-col gap-4">
      {header}
      {done ? (
        <Card className="flex flex-col items-center gap-4 py-10 text-center">
          <CheckCircle2 className="size-12 text-success" aria-hidden />
          <p className="text-xl font-semibold">{t("pos.billing.done", { number: done.number })}</p>
          <p className="num text-3xl font-semibold">{rupees(done.total)}</p>
          {Number(done.change) > 0 ? <p className="text-lg text-success">{t("pos.billing.change")}: <span className="num">{rupees(done.change)}</span></p> : null}
          <div className="flex gap-3">
            <a href={`/print/receipt/${done.id}`} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium hover:bg-surface-2"><Printer className="size-4" aria-hidden />{t("pos.billing.print")}</a>
            <Button onClick={() => { setDone(null); setCart([]); }} autoFocus>{t("pos.billing.newBill")}</Button>
          </div>
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[1fr_440px]">
          <Card><ItemSearch items={sellable} onAdd={(id) => setCart(addToCart(cart, id))} /></Card>
          <Card className="flex flex-col gap-4">
            <h2 className="font-semibold">{t("pos.billing.cart")}</h2>
            <CartTable lines={cart} items={items} onChange={setCart} />
            {cart.length ? (
              <Checkout key={round} lines={cart} items={items} settings={settings} customers={customers} voucherCode={round === 0 ? voucher : undefined}
                submit={(body) => api<Bill>("/pos/bills", { body: { ...body, terminalId: terminal.id, lines: cart.map((l) => ({ itemId: l.itemId, qty: l.qty })) } })}
                onDone={(b) => { setDone(b); setRound(round + 1); }} />
            ) : null}
          </Card>
        </div>
      )}
    </div>
  );
}
