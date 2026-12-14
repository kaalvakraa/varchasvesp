"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { rupees, todayIso } from "@/lib/format";
import { Alert, Badge, Button, Card, Field, Input, Select } from "../ui";

export interface Template { id: string; name: string; type: string; narration: string | null; lines: { accountId: string; debit?: string; credit?: string }[] }
const NS = ["voucherTemplates.errors", "vouchers.errors"];

/** Vouchers worked out once and reused: choose a date and an amount and post. The result is an ordinary voucher. */
export function VoucherTemplates({ rows, accounts, canCreate, canEdit }: { rows: Template[]; accounts: { id: string; name: string }[]; canCreate: boolean; canEdit: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const name = (id: string) => accounts.find((a) => a.id === id)?.name ?? "";

  async function act(fn: () => Promise<string | void>) {
    setBusy(true); setError(null); setNotice(null);
    try { const said = await fn(); if (said) setNotice(said); router.refresh(); } catch (err) { setError(errorText(t, err, NS)); } finally { setBusy(false); }
  }
  const s = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
  function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    void act(async () => {
      await api("/voucher-templates", { body: { name: s(f, "name"), type: s(f, "type"), ...(s(f, "narration") ? { narration: s(f, "narration") } : {}), lines: [{ accountId: s(f, "debit"), debit: s(f, "amount") || "1" }, { accountId: s(f, "credit"), credit: s(f, "amount") || "1" }] } });
      setOpen(false);
    });
  }
  function use(e: React.FormEvent<HTMLFormElement>, id: string) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    void act(async () => {
      const v = await api<{ number: string }>(`/voucher-templates/${id}/post`, { body: { date: s(f, "date"), ...(s(f, "amount") ? { amount: s(f, "amount") } : {}) } });
      return t("voucherTemplates.posted", { number: v.number });
    });
  }

  return (
    <div className="flex flex-col gap-4">
      {canCreate ? <Card className="flex flex-wrap items-center justify-between gap-3"><p className="text-sm">{t("voucherTemplates.intro")}</p><Button onClick={() => setOpen((v) => !v)}>{open ? t("common.cancel") : t("voucherTemplates.add")}</Button></Card> : null}
      {error ? <Alert>{error}</Alert> : null}
      {notice ? <Card><p role="status" className="text-sm">{notice}</p></Card> : null}
      {open ? (
        <Card>
          <form onSubmit={add} className="flex flex-wrap items-end gap-3">
            <Field label={t("voucherTemplates.name")}><Input name="name" required minLength={2} maxLength={80} className="w-56" /></Field>
            <Field label={t("voucherTemplates.type")}><Select name="type" className="w-40">{["payment", "receipt", "journal", "contra"].map((k) => <option key={k} value={k}>{t(`voucherTemplates.types.${k}`)}</option>)}</Select></Field>
            <Field label={t("voucherTemplates.debit")}><Select name="debit" required className="w-56">{accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</Select></Field>
            <Field label={t("voucherTemplates.credit")}><Select name="credit" required className="w-56">{accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</Select></Field>
            <Field label={t("voucherTemplates.usualAmount")} hint={t("voucherTemplates.usualHint")}><Input name="amount" inputMode="decimal" className="w-36" /></Field>
            <Field label={t("voucherTemplates.narration")}><Input name="narration" maxLength={200} className="w-64" /></Field>
            <Button type="submit" disabled={busy}>{t("voucherTemplates.save")}</Button>
          </form>
        </Card>
      ) : null}
      {rows.length ? rows.map((r) => {
        const dr = r.lines.find((l) => l.debit), cr = r.lines.find((l) => l.credit);
        return (
          <Card key={r.id} className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h2 className="min-w-0 flex-1 basis-56 font-semibold break-words">{r.name}</h2>
              <Badge tone="neutral">{t(`voucherTemplates.types.${r.type}`)}</Badge>
            </div>
            <p className="text-sm text-muted">{dr ? name(dr.accountId) : ""} {t("voucherTemplates.to")} {cr ? name(cr.accountId) : ""}{r.lines.length === 2 && dr?.debit ? ` (${rupees(dr.debit)})` : ""}{r.narration ? `. ${r.narration}` : ""}</p>
            {canCreate ? (
              <form onSubmit={(e) => use(e, r.id)} className="flex flex-wrap items-end gap-3">
                <Field label={t("voucherTemplates.date")}><Input name="date" type="date" required defaultValue={todayIso()} className="w-44" /></Field>
                {r.lines.length === 2 ? <Field label={t("voucherTemplates.amount")}><Input name="amount" inputMode="decimal" placeholder={dr?.debit ?? ""} className="w-36" /></Field> : null}
                <Button type="submit" size="sm" disabled={busy}>{t("voucherTemplates.post")}</Button>
                {canEdit ? <Button type="button" size="sm" variant="outline" disabled={busy} onClick={() => void act(() => api(`/voucher-templates/${r.id}`, { method: "DELETE" }).then(() => undefined))}>{t("voucherTemplates.remove")}</Button> : null}
              </form>
            ) : null}
          </Card>
        );
      }) : <Card><p className="py-6 text-center text-sm text-muted">{t("voucherTemplates.none")}</p></Card>}
    </div>
  );
}
