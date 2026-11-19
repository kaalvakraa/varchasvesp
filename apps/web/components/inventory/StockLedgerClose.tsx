"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api, ApiError } from "@/lib/client-api";
import { Alert, Button, Card, Field, Input } from "../ui";

interface Result { noChange: boolean; voucherId: string | null; voucherNumber?: string; difference: string; ledgerValueAfter: string }

export function StockLedgerClose({ asOf, canPost, unlinked }: { asOf: string; canPost: boolean; unlinked: { count: number; total: string } }) {
  const router = useRouter();
  const [date, setDate] = useState(asOf);
  const [reason, setReason] = useState("");
  const [acknowledge, setAcknowledge] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError(null); setResult(null);
    try {
      const posted = await api<Result>("/inventory/stock-ledger-reconciliations", { body: { asOf: date, reason, acknowledgeUnlinked: acknowledge } });
      setResult(posted);
      setReason("");
      router.refresh();
    } catch (err) {
      const code = err instanceof ApiError ? err.code : "";
      setError(code === "landed_charges_not_booked"
        ? "Some inward charges have no bill linked. Link them to their bills, or confirm below that you want to close without them."
        : code === "opening_stock_balance_mismatch"
        ? "Stock was entered or changed for a date that is already closed, so the Stock-in-Hand ledger no longer matches the stock register as it stood at the last close. Review that entry before posting this close."
        : code === "period_closed" ? "This date is in a closed accounting period. Reopen it before posting."
          : "The closing-stock journal could not be posted. Check the date, period and account setup.");
    } finally { setBusy(false); }
  }

  if (!canPost) return null;
  return <Card className="mb-4 p-4">
    <h2 className="font-semibold">Post reviewed closing stock</h2>
    <p className="mt-1 text-sm text-muted">This posts only the difference shown above to Closing Stock and Change in Stock. The action is recorded as a journal; an unchanged repeat creates no duplicate.</p>
    <form onSubmit={submit} className="mt-3 flex flex-wrap items-end gap-3">
      <Field label="Journal date" htmlFor="stock-close-date"><Input id="stock-close-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required className="w-44" /></Field>
      <Field label="Review reason" htmlFor="stock-close-reason"><Input id="stock-close-reason" value={reason} onChange={(e) => setReason(e.target.value)} required minLength={3} maxLength={250} className="min-w-64" placeholder="Period-end stock valuation reviewed" /></Field>
      {unlinked.count > 0 ? <label className="flex max-w-2xl items-start gap-2 text-sm"><input type="checkbox" required checked={acknowledge} onChange={(e) => setAcknowledge(e.target.checked)} className="mt-1" /><span>{unlinked.count} inward {unlinked.count === 1 ? "charge" : "charges"} worth ₹{Number(unlinked.total).toLocaleString("en-IN", { minimumFractionDigits: 2 })} {unlinked.count === 1 ? "has" : "have"} no bill linked. Close anyway.</span></label> : <p className="max-w-2xl text-sm text-muted">Every inward charge in the register has a bill linked.</p>}
      <Button type="submit" disabled={busy || !reason.trim() || (unlinked.count > 0 && !acknowledge)}>{busy ? "Posting…" : "Post closing-stock journal"}</Button>
    </form>
    {error ? <div className="mt-3"><Alert>{error}</Alert></div> : null}
    {result ? <p role="status" className="mt-3 text-sm text-success">{result.noChange ? "No difference remains; no journal was created." : `Posted ${result.voucherNumber ?? "journal"} for ₹${Number(result.difference).toLocaleString("en-IN", { minimumFractionDigits: 2 })}.`}</p> : null}
  </Card>;
}
