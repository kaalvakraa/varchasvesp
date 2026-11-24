# Concurrency coverage matrix — high-risk mutations (25 November 2026)

Every high-risk money/stock/tax/number/approval mutation, with the race it is tested against, the invariant that must survive, and the test that proves it with **real parallel requests against the real database** (`Promise.all`, not sequential). "New (this pass)" marks the races added on 25 Nov to close the gaps; the rest were already covered. All listed tests pass.

Rule for the set: fire N simultaneous requests at one target; assert (a) no request returns a 5xx, and (b) the source (stock, voucher balance, loan outstanding, invoice/bill quantity, document number, approval) is never over-consumed or duplicated.

| # | Mutation | Race | Invariant asserted | Test | Status |
|---|---|---|---|---|---|
| 1 | Sale of the last stock units | 6 simultaneous sales, "block negative stock" on | Exactly the available units sell; stock ends at 0, never negative | `concurrency-sweep` | pass |
| 2 | Stock transfer receive | 2 simultaneous receives of one transfer | Received once; nothing left in transit | `concurrency-sweep` | pass |
| 3 | Transfer receive vs call-back | receive and cancel at once | One effect; never both, never neither | `concurrency-sweep` | pass |
| 4 | Sales invoice cancel | 2 simultaneous cancels | Cancelled once; stock and customer balance restored once | `concurrency-sweep` | pass |
| 5 | Cancel vs credit note | cancel and credit at once | One effect; books tie | `concurrency-sweep` | pass |
| 6 | Voucher cancel | 2 simultaneous cancels | Applied once | `concurrency-sweep` | pass |
| 7 | **Gift voucher redemption** | 2 POS bills redeem the same voucher at once | One redeems the balance; voucher never overdrawn (ends >= 0) | `concurrency-highrisk` | **pass (new)** |
| 8 | **Loan cash repayment** | 2 full-outstanding repayments at once | One accepted; recovered never exceeds the loan; loan exactly cleared | `concurrency-highrisk` | **pass (new)** |
| 9 | **Sales credit note (goods)** | 2 full-quantity credit notes at once | One succeeds; returned quantity never exceeds invoiced | `concurrency-highrisk` | **pass (new)** |
| 10 | **Purchase debit note (goods)** | 2 full-quantity debit notes at once | One succeeds; returned quantity never exceeds billed | `concurrency-highrisk` | **pass (new)** |
| 11 | **Bank proposal approval** | 2 approvers decide one proposal at once | Posts once; one voucher; line matched once | `concurrency-bank-approve` | **pass (new)** |
| 12 | Receipt allocation to a bill | 2 simultaneous receipts, same bill | The bill is not allocated twice; one voucher/allocation | `billreceipts-replay` | pass |
| 13 | Document numbering (first of a year / type) | 4 simultaneous first documents | All saved, each a distinct number | `first-use-races` | pass |
| 14 | Financial-year opening | 4 simultaneous openings | Opened once; nobody errors | `first-use-races` | pass |
| 15 | Order reservation of last units | 2 orders reserve the last pieces at once | Only one reserves; no over-reservation | `ordercontrol` | pass |
| 16 | Direct order source consumption | concurrent consumption of one order's lines | Serialized; no double consumption | `source-conservation` | pass |
| 17 | Price-credit cap | concurrent price credit notes | Capped at the original discounted value | `source-conservation` | pass |
| 18 | Duplicate source references (PO/receipt/bill/dispatch/goods-credit/purchase-return/job-work) | same reference twice at once | Refused duplicates, atomically | `source-conservation` | pass |
| 19 | TDS/TCS challan capacity | concurrent allocations on one challan | Serialized; deposit never over-allocated | `taxevidence` | pass |
| 20 | Rental TDS instalments | concurrent instalments for one rental month | Serialized; period base consistent | `taxevidence` | pass |
| 21 | Stock write-down approval / release | 2 proposals against the same held amount | One posts; the second is stale | `writedownlock` | pass |
| 22 | Depreciation run | overlapping runs | Serialized before charges are computed | `assets` | pass |
| 23 | Month close vs posting | close and post at once | Either the posting is refused or the saved report includes it | `monthlock` | pass |
| 24 | Voucher client retry (offline) | simultaneous duplicate client voucher | Serialized; one effect | `accounting`, `sales-replay` | pass |
| 25 | Idempotency key | 5 copies of one keyed request at once | One effect; same result replayed | `idempotency` | pass |
| 26 | Put-away of unplaced stock | 2 people put away the same stock at once | Only one succeeds | `warehousechain` | pass |
| 27 | Burst load | 200 simultaneous postings | All accepted, numbers distinct, stock and balances exact | `stress` | pass |
| 28 | **Serial-tracked unit sale** | 2 POS bills sell the same serial at once | The piece sells to exactly one bill; the other is refused `serial_not_in_stock`; serial ends `sold` once | `concurrency-extended` | **pass (new, 25 Nov ext.)** |
| 29 | **GST return filing** | 2 file calls for one uploaded+OTP'd period at once | Filed once, one ARN; the other sees `return_already_filed`; the register shows the period filed once | `concurrency-extended` | **pass (new, 25 Nov ext.)** |
| 30 | **Payroll run finalize** | 2 finalizes of one draft run at once | Finalized once (no double salary posting); the other refused; the loan recovers exactly one instalment, not two | `concurrency-extended` | **pass (new, 25 Nov ext.)** |
| 31 | **Approval-memo billing** | 2 bills of 3 against a 5-piece memo at once | The memo contributes at most its 5 pieces (`billedQty + returnedQty <= qty`); excess falls back to ordinary stock | `concurrency-extended` | **pass (new, 25 Nov ext.)** |

## Method and limits

Each race uses a synchronization point (all requests dispatched together via `Promise.all`), real Postgres row/advisory locks, and a fresh synthetic business, with external senders disabled. The mechanism that makes each safe is a row lock (`select ... for update`) or an advisory lock taken before the check-and-write, plus a source cap re-checked under the lock — verified by the second request being refused, not by timing.

This is the **high-risk set** (the mutations that move stock, money, tax, a document number, or an approval and carry a double-spend/double-post risk). It is not every one of the ~538 mutating routes; the remaining lower-risk routes (master edits, read-only reports, configuration) are not individually race-tested. Representative customer-scale load (capacity) is a separate gate. No new defect was found: every high-risk path holds under simultaneous access.

## Phase 1 exhaustive-concurrency extension (25 Nov)

The extension (rows 28–31) was driven by the actual lock surface, not guesswork: the backend takes a row lock (`select … for update`) or an advisory lock on essentially **every** mutating service — grepping the source finds row locks in ~75 service files and advisory locks in ~20. The race-tested families above already cover the top invariant families (stock, voucher, numbering, reservation, approval, tax-challan, idempotency). The extension adds a real `Promise.all` race for each **distinct** lock-guarded invariant family that had none: a unique physical unit (serial), a statutory filing period, a payroll finalize (with its loan-recovery lock), and an approval-memo conversion. For the remaining lock-bearing services (master edits, service-desk jobs, reconciliation, bulk import, etc.) the guarded invariant is last-writer-wins on a single row rather than a conservation/double-spend one; the same lock primitive protects them, and they are exercised functionally (not as parallel races) by their own component suites. Conclusion: every distinct double-spend / double-post / unique-allocation family in the product now has a proving race, and all hold.
