import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import JSZip from "jszip";
import { dec, gstPlaceLabel, gstr1OfflineSheets, money, type Gstr1Json } from "@varchasv/domain";
import type { gstr3b } from "./returns.js";

// Extracted workbook hashes from the checksum-verified public GSTN downloads.
// Never accept a workbook or macro supplied by an API caller.
const hashes = {
  gstr1: "425084547928A31EAB53123B9247BAD9DED1EE421FBC9202D009260E5D9B18E5",
  gstr3b: "E7D2F3F5183D4275A4455B5385BAFFDE47D87B364CCFFF2B0CD9352B6051C3CE",
  gstr4: "48BF7212406EFFDF8D17E8536A8A62DE603D4F0C0CB6D33F2E9397F5DB3A5DA3",
  gstr9: "12041A3DC24D49C1BA9C245881E724CED56C08BFC0EAA3D5BD0183504A648F90",
  gstr9c: "B48F1C616F444740DFD8ED71573ED55C8379A645E783D1030AD4E7A456A7300B",
};
type Cell = number | string;
type Cells = Record<string, Cell>;
const encode = (value: Cell) => {
  if (typeof value === "number") {
    if (!Number.isFinite(value)) throw Error("Invalid GST value");
    return '><v>' + value + '</v></c>';
  }
  const text = value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  return ' t="inlineStr"><is><t>' + text + '</t></is></c>';
};

async function template(dir: string, form: keyof typeof hashes) {
  const bytes = await readFile(join(dir, form + (form === "gstr1" ? ".xlsx" : ".xlsm")));
  if (createHash("sha256").update(bytes).digest("hex").toUpperCase() !== hashes[form]) throw Error("GSTN template changed");
  const zip = await JSZip.loadAsync(bytes);
  const path = "xl/workbook.xml";
  const book = await zip.file(path)!.async("string");
  zip.file(path, book.replace(/<calcPr\b[^>]*\/>/, '<calcPr calcId="0" fullCalcOnLoad="1" forceFullCalc="1"/>'));
  return zip;
}
const finish = (zip: JSZip) => zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE", compressionOptions: { level: 2 } });

// Store results for the pinned 3B formulas so readers that skip recalculation
// can display the populated totals. Excel still recalculates the original formulas.
function threeBFormulaResults(inputs: Cells): Record<string, number> {
  const totals: Record<string, number> = {};
  const addCells = (refs: string[], subtract: string[] = []) => {
    const value = (ref: string) => totals[ref] ?? inputs[ref] ?? 0;
    return Number(money(subtract.reduce((sum, ref) => sum.minus(value(ref)),
      refs.reduce((sum, ref) => sum.plus(value(ref)), dec(0)))));
  };
  for (const row of [11, 14, 22]) totals["F" + row] = addCells(["E" + row]);
  for (const row of [33, 34, 35, 37, 41, 42]) totals["E" + row] = addCells(["D" + row]);
  for (const col of ["C", "D", "E", "F", "G"]) {
    totals[col + 16] = addCells([11, 12, 13, 14, 15].map(row => col + row));
    totals[col + 24] = addCells([col + 22, col + 23]);
  }
  for (const col of ["C", "D", "E", "F"]) {
    totals[col + 39] = addCells([31, 32, 33, 34, 35].map(row => col + row), [col + 37, col + 38]);
  }
  totals.E50 = addCells(["E48", "E49"]);
  const paymentSources = [["D11","D12"], ["E11"], ["F11"], ["G11","G12"], ["D14"], ["E14"], ["F14"], ["G14"]];
  paymentSources.forEach((refs, i) => { totals["C" + (74 + i + (i >= 4 ? 1 : 0))] = addCells(refs); });
  for (const col of ["C", "D", "E", "F", "G", "H"]) {
    totals[col + 125] = addCells(Array.from({ length: 37 }, (_, i) => col + (88 + i)));
  }
  return totals;
}

/** Keep the official file, including styles, formula cells, hidden lists and VBA.
 * Write known inputs and cache results for the pinned 3B formulas. */
export async function utilityWorkbook(dir: string, form: Exclude<keyof typeof hashes, "gstr1">, sheets: Record<number, Cells>) {
  const zip = await template(dir, form);
  for (const [id, cells] of Object.entries(sheets)) {
    const path = "xl/worksheets/sheet" + id + ".xml";
    const xml = await zip.file(path)!.async("string");
    const missing = new Set(Object.keys(cells));
    const results = form === "gstr3b" && id === "2" ? threeBFormulaResults(cells) : {};
    const updated = xml.replace(/<c r="([A-Z]+\d+)"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g, (raw, ref, attrs, body) => {
      if (Object.hasOwn(results, ref)) {
        if (!body?.includes("<f") || !/<v>[^<]*<\/v>/.test(body)) throw Error("Missing template formula " + ref);
        return raw.replace(/<v>[^<]*<\/v>/, "<v>" + results[ref] + "</v>");
      }
      if (!missing.delete(ref)) return raw;
      if (body?.includes("<f")) throw Error("Formula cell " + ref);
      return '<c r="' + ref + '"' + attrs.replace(/ t="[^"]+"/, "") + encode(cells[ref]!);
    });
    if (missing.size) throw Error("Missing template cell " + [...missing].join(","));
    zip.file(path, updated);
  }
  return finish(zip);
}

export async function outwardWorkbook(dir: string, data: Gstr1Json) {
  const zip = await template(dir, "gstr1");
  const names = ["", "", "b2b,sez,de", "b2ba", "b2cl", "b2cla", "b2cs", "b2csa", "cdnr", "cdnra", "cdnur", "cdnura", "exp", "expa", "", "", "", "", "exemp", "hsn(b2b)", "hsn(b2c)", "docs"];
  for (const sheet of gstr1OfflineSheets(data, "")) {
    if (!sheet.rows.length) continue;
    const path = "xl/worksheets/sheet" + names.indexOf(sheet.title) + ".xml";
    const xml = await zip.file(path)!.async("string");
    const start = xml.indexOf('<row r="5"');
    const end = xml.indexOf("</sheetData>");
    if (start < 0 || end < start) throw Error("Missing GSTN input rows");
    const first = xml.slice(start, xml.indexOf("</row>", start));
    const rows = sheet.rows.map((row, i) => {
      const cells = row.map((v, j) => {
        if (v === null || v === "") return "";
        const col = String.fromCharCode(65 + j);
        const style = first.match(new RegExp('<c r="' + col + '5" s="(\\d+)"'))?.[1];
        const val = sheet.columns[j]?.type === "date" ? Date.parse(v + "T00:00:00Z") / 86400000 + 25569 : v;
        return '<c r="' + col + (i + 5) + '"' + (style ? ' s="' + style + '"' : "") + encode(val);
      });
      return '<row r="' + (i + 5) + '">' + cells.join("") + '</row>';
    });
    zip.file(path, xml.slice(0, start) + rows.join("") + xml.slice(end));
  }
  return finish(zip);
}

type Three = Awaited<ReturnType<typeof gstr3b>>["json"];
export function threeBInputs(months: Three[]) {
  const last = months.at(-1)!;
  const month = Number(last.ret_period.slice(0, 2));
  const year = Number(last.ret_period.slice(2)) - (month < 4 ? 1 : 0);
  const cells: Cells = { C5: last.gstin ?? "", G5: year + "-" + String(year + 1).slice(-2),
    G6: new Date(Date.UTC(year, month - 1, 1)).toLocaleString("en", { month: "long", timeZone: "UTC" }) };
  const add = (ref: string, value: number) => { cells[ref] = Number(money(dec(cells[ref] ?? 0).plus(value))); };
  const pos = new Map<string, number>();
  for (const m of months) {
    const s = m.sup_details, itc = m.itc_elg;
    for (const [row, x] of [[11, s.osup_det], [14, s.isup_rev], [22, m.eco_dtls.eco_sup]] as const) {
      if (x.camt !== x.samt) throw Error("Unequal auto-calculated tax heads");
      add("C"+row, x.txval); add("D"+row, x.iamt); add("E"+row, x.camt); add("G"+row, x.csamt);
    }
    add("C12", s.osup_zero.txval); add("D12", s.osup_zero.iamt); add("G12", s.osup_zero.csamt);
    add("C13", s.osup_nil_exmp.txval); add("C15", s.osup_nongst.txval); add("C23", m.eco_dtls.eco_reg_sup.txval);
    [...itc.itc_avl, ...itc.itc_rev, ...itc.itc_inelg].forEach((x, i) => {
      const row = [31, 32, 33, 34, 35, 37, 38, 41, 42][i]!;
      add("C"+row, x.iamt); add("F"+row, x.csamt);
      if (row > 32) add("D"+row, x.camt);
      if (row === 38) add("E38", x.samt);
      else if (x.camt !== x.samt || (row <= 32 && x.camt)) throw Error("Check ITC heads");
    });
    m.inward_sup.isup_details.forEach((x, i) => { add("D"+(48+i), x.inter); add("E"+(48+i), x.intra); });
    const interest = m.intr_ltfee.intr_details;
    add("C65", interest.iamt); add("D65", interest.camt); add("E65", interest.samt); add("F65", interest.csamt);
    add("D66", m.intr_ltfee.ltfee_details.camt); add("E66", m.intr_ltfee.ltfee_details.samt);
    [m.inter_sup.unreg_details, m.inter_sup.comp_details, m.inter_sup.uin_details].forEach((rows, i) => {
      for (const x of rows) {
        if (!pos.has(x.pos)) pos.set(x.pos, 88 + pos.size);
        const r = pos.get(x.pos)!;
        if (r > 124) throw Error("3.2 exceeds template capacity");
        const label = gstPlaceLabel(x.pos);
        cells["B"+r] = String(label).replace("26-Dadra & Nagar Haveli & Daman & Diu", "26-Dadra and Nagar Haveli and Daman and Diu").replace("Telangana", "Telengana");
        add("CEG"[i]!+r, x.txval); add("DFH"[i]!+r, x.iamt);
      }
    });
  }
  return { 2: cells };
}
