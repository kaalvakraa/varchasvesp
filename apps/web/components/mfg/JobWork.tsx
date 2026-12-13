"use client";

import { Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { localName, todayIso } from "@/lib/format";
import type { ItemOption } from "@/lib/masters";
import { focusLastRow, useDocumentFormShortcuts } from "../shortcuts/useDocumentFormShortcuts";
import { Alert, Button, Card, Field, Input, Select, cn, gridCellClass } from "../ui";

const NS = ["mfg.errors", "purchase.errors", "sj.errors"];
export interface Challan {
  id: string; number: string; date: string; direction: "out" | "in"; jobWorker: string; process: string | null; status: string; charges: string;
  lines: { itemId: string; qty: string; rate: string; capitalGoods?: boolean }[];
  pending: { itemId: string; qty: string; pending: string }[] | null;
}
type Party = { id: string; name: string; nameHi: string | null };
type Row = { key: number; itemId: string; qty: string; capitalGoods?: boolean };

/** `keyed` marks the table that F3 adds to, so the cursor lands in its new row. */
function Lines({ rows, setRows, items, capital, keyed }: { rows: Row[]; setRows: (r: Row[]) => void; items: ItemOption[]; capital?: boolean; keyed?: boolean }) {
  const t = useTranslations();
  const locale = useLocale();
  const goods = [...items].filter((i) => i.kind === "goods" && !i.archived).sort((a, b) => localName(a, locale).localeCompare(localName(b, locale)));
  const set = (key: number, patch: Partial<Row>) => setRows(rows.map((x) => (x.key === key ? { ...x, ...patch } : x)));
  return (
    <div>
      <table className="w-full text-sm">
        <thead className="text-left text-muted"><tr className="border-b border-border [&>th]:border-r [&>th]:border-rule [&>th]:px-2 [&>th]:py-1 [&>th]:font-medium [&>th:last-child]:border-r-0">
          <th>{t("mfg.boms.component")}</th><th className="w-36 text-right">{t("mfg.boms.qty")}</th>{capital ? <th className="w-36">{t("mfg.jobWork.capitalGoods")}</th> : null}<th className="w-10" />
        </tr></thead>
        <tbody>
          {rows.map((l) => (
            <tr key={l.key} data-key={keyed ? l.key : undefined} className="border-b border-rule last:border-0 [&>td]:border-r [&>td]:border-rule [&>td:last-child]:border-r-0">
              <td className="p-0">
                <Select value={l.itemId} onChange={(e) => set(l.key, { itemId: e.target.value })} aria-label={t("mfg.boms.component")} className={gridCellClass}>
                  <option value="">-</option>
                  {goods.map((i) => <option key={i.id} value={i.id}>{localName(i, locale)} · {i.uom}</option>)}
                </Select>
              </td>
              <td className="p-0"><Input value={l.qty} onChange={(e) => set(l.key, { qty: e.target.value })} inputMode="decimal" className={cn(gridCellClass, "num text-right")} aria-label={t("mfg.boms.qty")} /></td>
              {capital ? <td className="px-2"><input type="checkbox" checked={!!l.capitalGoods} onChange={(e) => set(l.key, { capitalGoods: e.target.checked })} aria-label={t("mfg.jobWork.capitalGoods")} className="size-4 accent-[var(--primary)]" /></td> : null}
              <td className="text-center"><button type="button" disabled={rows.length === 1} onClick={() => setRows(rows.filter((x) => x.key !== l.key))} className="inline-flex size-8 items-center justify-center text-muted hover:text-danger disabled:opacity-40" title={t("common.remove")} aria-label={t("common.remove")}><Trash2 className="size-4" aria-hidden /></button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pt-1"><Button type="button" variant="ghost" onClick={() => setRows([...rows, { key: Math.max(0, ...rows.map((r) => r.key)) + 1, itemId: "", qty: "" }])}><Plus className="size-4" aria-hidden />{t("mfg.boms.addLine")}</Button></div>
    </div>
  );
}

const clean = (rows: Row[]) => rows.filter((r) => r.itemId && Number(r.qty) > 0).map((r) => ({ itemId: r.itemId, qty: r.qty, ...(r.capitalGoods ? { capitalGoods: true } : {}) }));

export function JobWorkForms({ items, parties, open, stores = [] }: { items: ItemOption[]; parties: Party[]; open: Challan[]; stores?: { id: string; name: string; isDefault: boolean }[] }) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [mode, setMode] = useState<"send" | "receive" | null>(null);
  const [sent, setSent] = useState<Row[]>([{ key: 1, itemId: "", qty: "" }]);
  const [received, setReceived] = useState<Row[]>([{ key: 1, itemId: "", qty: "" }]);
  const [consumed, setConsumed] = useState<Row[]>([]);
  const [challanId, setChallanId] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const addRow = (rows: Row[], set: (r: Row[]) => void) => { set([...rows, { key: Math.max(0, ...rows.map((r) => r.key)) + 1, itemId: "", qty: "" }]); focusLastRow(formRef.current); };
  // F3 adds a line to what is being sent, or to what came back; Ctrl+S saves the open form.
  useDocumentFormShortcuts({ formRef, ...(mode ? { onAddRow: () => (mode === "send" ? addRow(sent, setSent) : addRow(received, setReceived)) } : {}) });

  const pickChallan = (id: string) => {
    setChallanId(id);
    const ch = open.find((c) => c.id === id);
    setConsumed((ch?.pending ?? []).filter((p) => Number(p.pending) > 0).map((p, i) => ({ key: i + 1, itemId: p.itemId, qty: String(Number(p.pending)) })));
  };
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError(null);
    try {
      // With one store the field is left out and the API uses the main store, as before.
      const store = String(f.get("store") || "") || undefined;
      if (mode === "send") await api("/job-work/send", { body: { date: f.get("date"), jobWorkerId: f.get("jobWorkerId"), process: String(f.get("process") || "") || undefined, fromWarehouseId: store, lines: clean(sent) } });
      else await api("/job-work/receive", { body: { date: f.get("date"), sentChallanId: challanId, toWarehouseId: store, charges: String(f.get("charges") || "") || undefined, received: clean(received), consumed: clean(consumed) } });
      setMode(null);
      router.refresh();
    } catch (err) { setError(errorText(t, err, NS)); } finally { setBusy(false); }
  }

  if (!mode) {
    return (
      <div className="flex gap-3">
        <Button onClick={() => setMode("send")}>{t("mfg.jobWork.send")}</Button>
        <Button variant="outline" onClick={() => setMode("receive")} disabled={!open.length}>{t("mfg.jobWork.receive")}</Button>
      </div>
    );
  }
  return (
    <Card>
      <form ref={formRef} onSubmit={submit} className="flex flex-col gap-4">
        <h2 className="font-semibold">{t(`mfg.jobWork.${mode}`)}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Field label={t("common.date")} htmlFor="jw-date"><Input id="jw-date" name="date" type="date" defaultValue={todayIso()} required /></Field>
          {mode === "send" ? (
            <>
              <Field label={t("mfg.jobWork.jobWorker")} htmlFor="jw-worker">
                <Select id="jw-worker" name="jobWorkerId" required defaultValue="">
                  <option value="">-</option>
                  {parties.map((p) => <option key={p.id} value={p.id}>{localName(p, locale)}</option>)}
                </Select>
              </Field>
              <Field label={t("mfg.jobWork.process")} htmlFor="jw-proc"><Input id="jw-proc" name="process" maxLength={80} /></Field>
            </>
          ) : (
            <>
              <Field label={t("mfg.jobWork.from")} htmlFor="jw-ch">
                <Select id="jw-ch" value={challanId} onChange={(e) => pickChallan(e.target.value)} required>
                  <option value="">-</option>
                  {open.map((c) => <option key={c.id} value={c.id}>{c.number} · {c.jobWorker}{c.process ? ` · ${c.process}` : ""}</option>)}
                </Select>
              </Field>
              <Field label={t("mfg.jobWork.charges")} htmlFor="jw-chg"><Input id="jw-chg" name="charges" inputMode="decimal" className="num" /></Field>
            </>
          )}
          {stores.length > 1 ? (
            <Field label={t(mode === "send" ? "mfg.jobWork.fromStore" : "mfg.jobWork.toStore")} htmlFor="jw-store">
              <Select key={mode} id="jw-store" name="store" defaultValue={stores.find((s) => s.isDefault)?.id ?? stores[0]!.id}>
                {stores.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </Select>
            </Field>
          ) : null}
        </div>
        {mode === "send" ? <Lines rows={sent} setRows={setSent} items={items} capital keyed /> : (
          <>
            <h3 className="text-sm font-medium text-muted">{t("mfg.jobWork.received")}</h3>
            <Lines rows={received} setRows={setReceived} items={items} keyed />
            <h3 className="text-sm font-medium text-muted">{t("mfg.jobWork.consumed")}</h3>
            <Lines rows={consumed.length ? consumed : [{ key: 1, itemId: "", qty: "" }]} setRows={setConsumed} items={items} />
          </>
        )}
        {error ? <Alert>{error}</Alert> : null}
        <div className="flex gap-3">
          <Button type="submit" disabled={busy}>{t(`mfg.jobWork.${mode}`)}</Button>
          <Button type="button" variant="ghost" onClick={() => setMode(null)}>{t("common.cancel")}</Button>
        </div>
      </form>
    </Card>
  );
}
