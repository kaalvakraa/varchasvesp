"use client";

import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { CREATE, SECTIONS } from "@/lib/nav";

export interface Action {
  href: string;
  label: string;
  group: string;
  groupKey: string;
  icon: React.ComponentType<{ className?: string }>;
  /** Function key bound to it everywhere (F4 to F9). */
  shortcut?: string | undefined;
}

/** Launcher groups in the order a shop works, each with its own colour (G-Retail's transaction menu). */
export const GROUPS = ["entries", "pos", "sales", "purchase", "inventory", "manufacturing", "accounts", "banking", "reports", "crm", "hr", "expenses", "assets", "projects", "home", "settings"] as const;

export const TONES: Record<string, string> = {
  entries: "from-indigo-500 to-violet-500",
  pos: "from-rose-500 to-orange-400",
  sales: "from-emerald-500 to-teal-400",
  purchase: "from-sky-500 to-cyan-400",
  inventory: "from-amber-500 to-yellow-400",
  manufacturing: "from-stone-500 to-amber-600",
  accounts: "from-blue-600 to-indigo-400",
  banking: "from-cyan-600 to-sky-400",
  reports: "from-fuchsia-500 to-pink-400",
  crm: "from-green-600 to-lime-400",
  hr: "from-orange-500 to-red-400",
  expenses: "from-teal-600 to-emerald-400",
  assets: "from-slate-500 to-slate-400",
  projects: "from-purple-500 to-fuchsia-400",
  home: "from-indigo-600 to-sky-500",
  settings: "from-zinc-500 to-zinc-400",
};

/** A new user's My Menu: what a textile shop does every day, kept to what their role allows. */
export const DEFAULT_MENU = [
  "/pos/billing", "/sales/invoices/new", "/accounts/vouchers/new?type=receipt", "/purchase/receipts/new", "/purchase/bills/new", "/inventory/labels",
  "/inventory/catalogue", "/inventory/counts", "/inventory/stock", "/reports/receivables", "/reports/sales-register", "/insights",
];

/** Every screen and entry the user may open, grouped for the launcher. */
export function useActions(permissions: string[]): Action[] {
  const t = useTranslations();
  return useMemo(() => {
    const allowed = (p?: string) => !p || permissions.includes(p);
    const out: Action[] = CREATE.filter((c) => allowed(c.permission)).map((c) => ({
      href: c.href, label: c.label(t), group: t("launcher.groups.entries"), groupKey: "entries", icon: c.icon, shortcut: c.key,
    }));
    for (const s of SECTIONS) {
      const key = s.title ?? "home";
      for (const i of s.items) {
        if (!allowed(i.permission) || i.phase || i.href === "/launcher") continue;
        out.push({ href: i.href, label: t(`nav.${i.key}`), group: t(`launcher.groups.${key}`), groupKey: key, icon: i.icon });
      }
    }
    return out.sort((a, b) => GROUPS.indexOf(a.groupKey as never) - GROUPS.indexOf(b.groupKey as never));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [permissions, t]);
}

/** The big square icon of a tile, in its group's colour. */
export function TileIcon({ action, size = "lg" }: { action: Action; size?: "sm" | "lg" }) {
  const box = size === "lg" ? "size-14 rounded-2xl sm:size-16" : "size-9 rounded-xl";
  const glyph = size === "lg" ? "size-7 sm:size-8" : "size-5";
  return (
    <span className={`inline-flex shrink-0 items-center justify-center bg-gradient-to-br text-white shadow-sm ${TONES[action.groupKey] ?? TONES.home} ${box}`}>
      <action.icon className={glyph} aria-hidden />
    </span>
  );
}
