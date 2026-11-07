import {
  Activity, BarChart3, BookOpen, Boxes, Briefcase, Building2, CalendarCheck, CalendarClock, CalendarDays, CalendarRange, ClipboardCheck, Contact, CreditCard, Database, Factory, FileCheck2, FilePlus2, FileText, FolderKanban, Gauge, GitBranch, Gift, Globe, Handshake, Hash, IndianRupee, Landmark, Layers, LayoutGrid, Library, Lock, MessageSquareText, NotebookPen, PackageCheck, Printer, QrCode, ReceiptText, Recycle, RefreshCcw, Ruler, ScanBarcode, Send, Settings2, ShieldAlert, ShieldCheck, ShoppingCart, Smartphone, Sparkles, Store, Tags, TicketPercent, TrendingDown, TrendingUp, Truck, Undo2, Upload, UserCog, Users, Warehouse, Workflow,
} from "lucide-react";
import { MENU, type MenuItem } from "./menu";
import { SECTIONS } from "./nav";

/**
 * The module navigation shared by desktop and mobile. Existing screens come from MENU and SECTIONS; this file
 * assigns them to modules and columns. Roadmap-only entries have no href, so both navigations render them as
 * disabled Soon items instead of implying that a screen already exists.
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

  ["accounting", "books", ["/accounts/vouchers", "/accounts/chart", "/accounts/bill-receipt", "/reports/books", "/reports/trial-balance", "/reports/profit-loss", "/reports/balance-sheet", "/reports/cash-flow-statement", "/reports/tcs"]],
  ["accounting", "banking", ["/banking", "/banking/settlements", "/banking/rules", "/accounts/reconciliation"]],
  ["finance", "planning", ["/accounts/working-capital", "/accounts/scenarios", "/reports/cfo"]],
  ["finance", "period", ["/accounts/close", "/reports/year-end", "/reports/integrity", "/reports/checks"]],
  ["finance", "assetsExpenses", ["/assets", "/assets/depreciation", "/assets/income-tax", "/expenses", "/expenses/travel"]],

  ["gst", "returns", ["/gst/workspace", "/gst/returns", "/gst/compliance", "/gst/exports", "/gst/slab-exceptions", "/settings/gst"]],
  ["compliance", "tax", ["/accounts/tds", "/reports/msme"]],

  ["people", "workforce", ["/hr/employees", "/hr/documents", "/hr/attendance", "/hr/attendance-alerts", "/hr/attendance-devices", "/hr/leave"]],
  ["people", "payroll", ["/hr/payroll", "/hr/statutory", "/hr/stipends", "/hr/loan-requests", "/settings/payroll"]],

  ["analytics", "bi", ["/bi", "/bi/kpis"]],

  ["admin", "access", ["/settings/team", "/settings/approvals", "/settings/sensitive-changes", "/settings/controls", "/settings/process-locks", "/settings/dated-changes"]],
  ["admin", "records", ["/settings/audit-log", "/reports/user-activity", "/settings/devices", "/settings/backup", "/settings/import"]],

  ["crm", "relationships", ["/crm/leads", "/crm/activities", "/crm/communications", "/crm/messages", "/crm/templates"]],
  ["projects", "delivery", ["/projects", "/projects/timesheets"]],
];

/** Pipeline items without a Varchasv screen stay visible as disabled "Soon" entries. The F1/F2 IDs match the owner's feature register. */
const PLANNED: { tab: string; label: string; icon: Icon }[] = [
  { tab: "sales", label: "F1.71 · Fulfilment sourcing: ship-from, click-and-collect, split fulfilment", icon: Truck },
  { tab: "sales", label: "F1.72 · Returns against original invoice lines with eligibility and inspection", icon: Undo2 },
  { tab: "sales", label: "F1.73 · Carrier adapters, rate shopping and tracking events", icon: Truck },
  { tab: "inventory", label: "F1.74 · Put-away rules, bin locations and cross-dock", icon: Warehouse },
  { tab: "sales", label: "F1.75 · Wholesale buyer portal, ratio packs and pre-booking", icon: Store },
  { tab: "procurement", label: "F1.76 · Supplier and job-worker workspace with RFQs and ASN", icon: Handshake },
  { tab: "sales", label: "F1.77 · Marketplace settlement imports with TCS and TDS", icon: IndianRupee },
  { tab: "sales", label: "F1.78 · Shopify and WooCommerce channel connections", icon: Store },
  { tab: "crm", label: "F1.79 · Customer 360 identity, merge, purchases and preferences", icon: Contact },
  { tab: "admin", label: "F1.80 · Franchise and multi-brand controls", icon: Building2 },
  { tab: "admin", label: "F1.81 · Integration framework, scoped API keys and signed webhooks", icon: Settings2 },
  { tab: "admin", label: "F1.82 · Job dashboard, queue alerts and error monitoring", icon: Activity },
  { tab: "admin", label: "F1.83 · SaaS plans, billing and usage limits", icon: CreditCard },
  { tab: "admin", label: "F1.84 · Workflow builder and operations control tower", icon: Workflow },
  { tab: "analytics", label: "F1.85 · Product scorecard for checkout, scan accuracy and sync", icon: Gauge },
  { tab: "inventory", label: "F1.86 · Season calendar and collection lifecycle", icon: CalendarDays },
  { tab: "inventory", label: "F1.87 · Assortment plans and size curves", icon: Ruler },
  { tab: "finance", label: "F1.88 · Open-to-buy planning", icon: IndianRupee },
  { tab: "sales", label: "F1.89 · Promotion and price policy engine", icon: TicketPercent },
  { tab: "inventory", label: "F1.90 · Replenishment and allocation across stores", icon: Boxes },
  { tab: "sales", label: "F1.91 · End-of-season markdown runs and pre-book allocation", icon: TrendingDown },
  { tab: "analytics", label: "F1.92 · Demand forecast by style, colour, size and store", icon: BarChart3 },
  { tab: "analytics", label: "F1.93 · Stockout-adjusted size-curve recommendations", icon: BarChart3 },
  { tab: "analytics", label: "F1.94 · Markdown scenario analysis", icon: TrendingDown },
  { tab: "manufacturing", label: "F1.95 · Production schedule optimisation", icon: Factory },
  { tab: "analytics", label: "F1.96 · Supplier reliability and material-yield risk", icon: TrendingUp },
  { tab: "analytics", label: "F1.97 · Model versions, drift monitoring and governance", icon: ShieldCheck },
  { tab: "manufacturing", label: "F1.98 · Fabric and trims by roll, dye lot, shade and GSM", icon: Layers },
  { tab: "manufacturing", label: "F1.99 · Job-work routes, partial receipts and loss tolerance", icon: Factory },
  { tab: "manufacturing", label: "F1.100 · Tech packs, sample requests and approvals", icon: FileCheck2 },
  { tab: "manufacturing", label: "F1.101 · Cut-to-pack orders, lay records and bundle tickets", icon: PackageCheck },
  { tab: "manufacturing", label: "F1.102 · Production capacity planning", icon: CalendarClock },
  { tab: "manufacturing", label: "F1.103 · In-process and final quality plans", icon: ShieldCheck },
  { tab: "manufacturing", label: "F1.104 · Actual production costing by order, style and size", icon: IndianRupee },
  { tab: "sales", label: "F1.105 · Bale and carton packing with deductions ledger", icon: PackageCheck },
  { tab: "inventory", label: "F1.106 · Material provenance and certificates", icon: ShieldCheck },
  { tab: "inventory", label: "F1.107 · Product and material genealogy reports", icon: GitBranch },
  { tab: "inventory", label: "F1.108 · Circularity and end-of-life records", icon: Recycle },
  { tab: "sales", label: "F1.109 · Product QR pages and export evidence packs", icon: QrCode },
  { tab: "inventory", label: "F2.110 · Bins and location-based stock counts", icon: Warehouse },
  { tab: "inventory", label: "F2.111 · Stock-ageing graph with period drill-down", icon: BarChart3 },
  { tab: "inventory", label: "F2.112 · Optional serial or unique-piece identity tracking", icon: ScanBarcode },
  { tab: "inventory", label: "F2.113 · Scan audit with counter slips, tokens and variance reports", icon: ClipboardCheck },
  { tab: "inventory", label: "F2.114 · Cycle counts by value, velocity or class", icon: ScanBarcode },
  { tab: "sales", label: "F2.115 · Sales order repair and recovery workflow", icon: RefreshCcw },
  { tab: "sales", label: "F2.116 · Salesperson and branch reports with cross-branch invoicing", icon: BarChart3 },
  { tab: "sales", label: "F2.118 · Promotion edge cases: discounted lines, tax-inclusive prices and commission basis", icon: TicketPercent },
  { tab: "sales", label: "F2.119 · Loyalty earn/redeem rules shared with the offline app", icon: Gift },
  { tab: "sales", label: "F2.120 · Helper commission and attendance rules", icon: Users },
  { tab: "sales", label: "F2.121 · Approval memos, advances, tokens and mixed sale-return bills", icon: ClipboardCheck },
  { tab: "sales", label: "F2.122 · Sample issue/receipt and remaining delivery-order hand-offs", icon: ClipboardCheck },
  { tab: "sales", label: "F2.123 · PDF and WhatsApp delivery with full attribute filters", icon: Send },
  { tab: "procurement", label: "F2.124 · Purchase-line attribute sets and print-label profiles", icon: Tags },
  { tab: "finance", label: "F2.125 · Consignment stores tied to the ledger", icon: Briefcase },
  { tab: "finance", label: "F2.126 · Re-post stock and ledger entries from source documents", icon: RefreshCcw },
  { tab: "accounting", label: "F2.127 · Complete standard chart with interest and tax account lines", icon: BookOpen },
  { tab: "compliance", label: "F2.129 · Section 393 numbering from the official table", icon: Hash },
  { tab: "accounting", label: "F2.130 · Branch expenses allocated to cost centres", icon: IndianRupee },
  { tab: "accounting", label: "F2.131 · Per-sale freight, channel fees, wastage and loyalty costs", icon: ReceiptText },
  { tab: "manufacturing", label: "F2.132 · Factory month view and machine-capacity planning", icon: CalendarRange },
  { tab: "accounting", label: "F2.133 · Export incentive postings and foreign-currency invoices", icon: Globe },
  { tab: "admin", label: "F2.134 · Document approval thresholds and field-level masking", icon: ShieldCheck },
  { tab: "accounting", label: "F2.135 · Entity close owners and report snapshots", icon: CalendarCheck },
  { tab: "accounting", label: "F2.137 · Bank-specific statement formats, loans and capex forecast", icon: Landmark },
  { tab: "admin", label: "F2.138 · Branch and warehouse permission scope", icon: Lock },
  { tab: "admin", label: "F2.139 · Restore a backup into a separate test business", icon: Database },
  { tab: "workspace", label: "F2.140 · Protected offline edits and conflict resolution", icon: Smartphone },
  { tab: "admin", label: "F2.141 · Widget/mobile rights and account-group access", icon: UserCog },
  { tab: "admin", label: "F2.142 · Unified event outbox and provider webhooks", icon: Send },
];

/** Additional accounting, GST, retail and AI work explicitly parked in the supplied open-work register. */
const OPEN_WORK: { tab: string; label: string; icon: Icon }[] = [
  { tab: "gst", label: "GST · Side-by-side books, portal and accountant return comparison", icon: FileCheck2 },
  { tab: "gst", label: "GST · ITC decisions linked to GSTR-2B rows and IMS", icon: FileCheck2 },
  { tab: "gst", label: "GST · GSTR-3B section 3.1.1 and composition/UIN splits", icon: FileCheck2 },
  { tab: "gst", label: "GST · Table 6.1 liability, credit and cash ledger detail", icon: FileCheck2 },
  { tab: "gst", label: "GST · Recomputed interest, GSTR-1A amendments and GSTR-9/9C", icon: FileCheck2 },
  { tab: "accounting", label: "F2.136 · Shared bank, GST, gateway and party reconciliation workbench with evidence", icon: RefreshCcw },
  { tab: "accounting", label: "Accounting · Verified BRS exceptions, reviewed vouchers and close evidence", icon: Landmark },
  { tab: "accounting", label: "Accounting · Import conversion studio and document inbox", icon: Upload },
  { tab: "accounting", label: "Accounting · Close cockpit and accountant workpaper export", icon: ClipboardCheck },
  { tab: "accounting", label: "Accounting · Journal templates, recurring entries and accruals", icon: NotebookPen },
  { tab: "accounting", label: "Accounting · Supplier statement reconciliation and anomaly checks", icon: ShieldAlert },
  { tab: "accounting", label: "Accounting · Proposed bank-charge and interest vouchers for review", icon: Landmark },
  { tab: "accounting", label: "Accounting · BRS PDF/Excel close packs and aged-item analytics", icon: FileCheck2 },
  { tab: "accounting", label: "Accounting · CA workpaper and supporting-evidence export", icon: FileCheck2 },
  { tab: "crm", label: "WhatsApp · Provider-neutral consent, templates and event outbox", icon: MessageSquareText },
  { tab: "crm", label: "AI · Order intake from text, voice and handwritten lists", icon: Sparkles },
  { tab: "crm", label: "AI · Availability replies with ETA and substitutes", icon: Sparkles },
  { tab: "crm", label: "WhatsApp · Dispatch proof, discrepancies and collections", icon: Send },
  { tab: "crm", label: "WhatsApp · Due-date reminders and read-only balance questions", icon: MessageSquareText },
  { tab: "crm", label: "WhatsApp · Supplier POs, confirmations and shortage messages", icon: Handshake },
  { tab: "crm", label: "AI · Owner digest, approvals and plain-language margin explanations", icon: Sparkles },
  { tab: "crm", label: "AI · Mulltiply connector, pending API confirmation", icon: Sparkles },
  { tab: "projects", label: "Operations · Role-based work queues and owner assignment", icon: ClipboardCheck },
  { tab: "accounting", label: "F2.145 · Vertical statements, prior-year ledger views and pending transaction drill-down", icon: BookOpen },
  { tab: "finance", label: "F2.143 · Travel claims linked to expense claims", icon: ReceiptText },
  { tab: "admin", label: "Print setup · Regular and thermal templates, field visibility, paper and preview", icon: Printer },
  { tab: "admin", label: "Formats · Saved branded print preferences for invoices, challans, receipts and credit notes", icon: FileText },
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
  accounting: Landmark, gst: FileCheck2, finance: Briefcase, compliance: ShieldAlert, people: Users, crm: Contact, projects: FolderKanban, analytics: BarChart3, admin: Settings2, reports: BarChart3, utilities: Settings2,
};
export const MODULE_TITLES: Record<string, string> = {
  workspace: "Home", masters: "Masters", transactions: "Transactions", sales: "Sales", procurement: "Purchase",
  inventory: "Inventory", manufacturing: "Manufacturing", accounting: "Accounting", gst: "GST", finance: "Financial planning",
  compliance: "Tax and compliance", people: "People", crm: "CRM", projects: "Projects", analytics: "Analytics",
  admin: "Administration", reports: "Reports", utilities: "Utilities",
};
export const moduleTitle = (key: string) => MODULE_TITLES[key] ?? key;
const LETTERS: Record<string, string> = { workspace: "H", masters: "M", transactions: "T", sales: "S", procurement: "P", inventory: "I", manufacturing: "U", accounting: "A", gst: "G", finance: "F", compliance: "L", people: "H", crm: "C", projects: "J", analytics: "B", admin: "D", reports: "R", utilities: "U" };
/** The tab a "Soon" tile (no screen yet) is listed under, taken from the heading it had in the old menu bar. */
const SOON_TAB: Record<string, string> = { masters: "masters", transaction: "transactions", reports: "reports", accountReports: "reports", payroll: "people", utility: "utilities", chat: "workspace" };
const ORDER = ["workspace", "masters", "inventory", "procurement", "sales", "transactions", "accounting", "gst", "crm", "finance", "compliance", "people", "analytics", "admin", "reports", "utilities", "manufacturing", "projects"];

/** Routes get one home. A screen's specific tab wins over shared setup and transaction shortcuts. */
const HOME_TAB_PRIORITY: Record<string, number> = {
  sales: 0, procurement: 1, inventory: 2, manufacturing: 3, accounting: 4, gst: 5, finance: 6, compliance: 7, people: 8,
  crm: 9, projects: 10, analytics: 11, admin: 12, reports: 13, utilities: 14, workspace: 15, masters: 16, transactions: 17,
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
      const destination = route.startsWith("/reports") ? "reports"
        : ["/settings/backup", "/settings/import", "/settings/devices", "/settings/number-series"].includes(route) ? "utilities" : tab;
      put(destination, col, { href: h, label: f.label, icon: f.icon, permission: f.permission, key: f.key });
    }
  }
  // Anything with a screen that no rule placed goes to its report or utility home, so no entry is lost.
  for (const [h, f] of found) if (!placed.has(h)) put(h.startsWith("/reports") ? "reports" : "utilities", "other", { href: h, label: f.label, icon: f.icon, permission: f.permission, key: f.key });
  // Tiles with no screen yet stay visible, greyed, under the tab their old heading maps to.
  for (const heading of MENU) for (const g of heading.groups) for (const it of g.items as MenuItem[]) {
    if (it.href) continue;
    put(SOON_TAB[heading.key] ?? "more", "planned", { label: it.label, icon: it.icon, permission: it.permission, soon: true });
  }
  for (const item of [...PLANNED, ...OPEN_WORK]) put(item.tab, "planned", { label: `en:${item.label}`, icon: item.icon, soon: true });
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
