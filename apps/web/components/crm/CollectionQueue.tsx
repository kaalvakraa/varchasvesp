"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/client-api";
import { rupees } from "@/lib/format";
import { Alert, Button, Card } from "../ui";

interface Collection {
  id: string;
  name: string;
  amount: string;
  oldestDays: number;
  brokenPromises: number;
  promises: { id: string; date: string | null }[];
}

export function CollectionQueue({ canUpdate }: { canUpdate: boolean }) {
  const [rows, setRows] = useState<Collection[] | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    try { setRows(await api<Collection[]>("/comms/collections")); }
    catch { setError("Could not load collection priorities."); }
  }, []);
  useEffect(() => { void load(); }, [load]);
  const mark = async (id: string, status: "kept" | "broken") => {
    setBusy(true);
    setError("");
    try { await api(`/promises/${id}`, { method: "PATCH", body: { status } }); await load(); }
    catch { setError("Could not update the payment promise."); }
    finally { setBusy(false); }
  };
  return <Card className="overflow-x-auto p-4">
    <p className="mb-3 text-sm text-muted">Ranked by overdue amount, age of the oldest bill and broken payment promises.</p>
    {error && <Alert>{error}</Alert>}
    {!rows?.length ? <p className="text-sm text-muted">{rows ? "No overdue accounts." : "Loading overdue accounts…"}</p> : <table className="w-full text-left text-sm">
      <thead><tr className="border-b border-rule"><th className="p-2">Customer</th><th className="p-2">Overdue</th><th className="p-2">Oldest bill</th><th className="p-2">Broken promises</th><th className="p-2">Open promises</th></tr></thead>
      <tbody>{rows.map((row) => <tr key={row.id} className="border-b border-rule">
        <th className="p-2 font-medium">{row.name}</th><td className="p-2">{rupees(row.amount)}</td><td className="p-2">{row.oldestDays} days</td><td className="p-2">{row.brokenPromises}</td>
        <td className="p-2">{row.promises.map((promise) => <div key={promise.id} className="flex flex-wrap items-center gap-2">
          <span>{promise.date ?? "Date unspecified"}</span>
          {canUpdate && <><Button type="button" variant="outline" disabled={busy} onClick={() => void mark(promise.id, "kept")}>Kept</Button>
            <Button type="button" variant="outline" disabled={busy} onClick={() => void mark(promise.id, "broken")}>Broken</Button></>}
        </div>)}</td>
      </tr>)}</tbody>
    </table>}
  </Card>;
}
