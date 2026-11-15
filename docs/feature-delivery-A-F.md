# A-F delivery tracker

Owner-authorised sequence, 15 November 2026. Build in the main checkout on main and apply relevant changes to the installed demo. Existing implementations must be checked before extending them. A coded route is not an acceptance result. No deadlines or external sign-offs are implied.

Current owner direction: English only for development and review. Further translation work is deferred; existing translations are retained.

## A: finish first

| ID | Work | Current delivery state |
| --- | --- | --- |
| A1 | Ledger redesign | Implemented in main and installed demo: searchable statement, date/type/side filters, full-period balance control, monthly totals, CSV, print and phone cards. Account creation retained. Plan: `superpowers/plans/2026-11-15-ledger-statement.md`. |
| A2 | Choose one of five navigation designs | Resolved from later approved handoff: dark section rail + light feature list + workspace, published in cc134a0. Retain that choice. See HANDOFF-UI-NAV-2026-11-07.md. |
| A3 | Phone layouts for remaining editors and POS | Delivered for audited scope in source and demo: shared editor labels, report toggle, GST/HR/sales controls and POS split-payment/shift layouts. 19 routes x 3 widths passed in each build; POS saved-bill flow verified. See part-a-acceptance.md for scope and limits. |
| A4 | Translate English-only strings | Ledger/reconciliation slice: 61 new keys translated into all 11 additional languages, ICU placeholders and catalogue parity checked. Further translation work deferred by owner: English only for now. |
| A5 | Accountant review of GST exports | On hold by owner. Review checklist retained in part-a-acceptance.md. |
| A6 | Real GSTR-2B Excel/JSON acceptance | On hold by owner. Actual Excel/JSON still required for acceptance. |
| A7 | Commit migration documentation | Done: two documents committed as `1ef9445` on main. |
| A8 | G-Retail connector | On hold by owner pending demo SQL Server backup. |
| A9 | Three flaky tests | Scheduler interference reproduced and isolated; affected suites pass. Full API run: 149 files, 784 tests; Sunday journal fixture also corrected. |

## B: GST and compliance

The updated main already includes parts of the GST work. Verify each item against its route, screen, tests and accountant acceptance before marking it delivered.

| IDs | Work | State |
| --- | --- | --- |
| B10 | ERP/portal/accountant 3B comparison | Existing five-line comparison hardened in source and demo: live Decimal differences, validation preventing silent amount loss, CSV export. Domain4/API16 tests passed; demo phone edit/save/rejection/download verified. Broader table coverage follows B12-B15. |
| B11 | 2B-driven ITC | Delivered in source: saved 2B basis, per-row accept/reject decisions, review blocked without an imported statement, reviewed bill-of-entry and eligible accepted ISD rows feed separate ITC tables. Tests: gst3b-details, gstwork, gstr2b-sections. Needs a real portal file (A6) for acceptance. |
| B12 | 3.1.1 ECO supplies | Delivered in source: operator and supplier-through-ECO taxable values with evidence reference; ECO tax is cash-only. Appears on the 3B page and in the detailed workpaper export. |
| B13 | 3.2 composition and UIN split | Delivered in source: per-customer category (regular, composition, UIN) classified from posted documents, separate rows. |
| B14 | 6.1 payment detail | Delivered in source: by tax head, credit by source, forward cash, reverse-charge, ECO, ITC shortfall, interest, late fee, captured cash ledger and additional cash required. IGST credit is applied to deficits first. Captured cash balances are typed figures, not a live portal ledger. |
| B15 | 5.1 interest | Delivered in source: actual delayed days, January 2026 minimum-cash benefit, portal floor, validation of dates and duplicate periods. Rule basis taken from current guidance at the time of build; accountant to confirm for the period. |
| B16 | GSTR-1 amendments and GSTR-1A | Delivered in source: B2BA, CDNRA, B2CSA, B2CL, exports, unregistered notes and cess; same-month sources refused; additions frozen after filing; separate GSTR-1A record with working JSON and signed liability difference. Migration 0150 adds the amendment kinds. |
| B17 | Broader 2B sections and IMS | Delivered in source: amendments, ISD, SEZ and bill-of-entry sections retained; IMS action captured by hand (nothing sent to the portal); rejected or pending bills cannot enter automatic ITC; unimplemented populated sections are reported. Real-file acceptance is A6. |
| B18 | Manual filing setting | Verified: defaults to manual, simulator only when chosen, unknown methods rejected; ARN, date and evidence required; figures lock once filed; reopening needs a reason. |
| B19 | GSTR-9, 9C, GSTR-4, approvals | Delivered in source: annual workpapers labelled as incomplete estimates, captured schedules and payment references, independent review, stale-data controls, filing record with lock and audited reopen, approvals re-checked at EVC request and filing. GSTR-4 is a composition estimate, not a filing-ready return. |

Verification on 16 November 2026 after merging into main (c36ad42): typecheck 6 of 6; domain 419 tests; web 46; API 820 of 822, the two failures being load timeouts that pass alone. Live check against the demo database: every B endpoint returns 200 and the GST returns page renders the 3.1.1, 6.1, 5.1, amendments, GSTR-1A and manual filing sections. The demo company has no invoices in the checked months, so calculations are evidenced by the synthetic-fixture tests only. Not claimed: accountant acceptance (A5), real GSTR-2B files (A6), or that any figure matches the live GST portal.

## C: distributor phases

| IDs | Work | State |
| --- | --- | --- |
| C20 | One billing destination, fewer headers, role queues | Open workflow review. |
| C21-C24 | Valuation policy, stock-to-ledger tie-out, lot landed cost, lot margins | Stock/cost foundation exists; complete remaining lot-cost margin and acceptance gaps. |
| C25 | Variant/date availability | Built (slice 2, migration 0152): `GET /availability?styleId or itemIds, asOf` returns per variant on hand, held (quality hold), reserved, free and incoming by day; pure rule `availableToPromise` in the domain package. Incoming counts only approved open purchase orders, on the supplier's confirmed date (`purchase_orders.confirmed_on`, set with `PUT /purchase-orders/:id/confirmed-date`) or else the expected date; an order past its expected date with no confirmed date counts for nothing, and one with no date at all is reported apart. The stock summary, backorder list and availability view share one `incomingLots` definition and now agree. The open-order quantity in the stock summary now uses the larger of delivered and invoiced, as reservations do. The audit's claim that reserved and open orders were subtracted twice was not found in the code: `availableQty` takes open orders off once and `freeToReserveQty` takes reservations off once; the two figures answer different questions. The stock summary itself still refuses a past date; the new route refuses the past too (stock cannot be promised backwards). Not built: availability by warehouse or bin, and a screen for the route (the sales grid still shows today's free and incoming). Tests: domain 10; API 5 availability tests plus the lapsed-hold sweep, all in `availability.test.ts` (16 tests in the file). |
| C26 | Reservations | Built (slice 1, migration 0151): per-item lock so two orders cannot over-reserve (concurrency test), reservation status held/picked/released with picked quantity, release with a reason, `reservation_events` history, confirm step, short pick takes the missing pieces off the reservation, hold dates with a release sweep (`POST /sales-orders/release-expired`), credit hold blocks reserving until an approver clears it. Not built: editing an order's lines (no order edit path exists; it needs its own design for price, tax and reservation effects), a scheduled run of the hold sweep (the endpoint exists, nothing calls it nightly), reservation stock identity checks (C46). |
| C27 | Backorders | Built (slice 2): `allocateIncoming` hands out free stock and each purchase order line once, earliest delivery date first, so one incoming quantity cannot cover two orders; the backorder report lists every short order line with order number, customer, the quantity covered, the date it can be promised and whether it comes from stock or a supplier order. `POST /sales-orders/:id/promise` stores those dates in `order_line_promises`; `PUT /sales-orders/:id/lines/:lineId/promise` stores a date given by hand, which is shown first. `POST /sales-orders/:id/lines/:lineId/substitute` swaps a line to another item of the same style with free stock and the same tax rate, only while nothing on the line is delivered or invoiced, and writes a history entry. Not built: a substitute that changes the line rate or tax, partial swap of part of a line, and customer-facing messages of the promised date. Tests: API 6 (2 on allocation, 4 on substitution rules, permissions and tenant isolation). |
| C28 | Credit exposure | Built: one exposure definition (bills owed, less unapplied receipts, plus orders not yet invoiced) shared by the order, challan and invoice checks and the exposure report; `GET /customers/:id/credit`; limit, exposure and room shown on the sales form; reason typed in a field, stored on the order with who approved; an invoice made from an order does not count that order twice. Tests: open orders counted, override needs sales.approve, reason required, overdue block, credit hold. |
| C29 | Order timeline | Built: `GET /sales-orders/:id/timeline` merges the order, credit decisions, reservation events, pick lists, challans, invoices and close/cancel, oldest first, tenant-scoped; shown on the order page. Not covered: promised-date changes (none are stored yet), receipts against the order. |
| C30 | Colour-size grid | Built apart from editing lines already on an order: the sales grid shows free-to-promise and incoming pieces under each box (slice 1); promise log `promises` (customer, optional order, WhatsApp/phone/visit/other, date, text, open/kept/broken) with `GET/POST /promises`, `PATCH /promises/:id` and a panel on the order page (slice 2). Not built: editing existing order lines as a grid. Tests: API 3 (create, list, status change, wrong customer, bad channel, permissions, tenant isolation). |
| C31-C36 | Bins, pick lists, scan verify, cartons/packing lists, dispatch, POD | Existing picking/packing/POD code needs integrated lifecycle acceptance and missing bin/dispatch work. |
| C37-C43 | Supplier terms, PO confirmation, scan receiving, shortage/damage, three-way match, scorecard, quotes | Existing receiving/purchase-flow code needs complete process and exception acceptance. |
| C44-C45 | Margin bridge, restock suggestions | Open completeness and cost-evidence review. |
| C46 | All reconciliation checks | Extend shared checks to double promises, stale availability, pick/pack variance, freight mismatch and the remaining lifecycle checks. |

## D: accounting

Reconciliation workbench: save race and balance review slice implemented in the previous turn. Continue BRS exception queue, proposed vouchers, BRS exports, import/conversion studio, document inbox, close cockpit, CA workpapers, templates/recurring/accruals, supplier statements, loans/capex forecasts, anomaly checks and scenarios. Existing recurring, close, banking and scenario modules require gap review before new work. Do not claim accountant approval from software tests.

## E: WhatsApp and AI

Continue provider-neutral promise lookup, price/credit checks and draft-order services; event outbox and consent registry; text/voice/photo intake; availability replies; dispatch/POD messages; reminders and collection priority; supplier messages; owner digest and margin explanations. Credentials and opt-in are required for live messages. Mulltiply adapter remains dependent on their API answers. Core ERP functions must remain usable without a provider.

## F: original discovery pack

F1 remains the separately scoped future pipeline: fulfilment sourcing, returns, carriers, buyer/supplier portals, marketplace settlements, Shopify/WooCommerce, customer 360, franchises, API/webhooks, ops, SaaS billing, workflows, merchandising/season/OTB/markdown, forecasting/AI, manufacturing/factory depth and traceability.

F2 remains the completion pipeline: location counts, ageing, serials/audit/cycle counts, sales-order repair, branch reports/prices, promotions/loyalty/commission, approval memo, delivery/GST journal/samples/LR/repacking, PDF/WhatsApp, purchase attributes, consignment, ledger reposting, interest/tax/TDS/TCS/numbering/cost centres, freight/fees, monthly/export/approval/close snapshots, shared reconciliation/bank formats, scoped permissions, test-business restore, device protection, mobile/dashboard rights, event webhooks, travel claims, drill-down, vertical/ledger views and current-date handling.

Map each F item to `apparel-plan.md` and `product-status-inventory.md` before implementation. The owner's instruction reopens development, but actual integrations, real-file acceptance and release gates remain distinct from coding.
