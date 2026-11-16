import { formatCombo, RESERVED } from "./keys";
import { SCOPE_RANK, type BindingDef } from "./registry";

const SCOPE_LABEL: Record<string, string> = { global: "Everywhere", module: "In a section", screen: "On a screen", modal: "In a panel or picker" };

/** Where a binding lives, in words: its scope level and the area it belongs to. */
const where = (d: BindingDef) => (d.scope === "global" ? SCOPE_LABEL.global : `${SCOPE_LABEL[d.scope]} (${d.scopeName})`);

const cell = (v: string) => v.replaceAll("|", "\\|").replaceAll("\n", " ");

/**
 * SHORTCUTS.md, written from the catalogue. Nothing in the file is typed by hand: change a binding in
 * lib/shortcuts/catalog.ts and run `npm run shortcuts:doc -w @varchasv/web`. A test fails when the file is out of date.
 */
export function renderShortcutsMarkdown(defs: BindingDef[]): string {
  const lines: string[] = [];
  lines.push("# Keyboard shortcuts", "");
  lines.push("This file is generated from `apps/web/lib/shortcuts/catalog.ts`. Do not edit it by hand; run `npm run shortcuts:doc -w @varchasv/web`.", "");
  lines.push("## How keys are matched", "");
  lines.push("* Letters, digits and punctuation are matched by the physical key (`e.code`), so Alt and Ctrl+Alt combinations work on a Mac, where Option changes the character, and on other keyboard layouts. Named keys (Enter, Esc, F1 to F12, arrows, PageUp) are matched by name.");
  lines.push("* Function keys, Ctrl combinations and Alt combinations work from inside a text box. A key that types a character (`/`, `?`) and the Ctrl combinations text boxes use for editing (Ctrl+Z, Ctrl+A and so on) work only when you are not typing.");
  lines.push("* On a Mac, Cmd counts as Ctrl.");
  lines.push("* Input method composition and AltGr typing are ignored. A held key does not repeat an action (arrow keys in lists do).");
  lines.push("* The innermost scope wins when two bindings share a key: a panel or picker, then a screen, then a section, then everywhere. While a dialog that traps keys is open, only keys marked trap exempt (Esc, lock, Go To, help) work behind it.", "");
  lines.push("## Keys the browser keeps", "");
  lines.push("These cannot be bound: " + [...RESERVED].sort().map((c) => `\`${formatCombo(c)}\``).join(", ") + ".", "");
  const groups = [...new Set(defs.map((d) => d.group))];
  for (const g of groups) {
    lines.push(`## ${g}`, "");
    lines.push("| Action | Keys | Where | In a text box | Notes |", "| --- | --- | --- | --- | --- |");
    for (const d of defs.filter((x) => x.group === g).sort((a, b) => SCOPE_RANK[a.scope] - SCOPE_RANK[b.scope])) {
      const keys = d.keys.map((c) => `\`${formatCombo(c)}\``).join(" or ");
      const inBox = d.widget ? "Inside the control" : d.allowInInput === undefined ? "Not for single character keys" : d.allowInInput ? "Yes" : "No";
      const notes = [d.description, d.note, d.permission ? `Needs the ${d.permission} right.` : "", d.destructive ? "Asks for confirmation or a reason." : "", d.fixed ? "Cannot be remapped." : ""].filter(Boolean).join(" ");
      lines.push(`| ${cell(d.label)} | ${keys} | ${cell(where(d))} | ${inBox} | ${cell(notes)} |`);
    }
    lines.push("");
  }
  return lines.join("\n");
}
