# Part A delivery and external acceptance

Updated 15 November 2026. English only. LLM work is deferred.

## Local delivery evidence

- A1: ledger statement delivered in source and demo in the preceding slice.
- A2: retain the previously approved dark section rail, adjacent light feature list and main workspace. Approval/publication evidence: `HANDOFF-UI-NAV-2026-11-07.md`, commit `cc134a0`. The older five-option decision entry was stale.
- A3: report navigation collapses on phones; dynamic editor rows retain labels; manually responsive forms are excluded from generic table conversion. GST journal pairs, salary totals, early-payment terms, POS payment rows/quantity controls and shift actions fit phones. Removed payment focus autofill that could prepend an amount during entry. Removed sales action-bar negative margin causing four pixels of overflow in the demo.
- Browser layout coverage: 19 routes at 375, 768 and 1440 pixels, 57 checks each on source and installed demo, all passed with HTTP 200, document width equal to viewport, and no hidden tables. Exact routes are in `scripts/verify-part-a-browser.js`. Credit-note and purchase-return checks cover their entry/list screens; every possible transaction variant is not claimed.
- Interaction coverage: new voucher row labels in both builds; phone report-menu toggle; POS shift opening, item selection, split payment and saved bill. The corrected source and demo bill each total 105.00 with cash 50.00, UPI 55.00 and change 0.00. Synthetic QA records only, no outgoing WhatsApp message.
- A4: further translation explicitly deferred by owner.
- A7: migration documents committed as `1ef9445` on main.
- A9: six focused API suites passed together, 43 tests, including POS, GST manual workpapers, scheduler isolation, scheduled changes, CRM and controls. Prior full-suite result remains recorded separately.
- Web menu and synthetic GSTR-2B parser suites: 14 tests passed. Web typecheck passed. Production webpack build passed, generating 208 pages; initial sandbox EPERM was resolved by rerunning with approved build permissions.
- Demo packaging: surgical source-derived updates, original-file backups, new client/CSS asset names and updated references. `scripts/build-demo-part-a.mjs` checks deployed hashes on repeat runs and supports guarded baseline restoration. Other demo-only functionality is preserved.
- Demo launch now uses IPv4 to avoid the unrelated Docker/WSL listeners on the same localhost ports. Source launcher: `scripts/demo/start-demo.ps1`; installed launcher matches its hash. Verified demo URL: `http://127.0.0.1:3100`.

## A5: accountant acceptance, not yet signed off

Use one agreed GSTIN and filing period. Keep source export filenames, generation date, reviewer identity, findings and corrected-file retest evidence together.

| Review item | Evidence needed to close |
| --- | --- |
| GSTR-1 workbook | Accountant loads the actual ERP export in the current GSTN offline tool; retain validation result and compare section totals with the sales register. |
| GSTR-3B JSON keys | Compare the actual ERP export with the accepted portal/offline schema for that period; record every unsupported, missing or mismatched key. |
| 4(D) presentation | Accountant checks labels, amounts and classification against the period's filing workpaper and portal. |
| 4(A)(5) reclaim | Accountant confirms the actual period's reclaim treatment and amount; retain the supporting reconciliation. |
| Final comparison | ERP, portal and accountant figures agree or each difference has a documented explanation and reviewer acceptance. |

Software tests do not constitute accountant or GSTN acceptance. Do not record filing without the existing ARN/date/evidence workflow.

## A6: actual GSTR-2B files, not supplied

Need the original portal Excel and JSON for the same GSTIN/period. Keep originals outside Git. Check both previews against document counts, supplier/document identities, debit/credit note signs, tax totals, availability flags and period. Compare Excel and JSON imports, inspect every skipped/unsupported section, and check duplicate upload behavior. Existing synthetic parser tests are preparation only. Do not label a generated fixture as a real portal file.

## A8: G-Retail backup, not supplied

Need the owner's authorized demo `.bak`. Existing discovery and migration specifications are committed. Restore only into an isolated test database after confirming the source version; inventory source tables and reconcile sample opening balances, stock and document totals before any conversion. No connector completion is claimed without the backup.

## Limits

Part A's local implementation is delivered for the audited scope. A5, A6 and A8 remain external dependencies. Additional role/device/transaction variants and accountant acceptance are separate from the measured layout checks. No commit or push was made for the current application changes; all development remains in the main checkout on main.
