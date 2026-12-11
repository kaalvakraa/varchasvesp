import { and, eq, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { receiptReader, type BillFields } from "../integrations/receipts.js";
import { readPdfBill } from "../integrations/pdf-bill-reader.js";
import { notFound } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";
import { getFile } from "./files.js";

/**
 * Reads a supplier's bill (photo or PDF) into a draft for the purchase bill form: the supplier is found
 * by GSTIN and each line's item by HSN or name. Nothing is posted; the user checks and saves the form.
 */
export async function purchaseBillFile(tx: Tx, fileId: string) {
  const company = await resolveCompany(tx);
  const f = await getFile(tx, fileId);
  if (f.companyId !== company.id) throw notFound();
  return f;
}

export async function readPurchaseBill(
  f: Awaited<ReturnType<typeof purchaseBillFile>>,
  run: <T>(fn: (tx: Tx) => Promise<T>) => Promise<T>,
) {
  const reader = f.contentType === "application/pdf" ? "pdf-text" : receiptReader.name;
  const fields = await (f.contentType === "application/pdf" ? readPdfBill(f.data) : receiptReader.readBill(f))
    .catch(() => null);
  if (!fields) return { reader, fields: null, supplierId: null, lines: [] };
  const draft = await run((tx) => matchPurchaseBill(tx, f.companyId, fields));
  return { reader, fields, ...draft };
}

export async function matchPurchaseBill(tx: Tx, companyId: string, fields: BillFields) {
  const suppliers = fields.vendorGstin
    ? await tx.select({ id: tables.accounts.id }).from(tables.accounts)
      .innerJoin(tables.accountGroups, eq(tables.accounts.groupId, tables.accountGroups.id))
      .where(and(eq(tables.accounts.companyId, companyId), eq(tables.accounts.gstin, fields.vendorGstin), eq(tables.accounts.archived, false),
        sql`(${tables.accountGroups.key} = 'sundry_creditors' or exists (select 1 from account_groups parent where parent.id = ${tables.accountGroups.parentId} and parent.key = 'sundry_creditors'))`,
      )).limit(2)
    : [];
  const items = await tx.select({ id: tables.items.id, name: tables.items.name, hsn: tables.items.hsn }).from(tables.items)
    .where(and(eq(tables.items.companyId, companyId), eq(tables.items.archived, false)));
  const lines = [];
  for (const l of fields.lines) {
    const byName = items.filter((i) => i.name.trim().toLowerCase() === l.description.trim().toLowerCase());
    const byHsn = l.hsn ? items.filter((i) => i.hsn === l.hsn) : [];
    const matches = byName.length ? byName.filter((item) => !l.hsn || item.hsn === l.hsn) : byHsn;
    lines.push({ ...l, itemId: matches.length === 1 ? matches[0]!.id : null });
  }
  return { supplierId: suppliers.length === 1 ? suppliers[0]!.id : null, lines };
}
