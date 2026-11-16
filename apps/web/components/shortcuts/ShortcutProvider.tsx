"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useSyncExternalStore, type ReactNode } from "react";
import { BINDINGS } from "@/lib/shortcuts/catalog";
import { detectPlatform, formatCombo, type Platform } from "@/lib/shortcuts/keys";
import { effectiveKeys, ShortcutStore, type ShortcutHandler } from "@/lib/shortcuts/registry";
import { loadOverrides } from "@/lib/shortcuts/overrides";

/** The one store for the browser tab. Screens attach handlers to catalogue ids; nothing else listens for keys. */
export const shortcutStore = new ShortcutStore(BINDINGS);

const PlatformCtx = createContext<Platform>("other");

/**
 * Installs the single key listener (capture phase, so it sees a key before any control does) and loads the user's remapped keys.
 * It stops and prevents an event only when a listener actually ran and did not decline it.
 */
export function ShortcutProvider({ children }: { children: ReactNode }) {
  const platform = useMemo(() => detectPlatform(), []);
  useEffect(() => {
    shortcutStore.setOverrides(loadOverrides(BINDINGS));
    const mac = platform === "mac";
    const onKey = (e: KeyboardEvent) => { shortcutStore.dispatch(e, mac); };
    window.addEventListener("keydown", onKey, true);
    const onStorage = (e: StorageEvent) => { if (e.key === null || e.key.startsWith("varchasv.shortcuts")) shortcutStore.setOverrides(loadOverrides(BINDINGS)); };
    window.addEventListener("storage", onStorage);
    return () => { window.removeEventListener("keydown", onKey, true); window.removeEventListener("storage", onStorage); };
  }, [platform]);
  return <PlatformCtx.Provider value={platform}>{children}</PlatformCtx.Provider>;
}

export function usePlatform(): Platform {
  return useContext(PlatformCtx);
}

/** Attaches a handler to a catalogue id while the component is mounted (and `enabled`). Return false from it to let a wider scope have the key. */
export function useShortcut(id: string, handler: ShortcutHandler, enabled = true, priority = 0) {
  const ref = useRef(handler);
  ref.current = handler;
  useEffect(() => {
    if (!enabled) return;
    return shortcutStore.register(id, (e) => ref.current(e), { priority });
  }, [id, enabled, priority]);
}

export interface ShortcutEntry { id: string; handler: ShortcutHandler; enabled?: boolean; priority?: number }

/** The same for a fixed list of ids at once (the six voucher keys, the document form keys). */
export function useShortcutSet(entries: ShortcutEntry[]) {
  const ref = useRef(entries);
  ref.current = entries;
  const sig = entries.map((x) => `${x.id}:${x.enabled === false ? 0 : 1}:${x.priority ?? 0}`).join("|");
  useEffect(() => {
    const offs = ref.current.map((x, i) => (x.enabled === false ? null : shortcutStore.register(x.id, (e) => ref.current[i]?.handler(e), { priority: x.priority ?? 0 })));
    return () => { for (const off of offs) off?.(); };
  }, [sig]);
}

/** While `active`, only modal listeners and keys marked trapExempt (Esc, lock, the Go To toggle) fire, so nothing happens behind an open dialog. */
export function useTrap(active = true) {
  useEffect(() => {
    if (!active) return;
    return shortcutStore.trap();
  }, [active]);
}

/** An open layer: Esc closes it (return false from `onClose` to decline), and it traps keys when `trap` is set. */
export function useOverlay(open: boolean, onClose: () => void | boolean, trap = false) {
  useShortcut("overlay.close", () => onClose(), open);
  useTrap(open && trap);
}

/** The keys now bound to an id, formatted for this computer ("F8", "Ctrl+Alt+L", or "⌘⌥L" on a Mac). */
export function useShortcutKeys(id: string): string[] {
  const platform = usePlatform();
  useSyncExternalStore(shortcutStore.subscribe, shortcutStore.getVersion, shortcutStore.getVersion);
  const def = shortcutStore.def(id);
  if (!def) return [];
  return effectiveKeys(def, shortcutStore.overrides).map((c) => formatCombo(c, platform));
}

/** A key hint for buttons and menu items. It reads the catalogue, so a remapped key shows its new name. */
export function Kbd({ id, className }: { id: string; className?: string }) {
  const keys = useShortcutKeys(id);
  if (!keys.length) return null;
  return <kbd className={className ?? "rounded border border-border px-1 text-xs"}>{keys[0]}</kbd>;
}
