# Keyboard shortcuts

This file is generated from `apps/web/lib/shortcuts/catalog.ts`. Do not edit it by hand; run `npm run shortcuts:doc -w @varchasv/web`.

## How keys are matched

* Letters, digits and punctuation are matched by the physical key (`e.code`), so Alt and Ctrl+Alt combinations work on a Mac, where Option changes the character, and on other keyboard layouts. Named keys (Enter, Esc, F1 to F12, arrows, PageUp) are matched by name.
* Function keys, Ctrl combinations and Alt combinations work from inside a text box. A key that types a character (`/`, `?`) and the Ctrl combinations text boxes use for editing (Ctrl+Z, Ctrl+A and so on) work only when you are not typing.
* On a Mac, Cmd counts as Ctrl.
* Input method composition and AltGr typing are ignored. A held key does not repeat an action (arrow keys in lists do).
* The innermost scope wins when two bindings share a key: a panel or picker, then a screen, then a section, then everywhere. While a dialog that traps keys is open, only keys marked trap exempt (Esc, lock, Go To, help) work behind it.

## Keys the browser keeps

These cannot be bound: `Alt+F4`, `Ctrl+N`, `Ctrl+Q`, `Ctrl+T`, `Ctrl+W`, `Ctrl+PgDn`, `Ctrl+PgUp`, `Ctrl+Shift+N`, `Ctrl+Shift+Q`, `Ctrl+Shift+T`, `Ctrl+Shift+W`, `Ctrl+Shift+Tab`, `Ctrl+Tab`.

## Navigation

| Action | Keys | Where | In a text box | Notes |
| --- | --- | --- | --- | --- |
| Go To | `Ctrl+K` or `Alt+G` | Everywhere | Yes | Open or close the Go To search from anywhere. |
| Show the keyboard shortcuts | `Shift+/` or `Ctrl+/` | Everywhere | Not for single character keys | The keys that work on this screen first, then the rest. ? works when you are not typing. |
| Search | `F2` | Everywhere | No | Open Go To when you are not typing in a box. |
| Change the working date | `Alt+F2` | Everywhere | Yes | Alt+F2 opens the run dialog on some Linux desktops. Needs the special.changeDate right. |

## Create

| Action | Keys | Where | In a text box | Notes |
| --- | --- | --- | --- | --- |
| New contra voucher | `F4` | Everywhere | Yes | Needs the accounts.create right. |
| New payment voucher | `F5` | Everywhere | Yes | Needs the accounts.create right. |
| New receipt voucher | `F6` | Everywhere | Yes | Needs the accounts.create right. |
| New journal voucher | `F7` | Everywhere | Yes | Needs the accounts.create right. |
| New sales invoice | `F8` | Everywhere | Yes | Needs the sales.create right. |
| New purchase bill | `F9` | Everywhere | Yes | Needs the purchase.create right. |
| Credit notes | `Ctrl+F8` | Everywhere | Yes | Opens the credit notes list. A credit note is raised from the sales invoice it corrects. Needs the sales.create right. |
| Purchase returns (debit notes) | `Ctrl+F9` | Everywhere | Yes | Opens the purchase returns list. A return is raised from the purchase bill it corrects. Needs the purchase.create right. |
| Other vouchers | `F10` | Everywhere | Yes | Pick from orders, challans, stock journals, transfers and more. |

## Session

| Action | Keys | Where | In a text box | Notes |
| --- | --- | --- | --- | --- |
| Lock the screen | `Ctrl+Alt+L` or `Alt+L` | Everywhere | Yes | Ctrl+Alt+L locks the session on many Linux desktops, so Alt+L is the alternate. |

## Workspace tabs

| Action | Keys | Where | In a text box | Notes |
| --- | --- | --- | --- | --- |
| Next tab | `Ctrl+Alt+Right` or `Alt+PgDn` | In a section (tabs) | Yes | Ctrl+Alt+Arrow switches workspaces on Linux and shows Mission Control on macOS, so Alt+PageDown is the alternate. |
| Previous tab | `Ctrl+Alt+Left` or `Alt+PgUp` | In a section (tabs) | Yes |  |
| Close this tab | `Ctrl+Alt+W` or `Alt+W` | In a section (tabs) | Yes | Pinned tabs stay open. Unsaved work asks first. |
| Reopen the last closed tab | `Ctrl+Alt+T` or `Alt+R` | In a section (tabs) | Yes | Ctrl+Alt+T opens a terminal on Ubuntu, so Alt+R is the alternate. |
| Open the tab menu | `Shift+F10` or `Menu` | In a section (tabs) | Yes | When a tab has focus. |

## Layers

| Action | Keys | Where | In a text box | Notes |
| --- | --- | --- | --- | --- |
| Close the top layer | `Esc` | In a panel or picker (overlay) | Yes | Closes the open picker, menu, panel or dialog, one layer at a time. Cannot be remapped. |

## Entry forms

| Action | Keys | Where | In a text box | Notes |
| --- | --- | --- | --- | --- |
| Save | `Ctrl+S` | On a screen (document) | Yes |  |
| Save and start another | `Ctrl+Enter` | On a screen (document) | Yes |  |
| Save and print | `Ctrl+P` | On a screen (document) | Yes |  |
| Add an item row | `F3` | On a screen (document) | Yes |  |
| Dispatch and terms | `F12` or `Alt+K` | On a screen (document) | Yes | Where the form has a dispatch and terms panel. F12 opens the browser developer tools unless the page takes it first, so Alt+K is the alternate. |
| Remove the row with the cursor | `Ctrl+Del` | On a screen (document) | Yes | Fires from inside a cell, where Ctrl+Delete would otherwise delete a word. Asks for confirmation or a reason. |
| Next field | `Enter` | On a screen (document) | Yes | After the last cell of the item grid it adds a row. A text area keeps Enter as a new line, and an open picker keeps it to choose. |
| Previous field | `Shift+Enter` | On a screen (document) | Yes |  |
| Cancel or go back | `Esc` | On a screen (document) | Yes | Asks first when the form has unsaved work. Cannot be remapped. |
| Bring back the row just removed | `Ctrl+Z` | On a screen (document) | No | Only when the cursor is not in a text box (a text box keeps its own undo). A toast also offers Undo. |

## Lists and reports

| Action | Keys | Where | In a text box | Notes |
| --- | --- | --- | --- | --- |
| Next row | `Down` | On a screen (list) | No |  |
| Previous row | `Up` | On a screen (list) | No |  |
| Down one page | `PgDn` | On a screen (list) | No |  |
| Up one page | `PgUp` | On a screen (list) | No |  |
| First row | `Home` | On a screen (list) | No |  |
| Last row | `End` | On a screen (list) | No |  |
| Open the highlighted row | `Enter` | On a screen (list) | No | A ledger opens its vouchers, a voucher opens its page. |
| Back up one level | `Esc` | On a screen (list) | No | The list you return to keeps its highlighted row and position. Cannot be remapped. |
| Go to the filter | `/` | On a screen (list) | Not for single character keys | Esc clears the filter, then returns to the list. |
| New record | `Alt+N` | On a screen (list) | Yes | In a list or master, starts a new one. |
| Print this report | `Ctrl+P` | On a screen (list) | Yes | In an entry form Ctrl+P is Save and print instead. |
| Export | `Alt+E` | On a screen (list) | Yes | Opens the export menu where the report has one. Alt+E opens the browser menu on Chrome and Edge for Windows; remap it if the menu opens. |
| Email | `Alt+M` | On a screen (list) | Yes | Only where a report offers it (none do yet). |

## Document page

| Action | Keys | Where | In a text box | Notes |
| --- | --- | --- | --- | --- |
| Cancel this document | `Alt+X` | On a screen (document-page) | Yes | Opens the cancel form, which asks for a reason. Only where the page offers Cancel and you may use it. Asks for confirmation or a reason. |
| Duplicate into a new draft | `Alt+2` | On a screen (document-page) | Yes | Only where the page offers Duplicate. Alt+number switches browser tabs on Linux Chrome and Firefox. |

## Pickers and menus

| Action | Keys | Where | In a text box | Notes |
| --- | --- | --- | --- | --- |
| Create a new master from the picker | `Alt+C` | In a panel or picker (picker) | Yes | Party, item or ledger. Opens it in a new tab so your draft stays; the picker refreshes when you come back. |
| Alter the master behind the picker | `Alt+A` | In a panel or picker (picker) | Yes | Opens its master list in a new tab. |
| Move through the results | `Down` or `Up` | In a panel or picker (picker) | Inside the control | Cannot be remapped. |
| Open the picker or choose the highlighted result | `Enter` | In a panel or picker (picker) | Inside the control | Cannot be remapped. |
| Move between the group list and the entry list in a module panel | `Left` or `Right` | In a panel or picker (module-panel) | Inside the control | Cannot be remapped. |
| Clear the module search, then close the panel | `Esc` | In a panel or picker (module-panel) | Inside the control | Cannot be remapped. |

## Counter billing

| Action | Keys | Where | In a text box | Notes |
| --- | --- | --- | --- | --- |
| Item or barcode search | `F2` | On a screen (pos) | Yes |  |
| Hold the bill | `F3` | On a screen (pos) | Yes | Only when the bill has items. |
| Open or close held bills | `F4` | On a screen (pos) | Yes |  |
| Return or exchange lookup | `F5` | On a screen (pos) | Yes |  |
| Customer phone | `F6` | On a screen (pos) | Yes |  |
| Discount | `F7` | On a screen (pos) | Yes |  |
| Pay the whole amount in cash | `F8` | On a screen (pos) | Yes |  |
| Pay the whole amount by UPI | `F9` | On a screen (pos) | Yes |  |
| Pay the whole amount by card | `F10` | On a screen (pos) | Yes |  |
| Submit the payment | `Ctrl+Enter` | On a screen (pos) | Yes |  |
| In item search: add the exact match, or the first match | `Enter` | On a screen (pos-search) | Inside the control | Cannot be remapped. |
| In item search: clear the search | `Esc` | On a screen (pos-search) | Inside the control | Cannot be remapped. |
| In a coupon or card field: check the code | `Enter` | On a screen (pos-codes) | Inside the control | Cannot be remapped. |

## Charts

| Action | Keys | Where | In a text box | Notes |
| --- | --- | --- | --- | --- |
| Move between data points on a focused chart | `Left` or `Right` | On a screen (chart) | Inside the control | Cannot be remapped. |
| Clear the inspected data point | `Esc` | On a screen (chart) | Inside the control | Cannot be remapped. |
