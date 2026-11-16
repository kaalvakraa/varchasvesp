import { and, eq, sql } from "drizzle-orm";
import { tables, type Tx } from "@varchasv/db";
import { addDaysToDate, dec, money } from "@varchasv/domain";
import { audit } from "../lib/audit.js";
import { badRequest } from "../lib/errors.js";
import { resolveCompany } from "./accounting.js";

interface Actor { tenantId: string; userId: string; ip?: string | undefined }

export interface ProfileInput {
  leadDays?: number | null | undefined; minOrderValue?: string | null | undefined; moq?: string | null | undefined; paymentTermsDays?: number | null | undefined;
  freightTerms?: "paid" | "to_pay" | "included" | null | undefined; freightPerUnit?: string | null | undefined; defaultWarehouseId?: string | null | undefined; notes?: string | null | undefined;
}

const EMPTY = { leadDays: null, minOrderValue: null, moq: null, paymentTermsDays: null, freightTerms: null, freightPerUnit: null, defaultWarehouseId: null, notes: null, updatedAt: null } as const;

/** The account must be a ledger under Sundry Creditors (or a sub-group of it). */
async function loadSupplier(tx: Tx, companyId: string, supplierId: string) {
  const [row] = await tx
    .select({ id: tables.accounts.id, name: tables.accounts.name, companyId: tables.accounts.companyId, groupKey: tables.accountGroups.key, parentKey: sql<string | null>`(select g2.key from account_groups g2 where g2.id = ${tables.accountGroups.parentId})` })
    .from(tables.accounts).innerJoin(tables.accountGroups, eq(tables.accountGroups.id, tables.accounts.groupId)).where(eq(tables.accounts.id, supplierId));
  if (!row || row.companyId !== companyId) throw badRequest("unknown_supplier");
  if (row.groupKey !== "sundry_creditors" && row.parentKey !== "sundry_creditors") throw badRequest("not_a_supplier");
  return row;
}

/** The terms agreed with one supplier; every field is null until someone sets it. */
export async function getSupplierProfile(tx: Tx, supplierId: string, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  const supplier = await loadSupplier(tx, company.id, supplierId);
  const [p] = await tx.select().from(tables.supplierProfiles).where(and(eq(tables.supplierProfiles.companyId, company.id), eq(tables.supplierProfiles.supplierId, supplierId)));
  return { supplierId, supplier: supplier.name, ...(p ? { leadDays: p.leadDays, minOrderValue: p.minOrderValue, moq: p.moq, paymentTermsDays: p.paymentTermsDays, freightTerms: p.freightTerms, freightPerUnit: p.freightPerUnit, defaultWarehouseId: p.defaultWarehouseId, notes: p.notes, updatedAt: p.updatedAt.toISOString() } : EMPTY) };
}

export async function upsertSupplierProfile(tx: Tx, actor: Actor, supplierId: string, b: ProfileInput, companyId?: string) {
  const company = await resolveCompany(tx, companyId);
  await loadSupplier(tx, company.id, supplierId);
  if (b.defaultWarehouseId) {
    const [w] = await tx.select({ id: tables.warehouses.id }).from(tables.warehouses).where(and(eq(tables.warehouses.id, b.defaultWarehouseId), eq(tables.warehouses.companyId, company.id), eq(tables.warehouses.archived, false)));
    if (!w) throw badRequest("unknown_warehouse");
  }
  const values = {
    leadDays: b.leadDays ?? null, minOrderValue: b.minOrderValue == null ? null : money(b.minOrderValue), moq: b.moq == null ? null : dec(b.moq).toFixed(4),
    paymentTermsDays: b.paymentTermsDays ?? null, freightTerms: b.freightTerms ?? null, freightPerUnit: b.freightPerUnit == null ? null : dec(b.freightPerUnit).toFixed(4),
    defaultWarehouseId: b.defaultWarehouseId ?? null, notes: b.notes?.trim() || null, updatedBy: actor.userId, updatedAt: new Date(),
  };
  await tx.insert(tables.supplierProfiles).values({ tenantId: actor.tenantId, companyId: company.id, supplierId, ...values })
    .onConflictDoUpdate({ target: [tables.supplierProfiles.companyId, tables.supplierProfiles.supplierId], set: values });
  await audit(tx, { tenantId: actor.tenantId, userId: actor.userId, action: "update", entity: "supplier_profile", entityId: supplierId, after: b, ip: actor.ip });
  return getSupplierProfile(tx, supplierId, company.id);
}

/** The lead time and payment terms to fall back on for a new order or bill: the profile's, or nothing. */
export async function profileDefaults(tx: Tx, companyId: string, supplierId: string) {
  const [p] = await tx.select().from(tables.supplierProfiles).where(and(eq(tables.supplierProfiles.companyId, companyId), eq(tables.supplierProfiles.supplierId, supplierId)));
  return p ?? null;
}

/** The expected date for an order dated `date`, when the buyer gave none and the supplier has a usual lead time. */
export function expectedFromLead(date: string, leadDays: number | null | undefined) {
  return leadDays == null ? null : addDaysToDate(date, leadDays);
}

/** The due date for a bill dated `invoiceDate`, when none was typed and the supplier has agreed payment terms. */
export function dueFromTerms(invoiceDate: string, termsDays: number | null | undefined) {
  return termsDays == null ? null : addDaysToDate(invoiceDate, termsDays);
}
