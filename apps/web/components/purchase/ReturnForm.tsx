"use client";

import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { localName, todayIso } from "@/lib/format";
import { Alert, Button, Card, Field, Input, cn, gridCellClass } from "../ui";
import { useWorkDate } from "@/components/WorkingDate";
import { useDocumentFormShortcuts } from "@/components/shortcuts/useDocumentFormShortcuts";
import { Kbd, useAriaKeys } from "@/components/shortcuts/ShortcutProvider";

/** Debit note against a bill: pick quantities to send back; price and GST follow the bill. */
export function ReturnForm({ billId, lines, shortage = false, defaultNoteNo = "", defaultOpen = false }: { billId: string; lines: { id: string; itemName: string; itemNameHi: string | null; max: string }[]; shortage?: boolean; defaultNoteNo?: string; defaultOpen?: boolean }) {
  const t = useTranslations();
  const saveKeys = useAriaKeys("doc.save");
  const cancelKeys = useAriaKeys("doc.cancel");
  const locale = useLocale();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  useDocumentFormShortcuts({ formRef });
  const [open, setOpen] = useState(defaultOpen);
  const [noteNo, setNoteNo] = useState(defaultNoteNo);
  const [qty, setQty] = useState<Record<string, string>>({});
  const [reason, setReason] = useState("");
  const workDate = useWorkDate();
  const [date, setDate] = useState(workDate);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const r = await api<{ id: string; warnings?: unknown[] }>("/purchase-returns", {
        body: { billId, date, reason, ...(noteNo.trim() ? { supplierNoteNo: noteNo.trim() } : {}), ...(shortage ? { shortage: true } : {}), lines: Object.entries(qty).filter(([, q]) => Number(q) > 0).map(([billLineId, q]) => ({ billLineId, qty: q })) },
      });
      // Returning goods that have since been sold takes stock below zero; the return page says so.
      router.push(`/purchase/returns/${r.id}${r.warnings?.length ? `?w=${encodeURIComponent(JSON.stringify([{ code: "negative_stock" }]))}` : ""}`);
      router.refresh();
    } catch (err) {
      setError(errorText(t, err, ["purchase.errors", "vouchers.errors", "sj.errors"]));
    }
  }

  if (!open) return <div className="mt-4"><Button variant="outline" onClick={() => setOpen(true)}>{t(shortage ? "purchase.returns.shortageButton" : "purchase.bills.return")}</Button></div>;
  return (
    <Card className="mt-6">
      <h2 className="font-semibold">{t(shortage ? "purchase.returns.shortageTitle" : "purchase.returns.new")}</h2>
      {shortage ? <p className="mt-1 max-w-2xl text-sm text-muted">{t("purchase.returns.shortageHelp")}</p> : null}
      <form ref={formRef} onSubmit={submit} className="mt-4 flex flex-col gap-4">
        {error ? <Alert>{error}</Alert> : null}
        <table data-grid data-voucher className="w-full max-w-2xl border-collapse text-sm">
          <tbody>
            {lines.map((l) => (
              <tr key={l.id} className="border-b border-rule [&>td]:border-r [&>td]:border-rule [&>td:last-child]:border-r-0">
                <td className="px-2 py-1.5">{localName({ name: l.itemName, nameHi: l.itemNameHi }, locale)}</td>
                <td className="w-40 p-0">
                  <Input value={qty[l.id] ?? ""} onChange={(e) => setQty((q) => ({ ...q, [l.id]: e.target.value }))} inputMode="decimal" className={cn(gridCellClass, "num text-right")} placeholder={`≤ ${Number(l.max)}`} aria-label={`${t("purchase.qty")} ${l.itemName}`} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="grid max-w-2xl gap-4 md:grid-cols-[180px_1fr]">
          <Field label={t("common.date")} htmlFor="ret-date"><Input id="ret-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></Field>
          <Field label={t("purchase.returns.reason")} htmlFor="ret-reason"><Input id="ret-reason" value={reason} onChange={(e) => setReason(e.target.value)} required minLength={3} maxLength={300} /></Field>
        </div>
        <div className="max-w-sm"><Field label={t("purchase.returns.supplierNoteNo")} htmlFor="ret-note" hint={t("purchase.returns.supplierNoteNoHint")}><Input id="ret-note" value={noteNo} onChange={(e) => setNoteNo(e.target.value)} maxLength={60} className="font-mono" /></Field></div>
        <div className="flex gap-3">
          <Button type="submit" aria-keyshortcuts={saveKeys}>{t("purchase.returns.post")}<Kbd id="doc.save" /></Button>
          <Button type="button" aria-keyshortcuts={cancelKeys} variant="ghost" data-cancel onClick={() => setOpen(false)}>{t("common.cancel")}<Kbd id="doc.cancel" /></Button>
        </div>
      </form>
    </Card>
  );
}
