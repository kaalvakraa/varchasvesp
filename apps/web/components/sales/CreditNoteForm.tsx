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

/** Credit note against an invoice: goods returned (same price) or a price reduction (credit per unit). */
export function CreditNoteForm({ invoiceId, lines }: { invoiceId: string; lines: { id: string; itemName: string; itemNameHi: string | null; max: string; rate: string }[] }) {
  const t = useTranslations();
  const saveKeys = useAriaKeys("doc.save");
  const cancelKeys = useAriaKeys("doc.cancel");
  const locale = useLocale();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  useDocumentFormShortcuts({ formRef });
  const [open, setOpen] = useState(false);
  const [goodsReturned, setGoodsReturned] = useState(true);
  const [inspect, setInspect] = useState(false);
  const [qty, setQty] = useState<Record<string, string>>({});
  const [rate, setRate] = useState<Record<string, string>>({});
  const [reason, setReason] = useState("");
  const workDate = useWorkDate();
  const [date, setDate] = useState(workDate);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const r = await api<{ id: string }>("/credit-notes", {
        body: {
          invoiceId, date, reason, goodsReturned, ...(goodsReturned && inspect ? { inspect: true } : {}),
          lines: Object.entries(qty).filter(([, q]) => Number(q) > 0).map(([invoiceLineId, q]) => ({ invoiceLineId, qty: q, ...(goodsReturned ? {} : { rate: rate[invoiceLineId] }) })),
        },
      });
      router.push(`/sales/credit-notes/${r.id}`);
      router.refresh();
    } catch (err) {
      setError(errorText(t, err, ["sales.errors", "vouchers.errors"]));
    }
  }

  if (!open) return <div className="mt-4"><Button variant="outline" onClick={() => setOpen(true)}>{t("sales.invoices.creditNote")}</Button></div>;
  return (
    <Card className="mt-6">
      <h2 className="font-semibold">{t("sales.creditNotes.new")}</h2>
      <form ref={formRef} onSubmit={submit} className="mt-4 flex flex-col gap-4">
        {error ? <Alert>{error}</Alert> : null}
        <div role="radiogroup" className="flex flex-wrap gap-4 text-sm">
          <label className="flex items-center gap-2"><input type="radio" checked={goodsReturned} onChange={() => setGoodsReturned(true)} className="accent-[var(--primary)]" />{t("sales.creditNotes.goodsReturned")}</label>
          {goodsReturned ? <label className="flex items-center gap-2"><input type="checkbox" checked={inspect} onChange={(e) => setInspect(e.target.checked)} className="size-4 accent-[var(--primary)]" />{t("inspection.inspectFirst")}</label> : null}
          <label className="flex items-center gap-2"><input type="radio" checked={!goodsReturned} onChange={() => setGoodsReturned(false)} className="accent-[var(--primary)]" />{t("sales.creditNotes.priceReduction")}</label>
        </div>
        <table data-grid data-voucher className="w-full max-w-3xl border-collapse text-sm">
          <thead className="text-left text-muted">
            <tr className="border-b border-border [&>th]:border-r [&>th]:border-rule [&>th]:px-2 [&>th:last-child]:border-r-0">
              <th className="py-1 font-medium">{t("purchase.item")}</th>
              <th className="w-36 py-1 text-right font-medium">{t("purchase.qty")}</th>
              {!goodsReturned ? <th className="w-40 py-1 text-right font-medium">{t("sales.creditNotes.creditRate")}</th> : null}
            </tr>
          </thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.id} className="border-b border-rule [&>td]:border-r [&>td]:border-rule [&>td:last-child]:border-r-0">
                <td className="px-2 py-1">{localName({ name: l.itemName, nameHi: l.itemNameHi }, locale)}</td>
                <td className="p-0"><Input value={qty[l.id] ?? ""} onChange={(e) => setQty((q) => ({ ...q, [l.id]: e.target.value }))} inputMode="decimal" className={cn(gridCellClass, "num text-right")} placeholder={goodsReturned ? `≤ ${Number(l.max)}` : ""} aria-label={`${t("purchase.qty")} ${l.itemName}`} /></td>
                {!goodsReturned ? <td className="p-0"><Input value={rate[l.id] ?? ""} onChange={(e) => setRate((r) => ({ ...r, [l.id]: e.target.value }))} inputMode="decimal" className={cn(gridCellClass, "num text-right")} placeholder={`≤ ${Number(l.rate)}`} aria-label={`${t("sales.creditNotes.creditRate")} ${l.itemName}`} /></td> : null}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="grid max-w-3xl gap-4 md:grid-cols-[180px_1fr]">
          <Field label={t("common.date")} htmlFor="cn-date"><Input id="cn-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></Field>
          <Field label={t("sales.creditNotes.reason")} htmlFor="cn-reason"><Input id="cn-reason" value={reason} onChange={(e) => setReason(e.target.value)} required minLength={3} maxLength={300} /></Field>
        </div>
        <div className="flex gap-3">
          <Button type="submit" aria-keyshortcuts={saveKeys}>{t("sales.creditNotes.post")}<Kbd id="doc.save" /></Button>
          <Button type="button" aria-keyshortcuts={cancelKeys} variant="ghost" data-cancel onClick={() => setOpen(false)}>{t("common.cancel")}<Kbd id="doc.cancel" /></Button>
        </div>
      </form>
    </Card>
  );
}
