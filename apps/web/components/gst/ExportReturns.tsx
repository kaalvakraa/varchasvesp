"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { api, ApiError } from "@/lib/client-api";
import { todayIso } from "@/lib/format";
import { Button, Card, Select } from "../ui";

interface Batch { id: string; filename: string; frequency: string; year: string; warnings: string[] }

export function ExportReturns({ period, basis, quarterly }: { period: string; basis: "books" | "2b"; quarterly: boolean }) {
  const today = todayIso();
  const lastYear = Number(today.slice(0, 4)) - (Number(today.slice(5, 7)) < 4 ? 2 : 1);
  const [fy, setFy] = useState(lastYear);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [warnings, setWarnings] = useState<string[]>([]);
  const needsQuarterEnd = quarterly && Number(period.slice(0, 2)) % 3 !== 0;
  async function download() {
    setBusy(true);
    setMessage("");
    setWarnings([]);
    try {
      const batch = await api<Batch>("/gst/exports", { body: { period, basis, fy } });
      const response = await fetch("/api/gst/exports/" + batch.id, { credentials: "same-origin" });
      if (!response.ok || !response.headers.get("content-type")?.includes("application/zip")) throw Error();
      const url = URL.createObjectURL(await response.blob());
      Object.assign(document.createElement("a"), { href: url, download: batch.filename }).click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      setMessage("Saved " + batch.filename + " in GST Returns. Open READ ME.txt before using any file.");
      setWarnings(batch.warnings);
    } catch (e) {
      setMessage(e instanceof ApiError && e.code === "select_quarter_end" ? "Select the final month of the quarter." : "Could not download the export. Check the selected periods and try again.");
    } finally { setBusy(false); }
  }
  return <Card className="flex flex-col gap-3 print:hidden">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h2 className="font-semibold">GST return files</h2>
        <p className="text-sm text-muted">{quarterly ? "QRMP quarter ending" : "Month"} {period.slice(0,2)}/{period.slice(2)} · GSTR-1, 1A and 3B · Annual 4, 9 and 9C</p></div>
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2 whitespace-nowrap text-sm">Annual FY
          <Select disabled={busy} value={fy} onChange={e => { setFy(Number(e.target.value)); setMessage(""); setWarnings([]); }}>
            {[lastYear, lastYear-1, lastYear-2].map(y => <option key={y} value={y}>{y}–{String(y+1).slice(-2)}</option>)}
          </Select>
        </label>
        <Button disabled={busy || needsQuarterEnd} onClick={download}><Download className="size-4" aria-hidden />{busy ? "Preparing ZIP…" : "Download all GST exports"}</Button>
      </div>
    </div>
    {quarterly && <p className="text-sm text-muted">The overview and individual files show one month. The ZIP covers the full quarter. Reconcile previously reported IFF invoices before use.</p>}
    <p className="text-sm text-muted">{needsQuarterEnd ? "Select March, June, September or December for a full QRMP quarter." : "The ZIP includes drafts and review files. Drafts use today’s date. Recorded filings use their filing date. Validate applicable forms in GSTN’s utilities and generate the final JSON there. Enter GSTR-1A corrections on the portal. Never upload the ZIP or demo records."}</p>
    {message && <p role="status" className="text-sm font-medium">{message}</p>}
    {!!warnings.length && <ul className="list-disc pl-5 text-sm text-danger">{warnings.map(w => <li key={w}>{w}</li>)}</ul>}
  </Card>;
}
