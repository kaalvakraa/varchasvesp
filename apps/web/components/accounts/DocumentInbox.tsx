"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { Alert, Badge, Button, Card, Field, Input, Select, Stat } from "../ui";

export interface InboxItem {
  id: string; fileId: string; file: string; kind: string; status: string; ownerId: string | null; owner: string | null; note: string | null; filedAs: string | null; reason: string | null;
  arrivedOn: string; addedBy: string | null; waitingDays: number | null; duplicateOf: string | null;
}
export interface Inbox { counts: Record<string, number>; items: InboxItem[] }
const KINDS = ["purchase_bill", "receipt", "bank_statement", "notice", "other"] as const;
const NS = ["docInbox.errors"];
const toBase64 = (file: File) => new Promise<string>((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(String(r.result).split(",")[1] ?? "");
  r.onerror = () => reject(r.error);
  r.readAsDataURL(file);
});

/** Papers that have arrived and still need someone to deal with them. */
export function DocumentInbox({ inbox, members, filter, can }: { inbox: Inbox; members: { userId: string; name: string }[]; filter: { status: string; kind: string; ownerId: string }; can: { create: boolean; edit: boolean } }) {
  const t = useTranslations();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  async function act(fn: () => Promise<string | void>) {
    setBusy(true); setError(null); setNotice(null);
    try { const said = await fn(); if (said) setNotice(said); router.refresh(); } catch (err) { setError(errorText(t, err, NS)); } finally { setBusy(false); }
  }
  const val = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

  function addPaper(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const file = f.get("file");
    if (!(file instanceof File) || !file.size) return;
    void act(async () => {
      const up = await api<{ id: string }>("/files", { body: { name: file.name, contentType: file.type || "application/pdf", base64: await toBase64(file) } });
      await api("/inbox", { body: { fileId: up.id, kind: val(f, "kind"), ...(val(f, "note") ? { note: val(f, "note") } : {}), ...(val(f, "owner") ? { ownerId: val(f, "owner") } : {}) } });
      form.reset();
      return t("docInbox.added");
    });
  }
  const send = (id: string, body: object) => act(async () => { await api(`/inbox/${id}/act`, { body }); setOpen(null); });
  const tone = (s: string) => (s === "filed" ? "success" : s === "rejected" ? "neutral" : s === "assigned" ? "info" : "warning") as "success" | "neutral" | "info" | "warning";
  const query = new URLSearchParams(Object.entries(filter).filter(([, v]) => v)).toString();

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {(["new", "assigned", "filed", "rejected"] as const).map((s) => <Stat key={s} label={t(`docInbox.status.${s}`)} value={String(inbox.counts[s] ?? 0)} tone={s === "new" && (inbox.counts.new ?? 0) > 0 ? "accent" : "primary"} />)}
      </div>
      {can.create ? (
        <Card>
          <form onSubmit={addPaper} className="flex flex-wrap items-end gap-3">
            <Field label={t("docInbox.file")}><Input name="file" type="file" required accept="application/pdf,image/png,image/jpeg,image/webp" className="w-64" /></Field>
            <Field label={t("docInbox.kind")}><Select name="kind" className="w-44">{KINDS.map((k) => <option key={k} value={k}>{t(`docInbox.kinds.${k}`)}</option>)}</Select></Field>
            <Field label={t("docInbox.owner")}><Select name="owner" className="w-44"><option value="">{t("docInbox.noOwner")}</option>{members.map((m) => <option key={m.userId} value={m.userId}>{m.name}</option>)}</Select></Field>
            <Field label={t("docInbox.note")}><Input name="note" maxLength={300} className="w-56" /></Field>
            <Button type="submit" disabled={busy}>{t("docInbox.add")}</Button>
          </form>
        </Card>
      ) : null}
      <Card>
        <form method="get" className="flex flex-wrap items-end gap-3">
          <Field label={t("docInbox.statusLabel")}><Select name="status" defaultValue={filter.status} className="w-40"><option value="">{t("docInbox.any")}</option>{(["new", "assigned", "filed", "rejected"] as const).map((s) => <option key={s} value={s}>{t(`docInbox.status.${s}`)}</option>)}</Select></Field>
          <Field label={t("docInbox.kind")}><Select name="kind" defaultValue={filter.kind} className="w-44"><option value="">{t("docInbox.any")}</option>{KINDS.map((k) => <option key={k} value={k}>{t(`docInbox.kinds.${k}`)}</option>)}</Select></Field>
          <Field label={t("docInbox.owner")}><Select name="ownerId" defaultValue={filter.ownerId} className="w-44"><option value="">{t("docInbox.any")}</option><option value="me">{t("docInbox.mine")}</option><option value="none">{t("docInbox.noOwner")}</option></Select></Field>
          <Button type="submit" variant="outline">{t("docInbox.show")}</Button>
          {query ? <span className="py-2 text-xs text-muted">{t("docInbox.filtered")}</span> : null}
        </form>
      </Card>
      {error ? <Alert>{error}</Alert> : null}
      {notice ? <Card><p role="status" className="text-sm">{notice}</p></Card> : null}
      <Card className="p-0">
        {inbox.items.length ? (
          <ul className="divide-y divide-border">
            {inbox.items.map((d) => (
              <li key={d.id} className="flex flex-col gap-1.5 px-4 py-3 text-sm">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a href={`/api/files/${d.fileId}`} className="min-w-0 flex-1 basis-56 font-medium break-words text-primary hover:underline">{d.file}</a>
                  <Badge tone="neutral">{t(`docInbox.kinds.${d.kind}`)}</Badge>
                  <Badge tone={tone(d.status)}>{t(`docInbox.status.${d.status}`)}</Badge>
                  {d.duplicateOf ? <Badge tone="danger">{t("docInbox.duplicate")}</Badge> : null}
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                  <span>{t("docInbox.arrived", { date: d.arrivedOn })}</span>
                  {d.waitingDays !== null ? <span>{t("docInbox.waiting", { count: d.waitingDays })}</span> : null}
                  <span>{d.owner ? t("docInbox.ownedBy", { name: d.owner }) : t("docInbox.noOwner")}</span>
                  {d.filedAs ? <span>{t("docInbox.filedAs", { number: d.filedAs })}</span> : null}
                  {d.reason ? <span className="break-words">{d.reason}</span> : null}
                  {d.note ? <span className="break-words">{d.note}</span> : null}
                </div>
                {can.edit ? (
                  <div className="flex flex-wrap items-center gap-2">
                    {d.status === "new" || d.status === "assigned" ? <Button size="sm" variant="outline" disabled={busy} onClick={() => setOpen(open === d.id ? null : d.id)}>{open === d.id ? t("common.cancel") : t("docInbox.deal")}</Button> : <Button size="sm" variant="outline" disabled={busy} onClick={() => { const note = window.prompt(t("docInbox.reopenWhy")); if (note?.trim()) void send(d.id, { action: "reopen", note: note.trim() }); }}>{t("docInbox.reopen")}</Button>}
                    {d.status !== "filed" ? <Button size="sm" variant="outline" disabled={busy} onClick={() => void act(() => api(`/inbox/${d.id}`, { method: "DELETE" }).then(() => undefined))}>{t("docInbox.remove")}</Button> : null}
                  </div>
                ) : null}
                {open === d.id ? (
                  <div className="grid gap-3 rounded-lg border border-border p-3 lg:grid-cols-3">
                    <form onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); void send(d.id, { action: "assign", ownerId: val(f, "owner") }); }} className="flex flex-wrap items-end gap-2">
                      <Field label={t("docInbox.assignTo")}><Select name="owner" required className="w-44">{members.map((m) => <option key={m.userId} value={m.userId}>{m.name}</option>)}</Select></Field>
                      <Button type="submit" size="sm" variant="outline" disabled={busy || !members.length}>{t("docInbox.assign")}</Button>
                    </form>
                    <form onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); void send(d.id, { action: "file", filedAs: val(f, "filedAs") }); }} className="flex flex-wrap items-end gap-2">
                      <Field label={t("docInbox.enteredAs")}><Input name="filedAs" required maxLength={120} className="w-44" /></Field>
                      <Button type="submit" size="sm" disabled={busy}>{t("docInbox.markFiled")}</Button>
                    </form>
                    <form onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); void send(d.id, { action: "reject", reason: val(f, "reason") }); }} className="flex flex-wrap items-end gap-2">
                      <Field label={t("docInbox.rejectReason")}><Input name="reason" required maxLength={300} className="w-44" /></Field>
                      <Button type="submit" size="sm" variant="outline" disabled={busy}>{t("docInbox.reject")}</Button>
                    </form>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        ) : <p className="px-4 py-10 text-center text-sm text-muted">{t("docInbox.none")}</p>}
      </Card>
      <p className="text-xs text-muted">{t("docInbox.footnote")}</p>
    </div>
  );
}
