"use client";

import { useRouter } from "next/navigation";
import { useFormatter, useTranslations } from "next-intl";
import { Fragment, useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { rupees } from "@/lib/format";
import { Alert, Badge, Button, Card, Field, Input, Select, Stat } from "../ui";

export interface QueueLine {
  lineId: string; accountId: string; account: string; date: string; description: string; reference: string | null; debit: string; credit: string; ageDays: number; bucket: string;
  reasonCode: string | null; ownerId: string | null; owner: string | null; note: string | null; dueOn: string | null; overdue: boolean;
  proposal: { id: string; accountId: string; account: string; basis: string; detail: string | null; proposedBy: string | null } | null;
}
export interface Queue { asOf: string; totals: { count: number; unassigned: number; bands: { bucket: string; count: number; amount: string }[] }; lines: QueueLine[] }

const REASONS = ["timing", "missing_document", "unknown_party", "bank_charge", "duplicate", "disputed", "wrong_amount", "other"] as const;
const bandTone = (b: string) => (b === "90+" ? "danger" : b === "31-90" ? "warning" : b === "8-30" ? "info" : "neutral") as "danger" | "warning" | "info" | "neutral";

/** Statement lines the books do not explain yet: who is chasing each one, and the voucher suggested for it. */
export function ExceptionQueue({ queue, banks, members, ledgers, filter, can }: {
  queue: Queue; banks: { id: string; name: string }[]; members: { userId: string; name: string }[]; ledgers: { id: string; name: string }[];
  filter: { accountId: string; ownerId: string; bucket: string }; can: { edit: boolean; create: boolean; approve: boolean; export: boolean };
}) {
  const t = useTranslations();
  const format = useFormatter();
  const day = (iso: string) => format.dateTime(new Date(`${iso}T00:00:00`), { dateStyle: "medium" });
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [open, setOpen] = useState<string | null>(null);

  async function act(fn: () => Promise<string | void>) {
    setBusy(true); setError(null); setNotice(null);
    try { const said = await fn(); if (said) setNotice(said); router.refresh(); } catch (err) { setError(errorText(t, err, ["bankQueue.errors", "banking.errors"])); } finally { setBusy(false); }
  }
  const val = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
  const query = new URLSearchParams(Object.entries(filter).filter(([, v]) => v)).toString();

  function review(e: React.FormEvent<HTMLFormElement>, lineId: string) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    void act(async () => {
      await api(`/banking/exceptions/${lineId}`, { method: "PATCH", body: { reasonCode: val(f, "reason") || null, ownerId: val(f, "owner") || null, dueOn: val(f, "due") || null, note: val(f, "note") || null } });
      setOpen(null);
    });
  }
  function assign(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    void act(async () => {
      const r = await api<{ updated: number }>("/banking/exceptions/assign", { body: { lineIds: picked, reasonCode: val(f, "reason"), ownerId: val(f, "owner") } });
      setPicked([]);
      return t("bankQueue.assigned", { count: r.updated });
    });
  }
  function propose(e: React.FormEvent<HTMLFormElement>, lineId: string) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    void act(async () => { await api(`/banking/lines/${lineId}/propose`, { body: { accountId: val(f, "ledger"), ...(val(f, "narration") ? { narration: val(f, "narration") } : {}) } }); setOpen(null); });
  }
  const suggest = (accountId: string) => act(async () => {
    const r = await api<{ proposed: number; considered: number }>(`/banking/accounts/${accountId}/proposals/generate`, { body: {} });
    return t("bankQueue.suggested", { count: r.proposed, of: r.considered });
  });
  const decide = (id: string, decision: "approve" | "reject") => act(async () => {
    const note = decision === "reject" ? window.prompt(t("bankQueue.rejectWhy")) : null;
    if (decision === "reject" && !note?.trim()) return;
    const r = await api<{ status: string }>(`/banking/proposals/${id}/decide`, { body: { decision, note } });
    return t(`bankQueue.decided.${r.status}`);
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {queue.totals.bands.map((b) => <Stat key={b.bucket} label={t(`bankQueue.bands.${b.bucket}`)} value={String(b.count)} note={rupees(b.amount)} tone={b.bucket === "90+" && b.count ? "danger" : "primary"} />)}
      </div>
      <Card>
        <form method="get" className="flex flex-wrap items-end gap-3">
          <Field label={t("bankQueue.filter.bank")}><Select name="accountId" defaultValue={filter.accountId} className="w-48"><option value="">{t("bankQueue.filter.allBanks")}</option>{banks.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</Select></Field>
          <Field label={t("bankQueue.filter.owner")}><Select name="ownerId" defaultValue={filter.ownerId} className="w-44"><option value="">{t("bankQueue.filter.anyone")}</option><option value="me">{t("bankQueue.filter.mine")}</option><option value="none">{t("bankQueue.filter.nobody")}</option></Select></Field>
          <Field label={t("bankQueue.filter.band")}><Select name="bucket" defaultValue={filter.bucket} className="w-40"><option value="">{t("bankQueue.filter.anyAge")}</option>{queue.totals.bands.map((b) => <option key={b.bucket} value={b.bucket}>{t(`bankQueue.bands.${b.bucket}`)}</option>)}</Select></Field>
          <Button type="submit" variant="outline">{t("bankQueue.filter.apply")}</Button>
          {can.export ? <a href={`/api/banking/exceptions?format=csv${query ? `&${query}` : ""}`} className="py-2 text-sm font-medium text-primary hover:underline">{t("bankQueue.exportQueue")}</a> : null}
        </form>
        <p className="mt-3 text-sm text-muted">{t("bankQueue.summary", { count: queue.totals.count, unassigned: queue.totals.unassigned })}</p>
        {can.create || can.export ? (
          <ul className="mt-3 flex flex-col gap-2">
            {banks.map((b) => (
              <li key={b.id} className="flex flex-wrap items-center gap-3 text-sm">
                <span className="font-medium">{b.name}</span>
                {can.create ? <Button size="sm" variant="outline" disabled={busy} onClick={() => void suggest(b.id)}>{t("bankQueue.suggest")}</Button> : null}
                {can.export ? <a href={`/api/banking/accounts/${b.id}/reconciliation-export`} className="font-medium text-primary hover:underline">{t("bankQueue.exportBrs")}</a> : null}
              </li>
            ))}
          </ul>
        ) : null}
      </Card>
      {error ? <Alert>{error}</Alert> : null}
      {notice ? <Card><p role="status" className="text-sm">{notice}</p></Card> : null}
      {can.edit && picked.length ? (
        <Card>
          <form onSubmit={assign} className="flex flex-wrap items-end gap-3">
            <p className="w-full text-sm font-medium">{t("bankQueue.picked", { count: picked.length })}</p>
            <Field label={t("bankQueue.reason")}><Select name="reason" required className="w-48">{REASONS.map((r) => <option key={r} value={r}>{t(`bankQueue.reasons.${r}`)}</option>)}</Select></Field>
            <Field label={t("bankQueue.owner")}><Select name="owner" required className="w-48">{members.map((m) => <option key={m.userId} value={m.userId}>{m.name}</option>)}</Select></Field>
            <Button type="submit" disabled={busy || !members.length}>{t("bankQueue.assign")}</Button>
          </form>
        </Card>
      ) : null}
      <Card className="overflow-x-auto p-0">
        {queue.lines.length ? (
          <table className="w-full min-w-[900px] text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-2 text-left text-xs font-semibold text-muted [&>th]:border-r [&>th]:border-rule [&>th]:px-3 [&>th]:py-1.5 [&>th:last-child]:border-r-0">
                {can.edit ? <th className="w-9" /> : null}
                <th className="w-28">{t("banking.lines.date")}</th>
                <th>{t("banking.lines.description")}</th>
                <th className="w-32 text-right">{t("bankQueue.amount")}</th>
                <th className="w-24">{t("bankQueue.age")}</th>
                <th className="w-[30%]">{t("bankQueue.followUp")}</th>
              </tr>
            </thead>
            <tbody>
            {queue.lines.map((l) => (
              <Fragment key={l.lineId}>
              <tr className="border-b border-rule align-top [&>td]:border-r [&>td]:border-rule [&>td]:px-3 [&>td]:py-2 [&>td:last-child]:border-r-0">
                {can.edit ? <td className="text-center"><input type="checkbox" aria-label={t("bankQueue.pick", { text: l.description })} checked={picked.includes(l.lineId)} onChange={(e) => setPicked((p) => e.target.checked ? [...p, l.lineId] : p.filter((x) => x !== l.lineId))} className="mt-0.5 size-4 accent-primary" /></td> : null}
                <td className="whitespace-nowrap text-muted">{day(l.date)}</td>
                <td className="break-words"><span className="font-medium">{l.description}</span>{l.reference ? <span className="text-muted"> ({l.reference})</span> : null}<span className="block text-xs text-muted">{l.account}</span>
                  {l.proposal ? (
                    <div className="mt-1 flex flex-wrap items-center gap-2 border-l-2 border-primary pl-2">
                      <span>{t("bankQueue.proposal", { ledger: l.proposal.account })}</span>
                      <Badge tone="info">{t(`bankQueue.basis.${l.proposal.basis}`)}</Badge>
                      {can.approve ? <><Button size="sm" disabled={busy} onClick={() => void decide(l.proposal!.id, "approve")}>{t("bankQueue.approve")}</Button><Button size="sm" variant="outline" disabled={busy} onClick={() => void decide(l.proposal!.id, "reject")}>{t("bankQueue.reject")}</Button></> : null}
                    </div>
                  ) : null}
                </td>
                <td className="num text-right font-semibold">{Number(l.credit) > 0 ? t("bankQueue.in", { amount: rupees(l.credit) }) : t("bankQueue.out", { amount: rupees(l.debit) })}</td>
                <td><Badge tone={bandTone(l.bucket)}>{t("bankQueue.days", { count: l.ageDays })}</Badge></td>
                <td className="text-xs text-muted">
                  <div>{l.reasonCode ? t(`bankQueue.reasons.${l.reasonCode}`) : t("bankQueue.noReason")}</div>
                  <div>{l.owner ? t("bankQueue.ownedBy", { name: l.owner }) : t("bankQueue.noOwner")}</div>
                  {l.dueOn ? <div className={l.overdue ? "font-semibold text-danger" : ""}>{t("bankQueue.dueOn", { date: day(l.dueOn) })}</div> : null}
                  {l.note ? <div className="break-words">{l.note}</div> : null}
                  {can.edit || can.create ? <button type="button" aria-expanded={open === l.lineId} onClick={() => setOpen(open === l.lineId ? null : l.lineId)} className="-ml-1 mt-1 px-1 py-0.5 text-sm font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary">{open === l.lineId ? t("common.cancel") : t("bankQueue.work")}</button> : null}
                </td>
              </tr>
                {open === l.lineId ? (
                  <tr className="border-b border-rule bg-surface-2"><td colSpan={can.edit ? 6 : 5} className="px-3 py-3">
                  <div className="grid gap-3 lg:grid-cols-2">
                    {can.edit ? (
                      <form onSubmit={(e) => review(e, l.lineId)} className="flex flex-wrap items-end gap-3">
                        <Field label={t("bankQueue.reason")}><Select name="reason" defaultValue={l.reasonCode ?? ""} className="w-52"><option value="">{t("bankQueue.noReason")}</option>{REASONS.map((r) => <option key={r} value={r}>{t(`bankQueue.reasons.${r}`)}</option>)}</Select></Field>
                        <Field label={t("bankQueue.owner")}><Select name="owner" defaultValue={l.ownerId ?? ""} className="w-52"><option value="">{t("bankQueue.noOwner")}</option>{members.map((m) => <option key={m.userId} value={m.userId}>{m.name}</option>)}</Select></Field>
                        <Field label={t("bankQueue.due")}><Input type="date" name="due" defaultValue={l.dueOn ?? ""} className="w-40" /></Field>
                        <Field label={t("bankQueue.note")}><Input name="note" defaultValue={l.note ?? ""} maxLength={1000} className="w-56" /></Field>
                        <Button type="submit" size="sm" disabled={busy}>{t("common.save")}</Button>
                      </form>
                    ) : null}
                    {can.create ? (
                      <form onSubmit={(e) => propose(e, l.lineId)} className="flex flex-wrap items-end gap-3">
                        <Field label={t("bankQueue.proposeLedger")}><Select name="ledger" required className="w-56">{ledgers.filter((a) => a.id !== l.accountId).map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</Select></Field>
                        <Field label={t("bankQueue.narration")}><Input name="narration" maxLength={200} className="w-56" /></Field>
                        <Button type="submit" size="sm" variant="outline" disabled={busy}>{t("bankQueue.propose")}</Button>
                      </form>
                    ) : null}
                  </div>
                  </td></tr>
                ) : null}
              </Fragment>
            ))}
            </tbody>
          </table>
        ) : <p className="px-4 py-10 text-center text-sm text-success">{t("bankQueue.none")}</p>}
      </Card>
      <p className="text-xs text-muted">{t("bankQueue.footnote")}</p>
    </div>
  );
}
