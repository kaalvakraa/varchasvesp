"use client";

import {useState} from "react";
import {useRouter} from "next/navigation";
import {api, ApiError} from "@/lib/client-api";
import {Alert, Button, Card, Field, Input} from "../ui";

export interface StockPolicyReview {
  basis: "ledger" | "register"; effectiveFrom: string | null; reviewDate: string; reviewRequired: boolean;
  /** Both measured at the end of `comparedOn`, the day before `reviewDate`. */
  comparedOn: string; ledgerValue: string; registerValue: string; difference: string; differs: boolean;
  bridgeChanged?: boolean;
  adoption?: {status: string} | null;
  history: {id: string; status: string; basis: string; effectiveFrom: string}[];
}

export function StockReportingPolicy({initial, canApprove}: {initial: StockPolicyReview; canApprove: boolean}) {
  const router = useRouter();
  const [review, setReview] = useState(initial);
  const [date, setDate] = useState(initial.history.find(p => p.basis === "register")?.effectiveFrom ?? initial.reviewDate);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [checkedDate, setCheckedDate] = useState(initial.reviewDate);
  const adopted = review.history.some(p => ["automatic", "approved"].includes(p.status));
  const equal = !review.differs;
  async function run(approve: boolean) {
    setBusy(true); setError("");
    try {
      if (approve) await api("/accounts/stock-reporting-policy", {method: "POST", body: {effectiveFrom: date, reason}});
      const next = await api<StockPolicyReview>(`/accounts/stock-reporting-policy?effectiveFrom=${encodeURIComponent(date)}`);
      setReview(next); setCheckedDate(date);
      if (approve) router.refresh();
    } catch (err) {
      const code = err instanceof ApiError ? err.code : "generic";
      const messages: Record<string, string> = {
        accounting_policy_bridge_required: "The stock ledger and register opening values must agree before approval. Review the dated stock and accounting journals first.",
        accounting_policy_bridge_changed: "Earlier stock or accounting entries changed after approval. Restore the reviewed opening bridge before using these reports.",
        accounting_policy_legacy_date_fixed: "This business has historical inventory. Keep the recorded adoption date when reviewing its opening bridge.",
        accounting_policy_already_adopted: "This reporting policy has already been recorded.",
        month_closed: "Reopen the adoption month before changing its reporting policy.",
        period_closed: "The financial year is closed.", period_locked: "The adoption date is in a locked period.",
      };
      setError(messages[code] ?? "The policy could not be saved. Check your access and try again.");
    } finally {setBusy(false);}
  }
  return <Card>
    <h2 className="font-semibold">Stock in financial statements</h2>
    <p className="mt-1 text-sm text-muted">Current basis: {review.basis === "register" ? "Stock register" : "Accounting ledgers"}{review.effectiveFrom ? `, from ${review.effectiveFrom}` : ""}.</p>
    {review.reviewRequired ? <div className="mt-3"><Alert>Inventory adoption needs accounting review. Existing history has been preserved; this status is not an approved opening reconciliation.</Alert></div> : null}
    {review.bridgeChanged ? <div className="mt-3"><Alert>Earlier entries changed after adoption. Financial reports are blocked until the reviewed opening quantities, costs and stock ledger values are restored.</Alert></div> : null}
    <p className="mt-3 text-sm text-muted">Changing to the stock register requires equal stock values at the end of the previous day. Earlier statements keep their accounting basis. A recorded adoption cannot be silently moved or undone.</p>
    {error ? <div className="mt-3" role="alert"><Alert>{error}</Alert></div> : null}
    <div className="mt-4 flex flex-wrap items-end gap-3">
      <Field label="Register adoption date" htmlFor="stock-policy-date"><Input id="stock-policy-date" type="date" value={date} onChange={e => setDate(e.target.value)} disabled={busy || adopted} /></Field>
      <Button variant="outline" disabled={busy || !date} onClick={() => run(false)}>Check opening values</Button>
    </div>
    <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
      <div><dt className="text-muted">Stock ledgers as at {review.comparedOn}</dt><dd className="font-medium tabular-nums">₹{review.ledgerValue}</dd></div>
      <div><dt className="text-muted">Stock register as at {review.comparedOn}</dt><dd className="font-medium tabular-nums">₹{review.registerValue}</dd></div>
      {review.differs ? <div><dt className="text-muted">They differ by</dt><dd className="font-medium tabular-nums text-danger">₹{review.difference}</dd></div> : null}
    </dl>
    {!equal ? <p className="mt-3 text-sm text-muted">Review the opening quantities, costs and ledger journals with your accountant. Approval is blocked while these values differ.</p> : null}
    {canApprove && !adopted ? <div className="mt-4 flex flex-col gap-3">
      <Field label="Review evidence and reason" htmlFor="stock-policy-reason"><Input id="stock-policy-reason" value={reason} maxLength={500} onChange={e => setReason(e.target.value)} placeholder="Identify the opening reconciliation and reviewed journals" /></Field>
      <Button disabled={busy || !equal || checkedDate !== date || reason.trim().length < 10} onClick={() => run(true)}>{busy ? "Saving…" : "Approve register adoption"}</Button>
    </div> : null}
  </Card>;
}
