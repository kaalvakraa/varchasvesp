"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LIST_EXCLUDE, LIST_ROW, nextIndex, type ListMove } from "@/lib/shortcuts/list-nav";
import { useShortcut, useShortcutSet } from "./ShortcutProvider";

const ACTIVE = ["bg-primary-soft", "outline", "outline-2", "-outline-offset-2", "outline-primary"];
const INTERACTIVE = "a, button, input, select, textarea, summary, [role=button], [role=menuitem], [role=option], [role=combobox], [contenteditable=true]";
const BLOCKED = "[role=dialog], [role=menu], [role=listbox], nav, [data-no-list-keys]";
const posKey = (path: string, query: string) => `varchasv.listpos:${path}?${query}`;

/** The page's list: the first table in the main area (not in a form or dialog) that has rows. */
function findList(): HTMLTableElement | null {
  const main = document.querySelector("main") ?? document.body;
  for (const t of main.querySelectorAll<HTMLTableElement>("table")) {
    if (t.closest(LIST_EXCLUDE)) continue;
    if (t.querySelector(LIST_ROW)) return t;
  }
  return null;
}
const rowsOf = (t: HTMLTableElement) => [...t.querySelectorAll<HTMLTableRowElement>(LIST_ROW)].filter((r) => r.getClientRects().length > 0);

/** Arrow keys move through the rows only when the cursor is on the page itself or on the list, not in a box, menu or dialog. */
function listHasKeys(table: HTMLTableElement | null): table is HTMLTableElement {
  if (!table) return false;
  const a = document.activeElement as HTMLElement | null;
  if (!a || a === document.body || a === document.documentElement) return true;
  if (a.closest(BLOCKED)) return false;
  return table.contains(a) && !a.matches(INTERACTIVE);
}

const visibleAll = (sel: string) => [...document.querySelectorAll<HTMLElement>(sel)].find((el) => el.getClientRects().length > 0 && !(el as HTMLButtonElement).disabled);

/** Starts a new record on this page: a button (or an add row's first box) marked data-new-record, else the first link to a /new screen. */
function clickNew(): false | undefined {
  const el = visibleAll("[data-new-record]") ?? visibleAll('main a[href$="/new"], main a[href*="/new?"], main a[href*="/new/"]');
  if (!el) return false;
  // An inline add row marks its first box: put the cursor there (a click on a text box does not focus it).
  if (el.matches("input, select, textarea")) el.focus();
  else el.click();
  return undefined;
}

/**
 * Keyboard use of any list or report: Up, Down, PageUp, PageDown, Home and End move a highlighted row (kept in view); Enter opens the
 * row's link, which is how a ledger drills into its vouchers and a voucher into its page; Esc goes back one level and the list you
 * come back to has the same row highlighted; / jumps to the filter and Esc clears it and then hands the cursor back to the list;
 * Alt+N starts a new record, Ctrl+P prints, Alt+E exports. A page opts out of any of this by marking a region data-no-list-keys.
 */
export function ListKeys() {
  const router = useRouter();
  const path = usePathname();
  const params = useSearchParams();
  const query = params.toString();
  const active = useRef<HTMLTableRowElement | null>(null);
  const [filterFocused, setFilterFocused] = useState(false);

  const mark = (row: HTMLTableRowElement | null) => {
    active.current?.classList.remove(...ACTIVE);
    active.current?.removeAttribute("data-active");
    active.current = row;
    if (!row) return;
    row.classList.add(...ACTIVE);
    row.setAttribute("data-active", "true");
    row.scrollIntoView({ block: "nearest" });
  };
  const remember = () => {
    const t = findList();
    const i = active.current && t ? rowsOf(t).indexOf(active.current) : -1;
    try { sessionStorage.setItem(posKey(path, query), JSON.stringify({ i, y: window.scrollY })); } catch { /* storage blocked: the list simply opens at the top */ }
  };

  // Coming back to a list (Esc from a drill-down, or the Back button) restores the row and the scroll position.
  useEffect(() => {
    active.current = null;
    let tries = 0;
    const restore = () => {
      let saved: { i: number; y: number } | null = null;
      try { saved = JSON.parse(sessionStorage.getItem(posKey(path, query)) ?? "null"); } catch { saved = null; }
      if (!saved || saved.i < 0) return;
      const t = findList();
      const rows = t ? rowsOf(t) : [];
      if (rows.length > saved.i) { mark(rows[saved.i]!); window.scrollTo({ top: saved.y }); }
      else if (tries++ < 10) setTimeout(restore, 150);
    };
    const id = setTimeout(restore, 120);
    // ?new=1 (a master opened from a picker with Alt+C) goes straight to a new record.
    const n = params.get("new") === "1" ? setTimeout(() => clickNew(), 400) : undefined;
    return () => { clearTimeout(id); if (n) clearTimeout(n); active.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, query]);

  // The filter box: / goes to it, Esc clears it and then hands the cursor back to the list. Focus changes are tracked without listening for keys.
  useEffect(() => {
    const on = () => { const a = document.activeElement; setFilterFocused(!!a && a.matches("main input[type=search]")); };
    document.addEventListener("focusin", on);
    document.addEventListener("focusout", on);
    return () => { document.removeEventListener("focusin", on); document.removeEventListener("focusout", on); };
  }, []);
  useShortcut("overlay.close", () => {
    const f = document.activeElement as HTMLInputElement | null;
    if (!f) return false;
    if (f.value) {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(f, "");
      f.dispatchEvent(new Event("input", { bubbles: true }));
    } else f.blur();
  }, filterFocused);

  const move = (m: ListMove) => () => {
    const t = findList();
    if (!listHasKeys(t)) return false;
    const rows = rowsOf(t);
    const h = rows[0]?.getBoundingClientRect().height || 36;
    const page = Math.max(1, Math.floor(window.innerHeight / h) - 3);
    const i = nextIndex(active.current ? rows.indexOf(active.current) : -1, rows.length, m, page);
    if (i < 0) return false;
    mark(rows[i]!);
  };
  const open = () => {
    const t = findList();
    if (!listHasKeys(t) || !active.current) return false;
    const a = document.activeElement as HTMLElement | null;
    if (a && a !== document.body && a.matches(INTERACTIVE)) return false;
    const link = active.current.querySelector<HTMLAnchorElement>("a[href]");
    if (!link) return false;
    remember();
    link.click();
  };

  useShortcutSet([
    { id: "list.down", handler: move("down") },
    { id: "list.up", handler: move("up") },
    { id: "list.pageDown", handler: move("pageDown") },
    { id: "list.pageUp", handler: move("pageUp") },
    { id: "list.home", handler: move("home") },
    { id: "list.end", handler: move("end") },
    { id: "list.open", handler: open },
    // Esc backs out of a drill-down. Entry forms (priority 0) and open layers win first.
    { id: "list.back", priority: -1, handler: () => { if (!findList() || window.history.length <= 1) return false; remember(); router.back(); } },
    { id: "list.filter", handler: () => { const f = document.querySelector<HTMLInputElement>("main input[type=search]"); if (!f) return false; f.focus(); f.select(); } },
    { id: "list.new", handler: () => clickNew() },
    { id: "list.print", priority: -1, handler: () => { if (!findList()) return false; window.print(); } },
    { id: "list.export", handler: () => { const b = visibleAll('[data-list-action="export"]'); if (!b) return false; b.click(); } },
    { id: "list.email", handler: () => { const b = visibleAll('[data-list-action="email"]'); if (!b) return false; b.click(); } },
  ]);
  return null;
}
