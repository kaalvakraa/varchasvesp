import "server-only";
import { serverApi } from "./server-api";

/** Master data the purchase and inventory screens need, fetched on the server. */
export interface ItemOption {
  id: string; name: string; nameHi: string | null; kind: "goods" | "service"; hsn: string | null; gstRate: string; cessRate: string;
  gstSlab?: string | null; slabPieces?: number;
  /** Other codes the item answers to (supplier barcodes, old labels, merged duplicates). */
  aliases?: string[];
  units?: { uomId: string; code: string; factor: string }[];
  purchaseRate: string; saleRate?: string; uom: string; trackBatches: boolean; trackSerials?: boolean; archived: boolean; stockQty: string;
  mrp?: string | null; styleId?: string | null; size?: string | null; color?: string | null; barcode?: string | null; sku?: string | null;
}
export interface SupplierOption { id: string; name: string; nameHi: string | null; gstin: string | null; stateCode: string | null }
export interface WarehouseOption { id: string; name: string; isDefault: boolean; archived: boolean; qualityHold?: boolean; inTransit?: boolean; branchId?: string | null; jobWorkerId?: string | null }

/**
 * Accounts under Sundry Creditors (or a sub-group), for purchase documents.
 *
 * This used to be assembled here from `/accounts` + `/accounts/groups`, which need `accounts.view` — a
 * right the purchase role does not hold, so every purchase screen that needs a supplier name failed to
 * load for exactly the people whose job it is. `GET /suppliers` answers the narrow question instead and
 * carries no balances, so the API decides what a purchase user may see rather than the browser.
 */
export async function suppliers(): Promise<SupplierOption[]> {
  return serverApi<SupplierOption[]>("/suppliers");
}

export const items = <T = ItemOption>() => serverApi<T[]>("/items");

export async function inventorySetup() {
  return serverApi<{ uoms: { id: string; code: string; name: string; nameHi: string | null }[]; warehouses: WarehouseOption[]; valuationMethod: string; valuationMethodLocked: boolean }>("/inventory/setup");
}

/** Our state (head office), which decides CGST+SGST vs IGST on purchases. */
export async function homeState() {
  const companies = await serverApi<{ branches: { stateCode: string; isHeadOffice: boolean }[] }[]>("/companies");
  return companies[0]?.branches.find((b) => b.isHeadOffice)?.stateCode ?? companies[0]?.branches[0]?.stateCode ?? "27";
}

export interface CustomerOption { id: string; name: string; nameHi: string | null; gstin: string | null; stateCode: string | null; creditDays: number | null; priceListId?: string | null; agentId?: string | null; salesmanId?: string | null; address?: { line1?: string; line2?: string; city?: string; pincode?: string } | null }

/**
 * Cash and bank ledgers (for paying salaries).
 *
 * See `suppliers()`. This one failed for the hr role, which holds payroll.submit and so is the role that
 * pays, on all five HR screens that record a payment.
 */
export async function cashBankAccounts() {
  return serverApi<{ id: string; name: string; nameHi: string | null }[]>("/cash-bank-accounts");
}

/** Accounts under Sundry Debtors (or a sub-group), for sales documents. See `suppliers()` on why this is a
 * dedicated endpoint and not a filter over the chart of accounts. */
export async function customers(): Promise<CustomerOption[]> {
  return serverApi<CustomerOption[]>("/customers");
}
