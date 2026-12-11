import { execFile } from "node:child_process";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { calendarDate } from "../lib/validation.js";
import { cleanBill, type BillFields } from "./receipts.js";

const parser = `
  import { getDocument } from "PDF_MODULE";
  import { stdin } from "node:process";
  const data = new Uint8Array(await new Response(stdin).arrayBuffer());
  const task = getDocument({ data, stopAtErrors: true, useWasm: false, useSystemFonts: false, verbosity: 0 });
  try {
    const pdf = await task.promise;
    if (pdf.numPages > 20) throw new Error("page limit");
    if (await pdf.getPermissions() !== null) throw new Error("encrypted document");
    let text = "";
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const stream = page.streamTextContent();
      for await (const part of stream) {
        for (const item of part.items) {
          if (!("str" in item)) continue;
          text += item.str + (item.hasEOL ? "\\n" : "");
          if (text.length > 80000) throw new Error("text limit");
        }
      }
      text += "\\n";
      page.cleanup();
    }
    process.stdout.write(text);
  } finally {
    await task.destroy();
  }
`;

const require = createRequire(import.meta.url);
let activeParsers = 0;

async function extractText(data: Buffer): Promise<string | null> {
  if (data.length > 10 * 1024 * 1024 || data.subarray(0, 5).toString() !== "%PDF-" || activeParsers >= 2) return null;
  let moduleUrl: string;
  try {
    moduleUrl = pathToFileURL(require.resolve("pdfjs-dist/legacy/build/pdf.mjs")).href;
  } catch {
    return null;
  }
  activeParsers++;
  try {
    return await new Promise((resolve) => {
      const child = execFile(process.execPath, [
        "--input-type=module", "--max-old-space-size=128", "-e",
        parser.replace('"PDF_MODULE"', JSON.stringify(moduleUrl)),
      ], {
        env: { SystemRoot: process.env.SystemRoot },
        windowsHide: true, timeout: 4_000, maxBuffer: 384_000,
      }, (error, stdout) => resolve(error ? null : stdout));
      child.stdin?.on("error", () => {});
      child.stdin?.end(data);
    });
  } finally {
    activeParsers--;
  }
}

function billDate(value: string | undefined) {
  const dayFirst = value?.match(/^(\d{2})[/-](\d{2})[/-](\d{4})$/);
  const date = dayFirst ? `${dayFirst[3]}-${dayFirst[2]}-${dayFirst[1]}` : value;
  return calendarDate().safeParse(date).success ? date : undefined;
}

/** Extract only labelled, unambiguous fields. All results require review before posting. */
export async function readPdfBill(data: Buffer): Promise<BillFields | null> {
  const text = await extractText(data);
  if (!text?.trim()) return null;
  const field = (label: RegExp) => {
    const values = new Set(text.split("\n").map((row) => label.exec(row.trim())?.[1]?.trim()).filter(Boolean));
    return values.size === 1 ? [...values][0] : undefined;
  };
  const vendorName = field(/^(?:supplier|seller)(?: name)?\s*:\s*(.{1,100})$/i);
  const vendorGstin = field(/^(?:supplier|seller) GSTIN\s*:\s*([a-z0-9]{15})$/i);
  const invoiceNo = field(/^(?:tax )?invoice\s+(?:no\.?|number)\s*[:#]\s*([a-z0-9][a-z0-9./_-]{0,29})$/i);
  const date = billDate(field(/^invoice date\s*:\s*(\S+)$/i));
  const total = field(/^(?:grand total|total payable|amount payable)\s*:\s*(?:₹|INR\s*)?([\d,]+(?:\.\d{1,2})?)$/i);
  if (!invoiceNo || (!vendorName && !vendorGstin)) return null;
  const rows = text.split("\n").map((row) => row.trim());
  const header = rows.findIndex((row) => /^description\s+hsn\s+(?:qty|quantity)\s+rate\s+gst$/i.test(row));
  const lines: object[] = [];
  if (header >= 0) {
    for (const row of rows.slice(header + 1)) {
      const line = /^(.{1,200}?)\s+(\d{4,8})\s+(\d+(?:\.\d{1,4})?)\s+([\d,]+(?:\.\d{1,4})?)\s+(\d+(?:\.\d+)?)\s*%$/.exec(row);
      if (!line) break;
      const [, description, hsn, qty, rate, gstRate] = line;
      lines.push({ description, hsn, qty, rate, gst_rate: gstRate });
      if (lines.length === 100) break;
    }
  }
  return cleanBill({ vendor_name: vendorName, vendor_gstin: vendorGstin, invoice_no: invoiceNo, date, total, lines });
}
