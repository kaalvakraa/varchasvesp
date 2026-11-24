# ERP correctness, robustness and compliance-evidence implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development when delegation is authorized, or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Correct every identified defect, extend the review to every implemented module, and produce independently reviewable release evidence. Target 10/10 in each assessed dimension; award it only when the stated gates actually pass.

**Architecture:** Repair shared transaction and authorization boundaries, preserve historical financial facts, use effective-dated accounting/statutory policies, and reconcile operational records to books and returns. Keep the existing posting engine and FIFO/periodic inventory policy rather than replacing them during remediation.

**Tech Stack:** TypeScript, Fastify, Drizzle/PostgreSQL, Next.js, Vitest, Flutter/Dart, Electron demo.

**Spec:** [Design contract](../specs/2026-11-22-erp-trust-remediation-design.md). Baseline: `83ad256aaa6ac23d2e799d17b3f09f0171c2d82e`, 22 November 2026.

**Status, 23 November:** Implementation and verification are active. The register now tracks55 findings, including defects found during independent follow-up review. Targeted fixes do not establish full review completion, customer acceptance or professional approval. Findings, evidence classes and QA/CA/ARCH acceptance criteria are recorded in [the remediation register](../../../reports/panel-review-2026-11-22/remediation-register.json). Exact execution results are retained in the remediation progress ledger. Web/browser acceptance was removed from the current validation scope at the owner's request on23 November; backend, database and existing native-client validation remain in scope.

## Global constraints

- Work in `E:\varchasverp` on `main`; preserve existing edits, including paused inbound/communications work. Do not create a branch or commit/push without owner authorization.
- Deliver relevant changes to `E:\Varchasv Demo` too. Obtain the environment's required filesystem/network access when execution needs it. Preserve business data, configuration and secrets.
- English only. E/LLM expansion remains paused. Existing communications correctness and privacy defects remain in scope.
- A5 qualified accountant sign-off, A6 real portal-file acceptance and A8 G-Retail backup remain external gates. Prepare their evidence without inventing approval or treating held inputs as passed.
- Use synthetic local data and sandbox providers. No real filing, payment or messaging; no destructive hosted migration during testing.
- Confirm suspected paths before changing behavior. A dependency-cache failure is an execution blocker, not a proven business defect.
- Never silently repair posted history, invent audit events or retrospectively relabel an uncertain opening balance. Produce detection reports and reviewed repair proposals.

## Review focus and completeness

QA owns reproducible behavior, boundary and failure tests. CA owns financial meaning, applicability, effective dates and report reconciliations, with qualified external approval where required. ARCH owns enforceable shared boundaries, isolation, atomicity, durability and upgrade safety. Each item needs all three perspectives; one green test does not establish legal correctness.

The existing mechanical inventory covers 85 route files, 150 services, 258 tables and 129 posting/reversal call sites. It is a starting inventory, not proof that all modules were executed. Preserve original review scripts as evidence: some intentionally assert defective outcomes and must not become the new correctness oracle.

Sources: `reports/panel-review-2026-11-22/phase0-inventory.json`, `phase1-core-findings.json`, `core-execution.json`, `core-tests.json`, earlier entries in `docs/BUILD_LOG.md`, `docs/feature-delivery-A-F.md`, and the user's three-person-panel instructions. The register retains earlier fixes as regression guardrails as well as unresolved risks.

## Findings and assigned fixes

The companion register supplies representative source locations and a QA/CA/ARCH treatment for every row. Evidence labels distinguish executed failures, static risks, external gaps and environment blockers.

| ID | Finding / risk | Evidence class | Task |
| --- | --- | --- | --- |
| R01 | Owned-voucher cancellation differs between web and sync | confirmed | T01 |
| R02 | Frozen openings/classification bypassed by sync and Tally | confirmed | T01 |
| R03 | Opening edits race month close | static-path | T01 |
| R04 | Sync can associate an account with another company group | conditional-static | T01 |
| R05 | Opening/import change evidence missing or truncated | confirmed/static | T01 |
| R06 | Later first stock row changes historical report basis | executed | T02 |
| R07 | Ledger-only trial-balance totals contradict rows | executed | T02 |
| R08 | Compound cash-credit voucher overstates gross cash flow | executed | T02 |
| R09 | Close signoffs use capped/display-only evidence | executed/static | T03 |
| R10 | Self-authored bank rule bypasses maker/checker | static-path | T03 |
| R11 | Existing system roles lack new direct-bank right | upgrade-gap | T03 |
| R12 | Legacy bank UI calls direct-create without permission-aware proposal route | static-ui | T03 |
| R13 | Backdated stock-provision approval can double reserve | static-path | T09 |
| R14 | Voucher templates bypass supplier payment holds | executed-mock | T01 |
| R15 | Duplicate source rows bypass quantity caps | executed/static | T04 |
| R16 | Direct invoice order-line ownership/status/remaining checks absent | static-path | T04 |
| R17 | Credit-held order can dispatch through challan | static-path | T04 |
| R18 | POS void after partial return leaves excess stock/refund/tax | static-path | T04 |
| R19 | Price credit notes exceed cumulative original value | static-path | T04 |
| R20 | Stale payroll draft over-recovers employee loan | executed-function | T06 |
| R21 | Current employee master rewrites prior Form16/return | executed/static | T06 |
| R22 | Rent threshold effective date and machinery applicability wrong | executed | T07 |
| R23 | Rent aggregation uses payment month, loses rental-period allocations | executed/static | T07 |
| R24 | No-PAN exception flag lacks legal eligibility checks | executed | T07 |
| R25 | Withdrawn206C(1H) still enabled for current dates | executed | T07 |
| R26 | Challan allocation can invent deposited tax | executed-mock | T07 |
| R27 | Unsupported payroll jurisdiction appears as ordinary zero | static-ui | T06 |
| R28 | Assam rule provenance and Flutter payroll parity incomplete | executed/static/external | T06 |
| R29 | Historical GST classification reads current item treatment | static-path | T08 |
| R30 | GSTR1 Excel omits nil/exempt/nonGST Table8 | executed-builder | T08 |
| R31 | Taxable asset disposal omitted from outward GST | static-path | T08 |
| R32 | Concurrent depreciation can charge same period twice | static-race | T09 |
| R33 | Closed-month backup/test restore fails | executed-DB | T10 |
| R34 | Provider acceptance followed by DB rollback duplicates messages | executed-mock | T12 |
| R35 | Warehouse scope misses production and referenced-document warehouses | executed/static | T05 |
| R36 | Mobile cache/outbox crosses identities and servers | static-path | T11 |
| R37 | Offline date rights differ from HTTP | executed-API | T01 |
| R38 | Offline printed number disagrees with registered series and seq | executed-API | T01 |
| R39 | Allocated voucher cancellation can leave flow received/paid display stale | static-conditional | T02 |
| R40 | Workqueue tests depend on day20 and obligations ignore applicability | executed-test/static-policy | T13 |
| R41 | Flutter dependency cache prevents test execution | environment-blocker | T00 |
| R42 | Source/installed/hosted release parity not established | delivery-gap | T17 |
| R43 | All-module audit and invariants not exhausted | coverage-gap | T14 |
| R44 | Entity-specific legal, real-file and migration acceptance missing | external-gate | T16 |

## Shared interfaces and persistence changes

These are proposed implementation seams, not a second accounting engine. Validate names and existing equivalents during T00; adapt existing functions where they already own the responsibility.

1. Add `apps/api/src/lib/mutation-policy.ts`: trusted `MutationContext` derived from authentication/job registration, with company, actor or finite service principal, permissions, source, date authority and request identity. Add `assertMutationAllowed(tx, context, request)` for explicit operation types. A request body cannot grant itself scheduled/approved-source authority. All paths still respect closed periods. Use existing `postVoucher` and `cancelManualVoucher` for posting/owner checks.
2. Lock the company accounting boundary, then period, sorted affected resource rows and numbering series in a consistent order. Revalidate status, ownership, cumulative quantities/values, holds and balances inside that transaction. Opening edits and close must serialize. Use database uniqueness/constraints where possible; retry whole transactions safely after serialization/deadlock errors.
3. Adapt numbering to `resolveDocumentNumber(tx, {companyId, fiscalYearId, docType, deviceId?, seq?})`. Resolve registered series on the server and reject disagreement with a supplied offline number. Replays return the original result; the same identity with changed content conflicts.
4. Add `packages/domain/src/accounting-policy.ts` and `apps/api/src/services/accountingpolicy.ts` for effective-dated `ledger_only | periodic_register` policy, version and opening-reconciliation reference. A future stock row cannot choose a past reporting basis. Establish supported conversion facts explicitly; do not guess an old company's policy from today's row count.
5. Add canonical evidence serialization in `apps/api/src/services/close.ts` or a small shared evidence module. Hash the entire relevant typed dataset, policy/rule versions, monetary fields and source versions, independently of UI pagination. Capture stable ordering and an agreed database snapshot; changes invalidate approval. Audit large imports in complete linked chunks rather than truncating evidence.
6. Add `packages/domain/src/statutory-rules.ts`: typed, effective-dated rule resolution with authority, publication/version, applicability and test fixtures. Store jurisdiction, regime, residency, exception eligibility and posted tax snapshots. Unsupported jurisdiction is an explicit exception, never a normal zero-tax result.
7. Add persisted rental-period allocations, constrained challan allocations, payroll tax-year snapshots and posted GST line facts. Create a canonical outward-tax source feed including asset disposals, adjustments and reversals. Use reviewed migrations and a discrepancy queue for legacy records that cannot be safely classified.
8. Add a durable external-attempt lifecycle to `apps/api/src/services/comms.ts`: queued, attempting, accepted, failed, uncertain. Commit intent before provider calls; reconcile uncertain delivery using provider identifiers/query APIs when available. Do not claim exactly-once delivery when the provider cannot support it.
9. Scope mobile storage and outbox by server, tenant and authenticated identity. Persist before acknowledging an offline write; handle identity/context changes with an epoch/cancellation boundary. Revalidate replay on the server.
10. Restore into staged storage, validate completeness/references/control totals, then activate. Restore closed states after underlying records and verify their evidence. Do not globally disable period guards in normal request traffic. Distinguish disaster recovery from a separately identified test-business copy.

Schema work starts from journal migration 0183. Allocate actual next migration numbers serially at implementation time, inspect concurrent work, and include backfill, grants/RLS, indexes and rollback/forward recovery instructions. Detect historical damage before adding constraints. No production migration is implied by writing this plan.

## Execution sequence and task protocol

Run T00 first. T01 precedes dependent mutations. T02/T03 establish reporting and approval rules; T04 through T13 consume those boundaries. T14 extends coverage throughout, not just at the end. T15 tests the integrated result. T16 prepares external acceptance alongside development. T17 releases only after its gates pass. Schema changes have one serial owner regardless of any later authorized parallel work.

For **every task**, perform these steps and retain the evidence:

- [ ] Confirm the current path and historical data impact; classify each assertion as proven, suspected or external.
- [ ] Write a regression at the lowest meaningful boundary plus a real API/database test for financial mutations. Record the expected correct outcome and its independent source.
- [ ] Run it before the fix and record the relevant failure. Do not confuse setup/compilation failure with the intended regression.
- [ ] Make the smallest coherent repair, including all alternate write paths, schema/backfill and user-facing error handling.
- [ ] Run the corrected regression, neighboring tests, type checks and affected client checks. Verify rejection leaves no partial writes.
- [ ] Review QA/CA/ARCH criteria and historical repair reports; update the register with commands, results, revision and residual limits. Keep a finding open until its acceptance evidence exists.

### T00: Reproducible baseline and safe execution environment

**Files:** root/workspace `package.json` and lockfiles; `apps/mobile/pubspec.lock`; `apps/varchasv/pubspec.lock`; `reports/panel-review-2026-11-22/`; deployment scripts. R41.

- [ ] Capture current revision, dirty diff, tool versions, schema journal and source/demo build manifests without exposing secrets. Preserve existing work rather than reset it.
- [ ] Restore dependencies from committed lockfiles; repair Flutter cache access without an unsolicited SDK/package upgrade. Build domain/database dependencies before API/web so stale generated files cannot mislead diagnosis.
- [ ] Record fresh suite results and isolate failures by cause. Freeze time in date-dependent fixtures rather than merely rerun a failure alone.
- [ ] QA: establish runnable web/API/domain and both Flutter suites. CA: preserve baseline financial examples. ARCH: record executable/configuration/schema compatibility and local backup/restore safety.

### T01: Shared financial mutation controls

**Files:** `apps/api/src/lib/mutation-policy.ts` (new), `lib/rights.ts`, `routes/sync.ts`, `routes/accounting.ts`, `services/accounting.ts`, `services/importer.ts`, `services/accruals.ts`, `services/close.ts`, `routes/accountingext.ts`, `packages/db/src/schema.ts`; tests `sync.test.ts`, `offlinerules.test.ts`, `openingfreeze.test.ts`, `vouchercancel.test.ts` and new `mutation-policy.test.ts`. R01-R05, R14, R37-R38.

- [ ] Route web, sync, Tally/import, templates and recurring operations through trusted policy checks. Source-owned vouchers cancel through their owner lifecycle, not a generic voucher endpoint.
- [ ] Serialize opening/classification edits with close; validate account/group/company ownership. Audit before/after opening changes and complete imported batches.
- [ ] Enforce supplier holds for generated/template payments; distinguish authorized scheduled/source dates from interactive backdating. Validate offline series/sequence and replay identity.
- [ ] QA: reproduce HTTP/sync parity and two concurrent close/opening requests. CA: no one-sided reversal, frozen opening change or stale control balance. ARCH: no caller-controlled bypass, partial transaction or cross-company reference.

### T02: Stable accounting basis and trustworthy statements

**Files:** `services/accounting.ts`, `services/accountbooks.ts`, `services/salesflow.ts`, `services/purchaseflow.ts`, new accounting-policy files above; tests `accounting.test.ts`, `accountbooks.test.ts`, `salesflow.test.ts`, `purchaseflow.test.ts`. R06-R08, R39.

- [ ] Persist reporting policy and preserve historical snapshots. Correct ledger-only trial-balance totals to match displayed rows; retain periodic stock/trading adjustments without double counting.
- [ ] Calculate gross cash movement from cash legs with explicit contra/noncash treatment. Do not attribute an entire compound voucher amount to each cash counterpart.
- [ ] Verify allocated voucher cancellation updates settlement/application records and operational paid/received displays consistently.
- [ ] QA: past reports remain stable after the first later stock receipt. CA: TB rows equal totals and balance; BS equation and cash movement bridge reconcile. ARCH: policy resolution is date-aware and shared by exports/UI.

### T03: Close evidence, BRS approval and permissions

**Files:** `services/close.ts`, `services/checks.ts`, `services/bankqueue.ts`, `services/banking.ts`, `services/onboarding.ts`, `lib/session.ts`, `packages/domain/src/permissions.ts`, `apps/web/components/banking/Reconcile.tsx`; tests `close.test.ts`, `bankqueue.test.ts`, `bankcontrols.test.ts`, `bankhistory.test.ts`, plus evidence-digest/upgrade tests. R09-R12.

- [ ] Replace capped/display-only sign-off evidence with complete canonical facts and consistent snapshot/version checks. Mutating item 501 or a hidden monetary amount must invalidate approval.
- [ ] Enforce maker/checker across rule creation, activation and voucher proposals. A rule author cannot self-authorize financial output through automation.
- [ ] Migrate existing built-in roles deliberately, preserving custom-role intent. Choose proposal or direct-create UI based on permission; server remains authoritative.
- [ ] QA: historical unmatched/cancelled bank cases and large datasets. CA: opening/closing bank/book balances, timing items, book corrections and unexplained residual remain distinct; preparer/reviewer trail. ARCH: complete evidence, least privilege and upgrade compatibility.

### T04: Sales, purchasing, retailer/POS and source-document conservation

**Files:** `services/sales.ts`, `services/purchasing.ts`, `services/jobwork.ts`, `services/packingboxes.ts`, `services/pos.ts`; tests `sales.test.ts`, `pos.test.ts` and new source-consumption/concurrency tests. R15-R19.

- [ ] Aggregate duplicate references before checking remaining source quantity. Lock and recheck source ownership, party, company, status, variant/UoM and remaining quantity/value for orders, receipts, invoices and returns.
- [ ] Apply credit holds to challan/packing/dispatch paths as well as invoice entry. Recheck exposure at the committed mutation boundary.
- [ ] Prevent full POS void after partial return or implement a reviewed residual reversal with exact stock, tender and tax effects. Bound cumulative price credits by eligible original value and tax, including concurrent requests.
- [ ] QA: repeated lines, simultaneous consumption, double returns and replay. CA: quantities, refund liability, revenue, GST and receivables reverse consistently. ARCH: constraints/locks protect all channels, not merely form validation.

### T05: Warehouse authorization, inventory and production

**Files:** `apps/api/src/plugins/storescope.ts`, `services/manufacturing.ts`, `services/jobwork.ts`, `services/stockmovement.ts`, `services/stockcontrol.ts`, `services/stockcount.ts`; affected route tests plus new warehouse-scope matrix. R35 and newly discovered inventory risks.

- [ ] Authorize every referenced source/destination/default warehouse after resolving documents, including production consumption/output, transfers, bins, counts, jobwork and dispatch.
- [ ] Trace reservations, backorders, pick/pack, cartons, POD, returns and production WIP through quantity and lot-cost conservation. Test style/colour/size, shade/lot, alternate units, yield, damage and shortage behavior.
- [ ] QA: last-stock concurrency and unauthorized referenced documents. CA: FIFO, landed-cost allocation, WIP, jobwork and NRV policy reconcile at defined checkpoints. ARCH: consistent scope enforcement and atomic stock/GL/source transitions.

### T06: Payroll finalization and immutable employee tax facts

**Files:** `services/payroll.ts`, `services/hr-ops.ts`, `services/statutory.ts`, `packages/domain/src/payroll.ts`, `apps/web/components/hr/Payroll.tsx`, `apps/varchasv/lib/domain/payroll.dart`, `spec/fixtures/payroll.json`; tests `payroll.test.ts`, `payroll-extra.test.ts` and both Dart suites. R20-R21, R27-R28.

- [ ] Lock/revalidate current loan outstanding at finalization; reject or explicitly refresh stale drafts before approval. Never silently over-recover after an intervening payment.
- [ ] Snapshot approved employee identity, regime, residency/jurisdiction and tax-year facts for historical certificates/returns. Corrections create an explicit revised version.
- [ ] Block unsupported statutory jurisdictions from ordinary finalization or route through an explicitly reviewed configuration. Establish Assam rule provenance and date ranges; share fixtures with Flutter.
- [ ] QA: draft-to-post races, master edits after year end and parity. CA: gross-to-net, PF/ESI/PT/TDS, loan control and certificate totals bridge. ARCH: immutable snapshots and no silent zero fallback.

### T07: Effective-dated TDS/TCS and deposit accounting

**Files:** `packages/domain/src/tds.ts`, new `statutory-rules.ts`, `services/tds.ts`, `services/tcs.ts`, `services/tcssections.ts`, `routes/tds.ts`, `packages/db/src/schema.ts`; tests `tds.test.ts`, `tdsquarters.test.ts`, `packages/domain/test/tds-rules.test.ts`. R22-R26.

- [ ] Verify rules against applicable official legislation before coding. Encode correct rent effective dates and machinery/building applicability, historical/current section mapping and withdrawn 206C(1H) applicability. Preserve valid historical director-fee and TCS-rate behavior.
- [ ] Allocate rent to rental periods, supporting split/advance/arrear payments and aggregation per applicable party/period. Store provenance for reclassification.
- [ ] Replace generic no-PAN exemption switches with typed, evidence-backed eligibility. Preserve ordinary higher-rate formulas and caps; do not replace all TCS cases with a flat 20% assumption.
- [ ] Allocate challans atomically against actual deposited balances across quarters/returns. Handle reversals/corrections without making extra cash or tax credit.
- [ ] QA: before/on/after each effective date, split transactions and concurrent allocation. CA: authority/date/applicability matrix and ledger-to-deduction-to-deposit-to-return bridge. ARCH: shared rule versions, constrained allocations and immutable filed facts.

### T08: GST history, complete source feed and exports

**Files:** `services/returns.ts`, `services/assets.ts`, `services/gstamend.ts`, `services/gst3binputs.ts`, `services/gstwork.ts`, `services/gstannual.ts`, `services/gstannualreview.ts`, `apps/web/lib/gstr1-offline.ts`, `packages/domain/src/gstr*.ts`, DB schema; web `gstr1-offline.test.ts` and affected API/domain GST suites. R29-R31.

- [ ] Snapshot GST treatment/rate/place-of-supply and relevant party/source facts when posting; historical returns cannot read today's item treatment. Queue unsupported legacy backfills for review.
- [ ] Include asset disposals and every taxable source exactly once in the fiscal feed, with amendment/cancellation linkage. Implement correct nil/exempt/non-GST Table 8 Excel output.
- [ ] Complete GSTR-1/1A amendments, GSTR-2B/IMS extended source types, 3B 3.1.1/3.2/4/5.1/6.1, annual/composition/UIN applicability, manual-filing visibility and approval acceptance checks.
- [ ] QA: parser/export round trips and current schema/tool validation using synthetic fixtures first. CA: book tax to outward returns and ITC eligibility/reversal/reclaim bridges, explaining differences rather than forcing all book ITC to equal claimed ITC. ARCH: canonical source facts and versioned schemas. Real files and CA acceptance remain T16 gates.

### T09: Asset lifecycle, depreciation and inventory provisions

**Files:** `services/assets.ts`, `services/stockfinance.ts`, DB schema/migrations; tests `stockfinance.test.ts` and affected asset tests. R13, R32.

- [ ] Uniquely identify depreciation runs by approved asset/book/period scope, lock current asset state and make retries idempotent. Test disposal and depreciation ordering.
- [ ] Compute stock-provision availability and movements at explicit effective dates. Prevent duplicate reserve approval through backdating/concurrency; correct via linked releases/reversals.
- [ ] QA: duplicate workers, retries, disposal races and reversed provisions. CA: cost/accumulated depreciation/disposal gain-loss/tax and NRV reserve bridges. ARCH: database-enforced uniqueness and transactional posting.

### T10: Restore, import, opening conversion and historical repair

**Files:** `services/restore.ts`, `services/backups.ts`, `services/importer.ts`, `scripts/db.mjs`, migration 0180 as a compatibility reference; tests `restoretest.test.ts` and new migration/repair rehearsals. R33; opening/audit dependencies R02-R05.

- [ ] Restore a closed-month business into isolated staging with complete references, attachments and audit data. Validate, restore locks last, and activate only after control totals and fingerprints reconcile.
- [ ] Add opening-import preview, control totals, mapping errors, approval and duplicate-batch protection. Stage uncertain dates, inventory basis, parties and classifications.
- [ ] Build read-only detectors for historical orphan vouchers, over-consumed sources, over-credits, wrong openings, duplicate depreciation/provisions, tax/deposit mismatches and identity-contaminated outbox records. Produce reviewed repair proposals, using linked correcting entries where required.
- [ ] QA: corrupt/partial backup, interrupted activation and old-schema upgrade. CA: preserved historical reports/openings and explainable corrections. ARCH: isolated restore permissions, recovery manifest and proven rollback. G-Retail fixture acceptance waits for A8.

### T11: Mobile identity isolation and durable offline behavior

**Files:** `apps/mobile/lib/main.dart`, `apps/mobile/lib/core/store.dart`, affected sync clients in `apps/varchasv`, Dart storage/sync tests; server T01 interfaces. R36.

- [ ] Namespace database/cache/outbox by server, tenant and identity; use explicit migration/quarantine for existing unscoped data. Cancel stale async responses on context switch.
- [ ] Persist queued operations before success is shown. Use stable replay keys and expose conflicts requiring intervention. Prevent another identity/server from seeing or replaying a prior queue.
- [ ] QA: restart, disk write failure, logout during sync and offline-to-online conflicts. CA: one accepted financial posting per identity with traceable printed number. ARCH: durable storage, scoped credentials and server-side revalidation.

### T12: Communications delivery and consent correctness

**Files:** `services/comms.ts`, `services/commwebhooks.ts`, `routes/comms.ts`, `integrations/messaging.ts`, DB attempt/outbox records; new delivery-failure injection tests. R34.

- [ ] Preserve existing local work; add durable attempts without enabling paused E1 expansion. Separate database intent from the external request and persist acceptance/reconciliation evidence.
- [ ] Handle timeout-after-acceptance as uncertain; suppress blind resend until provider reconciliation or explicit reviewed action. Verify webhook signature, tenant binding, replay and ordering.
- [ ] QA: provider accepts then local failure, repeated callbacks and consent withdrawal races. CA: financial reminders do not invent balances or promise delivery. ARCH: privacy, idempotency, attempt observability and safe retry policy.

### T13: Forecast, obligations and deterministic work queues

**Files:** `services/workqueues.ts`, `services/cashforecast.ts`, `services/forecast.ts`, `apps/api/test/workqueues.test.ts`, affected domain forecast tests. R40.

- [ ] Inject a clock and explicit business timezone; cover due dates before/on/after day 20, month/year boundaries, holidays where applicable and fiscal years.
- [ ] Apply entity/registration/filing-frequency applicability before generating obligations. Preserve the past-start forecast clamp and label assumptions, payroll/interest coverage and confidence honestly.
- [ ] QA: deterministic tests and no stale queue after state changes. CA: opening cash plus scheduled receipts/payments reconciles to the plan, without presenting it as a guaranteed prediction. ARCH: one obligation policy consumed by UI/jobs/tests.

### T14: Exhaustive review of implemented modules and new findings

**Files:** phase0 inventory, `docs/feature-delivery-A-F.md`, all inventoried routes/services/posting calls, new `reports/panel-review-2026-11-22/coverage-matrix.json`. R43.

- [ ] Trace each implemented feature from UI/permission through API/service/database to stock, ledger, tax and reports. Record actual execution, static-only checks, unimplemented routes and external blockers separately.
- [ ] Cover retailer and supplier cycles, CRM, procurement/three-way match, production/jobwork, returns, marketplace/export/FX where implemented, assets, HR/claims, projects/timesheets, MSME/AR/AP, journals/accruals, close, BRS, forecasting, integrations and admin/security.
- [ ] Add every discovered risk to the same register with severity, evidence and a repair task; no fixed cap. Resolve or explicitly exclude an unbuilt feature from the assessed release, never mark it tested by association.
- [ ] QA: feature/path coverage. CA: independent control-account and source-report oracles. ARCH: tenant isolation, secret handling, query/input safety, upload limits, audit integrity, authorization and operational recovery across every module.

### T15: Integrated verification and adversarial testing

**Files:** affected workspace suites; new cross-module/concurrency/property fixtures under `apps/api/test/`, `packages/domain/test/`, browser acceptance tests and reports. All findings.

- [ ] Execute the matrix and end-to-end scenarios below against a fresh database and an upgraded historical fixture. Use real database transactions for concurrency, not just mocked promises.
- [ ] Run complete affected suites, then full domain/API/web/type checks and both Flutter suites. Repeat date-sensitive/concurrent scenarios across at least three independent controlled seeds. A failure that passes alone is still unresolved until explained and corrected.
- [ ] Record performance, browser/device, restore and fault-injection results with environment, revision, data size and logs. Treat skipped/loading failures as unexecuted.
- [ ] QA: zero unexplained failures. CA: all reconciliation differences resolved or explicitly evidenced. ARCH: tested capacity/failure boundaries, not merely compilable code.

### T16: Accountant, statutory and real-data acceptance pack

**Files:** `docs/customer-readiness-checklist.md`, `docs/migration/`, new release evidence directories and accounting/rule matrices. R44.

- [ ] Record actual business legal form, state/registrations, accounting framework, inventory/revenue policy, payroll jurisdiction, tax elections, reporting periods and filing obligations. Unsupported combinations must remain visibly blocked or outside the declared release scope.
- [ ] Assemble rule authorities/effective dates, worked examples, postings, reconciled reports, return payloads, schema/tool results, audit exports and correction procedures for a qualified accountant.
- [ ] Keep A5 approval and A6 real portal files pending until supplied and independently checked. Keep A8 pending for target G-Retail migrations. Rehearse a supervised real-business pilot using authorized data before claiming customer readiness.
- [ ] QA: acceptance evidence is reproducible. CA: named reviewer/date/scope and unresolved qualifications. ARCH: sanitized evidence, source/build/schema/rule provenance and controlled release access.

### T17: Source, installed demo and hosted release parity

**Files:** `scripts/deploy-demo-cd.ps1`, `scripts/build-demo-gst-api.mjs`, deployment/backup scripts, readiness checklist, `E:\Varchasv Demo` artifacts and release manifests. R42.

- [ ] Build source artifacts once; record revision, dirty-tree content fingerprint, dependencies, schema and rule versions. Exclude unreviewed paused functionality from delivery without discarding its local work.
- [ ] Back up and rehearse upgrade/rollback. Update the installed demo and verify API/web/client compatibility, source scenarios, printers/scanners where available and persisted-data behavior. Compare hosted schema only through authorized access; do not imply it matches without evidence.
- [ ] Stage any hosted release with a concrete migration manifest and recovery plan under the user's deployment authorization. Any commit/push, if separately authorized, targets `main` only.
- [ ] Produce final per-module scorecards and residual-risk register. QA: tested delivered artifact. CA: identical financial outputs and rule versions. ARCH: compatible upgrades, backup restore and observability. No final 10/10 while required gates remain unverified.

## Extensive test matrix

| Area | Required exercise and acceptance evidence |
| --- | --- |
| Transaction parity | Same mutation through web, sync, imports, templates and scheduled services; identical permitted effects and rejection behavior, with deliberately different trusted date authority tested explicitly. |
| Money and quantities | Zero/negative/extreme values, decimal precision, rounding, alternate units, split/duplicate lines, cumulative caps, currency and partial reversals; independent conservation checks. |
| Isolation and races | Two tenants, wrong party/company/group/warehouse, last available stock, final outstanding loan, challan balance, last source quantity, duplicate depreciation and close-vs-opening race. |
| Dates and history | IST versus UTC boundary, leap days, FY transition, closed periods, effective-date transitions, later master edits and first later stock row; unchanged prior approved facts. |
| Failure and replay | Database failures before/after each material write, retries/deadlocks, lost responses, changed-payload replay, provider acceptance timeout, repeated webhooks and offline restarts. |
| Audit and approval | Full datasets beyond 200/500 rows, hidden monetary changes, imports with complete chunked evidence, maker/checker, evidence invalidation and preserved cancellation/revision history. |
| Reporting invariants | Debits equal credits; TB rows equal totals; assets equal liabilities/equity; party controls equal reconciled subledgers; cash movement bridges; stock/GL at declared policy checkpoints; source/return quantities conserve; GST and tax-deposit differences have explicit bridges; opening plus movement equals closing. |
| Browser and client | Chromium, Edge and Firefox; widths 375/768/1440, keyboard conflicts, validation and error recovery; both Dart clients. Printer/scanner and physical device checks recorded separately when unavailable. |
| Restore and upgrade | Fresh schema, supported prior schema, historical closed data, attachments, audit chain, interrupted restore and proven recovery. |
| Capacity | Representative textile fixture: 20k-50k variants, 100k documents, 1m ledger lines and 50 concurrent clients. Measure actual hardware. Provisional engineering budgets: warm search p95 300ms, ordinary writes p95 1s, 100k-row export 60s with bounded memory; review measured feasibility rather than call these statutory requirements. |

Use direct workspace scripts such as `npm run test -w @varchasv/api -- test/sync.test.ts` for targeted checks and the corresponding domain/web workspace scripts. Before using/changing root Turbo task commands, read the installed Turbo package's `docs/README.md` and relevant task documentation. Discover the installed Flutter invocation and locked SDK before running either client's tests. Capture exact executed commands in evidence, not speculative pass counts.

## End-to-end acceptance scenarios

For each scenario retain setup, actors/rights, expected stock/GL/tax/report effects, requests, database checks, screenshots where material, and actual results. These are required tests, not claims of execution.

1. Purchase order to receipt/QC, shortage, supplier bill, partial payment, supplier return and eligible ITC; quantities, payable, stock and tax bridge.
2. Retailer inquiry/order to reservation, pick/pack/dispatch/POD, invoice, collection and partial return; exposure and availability remain correct at each transition.
3. Production and jobwork: raw material issue, yield/waste, partial receipts, finished garment lots and sale; no duplicate source consumption or lost WIP.
4. Marketplace/RTO/settlement and export/FX where implemented; absent flows recorded as scope gaps, not simulated completion.
5. Interstate taxable sale and sandbox e-invoice/e-way request, timeout, retry and cancellation; one fiscal source and explicit external status.
6. Year-end FIFO/NRV adjustments, close, authorized reopen/correction and carry-forward; balanced opening and preserved approved versions.
7. Two buyers compete for the last five units; total accepted allocation/dispatch cannot exceed five under the configured stock policy.
8. Source-owned voucher cancellation by sync returns a conflict; source bill, GL, stock, tax and allocations remain unchanged.
9. Frozen opening edit through HTTP, sync and Tally is rejected; a concurrent close cannot let the edit slip through.
10. A historical balance sheet/trial balance remains unchanged after the first future stock receipt. Ledger-only rows and returned totals agree.
11. Dr Cash 100, Dr Receivable 50, Cr Sales 150 produces cash inflow 100, outflow 0, with receivable 50.
12. Price credits against an eligible value of 1,000 cannot cumulatively reach 10,000; concurrent credits obey the same cap.
13. POS sale of ten, return of three, then void request cannot produce thirteen units returned or an excessive refund.
14. Payroll draft recovering a loan of 1,000 after the loan is repaid cannot recover that amount again.
15. Historical Form16/return stays consistent after employee regime/master edits; approved revision is explicit.
16. Rent payment of 120,000 allocated over two rental months is evaluated using the applicable monthly rules, not merely payment month; before/after effective-date fixtures establish actual expected tax.
17. A deposit of 100 cannot fund 2,000 of challan allocations across quarters, including simultaneous requests.
18. Taxable asset disposal with illustrative taxable value 100,000 and tax 18,000 appears exactly once in books and applicable outward return, with separate asset gain/loss treatment.
19. Two workers depreciating the same asset period and two approvals of the same backdated provision create one authorized economic effect each.
20. More than 500 close exceptions: changing item 501 or only its amount invalidates approval. A bank-rule maker cannot approve its financial result.
21. Closed-month backup restores successfully with equal control totals, snapshots and audit evidence; corrupt backup never activates.
22. Provider accepts a message before a local failure; recovery records uncertainty/reconciles acceptance without blind duplicate send.
23. Mobile identity/server switch during offline sync never reveals or posts the previous context's queue; original replay preserves canonical numbering.
24. New and upgraded roles, unsupported payroll jurisdictions, obligation applicability and three browser clients expose correct actions and explicit blocked states.

## Scorecard and release decision

Score each implemented module separately across the three dimensions below. Each criterion earns one point only with linked passing evidence; an unknown/unexecuted criterion earns no verified point. Report unverified external gates distinctly. Do not average away an unsafe module or present a checklist total as a legal certificate.

| Correctness, 10 criteria | Robustness, 10 criteria | Compliance-evidence readiness, 10 criteria |
| --- | --- | --- |
| Complete implemented path coverage | Concurrent mutation integrity | Actual entity/applicability recorded |
| Balanced postings and report totals | Transaction rollback integrity | Accounting/inventory policy approved |
| Stock/source conservation and costing | Replay/idempotency integrity | Authoritative effective-dated rules |
| Party balances, exposure and holds | Safe external uncertainty handling | Complete relevant audit evidence |
| Tax calculation and applicability | Tenant/role/warehouse isolation | GL/subledger/tax reconciliation pack |
| Stable historical financial facts | Complete approval/audit integrity | Current export/schema/tool acceptance |
| Correct corrections/cancellations | Durable scoped offline behavior | Qualified accountant sign-off, A5 |
| Period/date/numbering authority | Upgrade/restore/recovery rehearsal | Real portal-file acceptance, A6 |
| Money/UoM/rounding boundaries | Actionable failure observability | Opening/migration acceptance, A8 where in scope |
| Correct report/export schemas | Measured client/capacity acceptance | Supervised pilot and delivered-version evidence |

**Required release rule:** No unresolved critical/high financial, security or data-loss risk; no unresolved required accounting rule or unexplained reconciliation difference; no unexecuted mandatory path concealed as green. All other findings require correction or a documented, justified scope exclusion. Excluding a feature changes the scored release scope, not the defect's status. Mark customer readiness conditional while A5/A6 or applicable migration/pilot gates remain outstanding.

Final scorecard columns: module, revision/artifact, QA correctness /10, ARCH robustness /10, CA evidence /10, evidence links, unexecuted cases, external gates and residual risks. Publish the weakest required dimension alongside totals. A target of 10/10 is not a current score.

## Plan self-review and completion checks

- [ ] Every R01-R44 has a task, QA/CA/ARCH acceptance and regression evidence location; every new risk receives the same treatment.
- [ ] Preserve earlier month-lock, immutable snapshot, bank ignore/profile/rule audit, historical BRS, director-fee, no-PAN/TCS and forecast-clamp repairs.
- [ ] Verify the five principal failure modes across all write paths: bypassed financial policy, races/partial writes, rewritten history, incomplete approval evidence and ambiguous external/offline replay.
- [ ] Validate migration/data repair impact and source/demo delivery separately from code tests.
- [ ] Reconcile the final coverage matrix to the inventory and A-F tracker. Record unbuilt features, held inputs and professional approval limits without representing them as complete.

Deliverables: corrected source and applicable demo, reviewed migrations/repair proposals, regression suites, complete test/coverage reports, statutory/accountant evidence pack, release/recovery manifest and an honest per-module scorecard. Update `docs/BUILD_LOG.md` as batches execute; do not pre-fill completion evidence.

## Delivery checkpoint — 23 November 2026

The current 55-finding fix pass, targeted regressions, complete backend verification and applicable installed-demo delivery are complete. See `reports/panel-review-2026-11-22/SCORECARD-2026-11-23.md` and `docs/HANDOFF-CODEX-2026-11-23-REMEDIATION.md` for final evidence and remaining scope. Earlier unchecked whole-program acceptance items remain open unless specifically covered there. Web/browser acceptance in the original scenario matrix was excluded by the owner; native build/tests were performed without claiming complete native runtime acceptance.

Final backend: 204 files, 1,287 tests passed. Domain: 631. ERP Flutter: 255 passed, three skipped. Mobile: 69. Backend typechecks/builds and existing Windows release passed. Installed migration through 0192, synthetic backend acceptance, artifact parity, backup/restore rehearsal and all 17 historical financial preservation checks passed. No commit or push.

The remaining full concurrency/failure, accounting, GST, end-to-end and invariant review phases are not certified as exhausted by these targeted fixes. A5/A6/A8 and supervised pilot remain held/unaccepted. Strict checklist scores are QA 6/10, ARCH 7/10, CA 2/10; the requested 10/10 objective remains unachieved until its missing evidence is obtained.
