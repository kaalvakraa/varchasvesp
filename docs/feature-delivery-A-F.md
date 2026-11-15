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
| B11-B15 | ERP/portal/accountant 3B comparison; 2B-driven ITC; 3.1.1; composition/UIN 3.2; 6.1 detail; 5.1 interest | Implementation inventory and real-file/accountant acceptance required. |
| B16-B17 | GSTR-1 amendments/GSTR-1A; broader 2B sections and IMS | Existing amendment/import code needs gap review and end-to-end acceptance. |
| B18 | Manual filing setting | Existing manual default/simulator gating must remain explicit and be regression-checked. |
| B19 | GSTR-9/9C, GSTR-4, approval workflow | Partial existing annual/approval work; verify applicability and missing workflows. |

## C: distributor phases

| IDs | Work | State |
| --- | --- | --- |
| C20 | One billing destination, fewer headers, role queues | Open workflow review. |
| C21-C24 | Valuation policy, stock-to-ledger tie-out, lot landed cost, lot margins | Stock/cost foundation exists; complete remaining lot-cost margin and acceptance gaps. |
| C25-C30 | Variant/date availability, reservations, backorders, credit exposure, order timeline, colour-size grid | Existing reservation/order features require behavior and failure-path gap review. |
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
