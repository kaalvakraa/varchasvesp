"use client";

import clsx from "clsx";
import {
  ArrowLeftRight, BarChart3, CalendarCheck, IndianRupee, Plane, BookOpen, Boxes, Building2, CalendarRange, ClipboardList, FileCheck2, FileText, HandCoins, PackageCheck, Truck, Undo2, Upload, Wallet, Warehouse, FileClock, Hash, Landmark, LayoutDashboard, ListTree, LogOut, Menu, Package, Receipt, Scale,
  ShoppingCart, TrendingUp, UserCog, Users, X, Factory, Layers, CalendarClock, Send, Store, UtensilsCrossed, ChefHat, ScrollText, Settings2,
  Banknote, Filter, CreditCard, Monitor, TrendingDown, Percent, ReceiptText, Tags, FolderKanban, Timer,
  Sparkles, Contact, PhoneCall, MessageSquareText, Table2, CalendarClock as Scheduled, ShieldAlert,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { BusinessSwitcher } from "./BusinessSwitcher";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeSwitch } from "./ThemeSwitch";

interface NavItem {
  href: string;
  key: string;
  icon: typeof LayoutDashboard;
  phase?: number; // not built yet: shown disabled with "coming in phase N"
  permission?: string;
}

const SECTIONS: { title?: string; items: NavItem[] }[] = [
  { items: [{ href: "/dashboard", key: "dashboard", icon: LayoutDashboard }, { href: "/assistant", key: "assistant", icon: Sparkles }] },
  {
    title: "crm",
    items: [
      { href: "/crm/leads", key: "leads", icon: Contact, permission: "crm.view" },
      { href: "/crm/activities", key: "followUps", icon: PhoneCall, permission: "crm.view" },
    ],
  },
  {
    title: "sales",
    items: [
      { href: "/sales/invoices", key: "salesInvoices", icon: Receipt, permission: "sales.view" },
      { href: "/sales/quotations", key: "quotations", icon: FileText, permission: "sales.view" },
      { href: "/sales/orders", key: "salesOrders", icon: ClipboardList, permission: "sales.view" },
      { href: "/sales/deliveries", key: "deliveryNotes", icon: Truck, permission: "sales.view" },
      { href: "/sales/credit-notes", key: "creditNotes", icon: Undo2, permission: "sales.view" },
    ],
  },
  {
    title: "purchase",
    items: [
      { href: "/purchase/orders", key: "purchaseOrders", icon: ClipboardList, permission: "purchase.view" },
      { href: "/purchase/receipts", key: "goodsReceipts", icon: PackageCheck, permission: "purchase.view" },
      { href: "/purchase/bills", key: "purchaseBills", icon: ShoppingCart, permission: "purchase.view" },
      { href: "/purchase/returns", key: "purchaseReturns", icon: Undo2, permission: "purchase.view" },
    ],
  },
  {
    title: "inventory",
    items: [
      { href: "/inventory/stock", key: "stock", icon: Warehouse, permission: "inventory.view" },
      { href: "/inventory/items", key: "items", icon: Package, permission: "inventory.view" },
      { href: "/inventory/journals", key: "stockJournals", icon: ArrowLeftRight, permission: "inventory.view" },
    ],
  },
  {
    title: "manufacturing",
    items: [
      { href: "/manufacturing/boms", key: "boms", icon: Layers, permission: "inventory.view" },
      { href: "/manufacturing/orders", key: "production", icon: Factory, permission: "inventory.view" },
      { href: "/manufacturing/mrp", key: "mrp", icon: CalendarClock, permission: "inventory.view" },
      { href: "/manufacturing/job-work", key: "jobWork", icon: Send, permission: "inventory.view" },
    ],
  },
  {
    title: "pos",
    items: [
      { href: "/pos/billing", key: "posBilling", icon: Store, permission: "sales.create" },
      { href: "/pos/tables", key: "posTables", icon: UtensilsCrossed, permission: "sales.create" },
      { href: "/pos/kitchen", key: "posKitchen", icon: ChefHat, permission: "sales.view" },
      { href: "/pos/bills", key: "posBills", icon: ScrollText, permission: "sales.view" },
    ],
  },
  {
    title: "banking",
    items: [
      { href: "/banking", key: "bankAccounts", icon: Banknote, permission: "banking.view" },
      { href: "/banking/settlements", key: "settlements", icon: CreditCard, permission: "banking.view" },
      { href: "/banking/rules", key: "bankRules", icon: Filter, permission: "banking.view" },
    ],
  },
  {
    title: "assets",
    items: [
      { href: "/assets", key: "assetRegister", icon: Monitor, permission: "assets.view" },
      { href: "/assets/depreciation", key: "depreciation", icon: TrendingDown, permission: "assets.view" },
      { href: "/assets/income-tax", key: "itDepreciation", icon: Percent, permission: "assets.view" },
    ],
  },
  {
    title: "expenses",
    items: [{ href: "/expenses", key: "expenseClaims", icon: ReceiptText, permission: "expenses.view" }],
  },
  {
    title: "projects",
    items: [
      { href: "/projects", key: "projectList", icon: FolderKanban, permission: "projects.view" },
      { href: "/projects/timesheets", key: "timesheets", icon: Timer, permission: "projects.view" },
    ],
  },
  {
    title: "accounts",
    items: [
      { href: "/accounts/vouchers", key: "vouchers", icon: BookOpen, permission: "accounts.view" },
      { href: "/accounts/chart", key: "chart", icon: ListTree, permission: "accounts.view" },
      { href: "/gst/returns", key: "gstReturns", icon: Landmark, permission: "gst.view" },
    ],
  },
  {
    title: "reports",
    items: [
      { href: "/reports/receivables", key: "receivables", icon: HandCoins, permission: "reports.view" },
      { href: "/reports/payables", key: "payables", icon: Wallet, permission: "reports.view" },
      { href: "/reports/trial-balance", key: "trialBalance", icon: Scale, permission: "reports.view" },
      { href: "/reports/profit-loss", key: "profitLoss", icon: TrendingUp, permission: "reports.view" },
      { href: "/reports/balance-sheet", key: "balanceSheet", icon: BarChart3, permission: "reports.view" },
      { href: "/reports/builder", key: "reportBuilder", icon: Table2 },
      { href: "/reports/saved", key: "savedReports", icon: Scheduled, permission: "reports.view" },
      { href: "/reports/checks", key: "checks", icon: ShieldAlert, permission: "reports.view" },
    ],
  },
  {
    title: "hr",
    items: [
      { href: "/hr/employees", key: "employees", icon: Users, permission: "hr.view" },
      { href: "/hr/attendance", key: "attendance", icon: CalendarCheck, permission: "hr.view" },
      { href: "/hr/leave", key: "leave", icon: Plane, permission: "hr.view" },
      { href: "/hr/payroll", key: "payroll", icon: IndianRupee, permission: "payroll.view" },
      { href: "/hr/statutory", key: "statutory", icon: Landmark, permission: "payroll.view" },
    ],
  },
  {
    title: "settings",
    items: [
      { href: "/settings/company", key: "company", icon: Building2, permission: "company.view" },
      { href: "/settings/team", key: "team", icon: UserCog, permission: "users.view" },
      { href: "/settings/financial-years", key: "financialYears", icon: CalendarRange, permission: "company.view" },
      { href: "/settings/gst", key: "gstSettings", icon: FileCheck2, permission: "gst.view" },
      { href: "/settings/inventory", key: "inventory", icon: Boxes, permission: "inventory.view" },
      { href: "/settings/payroll", key: "payrollSettings", icon: IndianRupee, permission: "payroll.view" },
      { href: "/settings/pos", key: "posSettings", icon: Settings2, permission: "sales.view" },
      { href: "/settings/expenses", key: "expenseCategories", icon: Tags, permission: "expenses.view" },
      { href: "/crm/templates", key: "messageTemplates", icon: MessageSquareText, permission: "crm.view" },
      { href: "/settings/import", key: "import", icon: Upload, permission: "accounts.create" },
      { href: "/settings/number-series", key: "numberSeries", icon: Hash, permission: "settings.view" },
      { href: "/settings/audit-log", key: "auditLog", icon: FileClock, permission: "settings.view" },
    ],
  },
];

const ALL_HREFS = SECTIONS.flatMap((s) => s.items.map((i) => i.href));

export interface ShellProps {
  userName: string;
  tenantId: string | null;
  tenants: { tenantId: string; name: string; role: string }[];
  permissions: string[];
  children: React.ReactNode;
}

export function Shell({ userName, tenantId, tenants, permissions, children }: ShellProps) {
  const t = useTranslations();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const allowed = (i: NavItem) => !i.permission || permissions.includes(i.permission);
  const business = tenants.find((x) => x.tenantId === tenantId)?.name ?? "";

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/login");
    router.refresh();
  }

  const link = (item: NavItem) => {
    const matches = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
    const active = matches(item.href) && !ALL_HREFS.some((h) => h.length > item.href.length && h.startsWith(`${item.href}/`) && matches(h));
    const label = t(`nav.${item.key}`);
    if (item.phase) {
      return (
        <li key={item.href}>
          <span title={t("common.comingSoon", { phase: item.phase })} className="flex cursor-not-allowed items-center gap-3 rounded-lg px-3 py-1.5 text-sm text-muted/60">
            <item.icon className="size-4" aria-hidden />
            <span className="flex-1">{label}</span>
            <span className="rounded bg-surface-2 px-1.5 text-[10px] font-medium">P{item.phase}</span>
          </span>
        </li>
      );
    }
    return (
      <li key={item.href}>
        <Link
          href={item.href}
          onClick={() => setOpen(false)}
          aria-current={active ? "page" : undefined}
          className={clsx("flex items-center gap-3 rounded-lg px-3 py-1.5 text-sm font-medium", active ? "bg-primary-soft text-primary" : "text-text hover:bg-surface-2")}
        >
          <item.icon className="size-4" aria-hidden />
          {label}
        </Link>
      </li>
    );
  };

  const sidebar = (
    <nav className="flex h-full flex-col gap-5 p-4">
      <div className="flex items-center gap-2 px-2">
        <span aria-hidden className="grid size-8 place-items-center rounded-lg bg-accent font-bold text-white">व</span>
        <span className="font-semibold">{t("brand.name")}</span>
      </div>
      <BusinessSwitcher current={tenantId} tenants={tenants} />
      {SECTIONS.map((section, i) => {
        const items = section.items.filter(allowed);
        if (!items.length) return null;
        return (
          <div key={i}>
            {section.title ? <p className="px-3 pb-1 text-xs font-semibold tracking-wide text-muted uppercase">{t(`nav.${section.title}`)}</p> : null}
            <ul className="flex flex-col gap-0.5">{items.map(link)}</ul>
          </div>
        );
      })}
      <div className="mt-auto flex flex-col gap-3 border-t border-border pt-4">
        <div className="flex items-center justify-between">
          <ThemeSwitch />
          <LanguageSwitch signedIn />
        </div>
        <div className="flex items-center gap-2 px-1">
          <Link href="/account" title={t("account.title")} className="flex min-w-0 flex-1 items-center gap-2 rounded-md hover:text-primary">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary-soft text-sm font-semibold text-primary">{userName.charAt(0).toUpperCase()}</span>
            <span className="flex-1 truncate text-sm">{userName}</span>
          </Link>
          <button onClick={logout} title={t("auth.logout")} className="rounded-md p-1.5 text-muted hover:bg-surface-2 hover:text-text">
            <LogOut className="size-4" aria-hidden />
            <span className="sr-only">{t("auth.logout")}</span>
          </button>
        </div>
      </div>
    </nav>
  );

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh overflow-y-auto border-r border-border bg-surface lg:block print:hidden">{sidebar}</aside>

      <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-border bg-surface px-4 py-3 lg:hidden print:hidden">
        <button onClick={() => setOpen(true)} className="rounded-md p-1.5 hover:bg-surface-2" aria-label="Menu">
          <Menu className="size-5" />
        </button>
        <span className="font-semibold">{t("brand.name")}</span>
        <span className="truncate text-sm text-muted">· {business}</span>
      </header>
      {open ? (
        <div className="fixed inset-0 z-30 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw] overflow-y-auto bg-surface">
            <button onClick={() => setOpen(false)} className="absolute top-4 right-3 rounded-md p-1.5 hover:bg-surface-2" aria-label={t("common.close")}>
              <X className="size-5" />
            </button>
            {sidebar}
          </aside>
        </div>
      ) : null}

      <main className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-8 sm:py-8">{children}</main>
    </div>
  );
}
