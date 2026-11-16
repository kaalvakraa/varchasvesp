"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState, useSyncExternalStore } from "react";
import { BINDINGS } from "@/lib/shortcuts/catalog";
import { formatCombo, isReserved } from "@/lib/shortcuts/keys";
import { saveOverrides } from "@/lib/shortcuts/overrides";
import { conflictsFor, effectiveKeys, type BindingDef } from "@/lib/shortcuts/registry";
import { Alert, Button, Card } from "../ui";
import { shortcutStore, usePlatform } from "./ShortcutProvider";

/**
 * Remap screen. Every key that is not fixed can be changed: press Change, then the new key. A key is refused when the browser owns it
 * or when another binding in the same area (or one that is always on) already has it, and the message names that binding. Keys are
 * kept in this browser (there is no per-user store on the server). Reset puts one back, Reset all puts every key back.
 */
export function ShortcutSettings() {
  const t = useTranslations("shortcuts.settings");
  const platform = usePlatform();
  useSyncExternalStore(shortcutStore.subscribe, shortcutStore.getVersion, shortcutStore.getVersion);
  const [listening, setListening] = useState<string | null>(null);
  const [message, setMessage] = useState<{ tone: "error" | "ok"; text: string } | null>(null);
  const overrides = shortcutStore.overrides;

  const apply = (next: Record<string, string[]>) => { shortcutStore.setOverrides(next); saveOverrides(next); };

  // While listening, the registry hands every key press to this function first, so the key being chosen does not also run its action.
  useEffect(() => {
    if (!listening) return;
    shortcutStore.setCapture((combo) => {
      if (!combo) return true; // a bare Shift or Ctrl press: keep waiting
      if (combo === "Escape") { setListening(null); setMessage(null); return true; }
      if (isReserved(combo)) { setMessage({ tone: "error", text: t("reserved", { key: formatCombo(combo, platform) }) }); return true; }
      const clash = conflictsFor(BINDINGS, listening, combo, overrides)[0];
      if (clash) { setMessage({ tone: "error", text: t("conflict", { key: formatCombo(combo, platform), label: clash.label }) }); return true; }
      apply({ ...overrides, [listening]: [combo] });
      setListening(null);
      setMessage({ tone: "ok", text: t("saved") });
      return true;
    });
    return () => shortcutStore.setCapture(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listening, overrides, platform]);

  const groups = [...new Set(BINDINGS.filter((b) => !b.widget).map((b) => b.group))];
  const row = (d: BindingDef) => {
    const changed = !!overrides[d.id];
    const keys = effectiveKeys(d, overrides);
    return (
      <tr key={d.id} className="border-b border-border last:border-0 align-top">
        <td className="py-2.5 pr-3"><span className="block">{d.label}</span>{d.note ? <span className="block text-[13px] leading-[18px] text-muted">{d.note}</span> : null}</td>
        <td className="py-2.5 pr-3 whitespace-nowrap">
          {listening === d.id ? <span className="text-primary">{t("press")}</span> : keys.map((c) => <kbd key={c} className="mr-1">{formatCombo(c, platform)}</kbd>)}
          {changed ? <span className="mt-1 block text-[13px] leading-[18px] text-muted">{t("default", { keys: d.keys.map((c) => formatCombo(c, platform)).join(" / ") })}</span> : null}
        </td>
        <td className="py-2.5 text-right whitespace-nowrap">
          {d.fixed ? <span className="text-[13px] text-muted">{t("fixed")}</span> : (
            <>
              <Button type="button" size="sm" variant="outline" onClick={() => { setMessage(null); setListening(listening === d.id ? null : d.id); }}>{t("change")}</Button>
              {changed ? <Button type="button" size="sm" variant="ghost" className="ml-1" onClick={() => { const next = { ...overrides }; delete next[d.id]; apply(next); setMessage(null); }}>{t("resetOne")}</Button> : null}
            </>
          )}
        </td>
      </tr>
    );
  };
  return (
    <div className="flex flex-col gap-4">
      {message ? (message.tone === "error" ? <Alert>{message.text}</Alert> : <p role="status" className="text-sm text-success">{message.text}</p>) : null}
      {groups.map((g) => (
        <Card key={g}>
          <h2 className="mb-2 text-sm font-semibold">{g}</h2>
          <div className="overflow-x-auto" data-no-list-keys>
            <table className="w-full min-w-[520px] text-sm" data-no-stack>
              <tbody>{BINDINGS.filter((b) => !b.widget && b.group === g).map(row)}</tbody>
            </table>
          </div>
        </Card>
      ))}
      <div><Button type="button" variant="outline" onClick={() => { apply({}); setMessage(null); setListening(null); }} disabled={!Object.keys(overrides).length}>{t("resetAll")}</Button></div>
    </div>
  );
}
