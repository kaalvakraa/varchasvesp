"use client";

import { Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { localName } from "@/lib/format";
import type { ItemOption } from "@/lib/masters";
import { focusLastRow, useDocumentFormShortcuts } from "../shortcuts/useDocumentFormShortcuts";
import { Alert, Button, Card, Field, Input, Select, cn, gridCellClass } from "../ui";

const NS = ["mfg.errors", "items.errors", "purchase.errors"];
/** Flat, Tally-style grid rows: thin column rules, cells that fill the row. */
const HEAD = "border-b border-border [&>th]:border-r [&>th]:border-rule [&>th]:px-2 [&>th]:py-1 [&>th]:font-medium [&>th:last-child]:border-r-0";
const ROW = "border-b border-rule last:border-0 [&>td]:border-r [&>td]:border-rule [&>td:last-child]:border-r-0";
const DEL = "inline-flex size-8 items-center justify-center text-muted hover:text-danger disabled:opacity-40";
export interface WorkCentre { id: string; name: string; costPerHour: string; archived: boolean }

/** A new BOM version: output, materials with wastage, and operations on work centres. */
export function BomForm({ items, workCentres, itemId: initialItem }: { items: ItemOption[]; workCentres: WorkCentre[]; itemId?: string }) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const goods = [...items].filter((i) => i.kind === "goods" && !i.archived).sort((a, b) => localName(a, locale).localeCompare(localName(b, locale)));
  const [itemId, setItemId] = useState(initialItem ?? "");
  const [outputQty, setOutputQty] = useState("1");
  const [overhead, setOverhead] = useState("");
  const [notes, setNotes] = useState("");
  const [lines, setLines] = useState([{ key: 1, itemId: "", qty: "", wastagePct: "" }]);
  const [ops, setOps] = useState<{ key: number; name: string; workCentreId: string; minutes: string }[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const nextKey = useRef(2);
  const formRef = useRef<HTMLFormElement>(null);
  const addLine = () => { setLines((ls) => [...ls, { key: nextKey.current++, itemId: "", qty: "", wastagePct: "" }]); focusLastRow(formRef.current); };
  useDocumentFormShortcuts({ formRef, onAddRow: addLine, rows: { lines, setLines } });

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const b = await api<{ id: string }>("/boms", {
        body: {
          itemId, outputQty, overhead: overhead || undefined, notes: notes || undefined,
          lines: lines.filter((l) => l.itemId && l.qty).map((l) => ({ itemId: l.itemId, qty: l.qty, ...(l.wastagePct ? { wastagePct: l.wastagePct } : {}) })),
          operations: ops.filter((o) => o.name && o.workCentreId && o.minutes).map(({ key: _k, ...o }) => o),
        },
      });
      router.push(`/manufacturing/boms/${b.id}`);
    } catch (err) {
      setError(errorText(t, err, NS));
      setBusy(false);
    }
  }
  const uom = (id: string) => items.find((i) => i.id === id)?.uom ?? "";
  const del = <T extends { key: number }>(list: T[], set: (x: T[]) => void, key: number, keepOne: boolean) => (
    <button type="button" disabled={keepOne && list.length === 1} onClick={() => set(list.filter((x) => x.key !== key))} className={DEL} title={t("common.remove")} aria-label={t("common.remove")}><Trash2 className="size-4" aria-hidden /></button>
  );
  return (
    <form ref={formRef} onSubmit={save} className="flex flex-col gap-6">
      <Card>
        <div className="grid gap-4 md:grid-cols-4">
          <div className="md:col-span-2">
            <Field label={t("mfg.boms.item")} htmlFor="bom-item">
              <Select id="bom-item" value={itemId} onChange={(e) => setItemId(e.target.value)} required>
                <option value="">-</option>
                {goods.map((i) => <option key={i.id} value={i.id}>{localName(i, locale)}</option>)}
              </Select>
            </Field>
          </div>
          <Field label={t("mfg.boms.outputQty")} htmlFor="bom-out" hint={uom(itemId)}><Input id="bom-out" value={outputQty} onChange={(e) => setOutputQty(e.target.value)} required inputMode="decimal" className="num" /></Field>
          <Field label={t("mfg.boms.overhead")} htmlFor="bom-oh"><Input id="bom-oh" value={overhead} onChange={(e) => setOverhead(e.target.value)} inputMode="decimal" className="num" /></Field>
          <div className="md:col-span-4"><Field label={t("mfg.boms.notes")} htmlFor="bom-notes"><Input id="bom-notes" value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={500} /></Field></div>
        </div>
      </Card>
      <Card className="p-0">
        <h2 className="px-4 pb-2 pt-3 font-semibold">{t("mfg.boms.component")}</h2>
        <table className="w-full text-sm">
          <thead className="text-left text-muted"><tr className={HEAD}>
            <th>{t("mfg.boms.component")}</th><th className="w-36 text-right">{t("mfg.boms.qty")}</th><th className="w-20">{t("mfg.boms.uom")}</th>
            <th className="w-28 text-right">{t("mfg.boms.wastage")}</th><th className="w-10" />
          </tr></thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.key} data-key={l.key} className={ROW}>
                <td className="p-0">
                  <Select value={l.itemId} onChange={(e) => setLines(lines.map((x) => (x.key === l.key ? { ...x, itemId: e.target.value } : x)))} aria-label={t("mfg.boms.component")} className={gridCellClass}>
                    <option value="">-</option>
                    {goods.filter((i) => i.id !== itemId).map((i) => <option key={i.id} value={i.id}>{localName(i, locale)}</option>)}
                  </Select>
                </td>
                <td className="p-0"><Input value={l.qty} onChange={(e) => setLines(lines.map((x) => (x.key === l.key ? { ...x, qty: e.target.value } : x)))} inputMode="decimal" className={cn(gridCellClass, "num text-right")} aria-label={t("mfg.boms.qty")} /></td>
                <td className="px-2 text-xs text-muted">{uom(l.itemId)}</td>
                <td className="p-0"><Input value={l.wastagePct} onChange={(e) => setLines(lines.map((x) => (x.key === l.key ? { ...x, wastagePct: e.target.value } : x)))} inputMode="decimal" className={cn(gridCellClass, "num text-right")} aria-label={t("mfg.boms.wastage")} placeholder="0" /></td>
                <td className="text-center">{del(lines, setLines, l.key, true)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="p-2"><Button type="button" variant="ghost" onClick={addLine} title="F3"><Plus className="size-4" aria-hidden />{t("mfg.boms.addLine")}</Button></div>
      </Card>
      <Card className="p-0">
        <h2 className="px-4 pb-2 pt-3 font-semibold">{t("mfg.boms.operations")}</h2>
        {ops.length ? (
          <table className="w-full text-sm">
            <thead className="text-left text-muted"><tr className={HEAD}>
              <th>{t("mfg.boms.operation")}</th><th>{t("mfg.boms.workCentre")}</th><th className="w-32 text-right">{t("mfg.boms.minutes")}</th><th className="w-10" />
            </tr></thead>
            <tbody>
              {ops.map((o) => (
                <tr key={o.key} className={ROW}>
                  <td className="p-0"><Input value={o.name} onChange={(e) => setOps(ops.map((x) => (x.key === o.key ? { ...x, name: e.target.value } : x)))} maxLength={60} aria-label={t("mfg.boms.operation")} className={gridCellClass} /></td>
                  <td className="p-0">
                    <Select value={o.workCentreId} onChange={(e) => setOps(ops.map((x) => (x.key === o.key ? { ...x, workCentreId: e.target.value } : x)))} aria-label={t("mfg.boms.workCentre")} className={gridCellClass}>
                      <option value="">-</option>
                      {workCentres.filter((w) => !w.archived).map((w) => <option key={w.id} value={w.id}>{w.name} · ₹{Number(w.costPerHour)}/h</option>)}
                    </Select>
                  </td>
                  <td className="p-0"><Input value={o.minutes} onChange={(e) => setOps(ops.map((x) => (x.key === o.key ? { ...x, minutes: e.target.value } : x)))} inputMode="decimal" aria-label={t("mfg.boms.minutes")} className={cn(gridCellClass, "num text-right")} /></td>
                  <td className="text-center">{del(ops, setOps, o.key, false)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : null}
        <div className="p-2">
          <Button type="button" variant="ghost" disabled={!workCentres.some((w) => !w.archived)} onClick={() => setOps([...ops, { key: nextKey.current++, name: "", workCentreId: workCentres.find((w) => !w.archived)?.id ?? "", minutes: "" }])}>
            <Plus className="size-4" aria-hidden />{t("mfg.boms.addOperation")}
          </Button>
        </div>
      </Card>
      {error ? <Alert>{error}</Alert> : null}
      <div><Button type="submit" disabled={busy || !itemId}>{t("mfg.boms.save")}</Button></div>
    </form>
  );
}

export function WorkCentres({ rows, canEdit }: { rows: WorkCentre[]; canEdit: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  // Rates are shown as typed (a stored "250.00" reads as 250), so a decimal point can be typed without being dropped.
  const [list, setList] = useState<(Omit<WorkCentre, "id"> & { id?: string | undefined })[]>(() => rows.map((w) => ({ ...w, costPerHour: String(Number(w.costPerHour) || "") })));
  const [error, setError] = useState<string | null>(null);
  const edit = (i: number, patch: Partial<Omit<WorkCentre, "id">>) => setList(list.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const save = async (i: number) => {
    const w = list[i]!;
    setError(null);
    try {
      await api(w.id ? `/work-centres/${w.id}` : "/work-centres", { method: w.id ? "PUT" : "POST", body: { name: w.name, costPerHour: w.costPerHour || "0", archived: w.archived } });
      router.refresh();
    } catch (err) { setError(errorText(t, err, NS)); }
  };
  return (
    <Card className="p-0">
      <h2 className="px-4 pb-2 pt-3 font-semibold">{t("mfg.workCentres.title")}</h2>
      {list.length ? (
        <table className="w-full text-sm">
          <thead className="text-left text-muted"><tr className={HEAD}>
            <th>{t("mfg.workCentres.name")}</th><th className="w-40 text-right">{t("mfg.workCentres.costPerHour")}</th><th className="w-28">{t("mfg.workCentres.archived")}</th>{canEdit ? <th className="w-28" /> : null}
          </tr></thead>
          <tbody>
            {list.map((w, i) => (
              <tr key={w.id ?? `new-${i}`} className={cn(ROW, w.archived && "text-muted")}>
                <td className="p-0"><Input value={w.name} disabled={!canEdit} onChange={(e) => edit(i, { name: e.target.value })} maxLength={60} aria-label={t("mfg.workCentres.name")} className={gridCellClass} /></td>
                <td className="p-0"><Input value={w.costPerHour} disabled={!canEdit} onChange={(e) => edit(i, { costPerHour: e.target.value })} inputMode="decimal" aria-label={t("mfg.workCentres.costPerHour")} className={cn(gridCellClass, "num text-right")} /></td>
                <td className="px-2"><input type="checkbox" checked={w.archived} disabled={!canEdit} onChange={(e) => edit(i, { archived: e.target.checked })} aria-label={t("mfg.workCentres.archived")} className="size-4 accent-[var(--primary)]" /></td>
                {canEdit ? <td className="px-1 py-0.5"><Button variant="outline" onClick={() => save(i)} disabled={w.name.trim().length < 2}>{t("mfg.workCentres.save")}</Button></td> : null}
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
      {canEdit ? <div className="p-2"><Button variant="ghost" onClick={() => setList([...list, { name: "", costPerHour: "", archived: false }])}><Plus className="size-4" aria-hidden />{t("mfg.workCentres.add")}</Button></div> : null}
      {error ? <div className="px-4 pb-3"><Alert>{error}</Alert></div> : null}
    </Card>
  );
}

export function BomActions({ id, isDefault, archived }: { id: string; isDefault: boolean; archived: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const act = async (what: "default" | "archive") => {
    setError(null);
    try { await api(`/boms/${id}/${what}`, { body: {} }); router.refresh(); } catch (err) { setError(errorText(t, err, NS)); }
  };
  if (archived) return null;
  return (
    <div className="flex flex-wrap items-center gap-3">
      {!isDefault ? <Button variant="outline" onClick={() => act("default")}>{t("mfg.boms.makeDefault")}</Button> : null}
      <Button variant="ghost" className="text-danger" onClick={() => act("archive")}>{t("mfg.boms.archive")}</Button>
      {error ? <Alert>{error}</Alert> : null}
    </div>
  );
}
