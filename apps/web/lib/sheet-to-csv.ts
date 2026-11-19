/**
 * Turns the first visible sheet of an Excel file into CSV text, so banks and suppliers that only give .xlsx go through the same readers as the ones
 * that give CSV. Dates held as real dates are written as dd/mm/yyyy, and every cell is quoted so commas in narrations and amounts survive.
 * Numbers are written as they would print: float noise from the file (0.1 + 0.2) is dropped, and a cell formatted as a percentage keeps its percent
 * sign (a GST rate typed as 5% is stored as 0.05 and would otherwise be read as a rate of nearly nothing).
 */
function plain(v: number): string {
  // Twelve significant digits is more than any money or quantity in a sheet needs, and it removes the binary noise.
  return String(Number(v.toPrecision(12)));
}

function cell(v: unknown, percent = false): string {
  if (v === null || v === undefined) return "";
  if (v instanceof Date) return `${String(v.getUTCDate()).padStart(2, "0")}/${String(v.getUTCMonth() + 1).padStart(2, "0")}/${v.getUTCFullYear()}`;
  if (typeof v === "number") return percent ? `${plain(v * 100)}%` : plain(v);
  if (typeof v === "object") {
    const o = v as { richText?: { text: string }[]; result?: unknown; text?: unknown };
    if (o.richText) return o.richText.map((r) => r.text).join("");
    if (o.result !== undefined) return cell(o.result, percent);
    if (o.text !== undefined) return cell(o.text, percent);
    return "";
  }
  return String(v);
}

export async function sheetToCsv(file: File): Promise<string> {
  const ExcelJS = (await import("exceljs")).default;
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.load(await file.arrayBuffer());
  // A workbook can open on a hidden sheet or an empty one (instructions, a template cover); the data is on the first sheet that shows rows.
  const ws = wb.worksheets.find((w) => w.state === "visible" && w.rowCount > 0) ?? wb.worksheets[0];
  if (!ws) throw new Error("empty");
  const lines: string[] = [];
  ws.eachRow({ includeEmpty: true }, (row) => {
    const out: string[] = [];
    for (let i = 1; i <= ws.columnCount; i++) {
      const c = row.getCell(i);
      out.push(`"${cell(c.value, typeof c.numFmt === "string" && c.numFmt.includes("%")).replace(/"/g, '""').trim()}"`);
    }
    lines.push(out.join(","));
  });
  return lines.join("\n");
}
