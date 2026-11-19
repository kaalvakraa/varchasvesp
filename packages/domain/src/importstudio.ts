import { dec, money } from "./money.js";
import { splitStatement } from "./supplierstatement.js";

/**
 * The import studio's pure half: finding the header row of an uploaded sheet, mapping its columns to the fields an import needs (by name, with the
 * spellings other tools use), turning mapped rows into the rows the importers take, and the warnings worth a look before anything is written.
 * Errors are the importers' own (they know the books); warnings are advice and never stop an import. The header vocabularies for Tally and G-Retail
 * style sheets are plain column names; no proprietary file format is read here. The G-Retail names include the headers recorded from the owner's
 * archive in docs/migration/GRETAIL_ARCHIVE_FINDINGS.md (its stock, sales line and tax invoice exports); they have been checked against that
 * record of the headers, not against the export files themselves.
 */
export const IMPORT_TARGETS = ["parties", "items", "opening_balances", "opening_stock"] as const;
export type ImportTarget = (typeof IMPORT_TARGETS)[number];
export const IMPORT_SOURCES = ["generic", "tally", "gretail"] as const;
export type ImportSource = (typeof IMPORT_SOURCES)[number];

export interface ImportField { key: string; required: boolean; names: Record<ImportSource, string[]> }
const f = (key: string, required: boolean, generic: string[], tally: string[] = [], gretail: string[] = []): ImportField => ({ key, required, names: { generic, tally, gretail } });

export const IMPORT_FIELDS: Record<ImportTarget, ImportField[]> = {
  parties: [
    f("name", true, ["name", "party name", "party", "ledger", "ledger name", "customer name", "supplier name"], ["name", "ledger name", "particulars"], ["party name", "customer name", "supplier name", "acc name", "account name"]),
    f("type", false, ["type", "party type", "kind", "category"], ["under", "parent", "group"], ["party type", "type", "group"]),
    f("gstin", false, ["gstin", "gst no", "gst number", "gstin uin", "gst"], ["gstin uin", "gstin", "gst registration no", "partygstin"], ["gstin", "gst no", "gst number"]),
    f("stateCode", false, ["state code", "state"], ["state", "state name"], ["state", "state code"]),
    f("phone", false, ["phone", "mobile", "mobile no", "phone no", "contact"], ["mobile", "phone no", "contact"], ["mobile", "phone", "mobile no", "mobile1"]),
    f("email", false, ["email", "e mail", "email id"], ["email", "e mail"], ["email", "email id"]),
    f("openingBalance", false, ["opening balance", "opening", "balance", "closing balance"], ["opening balance", "closing balance", "balance"], ["opening balance", "balance", "outstanding"]),
    f("creditDays", false, ["credit days", "credit period", "days"], ["credit period", "bill credit period"], ["credit days", "credit period"]),
    f("address", false, ["address", "address 1", "address line 1"], ["address", "address 1", "address1"], ["address", "address 1"]),
    f("city", false, ["city", "town"], ["city", "town"], ["city", "town", "city name"]),
    f("pincode", false, ["pincode", "pin code", "pin", "postal code"], ["pincode", "pin code"], ["pincode", "pin", "pin code"]),
  ],
  items: [
    f("name", true, ["name", "item name", "item", "product", "product name", "description"], ["name", "stock item", "item name"], ["item name", "product name", "item desc", "item description"]),
    f("sku", false, ["sku", "item code", "code", "product code", "part no", "part number", "article no", "article code", "style code"], ["part no", "alias", "item code"], ["item id", "design no", "designno", "item code", "icode", "code", "style code"]),
    f("barcode", false, ["barcode", "bar code", "ean", "upc", "item barcode", "ean code"], ["barcode", "bar code"], ["barcode", "company barcode", "bar code"]),
    f("hsn", false, ["hsn", "hsn code", "hsn sac", "sac", "hsn sac code"], ["hsn sac", "hsn code", "hsn"], ["hsn code", "hsn", "hsn no", "hsncode"]),
    f("gstRate", false, ["gst rate", "gst", "tax rate", "tax", "gst %", "igst rate"], ["rate of tax", "igst rate", "gst rate", "tax rate"], ["tax %", "gst %", "gst rate", "tax"]),
    f("unit", false, ["unit", "uom", "units", "base unit"], ["units", "base units", "unit"], ["unit", "uom"]),
    f("kind", false, ["kind", "item type", "type"], [], ["item type", "type"]),
    f("purchaseRate", false, ["purchase rate", "cost", "cost price", "purchase price", "buy rate"], ["purchase rate", "cost price", "standard cost"], ["pur rate", "purchase rate", "cost", "cost price"]),
    f("saleRate", false, ["sale rate", "selling price", "sale price", "rate", "price", "mrp"], ["selling price", "standard price", "sale rate"], ["sale rate", "sales rate", "mrp", "selling price", "retail price", "whsale rate1", "whsales rate"]),
    f("openingQty", false, ["opening qty", "opening quantity", "qty", "quantity", "stock", "closing stock", "stock qty", "stock quantity", "opening stock"], ["opening quantity", "opening qty", "closing quantity", "quantity"], ["stock qty", "qty", "quantity", "closing stock", "opening stock", "opening qty"]),
    f("openingRate", false, ["opening rate", "stock rate", "valuation rate"], ["opening rate", "closing rate", "rate"], ["stock rate", "opening rate", "cost rate"]),
  ],
  opening_balances: [
    f("name", true, ["name", "ledger", "ledger name", "account", "account name", "particulars"], ["particulars", "ledger name", "name"], ["account name", "acc name", "ledger", "particulars"]),
    f("debit", false, ["debit", "dr", "debit amount", "debit balance"], ["debit", "debit balance", "opening debit"], ["debit", "dr amount", "dr"]),
    f("credit", false, ["credit", "cr", "credit amount", "credit balance"], ["credit", "credit balance", "opening credit"], ["credit", "cr amount", "cr"]),
    f("balance", false, ["balance", "opening balance", "closing balance", "amount"], ["closing balance", "opening balance", "balance"], ["balance", "closing balance", "opening balance"]),
  ],
  opening_stock: [
    f("name", true, ["item", "item name", "name", "product", "product name"], ["name of item", "item name", "particulars"], ["item name", "product name", "item desc", "item", "product"]),
    f("sku", false, ["sku", "item code", "code", "product code", "part no", "part number", "article no", "article code", "style code"], ["part no", "alias", "item code"], ["item id", "design no", "designno", "item code", "icode", "code", "style code"]),
    f("barcode", false, ["barcode", "bar code", "ean", "upc", "item barcode", "ean code"], ["barcode", "bar code"], ["barcode", "company barcode", "bar code"]),
    f("qty", true, ["qty", "quantity", "opening qty", "opening quantity", "stock", "closing stock", "stock qty", "stock quantity", "opening stock"], ["quantity", "closing quantity", "opening quantity"], ["stock qty", "qty", "quantity", "closing stock"]),
    f("rate", false, ["rate", "cost", "cost rate", "stock rate", "valuation rate", "purchase rate"], ["rate", "closing rate"], ["cost rate", "stock rate", "pur rate", "rate"]),
    f("warehouse", false, ["warehouse", "godown", "location", "store"], ["godown", "location"], ["godown", "warehouse", "store", "location"]),
  ],
};

export const normHeader = (h: string) => h.toLowerCase().replace(/[^a-z0-9%]+/g, " ").trim();
const names = (field: ImportField, source: ImportSource) => new Set([...field.names.generic, ...field.names[source]].map(normHeader));

export interface DetectedHeader { headerIndex: number; headers: string[] }

/** The first of the opening rows that looks most like a header for this target; null when no row names even one field. */
export function detectHeader(target: ImportTarget, table: string[][], source: ImportSource = "generic"): DetectedHeader | null {
  const fields = IMPORT_FIELDS[target];
  let best: { index: number; hits: number } | null = null;
  for (let r = 0; r < Math.min(table.length, 12); r++) {
    const hits = fields.filter((fld) => table[r]!.some((cell) => names(fld, source).has(normHeader(cell)))).length;
    if (hits > 0 && (!best || hits > best.hits)) best = { index: r, hits };
  }
  return best ? { headerIndex: best.index, headers: table[best.index]!.map((c) => c.trim()) } : null;
}

export type ColumnMap = Record<string, number | null>;

/** Maps each field to the first column whose name fits, a column serving one field only. Fields with no matching column are null. */
export function autoMap(target: ImportTarget, headers: readonly string[], source: ImportSource = "generic"): ColumnMap {
  const used = new Set<number>();
  const map: ColumnMap = {};
  for (const fld of IMPORT_FIELDS[target]) {
    const ok = names(fld, source);
    const col = headers.findIndex((h, i) => !used.has(i) && ok.has(normHeader(h)));
    map[fld.key] = col >= 0 ? col : null;
    if (col >= 0) used.add(col);
  }
  return map;
}

/** A saved mapping is by header text, so it fits any later file with the same headers whatever their order. */
export const mapToNames = (map: ColumnMap, headers: readonly string[]): Record<string, string> =>
  Object.fromEntries(Object.entries(map).flatMap(([k, c]) => (c === null || c === undefined || !headers[c] ? [] : [[k, headers[c]!]])));
export function mapFromNames(saved: Record<string, string>, headers: readonly string[], target: ImportTarget): ColumnMap {
  const norm = headers.map(normHeader);
  const map: ColumnMap = {};
  for (const fld of IMPORT_FIELDS[target]) {
    const wanted = saved[fld.key] ? normHeader(saved[fld.key]!) : null;
    const col = wanted ? norm.indexOf(wanted) : -1;
    map[fld.key] = col >= 0 ? col : null;
  }
  return map;
}

/** Fields the target needs that no column is mapped to. */
export const missingRequired = (target: ImportTarget, map: ColumnMap) =>
  IMPORT_FIELDS[target].filter((fld) => fld.required && map[fld.key] == null
    // Opening stock can name an item by its code or barcode instead of its name.
    && !(target === "opening_stock" && fld.key === "name" && (map.sku != null || map.barcode != null))).map((fld) => fld.key);

export interface MappedRow { rowNo: number; values: Record<string, string> }

/** The body of the sheet as field values, each with its line number in the file. Blank lines are dropped. */
export function mapRows(table: string[][], headerIndex: number, map: ColumnMap): MappedRow[] {
  const out: MappedRow[] = [];
  for (let r = headerIndex + 1; r < table.length; r++) {
    const cells = table[r]!;
    const values: Record<string, string> = {};
    for (const [key, col] of Object.entries(map)) if (col != null) { const v = (cells[col] ?? "").trim(); if (v) values[key] = v; }
    if (Object.keys(values).length) out.push({ rowNo: r + 1, values });
  }
  return out;
}

/** Reads a sheet's text (CSV or tab separated) into rows of cells, blank lines kept so a row number is its line in the file. */
export const readSheet = (text: string) => splitStatement(text, true);

// ---- Turning mapped values into what the importers take ---------------------------------------------------------------

/** Tally prints a balance as "12,500.00 Dr" or "Cr" and sometimes with a minus sign: returns the debit and credit sides, one of them empty. */
export function splitDrCr(raw: string | undefined): { debit?: string; credit?: string } {
  if (!raw) return {};
  const s = raw.trim().replace(/[₹,\s]/g, "");
  const m = /^(-?\d+(?:\.\d+)?)(dr|cr)?$/i.exec(s);
  if (!m) return { debit: raw };                       // left as written so the importer can name it invalid
  const n = dec(m[1]!);
  const credit = m[2]?.toLowerCase() === "cr" ? !n.isNegative() : m[2]?.toLowerCase() === "dr" ? n.isNegative() : n.isNegative();
  const amt = money(n.abs());
  return credit ? { credit: amt } : { debit: amt };
}

const SUPPLIER_WORDS = /creditor|supplier|vendor|payable/i;
const CUSTOMER_WORDS = /debtor|customer|client|receivable/i;
/** A party's type from whatever the sheet calls it (Tally's "Sundry Creditors", "Supplier"), or the chosen default when it says nothing. */
export const partyType = (raw: string | undefined, fallback: "customer" | "supplier"): "customer" | "supplier" =>
  raw && SUPPLIER_WORDS.test(raw) ? "supplier" : raw && CUSTOMER_WORDS.test(raw) ? "customer" : fallback;

const GOODS_WORDS = /service|sac/i;
export const itemKind = (raw: string | undefined): "goods" | "service" => (raw && GOODS_WORDS.test(raw) ? "service" : "goods");

export interface StudioRow { rowNo: number; row: Record<string, unknown>; extraWarnings?: WarningCode[] }

/** The importer-shaped row for each mapped row. `rowNo` is kept so every result can point at its line in the file. */
export function toImporterRows(target: ImportTarget, rows: readonly MappedRow[], opts: { defaultType?: "customer" | "supplier" } = {}): StudioRow[] {
  const fallback = opts.defaultType ?? "customer";
  return rows.map(({ rowNo, values: v }) => {
    if (target === "parties") {
      const balance = v.openingBalance ? splitDrCr(v.openingBalance) : {};
      const type = partyType(v.type, fallback);
      // The importer takes an unsigned amount and signs it by the party's type, so a balance on the unusual side (a customer in credit, a supplier
      // in debit) cannot be carried across; it is imported as the usual side and flagged for a person to correct afterwards.
      const unusual = (balance.credit && type === "customer") || (balance.debit && type === "supplier");
      const amount = balance.credit ?? balance.debit;
      return { rowNo, extraWarnings: unusual ? ["balance_on_unusual_side" as const] : [], row: { name: v.name ?? "", type, ...(v.gstin ? { gstin: v.gstin } : {}), ...(v.stateCode ? { stateCode: v.stateCode } : {}), ...(v.phone ? { phone: v.phone } : {}), ...(v.email ? { email: v.email } : {}),
        ...(amount ? { openingBalance: amount } : {}), ...(v.creditDays ? { creditDays: v.creditDays } : {}), ...(v.address ? { address: v.address } : {}), ...(v.city ? { city: v.city } : {}), ...(v.pincode ? { pincode: v.pincode } : {}) } };
    }
    if (target === "items") return { rowNo, row: { name: v.name ?? "", ...(v.sku ? { sku: v.sku } : {}), ...(v.barcode ? { barcode: v.barcode } : {}), ...(v.hsn ? { hsn: v.hsn } : {}), ...(v.gstRate ? { gstRate: v.gstRate } : {}), ...(v.unit ? { unit: v.unit } : {}), kind: itemKind(v.kind), ...(v.purchaseRate ? { purchaseRate: v.purchaseRate } : {}), ...(v.saleRate ? { saleRate: v.saleRate } : {}), ...(v.openingQty ? { openingQty: v.openingQty } : {}), ...(v.openingRate ? { openingRate: v.openingRate } : {}) } };
    if (target === "opening_balances") {
      const side = !v.debit && !v.credit && v.balance ? splitDrCr(v.balance) : {};
      return { rowNo, row: { name: v.name ?? "", ...((v.debit ?? side.debit) ? { debit: v.debit ?? side.debit } : {}), ...((v.credit ?? side.credit) ? { credit: v.credit ?? side.credit } : {}) } };
    }
    return { rowNo, row: { name: v.name ?? "", ...(v.sku ? { sku: v.sku } : {}), ...(v.barcode ? { barcode: v.barcode } : {}), ...(v.qty ? { qty: v.qty } : {}), ...(v.rate ? { rate: v.rate } : {}), ...(v.warehouse ? { warehouse: v.warehouse } : {}) } };
  });
}

// ---- Warnings ---------------------------------------------------------------------------------------------------------

export const WARNING_CODES = ["no_gstin", "state_differs_from_gstin", "phone_not_ten_digits", "credit_days_high", "no_hsn", "no_rates", "sale_below_purchase", "opening_without_rate", "zero_rate", "balance_on_unusual_side"] as const;
export type WarningCode = (typeof WARNING_CODES)[number];

/** Advice about one row. None of these stops an import: they point at things that are usually a slip in the sheet. */
export function rowWarnings(target: ImportTarget, row: Record<string, unknown>): WarningCode[] {
  const s = (k: string) => (typeof row[k] === "string" ? (row[k] as string).trim() : "");
  const num = (k: string) => { const t = s(k).replace(/[₹,\s]/g, ""); return /^-?\d+(\.\d+)?$/.test(t) ? dec(t) : null; };
  const out: WarningCode[] = [];
  if (target === "parties") {
    if (!s("gstin")) out.push("no_gstin");
    else if (s("stateCode") && /^\d{2}/.test(s("gstin")) && s("stateCode") !== s("gstin").slice(0, 2)) out.push("state_differs_from_gstin");
    if (s("phone") && s("phone").replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "").length !== 10) out.push("phone_not_ten_digits");
    const d = num("creditDays"); if (d && d.gt(365)) out.push("credit_days_high");
  } else if (target === "items") {
    if (row.kind !== "service" && !s("hsn")) out.push("no_hsn");
    const buy = num("purchaseRate"), sell = num("saleRate");
    if ((!buy || buy.isZero()) && (!sell || sell.isZero())) out.push("no_rates");
    else if (buy && sell && sell.gt(0) && sell.lt(buy)) out.push("sale_below_purchase");
    if (num("openingQty")?.gt(0) && !num("openingRate") && !buy) out.push("opening_without_rate");
  } else if (target === "opening_stock") {
    const r = num("rate"); if (!r || r.isZero()) out.push("zero_rate");
  }
  return out;
}

/** The rejected rows of an import as a spreadsheet, with the reason, so they can be corrected and uploaded again. */
export function rejectedCsvRows(rejected: readonly { row: number; name: string; error: string; values?: Record<string, unknown> | undefined }[]): (string | number)[][] {
  const keys = [...new Set(rejected.flatMap((r) => Object.keys(r.values ?? {})))];
  return [["Line in file", "Name", "Reason", ...keys], ...rejected.map((r) => [r.row, r.name, r.error, ...keys.map((k) => String(r.values?.[k] ?? ""))])];
}
