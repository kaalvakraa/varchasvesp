You are redesigning the interface of Varchasv ERP, a web ERP for Indian apparel and general wholesale and retail businesses. This message replaces any earlier instruction. Keep the visual language of the current preview (dark navy rail, white panels, blue primary button, soft grey page) and improve it as described below. Build a running preview with realistic sample data, and also give me the files listed in section 12.

Do not ask me questions. Where something is unclear, choose the most conventional option and list your assumptions at the end.

## 1. Who uses it and where

- Users: counter staff, godown staff, a sales coordinator, the owner, and an accountant. Most work all day on one screen with a keyboard, so speed and density matter more than decoration.
- Business: an apparel distributor in Guwahati selling to retailers across Assam and nearby states, with a large godown. Use this for sample data: styles such as shirts, kurtas and denim, sizes S to XXL, colours, retailers in Guwahati, Jorhat, Dibrugarh, Silchar, Tezpur, and suppliers in Ludhiana, Tiruppur, Surat and Kolkata.
- Screens: desktop 1366 to 1920 wide is the main case. Also design tablet (768 to 1279) and phone (under 768).
- India: amounts as ₹ with lakh and crore grouping (₹14,34,667.00), dates as 08 Nov 2026, financial year 2026-27 (April to March), GSTIN, HSN, place of supply, e-way bill, LR number.
- Writing: sentence case, plain words, no jargon, no exclamation marks, and never use an em dash anywhere in the interface or in your copy. Use a comma, a colon or a full stop.

## 2. The menu: keep your behaviour, change the content

Keep exactly what your current preview does: a slim dark rail with an icon and a label per section; clicking a section opens a white panel over the page, anchored to the rail; the panel has a header (icon, name, one-line description, close button), a search box that is focused on open with an Esc hint, a "Create new" grid with shortcut keys, and grouped lists; a star on a list item pins it to Home; Home has a greeting, four summary cards, a Pinned grid, and "Continue where you left off"; open screens appear as tabs above the page; the top bar has the business switcher with financial year and date, a global search (Ctrl K), a New button, an assistant button, a notification bell and the user.

Changes:

1. There is no "Transactions" section. Every entry screen lives inside its own module's panel under "Create new", and every list lives under that module's groups. Each list or report appears in exactly one section. A Create new item opens the new-document screen of a list that lives in the same section. Do not repeat a screen in two sections.
2. The rail has these 12 sections in this order: Home, Masters, Inventory, Purchase, Sales, Accounting, GST, CRM, Financial planning, Administration, Reports, Utilities. Not Manufacturing, Projects, People, Analytics or Tax and compliance as separate items: People is inside Administration, Analytics is inside Financial planning, Tax and compliance is inside Accounting.
3. The rail must fit a 720 px tall window without clipping. Use 56 px items; if the window is shorter, let the rail scroll with a visible fade. Show the active section with a left accent bar. Collapse to icons only under 1280 px.
4. Never show greyed out, locked or "coming soon" entries. If an entry is not in the lists below, it does not exist.
5. Panel behaviour:
   - Opens on click, closes on Esc, on clicking outside, or after choosing an item. Clicking the same rail item again closes it.
   - Typing in the search box filters Create new and all groups at once, highlights matches, and Enter opens the first match. Arrow keys move through results. If nothing matches, show "Nothing in Sales matches 'xyz'" and a button "Search everywhere" that opens the global search.
   - Panel width about 720 px on desktop, with Create new in two columns and the groups in two columns. Groups that have more than 8 items show the first 6 and "Show all 14".
   - The star pins to Home. A pinned item shows a filled amber star. The footer says "Star an item to pin it to Home".
   - Shortcut keys appear as small keycaps on the right of Create new items and are real: F8 sales invoice, F9 purchase bill, F6 receipt, F5 payment, F4 contra, F7 journal. Do not invent others.
   - Each item may show a small count badge when there is work waiting, for example "Receivables 42" or "Receiving and inspection 3". Use sample numbers.
   - Each panel footer has "See [module] reports" which opens the Reports panel already filtered to that module.
6. Home: keep your design. Add one card named "Needs attention" under the summary cards, listing up to five items with an amount or count and a link: overdue invoices over 60 days, stock below the minimum, bills waiting for approval, delivery challans not yet invoiced, goods received but not yet matched to a bill. Each row has one action link.

### Menu content (use these labels exactly)

**Home**: My menu, All actions, Dashboard, Business insights, Assistant, Chat.

**Masters**
- Company and finance: Company, Financial years, Ledger posting defaults, TCS tax master, Expense categories, Account categories, Regions, Countries, Customer sub-categories, Remarks, Transporters.
- Products: Colours, HSN codes, Godowns and stores, Departments, Manufacturers, Brands, Products, Item groups, Fabric, Sleeves, Neck, Fit, Seasons, Season master, Style attributes, Gender, Types, Sub-category 9, Sub-category 10, Materials, Processes.
- Sales and customers: Counter settings, Order types, Sales return reasons, Lead sources.
- Tools: All masters, Merge duplicates.

**Inventory**
- Create new: Stock adjustment, Opening stock, Stock transfer, Stock count, Re-pack box, Re-open box.
- Stock: Stock summary, Styles, Items, Stock adjustments, Stock transfers, Branches and share-out, Serial numbers.
- Counting: Stock counts, Stock audit, Stock losses, Reset physical stock.
- Barcodes and prices: Image catalogue, Barcode labels, Fixed barcode, Barcode search, Re-labelling, Rate updation, Mark-up bands, Minimum and maximum stock.
- Stock finance.

**Purchase**
- Create new: Purchase bill (F9), Purchase order, Inward challan, Purchase return.
- Documents: Purchase orders, Inward challans, Receiving and inspection, Purchase bills, Purchase returns.

**Sales** (the full flow is in section 5)
- Create new: Sales invoice (F8), Counter bill, Sales order, Quotation, Delivery challan, Delivery order, Credit note, Receipt (F6), Sample issue.
- Wholesale documents, in the order of the flow: Quotations, Proforma invoices, Sales orders, Delivery orders, Delivery challans, Sales invoices, Credit notes, LR and transport, Goods on approval, Samples out, Sample receive, Shop-in-shop setup.
- Counter: Counter billing, Counter bills, Returns and exchanges, Alterations, Tailoring, Service desk, Repair and tailoring customers.
- Customers: Inquiry log.
- Pricing and incentives: Price lists, Store prices, Item discount setup, Promo master, Loyalty members, Salesman targets, Commission rules, Item commission setup.

**Accounting** (structure only, keep it simple)
- Create new: Payment (F5), Contra (F4), Journal (F7). Receipts are entered from Sales (Receipt, F6).
- Books: Vouchers, Account master, Bill-wise receipt.
- Banking: Bank master, Card receipt, Bank rules, Reconciliation.
- Tax: TDS master.

**GST**: GST workspace, GST returns, GST compliance, Exports, GST slab exceptions, GST journal voucher, Tax master.

**CRM**: Leads, Follow-ups, SMS, Bulk messenger, Message templates.

**Financial planning**
- Planning: Working capital, What-if planning.
- Analytics: Business intelligence, KPI dictionary.
- Period: Day close.
- Assets and expenses: Asset register, Depreciation, Income-tax depreciation, Expense claims, Travel claims.

**Administration**
- Access: Users, Approvals, Sensitive changes, Internal controls, Lock by document kind, Dated changes, User parameters, Audit log.
- People: Salesmen, Employee KYC update, Holidays, Absent and late, Attendance machines, Leave applications.
- Payroll: Monthly salary, Professional tax report, Stipend payment, Advance and loan requests, Payroll parameters.
- People masters: Designations, Employee departments.

**Reports**
- Sales and receivables: Sales register, Daily sales, Discount register, Receivables, Interest report, Sales order register, Shop-in-shop sales.
- Purchases and payables: Payables.
- Stock: Stock cost coverage, Stock-to-ledger tie-out, Stock ageing, Fast and slow movers, Stock posting check, Colour-size report.
- Books: Cash book, Trial balance, Final accounts, Balance sheet, Cash flow statement, TCS report.
- Planning: Owner's view, Balance transfer, Integrity check, Checks.
- Tax: MSME report.
- Other: Registers and ratios, All reports, Report builder, Saved reports, Store results, Profitability, User activity.

**Utilities**: My devices, Database backup, Import data, Day book master.

## 3. The feature window: how a screen where people work is laid out

Design these five window types as reusable layouts. They share one frame: the page header, the tab strip of open screens, then the work area. Define the components once and use them everywhere.

### 3.1 Document window (invoice, order, challan, purchase bill, credit note, receipt)
Anatomy, top to bottom:
1. Header row: document name and number ("Sales invoice INV/26-27/00418"), a status chip (Draft, Posted, Cancelled), the date, and on the right the primary action and a "More" menu.
2. The document flow bar (section 5.2) for sales documents; the equivalent for purchase documents.
3. Party block: customer or supplier selector with a side panel to the right showing outstanding amount, credit limit, overdue amount, last invoice date and last rate for the item in focus. Credit problems show as a coloured line with the reason, never a blocking popup.
4. Line grid: spreadsheet-like. Columns: serial, item (type to search by name, code or barcode), colour and size when applicable, quantity, unit, rate, discount percent, GST percent, amount. Keyboard: Enter moves to the next cell, Tab to the next field, Insert adds a row, Delete removes it, F2 edits, Ctrl+Enter saves. Rows are 36 px. Money is right aligned with tabular figures. A style with sizes opens a compact size-by-colour entry grid instead of one row per size.
5. Totals block at the bottom right: taxable value, CGST, SGST or IGST, round off, grand total, amount in words. A line shows the effect: "Stock goes out when this is posted" or "Stock is not affected" and "Customer owes ₹x after this".
6. Sticky action bar at the bottom: Save as draft, Save and post (primary), Save and new, Cancel. Show unsaved changes with a dot in the tab.
7. States to design: new, editing a draft, posted (read only with a visible "Edit as new copy" and "Cancel invoice" in More), cancelled, validation errors (summary at top plus inline), saving, saved.

### 3.2 Register window (list of documents)
Filter band (date range with presets: today, this month, this quarter, this year, custom; party; status; search), column headers with sort and per-column filter, row hover actions, bulk selection with a bar showing count and total, totals footer, compact numbered rows, Excel and print buttons, saved views, a "New" button top right with the shortcut key. Clicking a row opens the document in a new tab. Empty state says what the list is for and offers the New button.

### 3.3 Report window
Header with the report name and a one-line description of what it answers. Filter band: period with presets and "Compare with last year", branch or godown, party or item filters that depend on the report. Body: summary tiles when useful, then the table with grouping by a chosen column, expandable groups with subtotals, sticky header and a totals footer, drill down on every amount to the source documents, a chart toggle (bar or line) when the report has a time axis. Actions: Excel, PDF, Print, Email, Save this view, Schedule. Show the date and time it was generated, the filters applied, and an "as of" note. States: loading skeleton, empty ("No sales between 01 Nov and 08 Nov 2026"), error with retry. Print layout is a separate A4 design with the business name, report name, period, page numbers and the filters.

### 3.4 Master window (items, parties, ledgers, brands)
A list on the left with search and filters; clicking a row opens a right-hand drawer (about 520 px) with tabs for the groups of fields, an audit line "Last changed by Asha on 07 Nov 2026", and Save and Cancel. "New" opens the same drawer empty. Show duplicate warnings while typing a name or code. Bulk actions on selected rows: archive, change group, print labels.

### 3.5 Utility and settings window
Used for Import data, Database backup, My devices, Day book master and the settings pages. Pattern: a short explanation, the steps as a numbered stepper when there is a sequence, one primary action per step, a results log with counts (created, skipped, failed) and a downloadable error file, and a separated "Danger zone" for actions that cannot be undone, each needing a typed confirmation. Show who ran the action and when.

## 4. Shared behaviour

- Tabs: opening a screen from the menu or a list opens it in a tab; opening the same document twice focuses the existing tab. Tabs show an unsaved dot. Right click offers Close, Close others, Pin. A "2 open" menu lists them all.
- Keyboard: Ctrl K global search, Esc closes panels and dialogs, F-keys as in section 2, Alt+Left goes back. Show a "?" cheat sheet.
- Every list and report remembers its filters per user.
- Permissions: sections and items the user cannot use are hidden, not greyed. Design one example with a limited "Godown staff" role that sees only Inventory, Purchase receiving and Stock counts.
- Notifications bell: list with type, time and a link, and "Mark all read".
- Language: English now, but design every label to survive being 40 percent longer (Hindi, Assamese, Bengali). No fixed-width labels.
- Accessibility: contrast AA, visible focus rings, targets at least 44 px on touch, everything reachable by keyboard.

## 5. Sales: fix the document flow (this is the most important part)

Today, staff get lost after creating an invoice because the screens do not say where a document came from or what comes next, and a sales order shows three equal buttons (Deliver, Delivery order, Invoice).

### 5.1 The flow and the words
Quotation, then Proforma invoice (optional), then Sales order, then Delivery order (optional instruction to the godown), then Delivery challan (goods leave the godown), then Sales invoice (the bill), then Receipt (money in). A credit note and a return are raised against an invoice or a challan.

Use these plain explanations as help text under each name and in tooltips:
- Quotation: a price offer. Nothing is reserved or billed.
- Proforma invoice: an advance bill used to ask for payment. It is not a tax invoice.
- Sales order: the retailer's confirmed order. Stock is not reduced yet.
- Delivery order: an instruction to the godown to prepare goods. Optional. Stock is not reduced yet.
- Delivery challan: goods have left the godown. Stock goes out now. No bill yet.
- Sales invoice: the tax bill. The customer owes the amount and GST applies. If there was no challan, stock goes out with the invoice.
- Receipt: money received against one or more invoices.
- Credit note: reduces what the customer owes after goods come back or a rate is corrected.

### 5.2 The document flow bar (on every sales document)
A horizontal bar under the header with one step per document in the chain. Each step shows the name, the document number if it exists (a link), a status dot (done, current, not created, skipped), and the date. Steps that were skipped on purpose show "Skipped" with a short reason. Hovering a step shows the one-line explanation above. Example: Quotation Q/26-27/0031 done, Sales order SO/26-27/00112 done, Delivery order skipped, Delivery challan DC/26-27/00240 done, Sales invoice current, Receipt not yet.

### 5.3 One next step, not three buttons
Every document shows one primary button named for the next sensible step, and the other possible actions in a "More" menu:
- Sales order (open): primary "Create delivery challan". More: Create delivery order, Invoice without challan, Close order, Cancel.
- Delivery order: primary "Create delivery challan". More: Close, Cancel.
- Delivery challan (posted, goods not fully invoiced): primary "Create invoice from this challan". More: Record a return, Print challan, Cancel.
- Sales invoice (posted): primary "Receive payment" while unpaid; "Send to customer" once paid. More: Print or download (one menu with Invoice, Packing slip, Parcel labels, Box label), Add transport details (LR), Generate e-way bill, Generate e-invoice (when enabled), Create credit note, Cancel invoice.
Always show what each action will do in one line under the button label on hover, for example "Raises the bill for 120 pieces not yet invoiced on DC/26-27/00240".

### 5.4 After saving an invoice
Do not drop the user on a bare document. Show the saved invoice with a green banner: "Invoice INV/26-27/00418 saved. Total ₹1,18,500. Stock updated and ₹1,18,500 added to Rahman Traders." Then a "What next?" row of up to four cards, chosen by context:
1. Receive payment (opens the receipt window prefilled with this invoice).
2. Send to customer by WhatsApp or email.
3. Add transport details and generate the e-way bill (shown when the value or distance needs one).
4. Print or download.
Below it, a compact summary: customer, amount, due date (with "due in 30 days"), payment status chip, e-invoice and e-way bill status chips. On the right, the same document flow bar as a vertical timeline with a link to every related document, including the order it came from.
A "Save and new" path must stay available for fast billing.

### 5.5 Naming
Never show "Wh" or "(WH)" or "D.O" anywhere. The wholesale documents are called Sales order, Delivery order, Delivery challan, Sales invoice and Credit note. Counter sales are called Counter bill and sit under "Counter". Draw the difference between wholesale and counter as two groups in the Sales panel, not as suffixes.

## 6. Home
As in your preview, plus "Needs attention". The four summary cards are configurable: Sales today, To collect, Overdue, To pay. Pinned grid shows 12 items with their shortcut keys and an Edit mode with drag to reorder. "Continue where you left off" shows the last six screens and drafts, with a "Draft" chip on unsaved documents.

## 7. Phone and tablet
- Tablet: rail shows icons only; the panel opens as a drawer from the left; document windows stack the side panel below the party block; grids keep all columns with horizontal scroll inside the grid only.
- Phone: bottom navigation with Home, Sales, Purchase, Stock, More; "More" opens a sheet with the other sections; the panel becomes a full screen sheet; registers turn into cards with the amount and status on top; document lines become cards with large plus and minus buttons; the action bar sticks to the bottom; no horizontal page scroll at 375 px.

## 8. Visual rules
- Base text 14 px, labels 12 px, headings 18 and 22 px. One typeface family. Tabular numerals for all amounts. No decorative illustrations.
- Colours: navy for the rail, blue for primary actions, green for done and received, amber for waiting and warnings, red for overdue and errors. Chips use soft backgrounds with a darker text. Keep the same tokens everywhere and export them.
- Spacing on a 4 px grid. Table rows 36 px, touch rows 44 px. Panels have a soft shadow, cards have a 1 px border, no heavy gradients.
- Provide light mode first and dark mode second.

## 9. Sample data to show
At least: 14 sales invoices across three statuses, 6 sales orders, 4 challans, 5 purchase bills, 40 items with sizes, 25 retailers and 8 suppliers with realistic names, an invoice with a credit limit warning, an invoice with a size-by-colour grid, an order partly delivered, and a sales register report for 01 to 08 Nov 2026 with a comparison column.

## 10. Screens to build in the preview
1. Home (with Needs attention).
2. The panel for Sales, Purchase, Inventory, Reports and Utilities (the others can follow the same pattern with the content in section 2).
3. Sales order window, Delivery order window, Delivery challan window, Sales invoice window (new, then after saving with the "What next?" row), Credit note window, Receipt window.
4. Purchase bill window and Inward challan window.
5. A register window (Sales invoices) and a stock summary register.
6. A report window (Sales register) and its print layout.
7. A master window (Items) with the drawer.
8. A utility window (Import data stepper).
9. The same screens at tablet and phone width for Home, the Sales panel, a register and the invoice window.
10. A shortcut cheat sheet and the "Godown staff" limited-role view.

## 11. Do not
- Do not add sections, entries, fields or features that are not in this message.
- Do not use placeholder text such as Lorem ipsum, "coming soon" or "TBD".
- Do not use em dashes.
- Do not reduce information density to look lighter. Staff process hundreds of lines a day.

## 12. Deliverables
1. The running preview with all screens in section 10.
2. A single data file (erp-nav.ts) holding the sections, groups and items exactly as in section 2, each item with: label, route name, section, group, whether it appears in Create new, shortcut key, and a short description. I will wire this to my real routes.
3. A components list: the shared building blocks (rail, panel, tab strip, flow bar, line grid, totals block, action bar, filter band, report table, drawer, stepper) with their props and states.
4. A design tokens file (colours, type scale, spacing, radii, shadows).
5. A markdown spec per window type describing layout, keyboard behaviour and every state, written so a developer can implement it without seeing the preview.
6. A list of the assumptions you made.
