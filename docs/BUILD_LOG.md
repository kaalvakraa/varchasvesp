# Build log

Newest entry first. Append an entry at the end of every working turn, whichever tool you are. Be specific: the next person will rely on it instead of on memory.

## Template

```
## <date> <tool: Claude Code | Codex> <short title>
Roadmap item: <phase and item, or "housekeeping">
Changed: <what behaves differently now, in plain words>
Files: <paths>
Migrations: <names, and whether applied locally>
Tests run: <commands and results, including failures>
Verified: <what was exercised for real: screens, files, records>
Not verified: <what only exists in code, and what could be wrong>
Decisions: <choices made and why; questions for the owner>
Inventory updated: <yes or no, which rows>
Next step: <the exact next action>
```

## 2026-11-10 Claude Code: Decimals, passcode, printer layouts, fault codes, opening balance import, last reports
Roadmap item: everything left from the reference pass and the distributor brief, except multi-currency and the stock-account posting.
Changed: (1) Reports: bank statement, discount report, sale and purchase by item category, stock summary by item category. (2) Settings: Decimal places for amounts (General tab; applies to printed invoices, quotations, counter receipts and report lists; the books keep paise). Passcode to cancel documents (Transaction tab): a four to eight digit business passcode, set with the person's password confirmed and changed only with the current passcode; when the setting is on, cancelling a sale, purchase, stock or accounts document asks for it (the box appears and the cancel is repeated with it); five wrong tries lock that person for five minutes. Print tab: invoice layout Classic or Clean, and a counter receipt section with the roll (3 inch or 2 inch, used by the receipt page unless the picker is used), layout Classic, Compact or Detailed, blank lines at the end, and GSTIN, customer and tax table switches. (3) Purchase: fault codes on damaged goods received, kept per receipt line and shown on supplier claims. (4) Import wizard: opening balances (ledger, debit, credit) with a dry run, per row results, control totals and a refusal to commit while any row is in error. (5) Checked and corrected: automatic WhatsApp or SMS for invoice issued, payment received and goods dispatched already exists under Communications, and the import wizard already existed; both were wrongly listed as missing earlier.
Files: apps/api/src/services/{passcode,reportlists2,importer,purchasing,preferences}.ts, plugins/passcodeguard.ts, routes/{preferences,profitability,gst,purchasing}.ts, app.ts; packages/db migrations 0146_defect_code and 0147_passcode_hash; packages/domain/src/{preferences,defects}.ts; apps/web components/{PasscodeDialog,settings/PasscodeSettings,settings/PrefControls,settings/PrintSettings,pos/ReceiptView,print/TaxDocument,reports/ReportDecimals,reports/ReportList,purchase/ReceiptForm,purchase/ReceivingDesk,gst/ImportWizard}.tsx, lib/{client-api,report-defs,report-keys,reports-menu}.ts, packages/i18n.
Migrations: 0146 and 0147 applied to the dev database.
Tests run: API reportlists2 (9), passcode (5), openingimport (3), purchasereports with the fault code test pass; the whole API suite passes: 780 of 780. Web 31 pass; typechecks and i18n check clean.
Verified: in the browser, the Print settings tab shows the new sections; with decimals at 0 and the Clean layout the printed invoice shows 11,800 without paise and the clean borders; a counter receipt changes roll width and layout with the thermal settings (then put back).
Not verified: the passcode box and the settings form were not clicked in a browser (the guard and retry were tested on the API only); the Compact and Detailed receipt layouts were checked by their output, not by eye; the opening balance tab of the import wizard was not opened.
Not built, and why: Multi-currency (owner excluded it). Stock value posted to a stock account with running cost of goods sold: the books today use the trading-account method (opening and closing stock worked out at report time, a closing-stock journal at year end). Perpetual posting would have to change every posting site (purchase bill, receipt, sale invoice, challan, counter bill, returns, stock journals, transfers, production, job work), switch the profit and loss and trial balance off the trading-account method for the same business, and convert existing history, or it would count stock twice. That is a change to how the owner's books work and needs a decision and the accountant's agreement first; a plan is in the final message of this session.
Next step: decide the stock-account method with the accountant, then build it as an opt-in setting for new businesses first.

## 2026-11-10 Claude Code: The rest of the reference reports, two working settings, stock classes and customers due to order
Roadmap item: Reports and Settings reference pass (second part); gaps from docs/distributor-brief-mapping.md.
Changed: (1) Fifteen more list reports on one shared page (/reports/list/<key>): party statement, all parties (receivable, payable, phone, email, credit limit), party report by item, sale and purchase by party and by party group, sale summary by HSN, SAC report, low stock, stock detail, item detail (day by day), item wise discount, expense category and item, sale order items, loan statement. Each is in the report list on the left. (2) Two reports from the distributor brief: Stock classes (A, B, C by a year of sales, with how often to cycle count each class) and Customers due to order (usual gap between orders against days since the last). (3) Settings, Transaction tab: Stop sale on negative stock (refuses a sale invoice, delivery challan or counter bill that would take an item below zero, and saves nothing; off by default) and Round off the total to the nearest rupee (sale invoices; off keeps the paise; on by default). (4) Checked against the brief: credit limit and overdue control at order release is already built (sales order creation checks it and an override is audited); close sign-off with notes is already built; restock suggestions exist on the stock screen; the Tally and file imports exist.
Files: apps/api/src/services/{reportlists2,prefsread,inventory,sales}.ts, routes/profitability.ts, packages/domain/src/{abc,preferences}.ts, apps/web lib/{report-defs,report-keys,reports-menu,settings-tabs}.ts, components/settings/PrefControls.tsx, app/(app)/reports/list/[key]/page.tsx, packages/i18n.
Migrations: none.
Tests run: API reportlists2 (8), txnprefs (3), preferences (4), reportlists (4) pass; domain abc (4) pass; web 31 pass; typechecks and i18n check (7678 keys x 12) clean. The whole API suite was run again after the stock and round-off changes: 770 of 770 pass.
Verified: in the browser, All parties with real rows and totals; all fifteen new report addresses return their pages; sale summary by HSN shows real figures.
Not verified: the party statement and item detail screens were not opened with a chosen party or item; the new reports were not looked at on a phone.
Not built (needs its feature first): decimal places, passcode, thermal printer layouts, regular printer themes, automatic WhatsApp message for sale invoices, multi-currency, defect codes on received goods, stock value posted to a stock account with running cost of goods sold, a standalone import and conversion studio. The last two are large and touch the books, so they need their own plan.
Next step: decide whether to build the stock-account posting (the books follow the trading-account method today) and defect codes on receipts.

## 2026-11-10 Claude Code: Reports and Settings screens rebuilt to the reference layouts
Roadmap item: Reports and Settings (the owner's 50 Reports and 25 Settings screenshots, read in full; notes and status in docs/reference-screens-reports-settings.md).
Changed: (1) Reports: every report now opens beside a report list on the left, in groups (Transaction, Party, GST, Item and stock, Taxes, Orders, Owner and year end), with the open report marked. A shared header gives a period drop-down (today, yesterday, this week, this month, last month, this quarter, this year, last year, custom) with the date range, report filters and Excel (saves a CSV) and Print buttons; the shared table has a search box, a filter on each column, the document link on each row and a totals footer in green and red. New lists on it: All transactions (with a type filter), Day book (one date, money in and out), Bill wise profit (real cost from the stock ledger, "Estimated" where only the standard cost is known) and GST rate report (tax out and in by rate). (2) Settings: a Settings screen with nine tabs down a navy rail (General, Transaction, Print, Taxes and GST, Transaction messages, Party, Item, Service, Accounting) and a search over all settings; every settings screen opens inside it. Each tab shows what lives there as controls or as links to the screen that keeps it. New working controls: Print (what the invoice shows in header, totals and footer, A4 or A5, portrait or landscape, colour; saved per business and read by the printed invoice and quotation, with a live sample) and Screen size (on this device). New table company_preferences and GET/PUT /settings/preferences (anyone signed in can read, edit-settings right to change).
Files: apps/api/src/services/{reportlists,preferences,profitability}.ts, routes/{profitability,preferences}.ts, app.ts; packages/db migration 0145_company_preferences; packages/domain/src/preferences.ts; apps/web lib/{report-periods,reports-menu,settings-tabs,modules-nav}.ts, components/reports/{ReportBar,ReportList,ReportsMenu}.tsx, components/settings/{SettingsRail,PrintSettings,ScreenScale}.tsx, components/print/TaxDocument.tsx, pages app/(app)/reports/{layout,transactions,day-book,bill-profit,gst-rate}, app/(app)/settings/{layout,page,[tab]/page}, print invoice and quotation pages; packages/i18n (reportBar, reportsMenu, reportLists, settingsUi).
Migrations: 0145 applied to the dev database; no drift.
Tests run: API reportlists (4) and preferences (4) pass against the dev database; web 31 tests pass (report periods, menu coverage, settings tabs); web and API typecheck and i18n check (7551 keys x 12) clean.
Verified: in the browser (dev servers from this worktree, demo business): the report list and bar on All transactions and Bill wise profit with real rows, the period drop-down moving the dates, the Settings rail and General and Print tabs, a colour and a "bank details" change saved through the screen and then seen on the printed invoice (navy header band, bank block hidden), then put back.
Not verified: the Excel button and the column filters were not clicked; the mobile layout of the new shells was not looked at; the old hub page /reports (the launcher) still draws its own small index beside the new list. The reference screens that have no counterpart yet are listed in the reference doc, section C.
Decisions: A setting is shown only when something in the product acts on it, so the many reference toggles whose feature does not exist (negative-stock block, decimals, thermal themes, WhatsApp options, multi-currency and so on) are not shown rather than shown dead. Excel means a CSV file.
Inventory updated: no.
Next step: build the remaining list reports in the doc (party by item, sale and purchase by party, HSN and SAC summary, low stock, stock detail and item detail, item wise discount, expense category, sale order items), then the settings whose features are worth building first (stop sale on negative stock, round off, decimals).

## 2026-11-10 Claude Code: First real run of the week's work; GSTR-9, GSTR-2B and bank statement checks; packing list; receive by scanning
Roadmap item: Inventory (carton packing lists, scan checking, lot-level costing); Purchase (receiving scanned against the PO); Accounting (BRS checked against statements); GST (GSTR-9, real GSTR-2B file, 2B-driven credit).
Changed: (1) Migrations 0135 to 0144 are now applied to the shared dev Postgres (144 in all). (2) The first real run of the new API tests found and fixed three faults: the sales trail missed the quotation when the challan came from a delivery order without naming the sales order; a supplier bill for the full challan quantity was refused as over-billing when part was short on arrival (it now allows billing what the challan said, so the shortage debit note works); and the margin report's "actual cost" read zeros because stock values are not stored (it now replays the stock ledger with the company's valuation method, so under FIFO it is the true lot cost). (3) GSTR-9 annual working (Tables 4 to 9) from the twelve GSTR-3B months, with Table 8A taken from the imported GSTR-2B statements or from the purchase books, chosen by a switch; both figures always shown, months with no 2B listed, and an accountant warning. Tables 10 to 15 are listed as not built. (4) GSTR-2B JSON reader now reads per-rate `items`, debit notes (add credit), amendments (B2BA, CDNRA), ISD credit, and counts bills of entry for imports; the import checks the credit it read against the file's own ITC summary and says if they differ. The Excel reader now finds the portal's two-level header (it took the wrong row before) and keeps debit notes. (5) Bank statements: each import is checked against itself (every balance = previous + credit - debit, oldest or newest first), reports the opening and closing it worked out, and checks it opens where the last loaded statement closed (a gap means a statement is missing). Excel statements (.xlsx) are accepted; Axis "BAL", Kotak "(Dr)/(Cr)" and "Running Balance" headers are now read. (6) Challan packing list: packed cartons are added to a challan and checked item by item against it (agrees, short, extra); a listed carton cannot be reopened until taken off; printable. (7) Receive by scanning: a new page from the purchase order (More > Receive by scanning) takes scans or code and count, shows short, over, not-on-order and unknown codes against what is still to come, and makes the goods receipt from the counts.
Files: packages/domain/src/{gstr9,packinglist,receivingcheck,bank}.ts, packages/db/src/schema.ts, packages/db/migrations/0144_packing_list_on_challan.sql, apps/api/src/services/{gstannual,gstwork,banking,packingboxes,purchasereports,purchasing,profitability,salesflow}.ts and routes {gstwork,packingboxes,purchasing}.ts, apps/web/components/{gst/Gstr9Panel,gst/GstWorkspace,gst/GstCompliance,banking/Reconcile,sales/PackingListPanel,purchase/ScanReceive}.tsx, apps/web/lib/{gstr2b-xlsx,sheet-to-csv}.ts, pages purchase/orders/[id]/receive and sales/deliveries/[id], packages/i18n/messages/*.json (gstr9.*, gstwork.loaded.*, banking.check.*, packingList.*, scanReceive.*).
Migrations: 0135 to 0144 applied to the dev database (npm run db:migrate). 0144 adds packing_boxes.delivery_note_id.
Tests run: new API tests (salesflow, purchaseflow, gstfilingrules, gstamend, purchasereports, poapproval, recurring, reservations, picking, deliveryproof, returninspection, gstr9, gstr2bfile, packinglist, receivingscan) pass. Whole API suite: 750 passed; one failure on the second full run (crosstenant background jobs, shared message queue) that passes on its own, and three on the first full run (two report-email tests and a 300 s security isolation timeout) that pass on their own; they look like interference from running everything at once on one shared database, but that is not proven. Domain suite passes (gstr9, packinglist, receivingcheck, bank statement check added). Web: 24 tests pass (2B Excel reader, statement Excel reader added), typecheck clean. i18n check 7359 keys x 12.
Verified: API behaviour against the real dev database for everything above. Not seen in a browser.
Not verified: No screen from this work has been opened. The GSTR-2B JSON and Excel readers and the bank layouts were written and tested from the portal's and banks' published layouts and from files I generated, not from a file downloaded by the business or a real bank statement; the first real file may need a small fix, and the import message will show if the totals do not agree. GSTR-9 Table 8A basis for the year is the accountant's call; the screen says so. Lot costing follows the company valuation method (FIFO gives the cost of the oldest lots first); there is no pick-a-named-lot-at-sale. GSP filing stays a demo adapter.
Decisions: Debit notes in a 2B file are treated like invoices (they add credit). A challan can have cartons from the packing area; stock does not move when cartons are listed.
Inventory updated: no.
Next step: the full test sweep with screens opened in a browser, starting with the GST returns page, bank import and the challan and purchase order pages; then give the accountant the GSTR-9 working and the nine questions in docs/gst-practice-garment-distributor.md.

## 2026-11-10 Claude Code: Accounting, ledger look; Purchase, order from a quote
Roadmap item: Accounting (modern ledgers that still read like accounting software); Purchase (quote to order).
Changed: (1) The ledger page (Reports > Ledger for an account) now opens with a summary strip (opening balance, total debit, total credit, closing balance, number of entries). The table has ruled debit, credit and balance columns in tabular figures, a voucher type tag beside each voucher number, a month heading with a month total and the balance at month end, an opening row, and a period total with the closing balance. The column heads and the totals row stay in view while the entries scroll; reversed entries stay italic and muted. No figures changed, only how they are laid out. (2) On the quote comparison, each live quote has "Order from this supplier", which opens a new purchase order with the supplier, item and quoted rate filled in (and the minimum quantity if the quote has one); only the quantity is left to enter.
Files: `apps/web/app/(app)/reports/ledger/[id]/page.tsx`, `apps/web/app/(app)/purchase/orders/new/page.tsx`, `apps/web/components/purchase/QuoteBoard.tsx`, `packages/i18n/messages/*.json` (`ledger.*`, `quotes.order`).
Migrations: none. Tests run: web typecheck clean; web tests 19 passed; i18n check 7269 keys. Nothing here is covered by an automated test; neither screen has been seen in a browser.
Next step: GSTR-9 and 9C against the FY 2024-25 changes (Table 8A basis needs the accountant); packing lists and carton contents.

## 2026-11-10 Claude Code: Margin report, cost of goods from the stock ledger
Roadmap item: Inventory (lot-level costing for margin reports); steps toward the margin bridge.
Changed: The profitability report (Reports > Profitability) has a switch "Cost of goods from: Item standard cost / What the goods cost". The first is as before (each item's purchase or making rate). The second reads what the goods actually cost from the stock ledger at the time they left: for an invoice billed against a challan, the challan's stock rows; for a direct invoice, its own rows; for counter bills, their rows; and for credit notes, the cost the goods came back at. Anything without a booked cost (for example counter returns) falls back to the standard cost, and the screen says what share of the sales had a booked cost. Cost of goods is marked booked only when all of the sales have one; otherwise it stays estimated. The default is unchanged, so existing figures do not move.
Files: `apps/api/src/services/profitability.ts`, `routes/profitability.ts` (`costing=actual`), `apps/api/test/profitability.test.ts` (new case), `apps/web/app/(app)/reports/profitability/page.tsx`, `packages/i18n/messages/*.json` (`profit.costing.*`).
Migrations: none. Tests run: API and web typecheck clean; i18n check 7260 keys. The new API case is written, NOT run.
Limits: the cost is the stock ledger's average or first-in cost at the time of sale, not a named purchase lot; freight and landed charges beyond what the receipt capitalised are not included. True lot tracking per piece is not built.
Next step: the modern ledger look; GSTR-9 and 9C; one-click quote to purchase order.

## 2026-11-10 Claude Code: Sales, return inspection (restock, hold or write off)
Roadmap item: Retailer cycle part 3 (return inspection with restock, hold or write-off).
Changed: A credit note for goods returned, and goods coming back on a challan, have an "Inspect the goods before they go back on the shelf" option. With it ticked the goods are received into the Quality hold godown, not the shelf, and a line is queued in Sales > Return inspection. For each line the inspector enters how many go back on the shelf (a stock transfer from Quality hold to the main godown, or one chosen) and how many are written off (through the existing stock loss rules, so a large write-off may still wait for an approver). What is not decided stays on hold, so the line stays pending until every piece is decided. Without the option nothing changes: goods go back on the shelf as before.
Files: `packages/domain/src/returninspection.ts` and test (2, really run); `packages/db/src/schema.ts` (`return_inspections`), `packages/db/migrations/0143_return_inspections.sql` and snapshot; `apps/api/src/services/returninspection.ts`, `sales.ts` (`inspect` on credit notes and challan returns), `purchasing.ts` (`qualityHoldWarehouse` exported), `routes/sales.ts` (`/return-inspections`, `/return-inspections/:id/decide`); `apps/api/test/returninspection.test.ts`; `apps/web/components/sales/InspectionDesk.tsx`, `CreditNoteForm.tsx`, `ReturnGoods.tsx`, `app/(app)/sales/return-inspection/page.tsx`, `lib/modules-nav.ts`; `packages/i18n/messages/*.json` (`inspection.*`).
Migrations: `0143_return_inspections` (RLS, grants, check). NOT applied. No drift afterwards.
Tests run: domain 2 passed; API and web typecheck clean; web tests 19 passed; i18n check 7256 keys. API `returninspection.test.ts` written, NOT run.
Limits: the point-of-sale returns screen was not changed; the option applies to credit notes and challan returns. A write-off that waits for approval is counted as decided on the inspection while the stock stays in Quality hold until it is approved.
Next step: lot-level costing for margin reports; the modern ledger look; GSTR-9 and 9C.

## 2026-11-10 Claude Code: Sales, proof of delivery and delivery claims
Roadmap item: Retailer cycle part 2 (proof of delivery; short and damaged goods with evidence, owner and claim deadline).
Changed: A delivery challan page has "Proof of delivery": record who received the goods and when, attach a photo or signed copy (uploaded through the existing file store), and enter anything short or damaged per line. Short or damaged goods open a claim with an owner (the person recording it unless another is named) and a deadline a week after receipt. The panel shows the claim as open, due soon (last two days), overdue, settled or waived, and the claim can be closed with a note. One proof per challan; the date received cannot be before dispatch or in the future; short plus damaged cannot exceed what was delivered. New page Sales > Delivery proofs lists open claims, most urgent first, and challans sent as a supply more than a few days ago with no proof recorded.
Files: `packages/domain/src/deliveryproof.ts` and test (5, really run); `packages/db/src/schema.ts` (`delivery_proofs`, `delivery_proof_lines`), `packages/db/migrations/0142_delivery_proofs.sql` and snapshot; `apps/api/src/services/deliveryproof.ts`, `routes/sales.ts` (`/delivery-notes/:id/proof`, `/delivery-proofs/:id/close`, `/reports/delivery-proofs`); `apps/api/test/deliveryproof.test.ts`; `apps/web/components/sales/DeliveryProofPanel.tsx`, challan page, `app/(app)/sales/delivery-proofs/page.tsx`, `lib/modules-nav.ts`; `packages/i18n/messages/*.json` (`deliveryProof.*`).
Migrations: `0142_delivery_proofs` (two tables, RLS, grants, checks). NOT applied. No drift afterwards.
Tests run: domain 5 passed; API and web typecheck clean; web tests 19 passed; i18n check 7229 keys. API `deliveryproof.test.ts` written, NOT run.
Not verified: against a database or in a browser, including the photo upload.
Limits: a claim does not yet raise a credit note or a debit to the transporter by itself; it records who follows it up and by when. The deadline is a fixed week (adjustable per proof in the API, not on the screen).
Next step: return inspection (restock, hold or write-off); lot costing; ledger look; GSTR-9/9C.

## 2026-11-10 Claude Code: Inventory, bins and pick lists with scan checking
Roadmap item: Inventory module (bins and locations; pick list from reservations; scan verify; wrong, missing and extra flags; retailer cycle part 2).
Changed: (1) Inventory > Bins: per godown, named bins ("A-03-2"), what is in each, stock not yet in any bin, and a red warning when an item is shelved in bins beyond what the godown holds. Put away (only up to what is in stock and not already in a bin), move between bins, remove an empty bin. Bins are a register of places, not a second stock ledger. (2) Inventory > Pick lists: made from a sales order's panel ("Make pick list") from the stock set aside, less what is already on an open list or picked and waiting to be sent. Each line names the bin to take from, fullest bin first so a line touches few bins; pieces no bin holds are listed with no bin. The picking desk has a scan box: each scan counts toward the first open line of that item, or is recorded as a wrong item (not on the list, or an unknown code) or an extra (that line is already complete). Finishing with lines short needs the short accepted. Finishing takes the picked pieces out of their bins; it moves no stock (the challan does), and links to the challan.
Files: `packages/domain/src/picking.ts` and test (5, really run); `packages/db/src/schema.ts` (`warehouse_bins`, `bin_stock`, `pick_lists`, `pick_list_lines`), `packages/db/migrations/0141_bins_and_pick_lists.sql` and snapshot; `apps/api/src/services/picking.ts`, `routes/inventory.ts` (`/warehouses/:id/bins`, `/bins`, `/bins/put-away`, `/bins/move`, `/pick-lists` and `scan`, `complete`, `cancel`); `apps/api/test/picking.test.ts`; `apps/web/components/inventory/BinBoard.tsx`, `PickDesk.tsx`, `components/sales/OrderReservations.tsx`, pages `inventory/bins`, `inventory/pick-lists`, `inventory/pick-lists/[id]`, order page, `lib/masters.ts`, `lib/modules-nav.ts`; `packages/i18n/messages/*.json` (`bins.*`, `picking.*`).
Migrations: `0141_bins_and_pick_lists` (four tables, RLS, grants, checks). NOT applied. No drift afterwards.
Tests run: domain picking tests 5 passed; API and web typecheck clean; web tests 19 passed; i18n check 7180 keys. API `picking.test.ts` written, NOT run.
Limits: bin quantities fall only when a pick list is finished, never when stock is sold some other way, so a bin can drift above the stock; the warning shows it. No bin for a godown's quality-hold stock. Carton contents and packing lists, proof of delivery and return inspection are not part of this step.
Note: Docker's Postgres (port 5433) is running again as of this entry. Migrations 0135 to 0141 have not been applied to it and none of this week's API tests has been run; the API tests use the shared dev database `varchasv`, so running them also adds test tenants there. Waiting for the owner's go-ahead, as the full sweep was deferred.
Next step: proof of delivery; return inspection; lot costing; the modern ledger look; GSTR-9/9C.

## 2026-11-10 Claude Code: Inventory, stock reservations for sales orders
Roadmap item: Inventory module (reservations, backorders, substitute suggestions; retailer cycle part 1).
Changed: A sales order page now has "Stock set aside for this order": each line shows ordered, sent, set aside, still to get and free now, with "Set aside stock" and "Release". Setting aside takes only what is free (in stock, outside quality hold, not already set aside for another order), in line order, so an item on two lines is never given twice. What a reservation holds is worked out each time, never stored: the lesser of what was set aside and what the line still has to deliver, and nothing once the order is closed or cancelled or the reservation is released, so delivering or invoicing a line releases its stock by itself. A line that falls short lists up to three same-style items with free stock and says whether one covers it (nothing is swapped automatically). New page Sales > Backorders lists what open orders want that nothing is set aside for, with what is free, what is on approved purchase orders, the first arrival date and "Purchase orders cover it" or "Needs buying". Today's stock summary has a "Set aside" column, and the API returns `reservedQty` and `freeToReserveQty` beside the earlier available-to-promise figures.
Honest limits: a reservation stops other orders reserving the same pieces; it does not stop a challan or invoice being made for another order, so it is a promise the screens keep, not a lock on the godown. Reservations are company-wide, not by godown or bin, and not dated. Credit holds, partial pick and short pick are not part of this step.
Files: `packages/domain/src/reservation.ts` and test (6, really run); `packages/db/src/schema.ts` (`stock_reservations`), `packages/db/migrations/0140_stock_reservations.sql` and snapshot; `apps/api/src/services/reservations.ts`, `inventory.ts` (`reservedByItem`, stock summary), `routes/sales.ts` (`/sales-orders/:id/reservations|reserve|release`, `/reports/backorders`); `apps/api/test/reservations.test.ts`; `apps/web/components/sales/OrderReservations.tsx`, order page, `app/(app)/sales/backorders/page.tsx`, stock page, `lib/modules-nav.ts`; `packages/i18n/messages/*.json` (`reservations.*`, `backorders.*`, `stock.reserved`).
Migrations: `0140_stock_reservations` (RLS, grants, check). NOT applied. No drift afterwards.
Tests run: domain reservation tests 6 passed; API and web typecheck clean; web tests 19 passed; i18n check 7112 keys. API `reservations.test.ts` written, NOT run; its setup assumes `/styles` makes colour variants that `/items` lists with `styleId` and `color`.
Not verified: anything against a database or in a browser.
Next step: bins and locations, pick lists from reservations, scan verification; proof of delivery; return inspection; lot costing. Then the modern ledger look.

## 2026-11-10 Claude Code: Accounting, reconciliation overview and recurring entries
Roadmap item: Accounting module (one reconciliation screen; recurring entries). Not waiting for staff, as agreed.
Changed: (1) Accounting > Books > Reconciliation overview: one list of the places the books must agree with something else, each with its two figures and difference and a link to fix it: customer ledgers against the receivables report, supplier ledgers against the payables report, stock register against the stock ledger, bank statement lines not yet matched (a count, there is no second figure), and GST credit in the books against the GSTR-2B statement for the previous month. A rupee is treated as rounding. An area with nothing to compare says so. (2) Accounting > Books > Recurring entries: a template (two ledgers, an amount, journal or payment, monthly, quarterly or yearly, a day of the month, start and optional end). "Post due entries" posts one ordinary voucher for each due date, oldest first, catching up to a year; the same template and date always get the same voucher id so pressing the button twice never doubles it; a date that cannot be posted (locked period, archived account) is reported and stays due; a template whose end date passes switches itself off. Posting is manual, not scheduled.
Already existed, so not rebuilt: the month-end close checklist with sign-offs, snapshots, close and reopen (`services/close.ts`, `/accounts/close`).
Files: `packages/domain/src/reconoverview.ts`, `recurring.ts` and tests (3 and 3, really run); `packages/db/src/schema.ts` (`recurring_vouchers`), `packages/db/migrations/0139_recurring_vouchers.sql` and snapshot; `apps/api/src/services/reconoverview.ts`, `recurring.ts`, `routes/accounting.ts`; `apps/api/test/recurring.test.ts`; `apps/web/app/(app)/accounts/reconciliation-overview/page.tsx`, `recurring/page.tsx`, `components/accounts/Recurring.tsx`, `lib/modules-nav.ts`; `packages/i18n/messages/*.json` (`reconOverview.*`, `recurring.*`).
Migrations: `0139_recurring_vouchers` (RLS, grants, check). NOT applied. No drift afterwards.
Tests run: domain tests passed; API and web typecheck clean; web tests 19 passed; i18n check 7084 keys. API recurring test written, NOT run. The overview has no API test yet.
Not verified: against a database or in a browser; the customer and supplier comparison when a party has paid in advance (the receivables report settles payments against bills, so the totals can differ).
Next step: the modern ledger look; then Inventory (reservations and the rest); GSTR-9 and 9C against the FY 2024-25 changes.

## 2026-11-10 Claude Code: Purchase, quote comparison
Roadmap item: Purchase module (quote comparison).
Changed: New page Purchase > Suppliers > Quote comparison. Record the price a supplier quoted for an item (rate, expected freight and other cost per piece, minimum quantity, days to deliver, valid until, note). For one item the quotes are shown side by side ranked by estimated landed cost (rate plus extra cost, before GST because purchase GST comes back as credit), the cheapest valid one marked, each shown as a percentage dearer than the cheapest and against the last price actually paid, and expired quotes last and never marked cheapest. Quotes can be removed (archived).
Files: `packages/domain/src/quotes.ts` and test (4 passed, really run), `packages/db/src/schema.ts` (`supplier_quotes`), `packages/db/migrations/0138_supplier_quotes.sql` (RLS, grants, check) and snapshot, `apps/api/src/services/purchasereports.ts`, `routes/purchasing.ts` (`/purchase/quotes`), `apps/api/test/purchasereports.test.ts`, `apps/web/components/purchase/QuoteBoard.tsx`, `app/(app)/purchase/quotes/page.tsx`, `lib/modules-nav.ts`, `packages/i18n/messages/*.json` (`quotes.*`).
Migrations: `0138_supplier_quotes`. NOT applied. Generated with drizzle-kit, no drift afterwards.
Tests run: domain 4 passed; web tests 19 passed; API and web typecheck clean; i18n 7020 keys. API quote test written, NOT run (the last-paid assertion is loose on purpose).
Not verified: against a database or in a browser. A quote does not yet turn into a purchase order in one click.
Next step: Purchase is done except that one-click link; then Accounting items.

## 2026-11-10 Claude Code: Purchase, debit note for a shortage
Roadmap item: Purchase module (debit note per shortage).
Changed: A bill that charged for goods the receipt recorded as short can now be debited without moving stock. On the bill page, "Debit note for shortage" lists the lines with an open shortage and the quantity still open; posting it creates a normal debit note (same price and GST as the bill, lowers what is owed) of kind `shortage`, takes no stock out because the goods never came in, and cannot exceed the shortage recorded on the receipt less earlier shortage notes (400 `over_shortage`). API: `shortage: true` on `POST /purchase-returns`, `GET /purchase-bills/:id/shortages`.
Files: `packages/db/src/schema.ts` (purchase_returns.kind), `packages/db/migrations/0137_purchase_return_kind.sql` and snapshot, `apps/api/src/services/purchasing.ts`, `purchasereports.ts`, `routes/purchasing.ts`, `apps/api/test/purchasereports.test.ts`, `apps/web/components/purchase/ReturnForm.tsx`, bill page, `packages/i18n/messages/*.json`.
Migrations: `0137_purchase_return_kind` (one column). NOT applied to a database.
Tests run: API and web typecheck clean; i18n check 6990 keys. New API test written, NOT run.
Not verified: against a database or in a browser; a shortage note is not yet counted separately in the supplier claims report.
Next step: quote comparison; then Accounting items.

## 2026-11-10 Claude Code: Purchase order approval limit
Roadmap item: Purchase module (PO approval limits).
Changed: Settings > Approvals has a new "Purchase order approval" limit (empty means none). A purchase order above the limit raised by someone without the purchase approve right is saved as waiting. Nothing can be received or billed on a waiting or rejected order (409 `order_not_approved`). Someone with the approve right (the owner, admin) is never held up. The order page shows a banner with Approve and Reject (reject needs a reason and cancels the order). API: `POST /purchase-orders/:id/decide`, `GET/PUT /settings/purchase-approval`.
Files: `packages/db/src/schema.ts` (companies.purchase_approval_limit; purchase_orders.approval_status, approved_by, approved_at, approval_note), `packages/db/migrations/0136_purchase_order_approval.sql` and snapshot, `apps/api/src/services/purchasing.ts`, `routes/purchasing.ts`, `apps/api/test/poapproval.test.ts`, `apps/web/components/purchase/OrderApproval.tsx`, `PurchaseLimit.tsx`, order page, approvals settings page, `packages/i18n/messages/*.json` (`poApproval.*`).
Migrations: `0136_purchase_order_approval` (columns only, no new tables; existing RLS applies). NOT applied to a database.
Tests run: API and web typecheck clean; i18n check 6986 keys. API `poapproval.test.ts` written, NOT run.
Not verified: everything against a database or in a browser; a bill raised with order lines but without the order id is not blocked by the approval check.
Next step: quote comparison and a debit note per shortage.

## 2026-11-10 Claude Code: Purchase, order match panel and supplier scorecard
Roadmap item: Purchase module (ordered, received and billed match; supplier scorecard).
Changed: The purchase order page now shows "Ordered, received and billed": each line with ordered, received and billed quantities, order rate against the quantity-weighted billed rate, and a plain line on each thing to look at (billed more than received, received but not billed, rate differs with its cost, short, damaged, on quality hold, not yet received), with an overall Matched, Still open or Needs a look. New page Purchase > Suppliers > Supplier scorecard: per supplier over a date range, orders, on time % (receipt date against the order's expected date; orders without one are left out), in full % (received against ordered), short or damaged %, claim value, average days to deliver, and billed rate against ordered rate %. No single score is invented.
Files: `apps/api/src/services/purchasereports.ts`, `routes/purchasing.ts` (`/purchase/match`, `/purchase/supplier-scorecard`), `apps/api/test/purchasereports.test.ts`; `apps/web/components/purchase/OrderMatch.tsx`, `app/(app)/purchase/orders/[id]/page.tsx`, `app/(app)/purchase/supplier-scorecard/page.tsx`, `lib/modules-nav.ts`; `packages/i18n/messages/*.json` (`purchaseMatch.*`, `scorecard.*`).
Migrations: none. Tests run: web tests 19 passed; API and web typecheck clean; i18n check 6966 keys. API `purchasereports.test.ts` written, NOT run (no database).
Verified: nothing against a database or in a browser.
Not verified: the SQL of both reads; bills raised without an order line link do not count toward the billed rate of a line.
Next step: purchase order approval limits, quote comparison, a debit note per shortage (new tables or a flag on purchase returns).

## 2026-11-09 Claude Code: Purchase, ordered/received/billed matching rules (domain only)
Roadmap item: Purchase module (three-way match).
Changed: `packages/domain/src/purchasematch.ts` decides, for a purchase order line, whether it is matched, open or an exception (billed more than received, billed rate differs from the order with its cost, short, damaged, on hold, not yet received). Pure rules with 6 tests that really ran and passed. NOT yet wired: no API endpoint, no screen.
Files: `packages/domain/src/purchasematch.ts`, `packages/domain/test/purchasematch.test.ts`.
Migrations: none. Tests run: domain 6 passed. Not verified: everything beyond the pure rules.
Next step: `GET /purchase/match?orderId=` reading order, receipt and bill lines, a panel on the purchase order page, then supplier scorecard, PO approval limits, quote comparison and a debit note per shortage.

## 2026-11-09 Claude Code: GST, GSTR-1 amendments and GSTR-3B side by side
Roadmap item: GST (after the research; GSP stays a demo adapter).
Changed: (1) Amendments to earlier supplies. A correction to an invoice (B2BA), credit or debit note (CDNRA) or B2C summary (B2CSA) from an earlier month can be recorded against the return that reports it. It names the original and carries the corrected values; the tax is worked from the rate and checked (right heads for intra or inter, within a rupee of the rate, buyer GSTIN valid, original from an earlier month). They appear in that return's GSTR-1 JSON as `b2ba`, `cdnra`, `b2csa` and in the summary count. An amendment cannot be added or removed once that return's workpaper is filed. (2) GSTR-3B side by side. Five lines (outward tax, input credit available, reversed, net, cash to pay) by tax head: the ERP's figure, what the portal pre-filled and what was finally filed, typed in, with the difference. Saving these figures is kept apart from the workpaper, so it never reopens a review.
Files: `packages/domain/src/gstr1amend.ts`, `gstr3bcompare.ts` and tests; `packages/db/src/schema.ts` (`gst_compare_figures`, `gstr1_amendments`), `packages/db/migrations/0135_gst_compare_and_amendments.sql` and its snapshot; `apps/api/src/services/gstamend.ts`, `routes/gst.ts` (`/gst/amendments`, `/gst/gstr3b/compare`), `services/returns.ts`; `apps/api/test/gstamend.test.ts`; `apps/web/components/gst/Amendments.tsx`, `ThreeBCompare.tsx`, `app/(app)/gst/returns/page.tsx`; `docs/gst-practice-garment-distributor.md`; `packages/i18n/messages/*.json` (`gstamend.*`, `gstcompare.*`).
Migrations: `0135_gst_compare_and_amendments` (two tables with row-level security and grants). Generated with drizzle-kit, no drift reported afterwards. NOT applied to any database (Docker engine is down).
Tests run: domain `gstr1amend.test.ts` (6) and `gstr3bcompare.test.ts` (3) passed for real; domain build, API and web typecheck clean; i18n check 6932 keys. API `gstamend.test.ts` written, NOT run.
Verified: the pure rules. Nothing against a database or in a browser.
Not verified: the migration applying; the endpoints and screens; the B2BA, CDNRA and B2CSA keys against the current offline tool.
Decisions: GSTR-1A is not a separate return in the product (see the research doc). The compare figures are typed, not fetched from the portal.
Inventory updated: no.
Next step: GSTR-9 and GSTR-9C check against the FY 2024-25 changes; then Purchase items (scorecards, approval limits, quote comparison, three-way match, debit note per shortage).

## 2026-11-09 Claude Code: GST, three-year filing window and input credit driven by GSTR-2B
Roadmap item: GST (after the research in `docs/gst-practice-garment-distributor.md`; GSP stays a demo adapter).
Changed: (1) GSTR-1 and GSTR-3B now carry `timeBar` (due date, last day = due date plus three years, barred or not). The returns page shows it for both returns, in red when the window has closed. Uploading, filing through the provider, and marking a manual workpaper "filed" are refused with 409 `return_time_barred` for a barred period. Viewing a barred period still works. (2) GSTR-3B takes `basis=books` (default) or `basis=2b`. On the 2B basis the Table 4(A)(5) credit is the lower of the books and the statement per head for matched bills, less credit and debit notes on the statement, and the screen lists what is held back and why: queried with the supplier, statement says not available, on the statement with no bill in the books, bill in the books but not on the statement. With no statement imported it falls back to the books and says so. The returns page has a switch for the basis.
Files: `packages/domain/src/gstfiling.ts` (due dates, time bar, `itcFrom2b`), `packages/domain/test/gstfiling.test.ts`, `apps/api/src/services/returns.ts`, `apps/api/src/routes/gst.ts`, `apps/api/test/gstfilingrules.test.ts`, `apps/web/app/(app)/gst/returns/page.tsx`, `packages/i18n/messages/*.json` (`gstfile.*`).
Migrations: none.
Tests run: domain `gstfiling.test.ts` 6 passed (really run: pure rules); API and web typecheck clean; i18n check 6877 keys. API test `gstfilingrules.test.ts` written, NOT run (no database).
Verified: the rules in isolation. Nothing in a browser.
Not verified: the endpoints and the page against a database; standard monthly due dates only (quarterly QRMP dates and state or notified extensions are not modelled); the research items still marked CONFIRM (late fee cap, Rule 36(4) text, July 2026 lock of Table 4(A)).
Decisions: the time bar applies to filing, not to viewing. The 2B basis is opt-in so existing returns do not change.
Inventory updated: no.
Next step: GSTR-1 amendments (B2BA, CDNRA, B2CSA) and the three-column 3B comparison (ERP, portal pre-filled, accountant's final) which need two small tables.

## 2026-11-09 Claude Code: Inventory, "available to promise" on the stock summary
Roadmap item: Inventory module; first step of the retailer cycle part 1 (availability), using data that already exists.
Changed: On today's stock summary (all godowns), each item now shows On hand, On hold (stock sitting in a quality-hold godown), Promised on orders (open sales order balance), Available to promise (on hand less on hold less promised; red with an "Oversold" tag when below zero) and Coming on purchase orders (open purchase order balance). The note says orders count for the whole business and do not reserve stock yet. API: `stockSummary` with `includeCommitments=true` also returns `heldQty`, `incomingQty`, `availableQty`, `oversold`.
Files: `apps/api/src/services/inventory.ts`, `apps/api/test/sales.test.ts` (new assertion), `apps/web/app/(app)/inventory/stock/page.tsx`, `packages/i18n/messages/*.json` (`stock.held/promised/available/incoming/oversold/availabilityNote`).
Migrations: none.
Tests run: API and web typecheck clean; i18n check 6864 keys. The sales test assertion is NOT run (no database).
Verified: nothing in a browser.
Not verified: the figures against a real database; how the wider table looks.
Decisions: no reservation yet. Reservations by variant and date, backorders, bins and pick lists are still not started (see section 8 of the status inventory).
Inventory updated: no.
Next step: Inventory documents (transfers, counts) trail; then Accounting pieces that need no staff input; GST last.

## 2026-11-09 Claude Code: Masters window, Customers and Suppliers lists, side drawer for add and edit
Roadmap item: Masters module (core modules, UI).
Changed: The Masters menu now starts with a group "Everyday masters": Customers, Suppliers, Items, Styles, Chart of accounts, Employees, Price lists (these also stay in their working section; they are the only screens listed twice). New pages `/masters/customers` and `/masters/suppliers` show the sundry debtors and sundry creditors accounts the way a shop thinks of them (phone, city, GSTIN, credit limit, balance; search by name, GSTIN, phone or city) with "New customer" and "New supplier" that preselect the right group. They are the same accounts the ledgers, bills and receipts already use, so nothing is duplicated. Adding or editing a ledger, customer, supplier or item now opens a side drawer (Esc or the shade closes it, Tab stays inside, focus returns to the button, a sticky Save bar, and a warning before unsaved typing is thrown away) so the list stays in view. The Masters page (`/masters`) is now the same searchable window as Reports and Utilities. The generic lists (brand, fabric, season and so on) keep their fast inline row editing on purpose, since people type many of them in one go.
Files: `apps/web/lib/modules-nav.ts` (`MASTER_SHORTCUTS`), `apps/web/components/Drawer.tsx`, `apps/web/components/accounts/ChartOfAccounts.tsx`, `apps/web/components/inventory/ItemsManager.tsx`, `apps/web/app/(app)/masters/page.tsx`, `masters/customers/page.tsx`, `masters/suppliers/page.tsx`, `apps/web/test/menu-destinations.test.ts`, `packages/i18n/messages/*.json` (`accounts.customers/suppliers/new`, `drawer.discard`, `hub.findMaster`, `navmenu.group.masters.main`).
Migrations: none.
Tests run: web tests 19 passed (the duplicate-screen test now allows only the declared everyday masters, each in Masters plus at most one other section); web typecheck clean; i18n check 6858 keys.
Verified: nothing in a browser yet.
Not verified: the drawer's look, focus behaviour and the discard prompt in a real browser; saving a customer or item from the drawer; the other masters (styles, price lists, employees) still use their own forms and were not moved to the drawer.
Decisions: customers and suppliers stay accounts (no new table). Drawer applied to the two highest-use masters first.
Inventory updated: no.
Next step: Inventory registers and stock screens; then a pass over Sales and Purchase list pages; then the sweep.

## 2026-11-09 Claude Code: Purchase document trail and post-save "What next?"
Roadmap item: Purchase module, the same "what leads to where" fix as Sales.
Changed: Every purchase document (purchase order, goods receipt, supplier bill, return to supplier) shows a trail at the top: Purchase order > Goods receipt > Supplier bill > Payment, with every document as a link, "Skipped" for steps left out, one line on what the document does to stock and accounts, returns to the supplier, and where the money stands (paid in full, unpaid, part paid with the amount due). The purchase order page has one main button (Receive goods) and "Book bill without receiving" under More. The bill page has Pay supplier as the main button while money is owed (opens the existing bill-wise payment screen for that supplier). After saving an order, receipt or bill the form lands on the document with a "saved" note: what happened, and What next (receive goods, book supplier bill, pay supplier, print labels, create another). The trail strip is now one shared component (`FlowTrail`) used by Sales and Purchase. New API endpoint `GET /purchase/flow?kind=&id=` (permission purchase.view); read-only.
Files: `apps/api/src/services/purchaseflow.ts`, `apps/api/src/routes/purchasing.ts`, `apps/api/test/purchaseflow.test.ts`; `apps/web/lib/purchase-flow.ts`, `apps/web/components/flow/FlowTrail.tsx`, `apps/web/components/purchase/PurchaseFlowBar.tsx`, `PurchaseForm.tsx`, `ReceiptForm.tsx`, `apps/web/components/sales/SalesFlowBar.tsx`; purchase detail pages for orders, receipts, bills, returns; `apps/web/test/purchase-flow.test.ts`; `packages/i18n/messages/*.json` (`purchaseFlow.*`).
Migrations: none.
Tests run: web tests 19 passed; web and API typecheck clean; i18n check 6849 keys. API test `purchaseflow.test.ts` written but NOT run (no database; Docker engine would not start). It joins the final sweep with `salesflow.test.ts`.
Verified: nothing in a browser yet.
Not verified: `/purchase/flow` against a real database (trail from order, receipt, bill and return; part and full payment; return lowers what is owed; other business gets 404); how the strip and note look.
Decisions: payments are found through bill allocations on the bill's voucher, the same way as Sales receipts. Return documents (debit notes) are shown beside the trail, not as a step.
Inventory updated: no.
Next step: master list and add/edit drawer; Inventory registers.

## 2026-11-09 Claude Code: Home shortcuts, status chips on registers, Reports and Utilities windows
Roadmap item: Home, shared register and section windows (core modules, UI).
Changed: Home now opens with "Your shortcuts" (the screens pinned with the star in any menu panel, with their F-keys, plus a Manage link to My Menu) and "Continue where you left off" (pages opened lately on this device); the alerts box is called "Needs attention". Every register built on the shared table (sales, purchase and others) shows status chips with counts above the rows (All, Posted, Cancelled and so on) when it has more than one status. Reports is now one window built from the same list as the Reports menu: a search box, a jump list of groups (Sales, Purchases, Stock, Books, Planning, Tax, Records, Other) and a star on every report to pin it to Home. A new Utilities page (`/utilities`) uses the same window. The Reports and Utilities menu panels have an "Open as a page" link.
Files: `apps/web/components/launcher/HomeShortcuts.tsx`, `apps/web/app/(app)/dashboard/page.tsx`, `apps/web/components/data/DataTable.tsx`, `apps/web/components/nav/ModuleWindow.tsx`, `ModuleFlyout.tsx`, `apps/web/app/(app)/reports/page.tsx`, `apps/web/app/(app)/utilities/page.tsx`, `packages/i18n/messages/*.json` (`home.*`, `table.status/all`, `hub.*`, `navmenu.groups/openPage`).
Migrations: none.
Tests run: web tests 15 passed; web typecheck clean; i18n check 6822 keys. Full sweep deferred by the owner until all modules are built.
Verified: nothing in a browser yet (database is down, see the Sales trail entry).
Not verified: how Home, the chips and the two windows look; the old curated Reports grouping ("by the question it answers") is replaced by grouping by origin module.
Decisions: GST goes last (a GSP will be used later); Accounting stays on hold; tests run as one sweep at the end.
Inventory updated: no.
Next step: Purchase trail (order, inward challan, bill, payment) like the Sales one; master list and add/edit drawer look; Inventory registers.

## 2026-11-09 Claude Code: Sales document trail ("what leads to where") and post-save "What next?"
Roadmap item: Sales module, fixing the confusion between quotation, order, delivery order, challan, invoice and receipt.
Changed: Every sales document (quotation, sales order, delivery order, delivery challan, invoice, credit note) now shows a trail at the top: Quotation > Sales order > Delivery order > Delivery challan > Sales invoice > Payment. Each step lists the real documents as links, says "Skipped" for steps that were left out and "Not yet" for steps not reached, and a line says in plain words what this document does to stock and accounts. The invoice trail also shows the money: paid in full, unpaid, or part paid with the amount still due, plus any credit notes. The sales order page has one main button (Create delivery challan) and the other routes (Create delivery order, Invoice without delivery) under More. The invoice page has Receive payment as the main button while money is owed (it opens the existing receive-payment screen for that customer) and the four print options in one Print menu. After saving a quotation, order or invoice the form now lands on the document with a green "saved" note: what was saved, what it did, and What next (create sales order / create delivery challan / receive payment, print, create another). New API endpoint `GET /sales/flow?kind=&id=` (permission sales.view) finds the whole trail from any one document; it only reads.
Files: `apps/api/src/services/salesflow.ts`, `apps/api/src/routes/sales.ts`, `apps/api/test/salesflow.test.ts`; `apps/web/lib/sales-flow.ts`, `apps/web/components/sales/SalesFlowBar.tsx`, `SavedBanner.tsx`, `ActionMenu.tsx`, `SalesForm.tsx`, `QuotationDetail.tsx`; `apps/web/components/purchase/DocDetail.tsx` (new `flow` slot); sales detail pages for orders, invoices, deliveries, delivery-orders, credit-notes; `apps/web/test/sales-flow.test.ts`; `packages/i18n/messages/*.json` (`salesFlow.*`).
Migrations: none.
Tests run: web tests 15 passed (trail steps, receive-payment link, menu); web typecheck clean; i18n check 6808 keys; API typecheck clean. The API test `salesflow.test.ts` was written but NOT run: Docker Desktop's engine would not start on this machine (the docker-desktop WSL distro stayed stopped), so there was no database.
Verified: nothing in a browser yet; this is code, typechecked and unit tested only.
Not verified: the `/sales/flow` endpoint against a real database (the full trail from every document, part and full payment, credit note, other business gets 404); how the trail and banner look; Proforma pages deliberately have no trail.
Decisions: the trail is read-only and found from the links already in the data, so no migration. Receive payment needs accounts.create. Next-step buttons stay on each page; only orders and invoices were restructured for now.
Inventory updated: no.
Next step: start Docker Desktop, run `cd apps/api && npx vitest run test/salesflow.test.ts`, then look at the pages in the browser.

## 2026-11-09 Claude Code: rail and panel menu (12 sections, no Transactions)
Roadmap item: Phase 0 navigation, first slice of the UI rebuild (design from the Lovable export, accounting content untouched).
Changed: The desktop menu is now a slim dark rail (77 px) with 12 sections, in this order: Home, Masters, Inventory, Purchase, Sales, Accounting, GST, CRM, Financial planning, Administration, Reports, Utilities. A click opens an overlay panel (644 px) with its own search, a "Create new" grid with the real F-keys (F8 sales invoice, F9 purchase bill, F6 receipt, F5 payment, F4 contra, F7 journal), groups with "Show all" past 8 entries, and a star that pins to Home (shared with My Menu through /me/menu). Esc, an outside click or choosing an entry closes it; focus returns to the rail; arrow keys walk the entries; Tab stays inside. Transactions is gone (its entries moved into Sales, Purchase, Inventory, GST). Manufacturing and Projects are hidden from the menu (screens and search unchanged). People is in Administration, Analytics in Financial planning, Tax and compliance in Accounting. The 113 greyed "Soon" entries are removed. Labels lose "(Wh)" and "(D.O)" and use sentence case. One tone per section (`--mod-*` for panels, `--modr-*` for the dark rail). The language switcher and theme switch moved to the header on wide screens. Phone and tablet keep the bottom navigation and drawer, now fed from the same data.
Files: `apps/web/lib/modules-nav.ts`; `apps/web/components/nav/ModuleRail.tsx`, `ModuleFlyout.tsx`, `usePins.ts`; `apps/web/components/Shell.tsx`, `MobileNav.tsx`; `apps/web/app/globals.css`; `apps/web/test/menu-destinations.test.ts`; `packages/i18n/messages/*.json` (new `navmenu.*` strings, English placeholders in the other languages).
Migrations: none.
Tests run: menu test 11 passed; typecheck clean; i18n check 6771 keys; Impeccable detector found nothing.
Verified in a browser (signed in as the local test owner): panel opens from the rail, search filters, no-match state, arrow keys, Esc returns focus, pins save through the API (after the fix that disables the star until pins load), no horizontal overflow at 1440, 1280, 1024 and 375, phone bottom navigation and More sheet.
Not verified: screenshots (the browser pane was hidden, so nothing was looked at visually); dark theme; non-English languages; keyboard only use of the hover-to-switch; screen reader behaviour.
Decisions: rail shows "Planning" and "Admin" as short names (full names in the panel and tooltip); pins are loaded once in the shell; the closing-stock journal stays off.
Inventory updated: no.
Next step: Home (pinned, recent, needs attention) and tab dots in the new tone; then the Sales document flow bar and the post-save "What next?" screen; then the Reports and Utilities window.

## 2026-11-09 Claude Code: review fixes after Codex's Phase 0 and Phase 1 work
Roadmap item: housekeeping and stabilisation before the menu rebuild.
Changed: (1) Added the missing drizzle snapshot `0134_snapshot.json`, so the next `drizzle-kit generate` no longer re-creates the landed-charge tables (checked: "No schema changes"). (2) The sales test no longer hard-codes 2026-11-07 for the open-order stock summary, which only allows today's date. (3) The language switcher is back after login: in the rail footer on desktop and in the phone More sheet (it had been removed from the signed-in shell). (4) The closing-stock journal is switched off by default (`ENABLE_STOCK_CLOSE_JOURNAL=true` turns it on) because after the first journal the profit and loss and balance sheet go stale until the next one: with no opening stock, one more sale after the journal showed gross profit 1,200 instead of 1,000 and a balance sheet out by 200. The tie-out report still works and now says posting is off. (5) Em dash placeholders in Fixed Barcode, GSTR-1 transactions and two docs replaced.
Files: `packages/db/migrations/meta/0134_snapshot.json`; `apps/api/test/sales.test.ts`; `apps/api/src/routes/inventory.ts`; `apps/api/test/stockclosedisabled.test.ts` (new), `stockphase1.test.ts`, `stockcostcoverage.test.ts`; `apps/web/components/LanguageSwitch.tsx`, `Shell.tsx`, `MobileNav.tsx`; `apps/web/app/(app)/reports/stock-ledger-reconciliation/page.tsx`; `apps/web/components/gst/Gstr1Transactions.tsx`, `inventory/FixedBarcode.tsx`; two docs.
Migrations: none.
Tests run: `sales.test.ts` 24 passed; `stockclosedisabled`, `stockphase1`, `stockcostcoverage` 8 passed; typecheck of api and web clean. Full suite not rerun after these edits.
Verified: drizzle reports no drift after the snapshot; the statements problem was reproduced with a throwaway probe test on 9 Nov (deleted).
Not verified: language switcher in a browser; phone More sheet; behaviour when `ENABLE_STOCK_CLOSE_JOURNAL=true` with opening stock (the close is refused with `opening_stock_balance_mismatch` until the opening value is also entered in the Stock-in-Hand ledger, and the trial balance double counts opening stock until the first close).
Decisions: Phase 1 was built before the Phase 0 gate and before the CA agreed the valuation method; left as built, but the journal is off. Accounting stays paused until the staff describe the process.
Inventory updated: no.
Next step: rebuild the menu as a slim rail with a flyout panel (design from the Lovable export), 12 sections, no Transactions, no greyed entries; then the Reports and Utilities windows.

## 2026-11-06 Codex: Phase 0 menu route ownership
Roadmap item: Phase 0(a), navigation and billing destination.
Changed: The web mega-menu gives repeated screen routes one home tab, prioritizing the owning module. The POS billing screen is listed under Sales.
Files: apps/web/lib/modules-nav.ts, docs/product-status-inventory.md, docs/distributor-brief-mapping.md, docs/BUILD_LOG.md.
Migrations: none.
Tests run: none.
Verified: No browser or role-based interaction was run.
Not verified: Runtime menu behavior, role visibility, staff acceptance, and the Phase 0 exit gate.
Decisions: Domain-specific tabs own repeated routes. Setup and transaction tabs keep destinations not owned by a specific module.
Inventory updated: yes, recorded as partly built and not yet accepted.
Next step: Review menu reachability in the browser for representative roles, then continue with Phase 0(b), the manual filing mode setting.
Graph refresh failed with exit 1: error: uv trampoline failed to canonicalize script path

## 2026-11-07 Codex: prevent GST pages crashing on API failures
Roadmap item: UI/UX defect follow-up, GST and TCS server error handling.
Changed: GSTR-1 summary aggregation now tolerates missing payloads; GST returns failures stay inside the app shell with retry. E-invoice alerts no longer take down the whole GST workspace, and show an unavailable message in their own panel. TDS and TCS master pages have in-app retry error states.
Files: `apps/web/app/(app)/gst/returns/page.tsx`, `apps/web/app/(app)/gst/returns/error.tsx`, `apps/web/app/(app)/gst/workspace/page.tsx`, `apps/web/components/gst/GstWorkspace.tsx`, `apps/web/app/(app)/accounts/tds/error.tsx`, `apps/web/app/(app)/masters/tcs-tax/error.tsx`, `docs/HANDOFF-UI-NAV-2026-11-07.md`, `docs/BUILD_LOG.md`.
Migrations: none applied. `0130_tcs_section_settings.sql` creates the table used by the TCS section settings endpoint. Vercel's API build configuration does not run migrations automatically.
Tests run: none, per owner's instruction to defer testing. `npm run typecheck -w @varchasv/web` passed. `git diff --check` passed.
Verified: Source confirms the null-summary crash path and typecheck passes. The hosted API's database exception was not present in the supplied frontend log.
Not verified: Fix on the hosted page, actual cause of the TCS 500, actual cause of the e-invoice alerts 500, production migration state, browser checks, automated tests, deployment status after this commit.
Decisions: Do not mask the TCS endpoint failure with fake defaults or apply a production migration without verifying the migration ledger. `0130` is a likely missing dependency for TCS settings; inspect API-side exception first. The e-invoice alert failure needs its own API-side log.
Inventory updated: no.
Next step: Read the redacted Vercel API function exception and check the production migration ledger; apply only the pending migrations using the privileged migration URL, then revisit the endpoints.

## 2026-11-07 Codex: correct GST error message lookup
Roadmap item: UI/UX defect follow-up, GST error state.
Changed: Corrected the global translation lookup to `common.errors.generic`, where the English catalog defines the message.
Files: `apps/web/app/(app)/gst/returns/page.tsx`, `docs/HANDOFF-UI-NAV-2026-11-07.md`, `docs/BUILD_LOG.md`.
Migrations: none.
Tests run: none, per owner's instruction to defer testing. Web typecheck and Vercel deployment checks passed for the preceding null-safety change; this key path is verified in the message catalog.
Verified: Catalog contains `common.errors.generic`.
Not verified: New deployment for this follow-up; underlying production TCS and e-invoice API 500s; browser behavior.
Decisions: Keep the user-facing failure generic and correct the namespace instead of exposing the internal translation key.
Inventory updated: no.
Next step: Confirm the latest web deployment and inspect migration status for the TCS API failure if API logs become available.

## 2026-11-07 Codex: apply hosted GST/TCS schema migrations
Roadmap item: production repair for the TCS settings and GST work endpoints.
Changed: Applied the pending database migrations after owner approval. The hosted database had stopped at 0126, while deployed code expected 0127–0134. This included the GST filing-method column and TCS settings table that current API queries use.
Files: `docs/HANDOFF-UI-NAV-2026-11-07.md`, `docs/BUILD_LOG.md`.
Migrations: hosted `0127_gst_workpapers.sql` through `0134_receipt_landed_charge_allocations.sql` applied using the approved owner connection. No credentials were printed.
Tests run: none, per owner's instruction to defer tests. Read-only migration/schema verification passed. API unauthenticated route probes return 401 as expected, so they verify route registration but do not exercise tenant queries.
Verified: Hosted migration ledger now includes 0127–0134; `tcs_section_settings` exists, RLS is on, `varchasv_app` has SELECT, and `gst_settings.filing_method` exists. Vercel web and API checks were green for code commit `9f091ea`.
Not verified: Authenticated calls to the TCS, GST workspace, and GST returns endpoints after the migration; actual page load with the user's session.
Decisions: Applied all pending migrations in order, as explicitly approved, to bring the database schema to the version expected by the deployed code.
Inventory updated: no.
Next step: Reload the four signed-in pages (`/accounts/tds`, `/masters/tcs-tax`, `/gst/workspace`, `/gst/returns`). If any still returns 500, inspect the new timestamped API failure and fix that independent cause.

## 2026-11-07 Codex: screenshot-matched section and feature navigation
Roadmap item: UI/UX redesign, shared app shell and register presentation (validation deferred by owner).
Changed: Rebuilt desktop navigation as a dark top-level section rail, adjacent light subsection/feature list, and main content view. Added distinct Reports and Utilities sections and ordered the requested modules. Register tables now show compact numbered rows, per-column filters, search, Excel export, and print; sales date controls sit in the filter band. Accounting/GST behavior was not changed.
Files: `apps/web/components/Shell.tsx`, `apps/web/components/data/DataTable.tsx`, `apps/web/components/sales/SalesList.tsx`, `apps/web/lib/modules-nav.ts`, `docs/superpowers/plans/2026-11-07-vyapar-inspired-uiux.md`, `docs/superpowers/specs/2026-11-07-vyapar-inspired-uiux-spec.md`, `docs/ui-ux-redesign/PROGRESS.md`, `docs/HANDOFF-UI-NAV-2026-11-07.md`, `docs/BUILD_LOG.md`.
Migrations: none.
Tests run: none, per owner's instruction to defer testing. `npm run typecheck -w @varchasv/web` passed. `git diff --check` passed. `npm run build -w @varchasv/web` stalled after starting and was interrupted; no build result.
Verified: TypeScript check; fast-forward push to `main` at `cc134a0`.
Not verified: Browser layout and navigation, print preview, Excel output, automated tests, production build, deployment.
Decisions: Home remains the `/dashboard` destination. Manufacturing and Projects stay as additional Varchasv sections after the exact requested list. Screens without a route remain disabled Soon entries.
Inventory updated: no, this is UI presentation work.
Next step: During the planned test phase, review navigation and representative registers at desktop, tablet, and phone widths, then confirm print and export output.

## 2026-11-06 Claude Code: handoff documents
Roadmap item: housekeeping, before Phase 0.
Changed: Added the shared handoff set so Claude Code and Codex can alternate without losing state: `docs/HANDOFF.md`, this log, `docs/prompts/` (a resume prompt for each tool), a copy of the roadmap at `docs/roadmap-and-build-schedule.md` (em dashes removed), a pointer in `AGENTS.md`. Added `gst_workpapers` to `TENANT_TABLES` in `packages/db/src/schema.ts` (the list is currently unused; backups pick tables from `information_schema`, so the new table is already included in exports).
Files: `docs/HANDOFF.md`, `docs/BUILD_LOG.md`, `docs/prompts/*`, `docs/roadmap-and-build-schedule.md`, `AGENTS.md`, `packages/db/src/schema.ts`.
Migrations: none.
Tests run: none for this change. `packages/db` rebuilt cleanly.
Verified: nothing beyond the file edits.
Not verified: nothing in this entry depends on running code.
Decisions: the roadmap is the plan to follow; the inventory is the dated truth about status. Owner asked that tools take turns because Claude Code's weekly allowance is running out, so Codex continues first.
Inventory updated: no.
Next step: Phase 0 of the roadmap (week 1 and 2). Suggested first slice: one billing destination plus the "filing method: manual" company setting that hides the simulator GSP card. See `docs/distributor-brief-mapping.md`, section 6, for acceptance criteria.

## 2026-11-06 Claude Code: audit of the seven main modules
Roadmap item: Phase 0, input.
Changed: no code. Requested all 146 screens reachable from the Masters, Transactions, Sales, Purchase, Inventory, Accounting and GST tabs as the owner of the local test business.
Files: findings recorded in `docs/distributor-brief-mapping.md` ("Audit run") and `docs/product-status-inventory.md`.
Migrations: none.
Tests run: full API suite, 670 of 673 passed (3 failures in `scheduledchanges.test.ts` and `insights-crm.test.ts`, both pass alone).
Verified: all 146 screens return 200 with no error text and none is slow. This is a smoke test: roles, phone layouts and business rules were not tested.
Not verified: behaviour of screens that had no data in the test business (delivery orders, LR, repairs, samples and others).
Decisions: none.
Inventory updated: yes (new file `docs/product-status-inventory.md`).
Next step: fix the integrity page text, remove the duplicate menu entries, decide the six tiles with no screen.

## 2026-11-06 Claude Code: GST manual-filing pack
Roadmap item: accounting and GST schedule, weeks 1 to 2 (partly done early), plus Phase 7 inputs.
Changed: GSTR-3B now includes tables 3.2, 4 (imports, ISD, reversals, reclaim, ineligible, net, shortfall), 5 and 5.1 with typed figures; ITC per books is compared with the imported GSTR-2B; a prepared, reviewed, filed record with ARN, filing date and proof exists for GSTR-1 and GSTR-3B; a GSTR-1 Excel for the GSTN offline tool and a GSTR-2B Excel reader were added. Nothing is sent to the portal.
Files: see `docs/HANDOFF.md`, section 3, "Built on 6 November".
Migrations: `0127_gst_workpapers.sql`, applied to the local database.
Tests run: `gstmanual.test.ts` (10 tests) with `sales`, `gstwork`, `gstwork2` (46 passed together); full suite 670 of 673.
Verified: save, review, record filing with ARN and date ran in the browser against the local test business; the page fits a 375px phone width; the 2B Excel reader and the GSTR-1 sheets ran once on a hand-made workbook.
Not verified: GSTN offline tool acceptance of the GSTR-1 workbook; portal acceptance of the 3B JSON keys for 3.2, 5, 5.1; 4(D) labels; placement of reclaimed credit in 4(A)(5); a real GSTR-2B Excel. The accountant has not reviewed any figure.
Decisions: reclaimed credit goes to 4(A)(5) (accountant to confirm); debit notes in a 2B Excel are skipped and counted.
Inventory updated: yes, section 7 of `docs/product-status-inventory.md`.
Next step: load the GSTR-1 workbook in the current offline tool and record the result; get a real GSTR-2B Excel and JSON; review the 3B tables with the accountant.

## 2026-11-06 Codex: Phase 0 route and GST readiness
Roadmap item: Phase 0(a), billing route ownership; Phase 0(b), manual GST filing method; Phase 0 integrity-text fix.
Changed: Repeated menu routes have one home module, with Billing under Sales. Companies default to manual GST filing; the portal connection and filing actions are hidden in manual mode. The optional provider mode is explicitly labeled as a simulator. Fixed the two raw integrity translation keys, a mobile export button overflow, duplicate IDs that left one notes field unlabeled, and two brittle API test expectations. Updated the performance fixture for the current apparel demo data.
Files: `apps/web/lib/modules-nav.ts`; `apps/web/app/(app)/gst/returns/page.tsx`; `apps/web/app/(app)/reports/integrity/page.tsx`; `apps/web/components/gst/DownloadXlsx.tsx`; `apps/web/components/gst/Filing.tsx`; `apps/web/components/gst/GstSettingsForm.tsx`; `apps/web/components/gst/ManualFiling.tsx`; `apps/api/src/routes/gst.ts`; `apps/api/scripts/load-test.ts`; `apps/api/test/commwiring.test.ts`; `apps/api/test/crosstenant.test.ts`; `apps/api/test/gstmanual.test.ts`; `packages/db/src/schema.ts`; `packages/db/migrations/0128_gst_filing_method.sql`; locale message files; `docs/HANDOFF.md`; `docs/BUILD_LOG.md`; `docs/distributor-brief-mapping.md`; `docs/product-status-inventory.md`.
Migrations: `0128_gst_filing_method.sql`, applied to the local database; existing companies default to `manual`.
Tests run: Root `npm test`, 674 API tests across 120 files and 305 domain tests passed; the 11 security tests in that suite passed. `npm run typecheck` passed before the last UI edits; API and web package typechecks passed after their latest code edits. API and web production builds passed; the web build generated 183 routes. `npm run check -w @varchasv/i18n` passed with 6,673 keys across 12 locales. `flutter test` passed 251 tests with 3 skipped; `flutter analyze` reported no issues. The local load test ran seven API scenarios at one connection for one second each, with zero request errors or non-2xx responses; GET p50 latency ranged from 20 to 192 ms and invoice POST p50 was 121 ms. `graphify query` and `graphify update .` were attempted; both failed with `uv trampoline failed to canonicalize script path`.
Verified: Signed into the production web app as a synthetic owner. `/pos/billing` appeared once in the Sales menu plus the launchpad shortcut. Saved both GST methods; manual mode hid portal and OTP actions, while provider mode showed the demo-only notice. Settings, returns and integrity pages fit at 375px. Browser assertions found no duplicate IDs, unlabeled controls, horizontal overflow or raw integrity translation keys after the fixes. Regression, system and exploratory checks covered these representative flows.
Not verified: Owner, staff and accountant UAT; complete reviewed sale and purchase paths; all repeated menu routes and roles; current GSTN offline-tool or portal acceptance of the generated GST files. The load run is a local one-connection sanity check, not a production capacity benchmark. No penetration test was run. Browser smoke covered representative screens, not all 183 routes.
Decisions: Manual filing remains the default. Provider mode remains a labeled simulator and does not send data to GSTN. Synthetic local data only. The owner explicitly authorized commit and push.
Inventory updated: yes, sections 7 and 8 of `docs/product-status-inventory.md`; Phase 0 state updated in `docs/distributor-brief-mapping.md`.
Next step: Finish the Phase 0 gate by completing staff-role sale and purchase acceptance, re-auditing the remaining repeated routes and missing menu tiles, and obtaining accountant review of current GST exports. Keep Phase A closed until the client CA confirms the stock valuation policy.

## 2026-11-06 Codex: follow-up bug audit
Roadmap item: Phase 0 navigation and test reliability follow-up.
Changed: No code changes were needed. Confirmed all 187 active module-menu destinations map to app pages and no destination is repeated across tabs. The six menu items previously called missing-screen tiles, along with other future items, are intentionally rendered as disabled `Soon` entries without hrefs. The earlier intermittent API test failures did not recur.
Files: `docs/HANDOFF.md`; `docs/distributor-brief-mapping.md`; `docs/BUILD_LOG.md`.
Migrations: none.
Tests run: `npx vitest run test/scheduledchanges.test.ts test/insights-crm.test.ts`, 2 files and 18 tests passed. A static route check found 187 enabled menu hrefs, zero duplicates, and zero hrefs without a page. `graphify query` failed with `uv trampoline failed to canonicalize script path`.
Verified: Static navigation coverage and route uniqueness; `MegaMenu` renders no-screen items as `aria-disabled` text rather than links.
Not verified: The cause of the earlier intermittent test failures remains unknown; the full suite passed in the previous turn and both affected files passed together here.
Decisions: Keep disabled `Soon` entries visible until the owner decides which to build or remove. No active route error was found to fix.
Inventory updated: no; no feature status changed.
Next step: Obtain the owner's decision on the six named `Soon` entries, then complete staff sale and purchase acceptance and accountant review before closing Phase 0. Keep Phase A closed until the client CA confirms the stock valuation policy.

## 2026-11-06 Codex: repair Graphify and specify six menu features
Roadmap item: tooling / Phase 0 menu destinations.
Changed: Repaired the Graphify launcher by reinstalling graphifyy 0.9.61 into its expected uv tool environment, including the optional SQL grammar. Updated graphify-out/.graphify_python to that environment. The graph can now be queried and incrementally updated. The owner approved the client-focused design and implementation plan for the six menu destinations.
Files: docs/BUILD_LOG.md; approved design in docs/superpowers/specs/2026-11-06-six-menu-features-design.md; plan in docs/superpowers/plans/2026-11-06-six-menu-features.md; Graphify outputs in graphify-out/ (generated).
Migrations: none.
Tests run: `graphify query "tcs"` passed; `graphify explain "tcs.ts"` passed; `graphify update .` completed after SQL support was installed.
Verified: The stale launcher embedded a Python path under `AppData\Roaming\uv\tools\graphifyy`, but `uv tool list` showed no tool environment. The expected Python file was absent. After reinstall, the CLI query and explain commands worked and update completed with 63,951 nodes, 79,387 edges, and 774 communities. The second update no longer skipped SQL migrations.
Not verified: Graphify still warns that `apps/api/test/tenantsafety.test.ts` and `apps/varchasv/linux/runner/my_application.h` have syntax constructs its extractor does not model. Graphify community labels were not refreshed with an LLM.
Decisions: The owner approved Ledger Posting Defaults (future postings only), centrally controlled statutory TCS rates with per-company applicability, and box contents as variant+quantity packaging metadata with no stock movement. No product code changed yet.
Inventory updated: no.
Next step: Implement the approved features in test-first slices.

## 2026-11-07 Codex: Phase 1 inventory and cost foundation (implementation complete)

Roadmap item: Phase 1 stock and cost foundation. The product defaults follow documented Indian inventory valuation and audit-control research. CA availability is not a coding prerequisite; review of a particular entity's framework, opening balances, and live close policy remains a go-live safeguard.
Changed: Kept periodic purchase-ledger accounting; defaulted interchangeable goods to moving weighted average with FIFO as a company choice; excluded recoverable GST from cost; locked valuation method after stock activity; added stock cost coverage, stock-register-to-Stock-in-Hand reconciliation, and an approval-gated audited closing-stock journal. Receipt costing now supports shared freight and other inward charges with source document, recoverable GST, direct/weight/volume/net-value/unit basis, validated per-line allocations, and allocation detail in the audit trail. Today's stock summary also shows company-wide unfulfilled order quantity for visibility; it does not reserve stock or allocate by warehouse/date. Existing count, quality-hold, and transfer-in-transit workflows remain available.
Files: inventory and purchasing API routes/services; receiving, sales, stock-audit, stock-cost-coverage, and Phase 1 API tests; stock page, stock-cost-coverage and stock-ledger-reconciliation pages, closing-stock UI and receipt form; navigation and web menu test; `packages/db/src/schema.ts`; migrations `0133_receipt_landed_cost.sql` and `0134_receipt_landed_charge_allocations.sql`; local font imports and packages; English menu-label and locale-loader fixes; `docs/india-inventory-valuation-practice.md`, roadmap, inventory status, and this log.
Migrations: `0133_receipt_landed_cost.sql` and `0134_receipt_landed_charge_allocations.sql` applied to the local development database.
Tests run: Full API suite passed (125 files, 702 tests) with four Vitest workers. The full root run's other test tasks passed, including 305 domain tests and the i18n check (6,686 keys × 12 locales); the web menu test passed (6 tests). A first 125-worker root run had timing-sensitive failures in `sync.test.ts` and `crosstenant.test.ts`; both files passed alone, and the complete API suite then passed with lower worker concurrency. All five workspace typechecks passed. `npm run build` passed and generated 191 web routes. `git diff --check` passed.
Verified: Migration and receipt allocations against the local database; invalid allocations are rejected; recoverable GST is excluded; the source and allocation basis reach the audit trail; integrated purchase acceptance receives five pieces, posts supplier and freight bills separately, and reconciles register value to Stock-in-Hand with an approved closing journal. Partial deliveries reduce the visible open-order balance; historical reports exclude today's commitments. The six approved menu destinations loaded at 375px and 1536px with document width equal to viewport width. Browser save/role-specific interactions were not exercised because the test browser session was screen-locked; API tests cover permission denial, cross-company and tenant isolation. No staff acceptance or entity-specific CA review was performed.
Remaining: Full lot-cost margin reporting, a complete free/reserved/held/in-transit/on-hand/incoming identity check, and warehouse/date reservation allocation are later roadmap work. Phase 0's staff and GST acceptance gate is separate and remains open. Entity-specific accounting review is required before relying on live financial-close figures.
Inventory updated: yes, sections 8 and 11 of `docs/product-status-inventory.md`, the Phase A/Phase 1 status in `docs/distributor-brief-mapping.md`, and the build schedule.
Next step: Commit and push this completed code slice to the authorized branch. Continue with later reservation and lot-margin work; keep Phase 0 and live-book review listed as separate acceptance gates.

## 2026-11-06 Codex: Fixed Barcode destination
Roadmap item: Phase 0 six menu destinations, first implementation slice.
Changed: Added the Fixed Barcode destination under Inventory, listing active goods without a code, search and selection, selected-only assignment through the existing EAN-13 endpoint, and a handoff to the existing label editor after assignment. Added text in all 12 locales. The label handoff uses session storage so a large selection is not placed in the URL.
Files: `apps/web/app/(app)/inventory/fixed-barcode/page.tsx`; `apps/web/components/inventory/FixedBarcode.tsx`; `apps/web/app/(app)/inventory/labels/page.tsx`; `apps/web/components/inventory/Labels.tsx`; `apps/web/lib/menu.tsx`; `apps/web/lib/modules-nav.ts`; `apps/web/test/menu-destinations.test.ts`; `packages/i18n/messages/*.json`; approved six-feature spec and plan.
Migrations: none.
Tests run: The new menu test failed before implementation as expected, then passed (1 test). Existing barcode API tests: 6 passed. Web typecheck passed. `npm run check -w @varchasv/i18n` passed with 6,686 keys across 12 locales. Web production build passed and generated 184 routes, including `/inventory/fixed-barcode`.
Verified: At 375px, selected one synthetic demo item, assigned its barcode using the existing API, and confirmed the item and `Print 1 labels` action in the existing label editor. Viewport and document widths were both 375px; no browser console errors.
Not verified: Other users' permission behavior and a physical label printer; existing API permission checks remain the enforcement boundary.
Decisions: Continue to use the existing barcode generator and label editor; preserve selection in same-tab session storage.
Inventory updated: no; six-feature implementation is in progress.
Next step: Implement Ledger Posting Defaults, then TCS settings/report, then packaging-only box records.
# 2026-11-15 Codex: reconciliation saves and balance review

Changed: Reproduced the reason/owner error by delaying the owner PATCH while the reason PATCH finished. Serialized reconciliation actions, kept controls disabled until saves finish, and captured selected values before queued work. Delayed-save browser checks passed in source and installed demo.

Accounting format: Added statement opening/closing controls, configurable matching date window and amount tolerance, immutable preparation balances and ledger fingerprint in the started event, decimal-safe balance bridge, separate timing/proposed/approved adjustments, unexplained residual, period movement labels, explanation/reference notes, print action, preparer/reviewer history and independent review of balance-backed runs. Statement control totals and out-of-period lines are checked. Approved journals belonging to the run are verified and excluded from stale-books comparison; unrelated changes, altered or cancelled adjustments invalidate the preparation. Legacy runs without statement balance evidence remain transaction-only. Reasons and owners never silently post accounting entries.

Demo: Updated only reconciliation modules, related new labels and optional scheduler scope in `E:\Varchasv Demo`, preserving other installed modules and original-file backups. `scripts/build-demo-reconciliation.mjs` compiles from the same source and checks this installed build's module identities. A content-hashed client asset and route manifest update prevent immutable browser caches from retaining the old screen. This is a version-specific maintenance tool, not a general installer builder. Final verification used the installed demo on normal ports 4100/3100 with caching enabled: the new asset loaded, the balance view and Print action rendered, no JavaScript errors occurred, and viewport/document width were both 375px. Temporary verification servers were stopped.

Tests: Full API suite passed, 149 files and 784 tests, before the review correction. After review, focused reconciliation, scheduler, CRM and control suites passed, 6 files and 31 tests; the balance tests also verify within-period approved write-offs and cancellation. Web/domain focused checks and API/web typechecks passed. Production web build passed with webpack, 208 pages. Catalogue check passed, 7,800 keys across 12 locales. Source and installed demo balance screens fit at 375px, document width 375px. Separate-reviewer and signed supplier-payable behavior are API-tested.

Test stability: Reproduced shared-database scheduler interference, where a run for one QA business processed three changes. Added optional business scope and used it in scheduler tests; unscoped cron behavior remains unchanged. Fixed the journal-control test's date fixture so Sunday execution does not falsely flag its plain comparison entry, while keeping that entry recent.

Delivery: Main checkout was fast-forwarded to the already fetched origin/main after owner approval. Existing UI edits were preserved and conflicts resolved; the safety stash remains available. Recorded the owner's main-checkout/main-branch and source/demo synchronization rule in AGENTS.md. Only the explicitly requested migration documents were committed, `1ef9445`. No push was made. Application changes remain uncommitted.

Limits and remaining work: This is a customer/supplier balance reconciliation slice, not completion of the entire module backlog or accountant certification. New accounting labels have English fallbacks in other locales and remain on NEEDS-TRANSLATION.txt. Real statement/GST files, entity-specific CA review, ledger redesign, final navigation choice, other editor/POS phone layouts, the remaining distributor/accounting/WhatsApp modules and parked F work remain open. G-Retail still needs the owner's demo backup; Mulltiply still needs API answers. No real customer records or external messages were used in verification.

## 2026-11-15 Codex: ledger statement redesign
Roadmap item: A1; ledger portion of A3; new-string portion of A4.
Changed: ledger date/search/type/side filters, full-period opening/debit/credit/closing control, monthly totals, original running balances under filtering, CSV and phone cards. Account creation and posting rules retained. Added scoped demo deployment script preserving unrelated installed features and making digest backups. Translated 61 ledger/reconciliation keys across 11 additional languages.
Files: packages/domain/src/ledger-statement.ts; apps/web/components/accounts/LedgerStatement.tsx; ledger page; accounting route; ledger tests; i18n catalogues; scripts/build-demo-ledger.mjs.
Migrations: none.
Tests run: domain ledger 5 passed; ledger-export/accounting API regression 13 passed; API and web typechecks passed; i18n 7824 keys x 12 languages passed; exact translated key/ICU parity passed.
Verified: installed demo CSV HTTP 200 with full closing 23250.30 and filtered Freight movement 1250.20 retaining original running balance 38250.30. Widths 375/768/1024/1440 without horizontal overflow; print table and hidden phone cards. Deployment second dry run produces no changes.
Not verified: accountant acceptance, native-speaker review, real customer data, full production rebuild in this slice. Existing reports navigation precedes content on phones and remains part of A3.
Decisions: main checkout and main branch only. No commit or push in this slice.
Inventory updated: A-F tracker and product inventory.
Next step: A2 candidate review and A3 compact phone report navigation, then remaining editors/POS.

## 2026-11-15 Codex: Part A phone completion and navigation reconciliation
Changed: retained previously approved navigation from cc134a0; fixed dynamic phone row labels, excluded hand-built responsive tables, added collapsible report navigation, wrapped GST/HR/sales/shift fields, made POS split payment readable and quantity controls full-width. Removed payment focus autofill after browser reproduction of 50 becoming 10550; corrected source/demo bill stores cash50 + UPI55 for total105 and zero change. Fixed demo sales action margin overflow.
Verification: 57 route/width checks in source and 57 in installed demo passed (19 routes, widths375/768/1440). Voucher added-row labels, report toggle and synthetic POS saved bill checked. 43 focused API tests and14 web tests passed; web typecheck passed; production webpack build passed208 pages after sandbox EPERM rerun. No real GST files or accountant acceptance.
Demo: scripts/build-demo-part-a.mjs preserves unrelated modules, verifies versions/hashes, backs up originals and updates immutable client/CSS assets and references. IPv6 Docker/WSL port overlap diagnosed; demo source/installed launcher pinned to127.0.0.1 with IPv4-first Node resolution. Unrelated listeners left running.
Inventory updated: feature-delivery-A-F.md, part-a-acceptance.md, product-status-inventory.md. English only; LLM deferred.
Delivery: main checkout/main branch, no application commit or push. A5/A6/A8 remain external gates. Next: obtain accountant review, actual2B Excel/JSON and authorized G-Retail backup; continue B only under roadmap direction.

## 2026-11-15 Codex: begin Part B, comparison hardening
Owner direction: A5/A6/A8 on hold, proceed with B, English only, LLM deferred. Automation remains a roadmap requirement; financial amounts use deterministic controls.
Changed: existing five-line ERP/portal/accountant 3B comparison recalculates differences as values are edited, rejects malformed submitted amounts before any database update, preserves blank vs zero, and exports current comparison CSV. Source and installed demo synchronized via scripts/build-demo-gst-compare.mjs with original backups and new client asset.
Verification: domain4 tests passed (new validator test failed before implementation); API gstamend/gstmanual16 tests passed; API/web typechecks passed. Demo375px: invalid abc disabled save;0.01 immediately showed Portal+0.01, saved and read back; invalid API request400 retained saved data; downloaded gstr3b-comparison-102026.csv and inspected columns. Synthetic GST-registered QA business only.
Research: GST primary guide https://tutorial.gst.gov.in/userguide/returns/Create_and_Submit_GSTR3B.htm consulted. Captured portal comparison never updates portal figures. Accountant acceptance remains held.
Remaining B: B11 needs deeper tests for per-bill cumulative ITC caps and note direction; current helper treats all notes as reductions, a B17 gap. B12-B15 missing tables/details/calculation still open; B16/B17 coverage incomplete; B18/B19 pending verification/completion. Do not claim entire B finished.
Delivery: no schema migration, commit or push. Main checkout and branch maintained.
