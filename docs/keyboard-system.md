# Keyboard system

How the keyboard layer of the web app works, and how to add a key. The keys themselves are listed in [SHORTCUTS.md](SHORTCUTS.md), which is generated. The first audit is in [keyboard-audit-2026-11-16.md](keyboard-audit-2026-11-16.md) and the browser and operating system checks are in [keyboard-conflict-matrix.md](keyboard-conflict-matrix.md).

## Parts

| File | What it does |
| --- | --- |
| `apps/web/lib/shortcuts/keys.ts` | Turns a key press into a canonical combo (`Ctrl+Alt+KeyL`), reserved keys, which keys type a character, IME and AltGr guards, how a key reads on a button (`Ctrl+Alt+L`, or `⌘⌥L` on a Mac). Pure functions. |
| `apps/web/lib/shortcuts/catalog.ts` | Every binding: id, keys (first is the default, the rest are alternates), scope, group, label, rules. The only place a key is written. |
| `apps/web/lib/shortcuts/registry.ts` | `ShortcutStore`: what is listening, scope resolution, trapping, fall through, and `dispatch`. `validateDefs` and `conflictsFor` check duplicates and reserved keys. Pure and tested. |
| `apps/web/lib/shortcuts/overrides.ts` | A user's remapped keys, kept in `localStorage` (`varchasv.shortcuts.v1`). Unreadable, reserved, unknown and colliding remaps are dropped on load. |
| `apps/web/components/shortcuts/ShortcutProvider.tsx` | The one capture-phase `keydown` listener, and the hooks screens use: `useShortcut`, `useShortcutSet`, `useTrap`, `useOverlay`, `Kbd`, `KbdFor`, `useAriaKeys`. |
| `apps/web/components/shortcuts/useDocumentFormShortcuts.ts` | The shared set of keys for every entry form (save, save and new, add row, remove row with undo, next and previous field, cancel with the discard guard). |
| `apps/web/components/shortcuts/ListKeys.tsx` | Row keys, drill down, back, filter, new, print, export for every list and report. |
| `apps/web/components/shortcuts/DocumentPageKeys.tsx` | Alt+X and Alt+2 on a posted document's page. |
| `apps/web/components/shortcuts/ShortcutHelp.tsx`, `ShortcutSettings.tsx` | The help list (`?` or Ctrl+/) and the remap screen (`/settings/shortcuts`). |
| `apps/web/lib/shortcuts/doc.ts`, `apps/web/scripts/generate-shortcuts-doc.ts` | Write `docs/SHORTCUTS.md` from the catalogue: `npm run shortcuts:doc -w @varchasv/web`. A test fails when the file is out of date. |

## Matching

Letters, digits and punctuation are matched by the physical key (`e.code`): on a Mac, Option changes `e.key`, so `Alt+G` would never match by character, and on other layouts the same position types different letters. Named keys (Enter, Esc, F1 to F12, arrows, PageUp) are matched by name. Cmd counts as Ctrl on a Mac only.

## Scopes

`global < module < screen < modal`. The innermost wins; inside one scope the listener registered last wins; a listener may return `false` to hand the key to the next one (that is how Esc closes one layer at a time). A `modal` listener with `useTrap` also blocks everything behind it except keys marked `trapExempt`. Pickers close on Esc at modal level but do not trap, so Ctrl+S still saves while a picker is open.

## Adding a key

1. Add an entry to `BINDINGS` in `catalog.ts` (use `k("Alt+N")` for the combo).
2. In the screen, call `useShortcut("your.id", handler)` (or `useShortcutSet`). Return `false` when the key does not apply, so the browser keeps it.
3. Show the key on its button with `<Kbd id="your.id" />`.
4. `npm run shortcuts:doc -w @varchasv/web`, then `npx vitest run` in `apps/web`.

Do not call `addEventListener("keydown")` in a screen. A test fails if you do.

## Not built, and why

* **Alt+Delete (delete a saved voucher).** The API has no delete for posted documents and no draft state; posted documents are cancelled with a reason (Alt+X). Deleting them would break the books.
* **Space in multi-select pickers.** The app has no multi-select picker.
* **Server-side storage of remapped keys.** There is no per-user settings store. `GET/PUT /settings/preferences` is company wide and needs the `settings.edit` right.
* **Alt+C and Alt+A as inline dialogs.** They open the master screen in a new tab (so the draft stays) and the form asks the server for fresh picker options when the tab regains focus. Alt+A opens the master list, not the one record.
* **Ctrl+F8 and Ctrl+F9 open the credit note and purchase return lists.** A credit note or return is raised from the document it corrects; there is no stand-alone form.
* **Print with Ctrl+P on documents other than the sales invoice.** Only the invoice has a print page that the save flow opens.
* **Out of period dates.** A date typed without a year lands in the financial year of today, but no screen rejects an explicit date outside the year: the API decides, and a back date is legitimate for someone with the right.
* **Alt+M email.** Bound, but no report offers an email action yet.
* **Menu hints for keys not in the catalogue.** A tile's function key follows a remap only when it is one of the global keys.
