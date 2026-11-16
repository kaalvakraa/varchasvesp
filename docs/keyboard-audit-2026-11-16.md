# Keyboard audit, 16 November 2026 (Phase 0, read only)

Scope: `apps/web`. Method: read every file that registers a key listener or an `onKeyDown`, then compared the result with the inventory in the brief (section 1). Nothing was changed in this phase. Facts below come from reading the code, not from running every screen.

## 1. Every place a key is handled

Window or document listeners (these are the "scattered handlers" the registry replaces):

| File | Keys | Notes |
| --- | --- | --- |
| `components/Shell.tsx:97` | F2 | Opens Go To. Skipped when focus is in an input or the event is already handled. |
| `components/Shell.tsx:88` | Esc | Closes the "New" menu while it is open. |
| `components/Shell.tsx:114` | Esc | Closes the module flyout while it is open. |
| `components/GoTo.tsx:53` | Ctrl+K, Cmd+K, Alt+G, F4 to F9 | Ctrl+K and Alt+G work inside inputs. F4 to F9 are skipped inside inputs, with any modifier, while Go To is open, or when a screen already called `preventDefault`. Matches `e.key`, not `e.code`. |
| `components/LockScreen.tsx:38` | Ctrl+Alt+L | Fires from inputs. Matches `e.key`, no AltGr guard. |
| `components/TabStrip.tsx:129` | Ctrl+Alt+Right, Ctrl+Alt+Left, Ctrl+Alt+W, Ctrl+Alt+T | Fires from inputs. W closes only an unpinned tab. |
| `components/TabStrip.tsx:95` | Esc | Closes the tab context menu. |
| `components/pos/Billing.tsx:264` | F2, F3, F4, F5 to F10 | Capture phase. F5 to F10 are swallowed (`preventDefault`) even with an empty cart. |
| `components/pos/Checkout.tsx:346` | F6, F7, F8, F9, F10, Ctrl+Enter | Capture phase. |
| `components/pos/Exchange.tsx:32` | F5 | Capture phase. Opens the exchange lookup. |
| `components/MobileNav.tsx:37` | Esc | Closes the phone sheet. |
| `components/data/DataTable.tsx:66` | Esc | Closes the column chooser and the table menu. |
| `components/MenuBar.tsx:35`, `components/MegaMenu.tsx:58` | Alt+letter, Esc | Both files are never imported, so these bindings are dead code. |

Element level handlers (`onKeyDown` on a control):

| File | Keys |
| --- | --- |
| `components/sales/SalesForm.tsx:272` | Ctrl+S, Ctrl+Enter, Ctrl+P, F3, F12, Ctrl+Delete, Esc (form level) and Enter (grid level, `gridKey`) |
| `lib/voucher-keys.ts` | Ctrl+S, Esc (the `data-cancel` button) |
| `components/Drawer.tsx:29` | Esc (asks first when dirty), Tab trap |
| `components/fields.tsx` (combobox 238, date 152 and 157, picker) | Arrow Up and Down, Enter, Esc, Tab; date box Enter and Arrow Down |
| `components/nav/ModuleFlyout.tsx:73` | Arrow keys, Left and Right between panes, Esc (clear search, then close), Tab trap, Enter in search |
| `components/TabStrip.tsx:164` | Shift+F10, Menu key (opens the tab menu) |
| `components/charts/Charts.tsx:61` | Left, Right, Esc |
| `components/pos/Checkout.tsx:64` | search Esc clears, Enter adds exact match or first match |
| `components/pos/Checkout.tsx:409,413,488,503` | Enter validates coupon, card, pays, adds voucher |
| `components/sales/ActionMenu.tsx:25`, `masters/LookupList.tsx:118`, `reports/ReportList.tsx:83`, `inventory/Labels.tsx:84`, `accounts/Scenarios.tsx:194`, `settings/PrintWorkspace.tsx:40` | Esc and or Enter inside one small control |

## 2. Form by shortcut matrix (today)

Y means bound, blank means not bound. "Esc" means cancel or back.

| Form | Ctrl+S | Ctrl+Enter | Ctrl+P | F3 | F12 | Ctrl+Del | Enter next | Shift+Enter | Esc |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Sales invoice (`SalesForm`, invoice mode) | Y | Y | Y | Y | Y (only if the dispatch panel exists) | Y | Y (grid only) |  | Y, confirms when dirty |
| Quotation, order, proforma (`SalesForm`, other modes) | Y |  |  | Y | Y (same rule) | Y | Y (grid only) |  | Y, confirms when dirty |
| Purchase bill (`PurchaseForm`) | Y |  |  |  |  |  |  |  | Y (data-cancel) |
| Purchase return (`ReturnForm`) | Y |  |  |  |  |  |  |  | Y |
| Sales credit note (`CreditNoteForm`) | Y |  |  |  |  |  |  |  | Y |
| Delivery challan (`DeliveryForm`) | Y |  |  |  |  |  |  |  | Y |
| Voucher (`accounts/VoucherForm`) |  |  |  |  |  |  |  |  |  |
| Inward challan (`ReceiptForm`) |  |  |  |  |  |  |  |  |  |
| Delivery order (`DeliveryOrderForm`) |  |  |  |  |  |  |  |  |  |
| Stock journal (`StockJournalForm`) |  |  |  |  |  |  |  |  |  |
| Stock transfer (`TransferForm`) |  |  |  |  |  |  |  |  |  |
| Bill receipt (`BillReceiptForm`) |  |  |  |  |  |  |  |  |  |
| GST journal (`GstJvForm`) |  |  |  |  |  |  |  |  |  |

Debit note: no separate form exists. A purchase return is the debit note document in this app.

## 3. Differences from the inventory in the brief

1. Ctrl+Enter (save and start another) and Ctrl+P (save and print) exist only in invoice mode of the sales form, not for quotations, orders or proformas, and not in any other form.
2. F3 and F12 exist only in the sales form. F12 needs the dispatch panel (`people`).
3. Purchase bills, purchase returns, credit notes and delivery challans have Ctrl+S and Esc only. The brief says "inconsistent"; confirmed.
4. Seven entry forms have no shortcuts at all (voucher, inward challan, delivery order, stock journal, transfer, bill receipt, GST journal).
5. Enter-to-next-field exists only in the sales form grid, and only on controls inside the line table. Header fields do not advance on Enter.
6. F4 to F9 are matched with `e.key`, not `e.code`. They are ignored with any modifier held and while Go To is open.
7. Alt+G and Ctrl+K are matched with `e.key`. On macOS, Option+G produces another character, so Alt+G does not work there.
8. Ctrl+Alt+L is matched with `e.key` and has no AltGr guard. On layouts where AltGr+L types a letter (Polish), it would lock the screen while typing.
9. `MenuBar.tsx` and `MegaMenu.tsx` bind Alt+M, T, R, E, Y, U, Q and tab letters but are not mounted anywhere. They are not live shortcuts.
10. The inventory does not list these live Esc handlers: New menu, module flyout, tab context menu, DataTable menus, mobile sheet, date calendar, action menu, lookup edit, report column filter. Several are separate document listeners, so one Esc press can close more than one thing at once (for example the New menu and the flyout).

## 4. Collisions

* Same scope: Esc is claimed by up to five separate document listeners (Shell New menu, Shell flyout, TabStrip menu, DataTable, MobileNav) with no ordering between them.
* Across scopes, resolved by luck of listener order today: POS F2 and F4 to F9 against the global F2 and F4 to F9. POS wins because its listeners are capture phase and call `preventDefault`, and Go To checks `defaultPrevented`.
* Browser level: F3 (find next) and F12 (DevTools) are used by the sales form. F12 opens DevTools in production unless `preventDefault` runs before the browser acts; it is page-preventable in Chrome and Edge, but not guaranteed everywhere. Alt+Left and Alt+Right are browser back and forward, so they are not used.
* OS level, known from the brief: Ctrl+Alt+L locks the session on many Linux desktops, Ctrl+Alt+T opens a terminal on Ubuntu, Ctrl+Alt+Arrow switches workspaces on Linux and Mission Control on macOS.

## 5. Input gating today

* Fire from inside inputs: Ctrl+K, Alt+G, Ctrl+Alt+L, Ctrl+Alt+Right, Left, W, T, all sales form keys, voucherKeys, all POS keys.
* Skipped inside inputs: F2 (Shell), F4 to F9 (Go To).

## 6. Concepts the brief asks about

* Working date or period: exists (`components/WorkingDate.tsx`, `lib/working-date.ts`, `useWorkDate()`). Alt+F2 is in scope.
* Cancelled voucher state: exists. `POST /vouchers/:id/cancel` (permission `accounts.cancel`, shown by `components/accounts/CancelVoucher.tsx` on the voucher page), and cancel endpoints for sales invoices, credit notes, delivery notes, sales orders, purchase bills, purchase returns and goods receipts. Alt+X is in scope wherever a detail page already offers Cancel.
* Deleting a saved voucher: no such endpoint exists for vouchers or any posted document. Posted documents are cancelled, never deleted, and deleting them would break the books. Alt+Delete for "delete a saved voucher" is therefore not built; Alt+X cancel (with a reason, audited) is the supported way. This needs your decision if you want true deletion of drafts, because there is no draft state either.
* Per user settings store: none. `GET and PUT /settings/preferences` is company wide and needs `settings.edit`. Remapping is therefore stored in the browser (localStorage), per browser profile.
* End to end test tool: none in the repo (no Playwright, no jsdom). Unit tests run under vitest in a node environment.
