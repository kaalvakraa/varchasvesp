import {
  BarChart3, Boxes, Briefcase, Factory, FilePlus2, Landmark, LayoutGrid, Library, Settings2, ShoppingCart, Store, Users, FileCheck2,
} from "lucide-react";
import { MENU, type MenuItem } from "./menu";
import { SECTIONS } from "./nav";

/**
 * The module navigation: the thirteen tabs of the header and what their mega-menus hold. It is built from the
 * entries that already exist (MENU and SECTIONS) so nothing is invented here: this file only decides which
 * tab and which column an existing screen sits in. A screen that no rule places lands in More, so a new
 * entry can never vanish from the menu.
 */
type Icon = typeof Store;
export interface ModItem { href?: string; label: string; icon: Icon; permission?: string; key?: string; soon?: boolean }
export interface ModColumn { key: string; items: ModItem[] }
export interface ModTab { key: string; letter: string; icon: Icon; columns: ModColumn[] }

interface Found { label: string; icon: Icon; permission?: string; key?: string }
const found = new Map<string, Found>();
const base = (h: string) => h.split("?")[0]!;
for (const h of MENU) for (const g of h.groups) for (const it of g.items) if (it.href && !found.has(base(it.href))) found.set(base(it.href), { label: it.label, icon: it.icon, permission: it.permission, key: it.key });
for (const s of SECTIONS) for (const it of s.items) if (!found.has(base(it.href))) found.set(base(it.href), { label: `nav.${it.key}`, icon: it.icon as Icon, permission: it.permission });

/** [tab, column, hrefs]. The order here is the order on screen. */
const RULES: [string, string, string[]][] = [
  ["workspace", "start", ["/my-menu", "/launcher", "/dashboard", "/insights", "/assistant"]],
  ["workspace", "people", ["/chat", "/account"]],

  ["masters", "orgFinance", ["/settings/company", "/settings/financial-years", "/accounts/chart", "/masters/ledger-parameters", "/masters/tcs-tax", "/banking", "/settings/number-series", "/settings/expenses",
    "/masters/lists/accountCategory", "/masters/lists/regionMaster", "/masters/lists/countryMaster", "/masters/lists/customerSubCategory", "/masters/lists/remarksMaster", "/masters/lists/transporterMaster"]],
  ["masters", "product", ["/inventory/styles", "/inventory/items", "/inventory/styles/setup", "/masters/hsn", "/inventory/margin-bands", "/inventory/stock-limits", "/settings/inventory",
    "/masters/lists/departmentMaster", "/masters/lists/manufactureCompany", "/masters/lists/brandMaster", "/masters/lists/productMaster", "/masters/lists/itemGroup", "/masters/lists/fabric",
    "/masters/lists/sleeves", "/masters/lists/neck", "/masters/lists/fit", "/masters/lists/season", "/masters/lists/seasonMaster", "/masters/lists/styleAttr", "/masters/lists/gender",
    "/masters/lists/typeMaster", "/masters/lists/subCategory9", "/masters/lists/subCategory10", "/masters/lists/materialMaster", "/masters/lists/processMaster"]],
  ["masters", "salesCustomer", ["/sales/price-lists", "/pos/schemes", "/pos/vouchers", "/sales/targets", "/sales/commission-rules", "/settings/pos", "/crm/templates",
    "/masters/lists/orderType", "/masters/lists/salesReturnReason", "/masters/lists/sourceMaster"]],
  ["masters", "peopleMasters", ["/hr/employees", "/hr/documents", "/masters/lists/designation", "/masters/lists/employeeDepartment"]],
  ["masters", "tools", ["/masters", "/masters/merge", "/settings/import"]],

  ["transactions", "sales", ["/sales/invoices/new", "/sales/deliveries/new", "/pos/billing"]],
  ["transactions", "purchase", ["/purchase/bills/new", "/purchase/receipts/new", "/purchase/receiving"]],
  ["transactions", "accounts", ["/accounts/vouchers/new", "/accounts/bill-receipt", "/accounts/gst-jv"]],
  ["transactions", "stock", ["/inventory/journals/new", "/inventory/transfers", "/inventory/relabel", "/inventory/rate-update"]],

  ["sales", "operations", ["/sales/quotations", "/sales/proformas", "/sales/orders", "/sales/delivery-orders", "/sales/deliveries", "/sales/invoices", "/sales/credit-notes",
    "/sales/approvals", "/sales/approval-memos", "/sales/samples", "/sales/consignment", "/sales/lr"]],
  ["sales", "counter", ["/pos/billing", "/pos/bills", "/pos/returns", "/pos/alterations", "/pos/tailoring", "/sales/repairs", "/sales/inquiries", "/sales/service-customers"]],
  ["sales", "commercial", ["/pos/schemes", "/pos/vouchers", "/pos/loyalty", "/sales/price-lists", "/inventory/branch-prices", "/sales/targets", "/sales/commission-rules", "/sales/commission"]],
  ["sales", "reports", ["/reports/sales-register", "/reports/daily-sales", "/reports/discounts", "/reports/receivables", "/reports/interest", "/reports/sales-order-register", "/reports/consignment-sales"]],

  ["procurement", "documents", ["/purchase/orders", "/purchase/receipts", "/purchase/receiving", "/purchase/bills", "/purchase/returns"]],
  ["procurement", "reports", ["/reports/payables"]],

  ["inventory", "stock", ["/inventory/stock", "/inventory/styles", "/inventory/items", "/inventory/journals", "/inventory/transfers", "/inventory/distribution", "/inventory/serials", "/inventory/repack-box", "/inventory/reopen-box"]],
  ["inventory", "counting", ["/inventory/counts", "/inventory/counts/audit", "/inventory/losses", "/inventory/reset-stock"]],
  ["inventory", "catalogue", ["/inventory/catalogue", "/inventory/labels", "/inventory/fixed-barcode", "/inventory/barcode-search", "/inventory/relabel", "/inventory/rate-update", "/inventory/margin-bands", "/inventory/stock-limits"]],
  ["inventory", "reports", ["/inventory/stock-finance", "/reports/stock-cost-coverage", "/reports/stock-ledger-reconciliation", "/reports/stock-ageing", "/reports/stock-movement", "/reports/stock-posting-check", "/reports/colour-size"]],

  ["manufacturing", "planning", ["/manufacturing/boms", "/manufacturing/mrp", "/manufacturing/orders", "/manufacturing/job-work"]],

  ["finance", "books", ["/accounts/vouchers", "/accounts/chart", "/accounts/bill-receipt", "/reports/books", "/reports/trial-balance", "/reports/profit-loss", "/reports/balance-sheet", "/reports/cash-flow-statement", "/reports/tcs"]],
  ["finance", "banking", ["/banking", "/banking/settlements", "/banking/rules", "/accounts/reconciliation"]],
  ["finance", "planning", ["/accounts/working-capital", "/accounts/scenarios", "/reports/cfo"]],
  ["finance", "period", ["/accounts/close", "/reports/year-end", "/reports/integrity", "/reports/checks"]],
  ["finance", "assetsExpenses", ["/assets", "/assets/depreciation", "/assets/income-tax", "/expenses", "/expenses/travel"]],

  ["compliance", "gst", ["/gst/workspace", "/gst/returns", "/gst/compliance", "/gst/exports", "/gst/slab-exceptions", "/accounts/gst-jv", "/settings/gst"]],
  ["compliance", "tax", ["/accounts/tds", "/reports/msme"]],

  ["people", "workforce", ["/hr/employees", "/hr/documents", "/hr/attendance", "/hr/attendance-alerts", "/hr/attendance-devices", "/hr/leave"]],
  ["people", "payroll", ["/hr/payroll", "/hr/statutory", "/hr/stipends", "/hr/loan-requests", "/settings/payroll"]],

  ["analytics", "bi", ["/bi", "/bi/kpis"]],
  ["analytics", "reports", ["/reports", "/reports/registers", "/reports/profitability", "/reports/store-results", "/reports/builder", "/reports/saved"]],

  ["admin", "access", ["/settings/team", "/settings/approvals", "/settings/sensitive-changes", "/settings/controls", "/settings/process-locks", "/settings/dated-changes"]],
  ["admin", "records", ["/settings/audit-log", "/reports/user-activity", "/settings/devices", "/settings/backup", "/settings/import"]],

  ["more", "crm", ["/crm/leads", "/crm/activities", "/crm/communications", "/crm/messages", "/crm/templates"]],
  ["more", "projects", ["/projects", "/projects/timesheets"]],
];

/** Screens added after the menus were written; they have no entry in MENU or SECTIONS yet. */
const EXTRA: Record<string, Found> = {
  "/bi": { label: "mega.item.bi", icon: BarChart3, permission: "reports.view" },
  "/bi/kpis": { label: "mega.item.kpis", icon: Library, permission: "reports.view" },
  "/reports/cash-flow-statement": { label: "mega.item.cashFlowStatement", icon: BarChart3, permission: "reports.view" },
};
for (const [h, f] of Object.entries(EXTRA)) if (!found.has(h)) found.set(h, f);

export const TAB_ICONS: Record<string, Icon> = {
  workspace: LayoutGrid, masters: Library, transactions: FilePlus2, sales: Store, procurement: ShoppingCart, inventory: Boxes, manufacturing: Factory,
  finance: Landmark, compliance: FileCheck2, people: Users, analytics: BarChart3, admin: Settings2, more: Briefcase,
};
const LETTERS: Record<string, string> = { workspace: "W", masters: "M", transactions: "T", sales: "S", procurement: "P", inventory: "I", manufacturing: "U", finance: "F", compliance: "G", people: "H", analytics: "B", admin: "A", more: "O" };
/** The tab a "Soon" tile (no screen yet) is listed under, taken from the heading it had in the old menu bar. */
const SOON_TAB: Record<string, string> = { masters: "masters", transaction: "transactions", reports: "analytics", accountReports: "finance", payroll: "people", utility: "admin", chat: "workspace" };
const ORDER = ["workspace", "masters", "transactions", "sales", "procurement", "inventory", "manufacturing", "finance", "compliance", "people", "analytics", "admin", "more"];

/** Routes get one home. A screen's specific tab wins over shared setup and transaction shortcuts. */
const HOME_TAB_PRIORITY: Record<string, number> = {
  sales: 0, procurement: 1, inventory: 2, manufacturing: 3, finance: 4, compliance: 5, people: 6,
  analytics: 7, admin: 8, more: 9, workspace: 10, masters: 11, transactions: 12,
};
function build(): ModTab[] {
  const tabs = new Map<string, Map<string, ModItem[]>>(ORDER.map((k) => [k, new Map()]));
  const placed = new Set<string>();
  const put = (tab: string, col: string, item: ModItem) => {
    const cols = tabs.get(tab)!;
    if (!cols.has(col)) cols.set(col, []);
    const arr = cols.get(col)!;
    if (!arr.some((x) => x.href === item.href && x.label === item.label)) arr.push(item);
  };
  const orderedRules = [...RULES].sort(([a], [b]) => (HOME_TAB_PRIORITY[a] ?? 99) - (HOME_TAB_PRIORITY[b] ?? 99));
  for (const [tab, col, hrefs] of orderedRules) {
    for (const h of hrefs) {
      const route = base(h);
      const f = found.get(route);
      if (!f || placed.has(route)) continue;
      placed.add(route);
      put(tab, col, { href: h, label: f.label, icon: f.icon, permission: f.permission, key: f.key });
    }
  }
  // Anything with a screen that no rule placed goes to More, so no entry is ever lost.
  for (const [h, f] of found) if (!placed.has(h)) put("more", "other", { href: h, label: f.label, icon: f.icon, permission: f.permission, key: f.key });
  // Tiles with no screen yet stay visible, greyed, under the tab their old heading maps to.
  for (const heading of MENU) for (const g of heading.groups) for (const it of g.items as MenuItem[]) {
    if (it.href) continue;
    put(SOON_TAB[heading.key] ?? "more", "planned", { label: it.label, icon: it.icon, permission: it.permission, soon: true });
  }
  return ORDER.map((key) => ({
    key, letter: LETTERS[key]!, icon: TAB_ICONS[key]!,
    columns: [...tabs.get(key)!.entries()].map(([ck, items]) => ({ key: ck, items })),
  }));
}

export const MODULE_TABS: ModTab[] = build();
/** Every href the module menus reach, for coverage checks. */
export const MODULE_HREFS = new Set(MODULE_TABS.flatMap((t) => t.columns.flatMap((c) => c.items.map((i) => i.href).filter(Boolean) as string[])));
export const ALL_MENU_HREFS = [...found.keys()];

/** The translation key of the label an existing screen carries in the menus (undefined for a screen with none). */
export const labelOf = (href: string): string | undefined => found.get(href)?.label;
