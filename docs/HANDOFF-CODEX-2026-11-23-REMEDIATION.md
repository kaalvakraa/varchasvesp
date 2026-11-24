# Remediation handoff — 23 November 2026

The current 55-finding remediation pass is implemented and software-verified in `E:\varchasverp` on `main`. Applicable fixes and migrations have also been delivered to `E:\Varchasv Demo`. All source work is uncommitted; no push was made. Preserve all existing edits. English only.

This is not completion of every later review phase or certification of the whole ERP. A5 accountant review, A6 real GST files and A8 G-Retail backup stay held. Communications/LLM expansion remains paused. The owner excluded further web/browser checks; do not resume them. Existing demo interface packaging was necessary for delivery. The existing Flutter Windows client compiled; no replacement native product was created or installed over the Electron demo.

## Delivered fixes

The 55-item register covers financial mutation authority, source-owned cancellations, close/opening locks, complete import audits, immutable posted GST/payroll/asset facts, dated stock reporting policies and reconciliation bridges, bank maker/checker, receipts and source quantity/value conservation, order exposure and holds, warehouse and mobile context isolation, atomic restore, dated tax dependencies/funded allocations, and durable communications/replay handling. See `reports/panel-review-2026-11-22/remediation-register.json` for individual evidence and qualified statuses.

Migrations 0184–0192 are applied to the installed database. Historical unknowns remain review-required; they were not reconstructed from current master data. Eligible asset GST remains pending reconciliation rather than automatically claimed. Asset-specific 2B matching is still an acceptance/workflow gap.

## Final verification

- Complete backend command passed: 204 files, 1,287 tests (ordinary 1,271; security 11; stress 5). Log: `.superpowers/sdd/2026-11-22-erp-trust-remediation/api-final-green-run.log`.
- Domain: 57 files, 631 passed. Existing ERP Flutter: 255 passed, 3 skipped; analyzer no issues. Mobile: 69 passed, analyzer zero errors/warnings with existing informational notices.
- DB/domain/API typechecks and builds passed. Existing Windows release compiled after the owner-approved Microsoft C++ ATL installation. Output requires the complete Release directory, not the executable alone.
- Close/opening concurrency: committed and rolled-back close, three independent seeds each, six passed.
- Backend acceptance passed on both restored copy and installed artifact using synthetic businesses with external message senders disabled: retries and changed payload rejection, partial return, rental TDS/funding, capitalised asset, stock tie-out, zero balance-sheet difference and GST outward totals.
- Original financial preservation: all 17 table/opening count-and-digest checks matched, including 66,479 account opening/classification records. New synthetic acceptance tenants excluded.
- Installed API, migration bundle, journal and startup script parity verified. No browser acceptance claimed.

Earlier failures remain documented: resource contention was fixed by running security/stress exclusively without extending timeouts; an obsolete credit rounding assertion was corrected to source conservation and targeted tests passed before the complete green run. Initial smoke-harness readiness/response errors were corrected. These earlier runs are not substituted for the final green evidence.

## Recovery and provenance

Fresh validated database backup: `.cache/demo-remediation-backup/demo-before-20261123-123940.dump`, SHA256 `7CEF05D344A7F526E7FC86AC41DA9ED3D4A84E5B6F6207E4384CE13C385888AC`.

Previous installed application retained in `E:\Varchasv Demo\delivery-backup-remediation-20261123-124143`. Installed schema: `0192_stock_reporting_policy`. API SHA256: `7D8571E44244AAB0FB0BF128D31E82E732E41772D16AAA9AD0C054D98EBD3FA7`.

Receipts are in `reports/panel-review-2026-11-22/`: `release-provenance.json`, `installed-delivery.json`, `artifact-acceptance-staged.json`, `artifact-acceptance-installed.json`, `installed-financial-preservation.json`. Source fingerprint identifies the dirty source revision. Private demo configuration contains credentials; never print it. Temporary verification servers were stopped; use the normal installed launcher.

## Remaining work and honest scorecard

Strict earned evidence checklist: QA 6/10, ARCH 7/10, CA 2/10. These are evidence points, not whole-product quality estimates. See `SCORECARD-2026-11-23.md` for all 30 criteria, module-level evidence and limitations. A 10/10 claim would require more evidence than this pass supplies.

Later full protocol phases remain: exhaustive concurrency/failure review, accounting policy/framework review, GST review, complete end-to-end scenarios and invariants. Representative customer-scale workloads, all native device/runtime contexts, actual entity applicability, authoritative rule qualifications, real portal/utility acceptance, hosted parity, customer conversion and a supervised business pilot are not accepted.

Read-only restored-copy inventory found missing historical facts in 2,413 invoice lines, 29 credit lines, 422 POS lines, 4 asset disposals, 7 asset purchases, 172 approved payslips and 381 stock-policy reviews. Corrections require original documents and reviewed repair. Four seven-rupee imbalances are deliberately corrupted integrity-test fixtures and remain preserved.

Next work is the remaining full review phases and evidence gates, not a repetition of the passing release suite. Do not describe parked F development, paused E/LLM expansion or all A–F features as completed by this remediation pass.
