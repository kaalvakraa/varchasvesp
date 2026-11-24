# Remediation status, 23 November 2026

Final release verification and external acceptance are separate from targeted software fixes.

| Finding | Task | Status |
| --- | --- | --- |
| R01: Owned-voucher cancellation differs between web and sync | T01 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R02: Frozen openings/classification bypassed by sync and Tally | T01 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R03: Opening edits race month close | T01 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R04: Sync can associate an account with another company group | T01 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R05: Opening/import change evidence missing or truncated | T01 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R06: Later first stock row changes historical report basis | T02 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R07: Ledger-only trial-balance totals contradict rows | T02 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R08: Compound cash-credit voucher overstates gross cash flow | T02 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R09: Close signoffs use capped/display-only evidence | T03 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R10: Self-authored bank rule bypasses maker/checker | T03 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R11: Existing system roles lack new direct-bank right | T03 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R12: Legacy bank UI calls direct-create without permission-aware proposal route | T03 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R13: Backdated stock-provision approval can double reserve | T09 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R14: Voucher templates bypass supplier payment holds | T01 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R15: Duplicate source rows bypass quantity caps | T04 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R16: Direct invoice order-line ownership/status/remaining checks absent | T04 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R17: Credit-held order can dispatch through challan | T04 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R18: POS void after partial return leaves excess stock/refund/tax | T04 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R19: Price credit notes exceed cumulative original value | T04 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R20: Stale payroll draft over-recovers employee loan | T06 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R21: Current employee master rewrites prior Form16/return | T06 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R22: Rent threshold effective date and machinery applicability wrong | T07 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R23: Rent aggregation uses payment month, loses rental-period allocations | T07 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R24: No-PAN exception flag lacks legal eligibility checks | T07 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R25: Withdrawn206C(1H) still enabled for current dates | T07 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R26: Challan allocation can invent deposited tax | T07 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R27: Unsupported payroll jurisdiction appears as ordinary zero | T06 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R28: Assam rule provenance and Flutter payroll parity incomplete | T06 | Dart/domain parity verified; Gazette effective-day and practitioner acceptance remain pending. |
| R29: Historical GST classification reads current item treatment | T08 | Posted treatment/item snapshots implemented; uncertain legacy evidence requires reviewed repair. |
| R30: GSTR1 Excel omits nil/exempt/nonGST Table8 | T08 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R31: Taxable asset disposal omitted from outward GST | T08 | Disposal outward feed verified; capital-goods claim matching remains pending and visibly unclaimed. |
| R32: Concurrent depreciation can charge same period twice | T09 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R33: Closed-month backup/test restore fails | T10 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R34: Provider acceptance followed by DB rollback duplicates messages | T12 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R35: Warehouse scope misses production and referenced-document warehouses | T05 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R36: Mobile cache/outbox crosses identities and servers | T11 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R37: Offline date rights differ from HTTP | T01 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R38: Offline printed number disagrees with registered series and seq | T01 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R39: Allocated voucher cancellation can leave flow received/paid display stale | T02 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R40: Workqueue tests depend on day20 and obligations ignore applicability | T13 | Monthly/QRMP dates verified; actual entity applicability and notified extensions require acceptance. |
| R41: Flutter dependency cache prevents test execution | T00 | Implemented with targeted regressions; complete backend verification and applicable installed delivery passed. External acceptance remains separate. |
| R42: Source/installed/hosted release parity not established | T17 | Source builds, restored-copy migration, installed delivery/backend acceptance and 17 historical financial preservation checks verified. Hosted parity remains unverified and outside this pass. |
| R43: All-module audit and invariants not exhausted | T14 | Broad regression coverage exists; complete capacity/native-device/real-business matrix is not exhausted. Web/browser checks excluded by owner. |
| R44: Entity-specific legal, real-file and migration acceptance missing | T16 | Held external acceptance: entity policy, A5 accountant review, A6 real portal files, A8 migration inputs and supervised pilot. |
| R45: Provider callback can precede provider-id persistence | T12 | Implemented; private durable receipt inbox and tenant-scoped reconciliation verified by 27 communications checks. |
| R46: Rounded partial returns reject legitimate final returns or over-credit round-off | T04 | Implemented; original line/tax/document-round-off conservation verified in 51 sales checks. |
| R47: Cancelling a threshold-dependent tax instalment leaves invalid or negative later tax bases | T07 | Implemented; monthly and annual dependencies and invalid legacy bases verified in 35 tax checks. |
| R48: Stock-count documents and verification-only transitions bypass warehouse scope | T05 | Implemented; resolved-store guards, parent mutation locks, scoped lists/audit and sync checks verified. |
| R49: POS unit/kind master edits rewrite historical GST summaries | T08 | Implemented; posted unit/kind snapshots and return inheritance verified; legacy records remain review-required. |
| R50: Generic voucher replay accepts changed payload and races concurrent retries | T01 | Implemented; actor/company/payload binding and advisory serialization verified in 27 accounting/sync checks. |
| R51: Asset GST is always treated as eligible credit without retained decision evidence | T08 | Implemented; explicit eligible/capitalise decision, immutable facts and pending claim reconciliation. Asset-specific2B claim workflow remains outside verified scope. |
| R52: Compound cash/bank vouchers can imply unsupported gross classification | T02 | Implemented; independent ledger net and classified/review bridge exposed, ambiguous vouchers listed rather than inferred. |
| R53: Implicit first-stock adoption loses existing ledger-only stock value | T02 | Implemented; append-only dated policy, proven opening bridge and historical-report controls verified in 44 targeted checks and final complete backend run. |
| R54: Historical snapshot gaps and deliberately corrupted fixtures obscure acceptance | T10 | Read-only detector and correction proposals delivered; legacy evidence repair needs original documents and qualified review. Four7differences identified as deliberate integrity fixtures. |
| R55: Bill receipt replay does not bind allocations or survive full settlement | T01 | Implemented; full receipt payload binds before mutable balance checks, legacy allocation agreement and concurrent remaining-capacity checks verified in 23 tests. |
