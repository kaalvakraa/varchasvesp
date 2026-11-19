"use client";

import Link from "next/link";
import { useFormatter, useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { Alert, Badge, Button, Card, Input } from "../ui";

const NS = ["recon.errors", "hr.errors"];

interface DiffRow { id: string; ref: string; date: string; amount: string; ageDays: number }
interface AmountDiff { oursId: string; theirsId: string; ref: string; date: string; oursAmount: string; theirsAmount: string; difference: string; ageDays: number }
interface Proposal { id: string; itemId: string; kind: string; voucherType: string | null; date: string; amount: string; reference: string; narration: string; status: "draft" | "accepted" | "dismissed"; filedAs: string | null; reason: string | null }
interface Differences {
  status: "open" | "closed";
  partyId: string | null; party: string;
  missingInOurBooks: DiffRow[]; missingInTheirStatement: DiffRow[]; amountDifferences: AmountDiff[];
  totals: { missingInOurBooks: string; missingInTheirStatement: string; amountDifferences: string };
  proposals: Proposal[];
}

/** The screen that enters what a draft calls for, with the supplier, number, date and amount from the statement already in place. */
function enterHref(p: Proposal, partyId: string | null, party: string): string | null {
  if (!partyId) return null;
  const q = (o: Record<string, string>) => new URLSearchParams(Object.fromEntries(Object.entries(o).filter(([, v]) => v))).toString();
  if (p.kind === "enter_bill") return `/purchase/bills/new?${q({ supplierId: partyId, invoiceNo: p.reference, invoiceDate: p.date, statementAmount: p.amount })}`;
  if (p.kind === "enter_payment") return `/accounts/vouchers/new?${q({ type: "payment", partyId, amount: p.amount, date: p.date, ref: p.reference, note: `Payment to ${party} per supplier statement` })}`;
  if (p.kind === "enter_credit_note") return `/purchase/bills?${q({ supplierId: partyId, creditNote: p.reference, creditNoteAmount: p.amount })}`;
  return null;
}

/**
 * The open differences of a supplier statement reconciliation sorted by what each one needs, with a draft entry for each. A draft is only a suggestion:
 * the person enters the voucher through its own screen and then marks the draft done with the number it was entered as.
 */
export function SupplierDifferences({ runId, canCreate, canExport, refreshKey, onChanged }: { runId: string; canCreate: boolean; canExport: boolean; refreshKey: number; onChanged: () => void }) {
  const t = useTranslations();
  const format = useFormatter();
  const [data, setData] = useState<Differences | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const money = (v: string) => format.number(Number(v), { style: "currency", currency: "INR" });
  const load = useCallback(async () => {
    try { setData(await api<Differences>(`/recon/runs/${runId}/differences`)); } catch (err) { setError(errorText(t, err, NS)); }
  }, [runId, t]);
  useEffect(() => { void load(); }, [load, refreshKey]);
  const run = async (fn: () => Promise<unknown>) => {
    setBusy(true); setError(null); setNotice(null);
    try { await fn(); await load(); onChanged(); } catch (err) { setError(errorText(t, err, NS)); } finally { setBusy(false); }
  };
  if (!data) return error ? <Alert>{error}</Alert> : null;
  const open = data.status === "open";
  const groups: { key: "missingInOurBooks" | "missingInTheirStatement"; rows: DiffRow[]; total: string }[] = [
    { key: "missingInOurBooks", rows: data.missingInOurBooks, total: data.totals.missingInOurBooks },
    { key: "missingInTheirStatement", rows: data.missingInTheirStatement, total: data.totals.missingInTheirStatement },
  ];
  return (
    <Card className="p-0" id="supplier-differences">
      <div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-2">
        <h2 className="text-sm font-semibold">{t("supplierStatement.title")}</h2>
        {canCreate && open ? <Button variant="outline" disabled={busy} onClick={() => run(async () => { const r = await api<{ created: number; removed: number }>(`/recon/runs/${runId}/proposals/generate`, { body: {} }); setNotice(t("supplierStatement.draftsMade", r)); })}>{t("supplierStatement.draftEntries")}</Button> : null}
        {canExport ? <a href={`/api/recon/runs/${runId}/csv`} className="ml-auto text-sm font-medium text-primary hover:underline">{t("supplierStatement.exportCsv")}</a> : null}
      </div>
      <p className="px-4 py-2 text-xs text-muted">{t("supplierStatement.help")}</p>
      {error ? <div className="px-4 pb-2"><Alert>{error}</Alert></div> : null}
      {notice ? <p role="status" className="px-4 pb-2 text-sm text-success">{notice}</p> : null}

      {groups.map((g) => (
        <section key={g.key} className="border-t border-rule">
          <h3 className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-2 text-sm font-medium"><span>{t(`supplierStatement.${g.key}`)} ({g.rows.length})</span><span className="num text-muted">{money(g.total)}</span></h3>
          {g.rows.length ? <ul>{g.rows.map((r) => (
            <li key={r.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-rule px-4 py-1.5 text-sm"><span className="whitespace-nowrap text-muted">{r.date}</span><span className="font-mono text-xs">{r.ref || "-"}</span><span className="num font-medium">{money(r.amount)}</span><span className="text-xs text-muted">{t("recon.age", { n: r.ageDays })}</span></li>
          ))}</ul> : <p className="px-4 pb-2 text-sm text-muted">{t("supplierStatement.nothing")}</p>}
        </section>
      ))}

      <section className="border-t border-rule">
        <h3 className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-2 text-sm font-medium"><span>{t("supplierStatement.amountDifferences")} ({data.amountDifferences.length})</span><span className="num text-muted">{money(data.totals.amountDifferences)}</span></h3>
        {data.amountDifferences.length ? <ul>{data.amountDifferences.map((a) => (
          <li key={a.theirsId} className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-rule px-4 py-1.5 text-sm"><span className="font-mono text-xs">{a.ref}</span><span>{t("supplierStatement.ours")} <span className="num">{money(a.oursAmount)}</span></span><span>{t("supplierStatement.theirs")} <span className="num">{money(a.theirsAmount)}</span></span><span className={`num font-medium ${Number(a.difference) ? "text-warning" : ""}`}>{t("supplierStatement.difference")} {money(a.difference)}</span></li>
        ))}</ul> : <p className="px-4 pb-2 text-sm text-muted">{t("supplierStatement.nothing")}</p>}
      </section>

      <section className="border-t border-border">
        <h3 className="px-4 py-2 text-sm font-medium">{t("supplierStatement.drafts")} ({data.proposals.length})</h3>
        {data.proposals.length ? <ul>{data.proposals.map((p) => (
          <li key={p.id} className="flex flex-col gap-1 border-t border-rule px-4 py-2 text-sm">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <Badge tone={p.status === "accepted" ? "success" : p.status === "dismissed" ? "neutral" : "warning"}>{t(`supplierStatement.status.${p.status}`)}</Badge>
              <span className="font-medium">{t(`supplierStatement.kind.${p.kind}`)}</span><span className="num">{money(p.amount)}</span>
              {p.status === "draft" && enterHref(p, data.partyId, data.party) ? <Link href={enterHref(p, data.partyId, data.party)!} className="text-primary hover:underline">{t(p.kind === "enter_credit_note" ? "supplierStatement.pickBill" : "supplierStatement.enterIt")}</Link> : null}
            </div>
            <p className="text-muted">{p.narration}</p>
            {p.status === "accepted" ? <p className="text-xs text-muted">{t("supplierStatement.doneAs", { note: p.filedAs ?? "" })}</p> : null}
            {p.status === "dismissed" ? <p className="text-xs text-muted">{t("supplierStatement.dismissedFor", { note: p.reason ?? "" })}</p> : null}
            {canCreate && open ? (
              <div className="flex flex-wrap items-center gap-2">
                {p.status === "draft" ? <>
                  <Input value={notes[p.id] ?? ""} onChange={(e) => setNotes({ ...notes, [p.id]: e.target.value })} maxLength={60} placeholder={t("supplierStatement.doneNote")} aria-label={t("supplierStatement.doneNote")} className="w-full sm:w-64" disabled={busy} />
                  <Button disabled={busy || !(notes[p.id] ?? "").trim()} onClick={() => run(() => api(`/recon/proposals/${p.id}`, { method: "PATCH", body: { status: "accepted", filedAs: (notes[p.id] ?? "").trim() } }))}>{t("supplierStatement.markDone")}</Button>
                  <Button variant="outline" disabled={busy || !(notes[p.id] ?? "").trim()} onClick={() => run(() => api(`/recon/proposals/${p.id}`, { method: "PATCH", body: { status: "dismissed", reason: (notes[p.id] ?? "").trim() } }))}>{t("supplierStatement.dismiss")}</Button>
                </> : <Button variant="outline" disabled={busy} onClick={() => run(() => api(`/recon/proposals/${p.id}`, { method: "PATCH", body: { status: "draft" } }))}>{t("supplierStatement.putBack")}</Button>}
              </div>
            ) : null}
          </li>
        ))}</ul> : <p className="px-4 pb-3 text-sm text-muted">{t("supplierStatement.noDrafts")}</p>}
      </section>
    </Card>
  );
}

interface Hist {
  runs: { id: string; partyId: string; party: string; from: string; to: string; status: "open" | "closed"; preparedBy: string | null; reviewedBy: string | null; openItems: number; draftProposals: number }[];
  suppliers: { partyId: string; party: string; lastSignedOffTo: string | null; openRuns: number; openDifferences: number }[];
}

/** Every supplier that has been reconciled: when each was last signed off, what is still open, and the runs behind it. */
export function SupplierHistory({ onOpen }: { onOpen: (id: string) => void }) {
  const t = useTranslations();
  const [data, setData] = useState<Hist | null>(null);
  const [shown, setShown] = useState<string | null>(null);
  useEffect(() => { void api<Hist>("/recon/supplier-history").then(setData).catch(() => setData({ runs: [], suppliers: [] })); }, []);
  if (!data) return null;
  return (
    <Card className="p-0">
      <h2 className="border-b border-border px-4 py-2 text-sm font-semibold">{t("supplierStatement.history.title")}</h2>
      {data.suppliers.length ? <ul>{data.suppliers.map((s) => (
        <li key={s.partyId} className="border-b border-rule px-4 py-2 text-sm last:border-0">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-medium">{s.party}</span>
            <span className="text-muted">{s.lastSignedOffTo ? t("supplierStatement.history.lastSignedOff", { date: s.lastSignedOffTo }) : t("supplierStatement.history.never")}</span>
            {s.openDifferences ? <Badge tone="warning">{t("supplierStatement.history.openDifferences", { count: s.openDifferences })}</Badge> : null}
            <button type="button" className="ml-auto text-primary hover:underline" aria-expanded={shown === s.partyId} onClick={() => setShown(shown === s.partyId ? null : s.partyId)}>{shown === s.partyId ? t("supplierStatement.history.hide") : t("supplierStatement.history.show")}</button>
          </div>
          {shown === s.partyId ? <ul className="mt-2 flex flex-col gap-1">{data.runs.filter((r) => r.partyId === s.partyId).map((r) => (
            <li key={r.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs"><span>{r.from} – {r.to}</span><Badge tone={r.status === "closed" ? "success" : "warning"}>{r.status === "closed" ? t("recon.closed") : t("recon.exceptionsCount", { n: r.openItems })}</Badge><span className="text-muted">{t("supplierStatement.history.preparedBy")}: {r.preparedBy ?? "-"}</span><span className="text-muted">{t("supplierStatement.history.reviewedBy")}: {r.reviewedBy ?? "-"}</span><button type="button" className="ml-auto text-primary hover:underline" onClick={() => onOpen(r.id)}>{t("recon.open")}</button></li>
          ))}</ul> : null}
        </li>
      ))}</ul> : <p className="px-4 py-6 text-center text-muted">{t("supplierStatement.history.empty")}</p>}
    </Card>
  );
}
