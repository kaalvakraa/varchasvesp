# C and D completion implementation plan

**Goal:** Finish the requested C gaps, then extend existing accounting modules for D without redesign.

**Architecture:** Keep the existing tenant-scoped domain, service and route boundaries. Deliver serial slices, reuse existing screens and accounting engines, and verify the installed demo separately.

**Spec:** Owner handoff of 16 November 2026 and docs/feature-delivery-A-F.md.

## Constraints

- Preserve local work. Work in main checkout. No push.
- English only. No paid APIs, AI, WhatsApp implementation or F pipeline.
- Preserve protected UI files and existing tokens.
- Decimal money, IST business dates, tenant RLS on new tables.
- Before committing: six package typechecks, domain, web and API suites; rerun failures alone.
- Each completed slice needs demo verification, both theme modes, honest tracker notes and explicit-path commit.

## Serial slices

- [x] C availability: add a dedicated screen consuming GET /availability; test menu registration. Verify existing historical stock behavior rather than duplicating it.
- [x] C order history: persist promised-date events and include receipts in timeline with tenant isolation tests.
- [ ] C freight and claims: rate cards, freight GST, linked credit notes and owner reminders without implementing live WhatsApp.
- [ ] C purchase controls: per-person approval limits, enforced supplier minimums and payment hold across recurring, journal and offline posting.
- [ ] C RFQ supplier response: scoped expiring token and public response page.
- [ ] C lots and closing stock: rejected hold allocation, POS return lot identity and journal cancellation.
- [ ] D gap audit: inspect banking, recurring, close, scenarios, imports, statements and documents before choosing changes.
- [x] D reconciliation: carefully port bulk assignment while retaining main's serialized save queue and balance review.
- [ ] D accounting extensions: exception queue, proposals, exports, import/conversion, inbox, workpapers, accruals, forecasts, anomalies and scenarios, split into individually tested slices after gap audit.

## First slice

Files: apps/web/app/(app)/inventory/availability/page.tsx, apps/web/lib/modules-nav.ts, apps/web/test/menu-destinations.test.ts, docs/feature-delivery-A-F.md.

1. Add failing menu reachability test and run it.
2. Implement item/date selection and display on-hand, quality hold, reserved, free and dated incoming with existing UI components.
3. Verify empty selection, future date, no-result and warehouse-scope restriction behavior.
4. Run tests, inspect source and demo screens in both modes at desktop and 375px, update tracker, then commit only verified paths.

## Audit findings

- Slice 8 also enforces supplier minimums; per-person approval limits and recurring/journal/offline payment holds remain open.
- Review found and fixed run/item lock-order inversion, missing durable promise-line labels and the restricted-user availability error state. Focused post-fix API tests: 27 passed.
- Installed browser verification: 20 states, zero page overflow and no captured runtime/i18n errors. Complete installed API and web backups retained. No database data reset or deletion.
- Final verification: 547 domain/web tests; 1008/1009 API in full run with sole annual-controls timeout passing 6/6 alone; focused review regressions 27/27; available typecheck scripts passed; production web build passed. Baseline and current catalogue diagnostics both 4429, no additions. Graphify update still fails because its interpreter is missing.
- Docker stopped during a tool session restart. Existing containers were restarted through Docker Desktop; no containers or volumes were recreated. Installed demo configuration points to 54329, not the handoff's 5434; both database targets were migrated and the installed configuration was preserved.

- Ruling: supplier minimum value is net of discounts and before GST. Supplier order quantity is summed only across a single base unit; a mixed-unit order with a quantity minimum is refused rather than comparing metres with pieces. No silent approval override is introduced.
- Ruling: promised-date history uses existing tenant audit records, including computed schedule snapshots. Customer receipts are shown only for explicit allocations to invoices belonging to the order; on-account money is not guessed to belong to an order.
- Ruling: installed demo has no recordPromises function, so an attempted targeted patch aborted without writes. Complete source builds must be staged and verified, with installed bundles retained for rollback.

- At e5a481a the stock summary already supports historical dates when includeCommitments is false; current commitments explicitly reject non-current dates.
- The /availability endpoint exists but has no web consumer.
- Graphify is unavailable: launcher reports a uv canonicalization error and its recorded interpreter is missing. Source inspection is the fallback.
