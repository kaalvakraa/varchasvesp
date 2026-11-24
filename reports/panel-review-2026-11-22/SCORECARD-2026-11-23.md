# Remediation evidence scorecard, 23 November 2026

The current55-finding remediation pass is implemented, tested and delivered to the installed demo where applicable. This is not completion of every review phase or a certification of the entire ERP. The register retains open professional, historical-data and coverage gates. All work remains uncommitted on `main`.

## Verified results

| Check | Observed result |
| --- | --- |
| Complete backend command | Exit0;204files,1,287tests passed: ordinary1,271, security11, stress5 |
| Domain suite | 57files,631tests passed |
| Existing ERP Flutter suite | 255passed,3skipped; analyzer reported no issues |
| Mobile Flutter suite | 69passed; analyzer0errors/0warnings, existing informational notices |
| Backend typechecks/builds | DB, domain and API passed |
| Existing Windows release build | Passed after owner-approved C++ ATL installation |
| Close/opening races | Committed and rolled-back close,3independent seeds each:6passed |
| Packaged backend | Synthetic business acceptance passed on restored copy and installed database |
| Historical financial preservation | All17count/digest checks matched against the pre-upgrade restored copy, including66,479account opening/classification records |
| Delivered parity | API bundle, migration bundle, migration journal and startup script hashes matched the staged/source artifacts |
| Installed schema | Migrated through0192; validated database and application backups retained |
| Web/browser acceptance | Excluded by owner; no further acceptance checks performed. Existing demo interface was packaged for delivery. |

The earlier complete run had two resource-contention timeouts; the runner now schedules the security sweep and stress tests exclusively without raising their timeouts. Another run caught an old delivery-claim rounding expectation. It was corrected to the source-conserving policy, its50-case regression run passed, and the final complete command above passed. Initial artifact-harness readiness/response-contract mistakes were corrected and are not ERP defects.

## Earned evidence points

These are strict checklist points under the remediation plan: an unverified criterion earns zero. They measure demonstrated evidence, not an estimate of how close every feature is to perfection. They must not be presented as a customer-ready rating.

| Domain | Verified points | Why it is below10 |
| --- | --- | --- |
| QA correctness | **6/10** | Complete path coverage, actual entity tax applicability, complete legacy reproducibility and current portal/utility acceptance remain unverified |
| ARCH robustness | **7/10** | Exhaustive concurrency review, every native/offline context and representative customer-scale/device acceptance remain incomplete |
| CA compliance evidence | **2/10** | Forward audit evidence and a synthetic reconciliation pack exist; actual business applicability, policies, professional review, real files, target migration and pilot acceptance remain pending |

### QA criteria

| Criterion | Point | Evidence or gap |
| --- | ---: | --- |
| Complete implemented-path coverage | 0 | Later full review phases and the complete module/path matrix are not exhausted |
| Balanced postings/report totals | 1 | Accounting/report regressions; installed artifact balance-sheet difference0 |
| Stock/source conservation | 1 | Source caps, concurrent consumption, partial returns, POS void, stock tie-out and dated adoption regressions |
| Party balances/exposure/holds | 1 | Sales/purchase/payment-hold and receipt allocation tests |
| Tax calculation and entity applicability | 0 | Synthetic calculations pass; actual taxpayer/jurisdiction applicability remains a qualified-review gate |
| Stable historical facts across the whole dataset | 0 | Forward snapshots and master-edit regressions pass; uncertain legacy facts remain blocked for review |
| Corrections/cancellations | 1 | Source-owned reversal, credit caps, tax dependency and allocation cancellation tests |
| Period/date/numbering authority | 1 | Closed periods, committed/rolled-back close races, offline rights and canonical numbers |
| Money/quantity/rounding boundaries | 1 | Cumulative original tax-head and round-off conservation, fractional returns, loan/challan caps |
| Current report/export acceptance | 0 | No real portal-file/utility acceptance, A6 |

### ARCH criteria

| Criterion | Point | Evidence or gap |
| --- | ---: | --- |
| Exhaustive concurrent-mutation integrity | 0 | High-risk regressions pass; every implemented mutation has not been systematically exhausted |
| Transaction rollback integrity | 1 | Restore, close rollback and communications fault injection |
| Replay/idempotency integrity | 1 | Invoice, voucher, receipt allocation and mobile request tests |
| Safe external uncertainty | 1 | Commit-before-send, durable callbacks and uncertain outcomes; no blind replay |
| Tenant/role/warehouse isolation | 1 | Route-wide security sweep, cross-tenant tests, resolved/default/virtual warehouse and count-document guards |
| Relevant approval/audit integrity | 1 | Item501signoff invalidation, bank maker/checker, complete import facts and immutable purchase/policy evidence |
| Every native/offline context | 0 | Mobile isolation regressions and both Dart suites pass; a complete native-client context/device matrix remains unverified |
| Upgrade/restore/recovery rehearsal | 1 | Separate backup restore, additive migration rehearsal, installed parity and17historical-preservation checks |
| Actionable failure observability | 1 | Explicit pending/review/uncertain states and retained evidence/repair proposals |
| Representative capacity and physical clients | 0 | Stress suite passes;50kvariants/100kdocuments/1mledger lines, printers/scanners and real-device workflows were not accepted |

### CA criteria

| Criterion | Point | Evidence or gap |
| --- | ---: | --- |
| Actual entity/applicability profile | 0 | Legal form, registrations, elections and applicable framework not accepted |
| Approved accounting/inventory policy | 0 | Software approval/dated bridge exists; qualified acceptance for the target business remains pending |
| All authoritative effective-dated rules | 0 | Primary sources recorded for targeted fixes; remaining2026mapping/jurisdiction qualifications and Assam effective-day review remain |
| Relevant forward audit evidence | 1 | Immutable posted facts, policy events and complete import/audit evidence for remediated paths |
| Reconciliation pack | 1 | Worked examples, postings and synthetic GL/stock/tax bridges, including installed artifact results |
| Current export/schema/tool acceptance | 0 | Portal/offline-tool acceptance not performed |
| Qualified accountant sign-off | 0 | A5 held |
| Real portal-file acceptance | 0 | A6 held |
| Target opening/migration acceptance | 0 | A8 G-Retail backup held; engineering backup restore is not customer conversion acceptance |
| Supervised pilot/delivered-business acceptance | 0 | No accepted real-business month/quarter pilot |

## Module evidence and remaining scope

| Area | Verified in this pass | Remaining acceptance |
| --- | --- | --- |
| Core accounting/ledger/close | Mutation boundaries, opening freezes/races, historical basis, approval evidence, dated stock policy, complete audits | Full Phase3policy/framework review and real closes |
| Banking/BRS/receipts | Maker/checker, permission-aware proposal boundary, allocations/replay and cancellation presentation | Real bank statements/formats and supervised BRS |
| Sales/retailer cycle | Order holds/exposure, source ownership/caps, returns/credit rounding, dispatch/POS conservation | Full end-to-end retailer acceptance with real data/devices |
| Purchases/supplier cycle | PO/GRN/bill ownership, duplicate caps, holds, return/concurrent allocation cases | Real supplier documents, matching tolerances and migration |
| Inventory/warehouse/production/job-work | Resolved warehouse guards, source-owned virtual stores, scoped counts/reads, provision/depreciation serialization and policy bridges | Full costing/WIP/NRV review and representative warehouse workload |
| GST | Posted classifications/units, Table8generator regression, disposal feed and blocked legacy evidence | A5/A6; asset-specific2Bclaim reconciliation remains pending rather than automatically claimed |
| TDS/TCS/payroll/assets | Dated rules, rental/annual dependency guards, funded allocations, immutable payroll/asset facts and explicit asset GST treatment | Entity applicability, remaining rule provenance, practitioner/utility acceptance and legacy facts |
| Communications | Durable claims/callbacks, consent checks, uncertainty and tenant reconciliation | Real provider acceptance not attempted; E/LLM expansion remains paused |
| Native/offline clients | Scoped mobile cache/outbox tests, ERP/mobile suites, analyzer and existing Windows compilation | Complete native runtime/device matrix; new Windows app has not been built as a new product task |
| Restore/delivery | Backup archive, separate restore/migrations, source/demo artifact parity and original financial-row comparison | Hosted parity and customer conversion/pilot unverified |

The four7-rupee imbalances in the restored source data are deliberate integrity-test fixtures and remain preserved. Legacy evidence gaps are not silently filled:2,413invoice lines,29credit lines,422POS lines,4disposals,7asset purchases,172approved payslips and381historical stock-policy reviews were identified in that copy. Original evidence and reviewed repair are still required where those records matter.

Next full review phases remain concurrency/failure, accounting, GST, end-to-end scenarios and invariants. A5/A6/A8 stay held. Parked F modules and paused E/LLM development are not represented as completed by these results.

## Follow-up: retry rollout, 24 November 2026

The active-client retry and native year-management gaps received a separate implementation/delivery pass. Complete backend command: 213 files, 1,364 passed; domain 636; native 265 passed/3 skipped, analyzer clean and Windows build passed; counter 69. Installed migration 0194, mandatory-key launcher, 17/17 synthetic acceptance, artifact parity and 17 historical financial preservation checks verified. See [retry rollout review](retry-rollout-review.md), [verification receipt](retry-rollout-verification.json) and [provenance](retry-rollout-provenance.json).

Scores remain **QA 6/10, ARCH 7/10, CA 2/10** under the existing rubric. These targeted controls do not establish exhaustive route/cron/native-device coverage, live-provider reconciliation, professional sign-off, real-file acceptance or a business pilot. Browser acceptance remains excluded. No hosted changes, commit or push.
