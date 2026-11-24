# Phase 3 accounting review — 25 November 2026

Reviewer: accounting subreview, QA / CA / architecture personas. Main checkout `E:/varchasverp`, dirty `main` at `83ad256`. Read-only product review; only this review document was created. No DB, API, browser, installed-demo, broad test suite, migration, source edit, branch, commit or deployment performed.

## Verdict and evidence boundary

Four current code defects are supported by static route/service/database traces below: no-tax TDS facts bypass period control; income-tax opening WDV replacements lack change evidence and period control; the group monthly book misstates a partial first month; and the cash/bank expense report overattributes compound vouchers. These are independent of the fixed C01–C07 paths. The two report defects affect secondary reports rather than posting balances. Parent should reproduce the first two through its isolated DB harness before final release severity is assigned.

The pure domain probes were executed against current TypeScript source using `node --import tsx --input-type=module -`. They confirm C05's future-first-use exclusion, later-use depreciation, balanced compound postings/reversals, and the financial sensitivity of TDS to threshold basis. They do **not** constitute API execution or proof of deployed parity. No legal proposition/rate is certified here: numerical tax probes exercise the repository's existing rules. A5 / ENT / POL / RULE remain external acceptance gates.

## Prior fixes checked before new findings

Read the original panel prompt, `docs/HANDOFF-CLAUDE-2026-11-24-COMMERCIAL.md`, `commercial-repair-findings.json`, `gate-register.md`, and `remediation-register-table.md` in `reports/panel-review-2026-11-22`. Compared current implementation and original tests for the accounting repairs rather than treating the dirty HEAD as the repaired source itself.

- C05: `assets.ts:392` assigns additions by `putToUseOn`; domain `depreciation.ts` excludes additions with fewer than one day of use. Current source probe produces zero depreciation before use and 40,000 in the following fixture year. Full acquisition/use-year legal policy remains A5/RULE.
- C06: `assets.ts:updateClass:76–99` refuses a changed `itRate` if any asset or current tuple opening exists. Other class fields remain editable by design. No finding reopens this guarded class edit.
- R01/R50/R55: `accounting.ts:230–251` serializes voucher client IDs and binds actor/company/type/date/narration/reference/lines; `cancelManualVoucher` checks document owners; `billreceipts.ts` binds full receipt/allocation payload before mutable settlement checks and serializes the accounting boundary. No claim of the repaired replay or owned-voucher bugs recurring.
- R02/R03: account route updates share the accounting boundary and opening freeze; `openingFrozen` examines active month closes and FY locks/closure. Stock policy history is append-only, effective-dated and bridge-checked. New tax-WDV finding below concerns another table/path.
- R07/R08/R52/R53: trial-balance totals use the same stock-policy basis as rows; P&L/BS choose a dated register adoption, not future existence of a stock row. `cashFlow` exposes ledger net plus classified/review bridges. No finding against the repaired cash-flow function.
- R09: close checks hash unbounded detailed results plus source evidence; snapshots retain versions. R13/R32: stock provision approvals and asset depreciation take lifecycle/provision locks and recheck current basis. R20/R21/R27: payroll finalization rechecks immutable tax facts/employee fingerprint, locks and validates loan capacity, and refuses unsupported PT jurisdictions; statutory outputs use retained facts.
- R22–R26/R47: TDS rental allocations, effective rules, cumulative tax-basis dependency cancellation checks and funded challan allocations are present. No assumption that these changes make *all* tax-fact mutation paths period-safe.

## Findings

### AC-01 — Zero-tax TDS records can be created or cancelled inside a closed period

Type A, QA / CA / architect; suggested S1, high static confidence. Current service path is proved; endpoint reproduction pending parent.

Locations: `apps/api/src/services/tds.ts:78–101` (`recordDeduction`), `:104–148` (`cancelDeduction`), especially `:87` and `:146`; `apps/api/src/routes/tds.ts:68–78`; `apps/api/src/services/accounting.ts:250–273`; `packages/db/migrations/0180_month_close_lock.sql:18–20`.

`lockTaxMutation` obtains an advisory lock but never checks the date/closed state. `recordDeduction` calls `postVoucher` only if the result is positive. A below-threshold deduction is nevertheless inserted as a posted tax fact, without `fiscalYearForDate`, `assertPeriodOpen`, or `assertMonthOpen`. Cancellation likewise calls `cancelVoucher` only when `voucherId` exists. Period safety therefore depends on whether tax happens to round to more than zero. The DB month-close trigger covers ledger and stock entries, not `tds_deductions`. The global request hook only captures posting context and does not validate the date. Permissions (`accounts.create` / `accounts.edit`) provide access, not an exception to locked-period controls.

Trigger: record a below-threshold April deduction with no voucher, close April, then cancel it with `POST /tds/deductions/:id/cancel`. With no peer basis dependency and no challan allocation, cancellation reaches its update despite the close. Alternatively, after April is closed, record the first below-threshold April base; no voucher means no month guard. The same omission also skips books-begin/FY/future-window checks on this path.

Impact: a closed tax register and the basis used for later cumulative threshold tests can change without reopening. Example using current `194C` fixture rules, not legal advice: an April base 25,000 followed by four May bases of 20,000 reaches 105,000 and produces 1,050 cumulative tax; cancelling the April no-tax row after closing April *before* those May payments leaves only 80,000 and zero tax. Annual-base code deliberately retains zero-tax rows because they matter later. This is not a debit/credit imbalance.

Minimal fix: under the existing accounting-boundary lock, validate the financial date/FY/month independently of voucher existence before inserting or cancelling any posted TDS fact. Keep cancellation dependency checks. Cover the analogous zero-value TCS branch (`tcs.ts:27–60`) where a positive base rounds to zero or an approved zero-rate exception applies; this is the same root cause, not another finding.

Regression: below-threshold creation and cancellation both fail for a closed month, FY lock and closed FY; an open-period zero-tax fact remains supported and influences later threshold calculations. Validate future/books-begin boundaries independently of whether tax is positive. Ensure failed attempts leave the fact/status/audit unchanged.

### AC-02 — Income-tax WDV opening replacements have no audit evidence or closed-year control

Type A, QA / CA / architect; suggested S1, high static confidence. No claim concerning a specific statutory audit-trail provision.

Locations: `apps/api/src/services/assets.ts:360–365` (`saveBlockOpening`), `:371–408` (`itSchedule`, especially opening selection and recursive carry-forward at `:389–390`); `apps/api/src/routes/assets.ts:78–81`; `packages/db/migrations/0022_phase7.sql:225` and `:402`; RLS grant `0023_phase7_rls.sql`.

The WDV-opening PUT is available to `assets.edit` and directly upserts `rate` and `openingWdv`. It has no prior-row read, audit call, reason, approval, date/FY lock check or opening freeze. `itSchedule` live-selects the stored row and recursively carries its result into later years. No generic DB trigger supplies change evidence or freeze on this table; audit-log immutability protects rows that were actually written, and this function writes none. C06 guards the *class* rate edit, while this separate endpoint can replace the opening's own rate/basis.

Trigger: enter opening 100,000 at a synthetic 10% rate for a configured FY, close/lock that FY, read the schedule (depreciation 10,000 / closing 90,000), then PUT opening 200,000 with the same tuple. Current function has no refusal or new audit entry; reading that year's schedule now yields 20,000 / 180,000, and later computed openings inherit the change. No asset addition/disposal is needed for the effect. Check via isolated API reproduction before claiming the exact response status on the installed artifact.

Impact: a retained tax depreciation basis and historical schedules can be restated through an ordinary master-edit right without old/new evidence. This does not mutate already posted *book* depreciation vouchers; it corrupts the reviewability of the tax schedule/carry-forward.

Minimal fix: preserve before/after values, actor, timestamp and reason in audit evidence for every upsert; use the existing accounting-boundary lock and explicit applicable FY/close guard. Permit reviewed restatement only through an intentional approval/reopening workflow. Do not infer accountant approval from `assets.edit`.

Regression: change an open-year WDV and check old/new audit facts; attempt the same after FY closure/lock and verify refusal/no changed historical/future schedules; verify a reviewed permitted correction remains evidence-backed. Test inserting a historical opening as well as replacing one.

Related configuration limitation, **not counted as an additional defect**: the DB key is `(company_id, fy, block)` while schedule buckets are `(block, rate)`. Two entered rates under the same arbitrary block name overwrite one another. Determine approved block naming/rate policy before classifying this further.

### AC-03 — Group monthly book includes transactions before a selected mid-month start

Type A, QA / CA; suggested S2, high confidence, static query trace and worked example; API not run.

Locations: `apps/api/src/services/accountbooks.ts:57–86` (`groupMonthSummary`), particularly SQL `:72–74` and classification `:76–77`; `apps/api/src/routes/accountbooks.ts:29–32`; `apps/web/app/(app)/reports/books/page.tsx:45,65–67`.

The interface exposes a normal date input for `from`, and the route accepts any ordered calendar-date range. The service reads all movements through `to`, groups them by month, and treats only months before `from.slice(0,7)` as opening. Thus a transaction earlier in the same start month goes into period debit/credit instead of opening. The returned `from` is the requested day, not the first day of the month; there is no disclosed normalization.

Example: opening zero, April 5 debit 100 and April 20 debit 200. Select April 15–30. Expected opening 100, period debit 200, closing 300. Current code yields opening 0, debit 300, closing 300. The ending balance being correct does not repair the misreported opening and turnover. Existing `accountbooks.test.ts:46–53` only uses month-start ranges.

Minimal fix: calculate opening with an exact `e.date < from` boundary and aggregate period movements with `e.date >= from` (through `to`), or deliberately restrict and disclose month-start inputs in both client and API. Retain the actual requested range in the report contract.

Regression: mid-month range with movements before/on/after `from`, ending mid-month, including a cancelled voucher; compare opening and period totals with `ledgerStatement`/cash book for the same group.

### AC-04 — Cash/bank expense report treats a full expense leg as fully paid from cash

Type A, QA / CA; suggested S2, high confidence. Compound journal validity was executed; report SQL trace static.

Locations: `apps/api/src/services/accountbooks.ts:90–108` (`cashBankExpense`), specifically `sum(x.debit)` at `:94` and its cash-credit `exists` predicate at `:101–105`; route `routes/accountbooks.ts:34–37`; UI `apps/web/app/(app)/reports/books/page.tsx:46` and expense table. Contrast *separately repaired* `cashFlow` in the same service, which uses net/classification evidence.

The report is documented as expense paid out of cash/bank. It sums each expense debit in full whenever any cash/bank credit exists anywhere in the voucher. It never apportions or flags the noncash credit legs. A permitted balanced manual payment `Dr Expense 100; Cr Bank 40; Cr Supplier 60` is reported as 100 cash/bank expense although only 40 was paid and 60 remains payable. `validateVoucher('payment', ...)` accepts this because it is balanced and contains a bank credit. The books test likewise describes this report as "what was paid out on expense accounts"; this is not merely a reviewer-invented label.

Impact: inflated cash-funded expenses/budget reports, at arbitrary scale, while the GL and cash book correctly show a 40 cash outflow. More complex compound transactions make counterpart allocation ambiguous; silently treating every expense leg as paid is not supported by the entries. Do not use this finding to reopen the fixed cash-flow report.

Minimal fix: use the existing evidence-based counterpart/classification approach; include a supported amount only when the cash attribution is established, and expose ambiguous compound vouchers with a review amount/status. Do not introduce an arbitrary pro-rata allocation when the journal does not establish one.

Regression: compound expense/accrual example above, multiple expense groups and noncash credits, refunds/netting, and ordinary two-leg expense payments. The reported classified cash expense must not exceed established cash funding, and unresolved amounts must be visible.

## Executed pure probes

Command: PowerShell here-string piped to `node --import tsx --input-type=module -`, importing current `packages/domain/src/depreciation.ts`, `tds.ts`, and `posting.ts`. No build, DB module or network call.

| Probe | Inputs | Observed result |
| --- | --- | --- |
| C05 future first use | rate 40%, addition 100,000, use 2027-04-01, FY end 2027-03-31 | additions/depreciation/closing all 0.00 |
| C05 following use year | same addition/use, FY end 2028-03-31 | full addition 100,000; depreciation 40,000; closing 60,000 |
| TDS zero basis | current `194C`, base 25,000, date 2026-04-10, individual+PAN | taxableBase 0.00; TDS 0.00 |
| Threshold sensitivity | base 20,000 with prior base 80,000 / priorTaxed 0 | taxableBase 0.00; TDS 0.00 |
| Threshold sensitivity | base 20,000 with prior base 105,000 / priorTaxed 0 | taxableBase 125,000; TDS 1,250 |
| Chronological AC-01 example | four May bases 20,000; April base retained / cancelled before May | total basis105,000, tax1,050 / basis80,000, tax0 |
| Valid manual compound payment | Dr expense100; Cr bank40; Cr creditor60; only bank cashOrBank=true | `validateVoucher('payment', ...)` returns [] |
| Compound posting | Dr expense100; Cr bank40; Cr creditor60 | `validateJournal` returns [] |
| Reversal | `reverseJournal` of preceding balanced journal | `validateJournal` returns [] |
| Book SLM fixture | cost100,000; life10; residual0%; full365-day year | amount10,000; days365 |

The threshold-sensitivity pair is an isolated domain demonstration, not a claim that inserting a late no-tax row into an already-over-threshold FY stays no-tax. The AC-01 chronological reproduction above keeps the late cancellation/insertion before subsequent threshold-crossing payments.

Reproduction snippet for the directly relevant pure branches:

```javascript
import {itBlockDepreciation} from './packages/domain/src/depreciation.ts';
import {tdsOn,tdsSection} from './packages/domain/src/tds.ts';
import {validateVoucher} from './packages/domain/src/accounts.ts';
console.log(itBlockDepreciation({rate:'40',openingWdv:'0',additions:[{cost:'100000',putToUseOn:'2027-04-01'}],sales:[]},'2027-03-31'));
console.log(tdsOn(tdsSection('194C'),{date:'2026-04-10',base:'25000',individual:true,hasPan:true}));
console.log(validateVoucher('payment',[{accountId:'expense',debit:'100',cashOrBank:false},{accountId:'bank',credit:'40',cashOrBank:true},{accountId:'creditor',credit:'60',cashOrBank:false}]));
```

## Accounting coverage and flow assessment

All following conclusions are static unless explicitly covered by the probes above. "Traced" is not an assertion that deployed behavior passed.

| Area | Files/functions traced | Reachability / accounting assessment |
| --- | --- | --- |
| Core ledger | `accounting.ts`: chart, account compatibility, FY lookup/opening, month/FY checks, numbering, `postVoucher`, `cancelVoucher`, owner classifier, manual cancel, `accountBalances`, TB/P&L/BS, statement; `accounts.ts`/`posting.ts`; migrations0005/0180 | Route permission and tenant transaction to validated decimal journal, voucher/lines/GL insert, deferred balance constraint and immutable GL, exact reversal/report paths. No newly evidenced imbalance. Opening differences are explicitly exposed rather than invented balancing entries. |
| Openings and period control | account route create/patch; `openingFrozen`, `assertOpeningOpen`; `close.ts` checklist/signoff/close/reopen/snapshots; `close-evidence.ts` | Accounting-boundary/month locks and append-only snapshots protect reviewed paths. Tax fact/opening bypasses AC-01/02 remain. Full FY administrative endpoint race review not exhausted. |
| Stock to financials | `inventory.ts`: effective ledger, positions/value, closing reconciliation/cancel; `accounting-policy.ts` all functions; `stockfinance.ts` review/proposal/decision | Periodic-stock design intentionally permits GL/register differences between closing journals; statements use a consistent register basis and provision entries. Dated bridge failure is explicit; backdated provision approvals/duplicate depreciation guarded. Entity approval of FIFO/periodic policy and NRV assumptions remains POL/A5, not a newly invented perpetual-inventory bug. |
| Cash/bank books | `accountbooks.ts` all functions, routes, web books page and accountbooks test | Cancellation excluded through voucher status and reversals; ordinary cash book carries pre-range entries into opening. AC-03/04 affect secondary report calculations. No new finding against the classified cash-flow bridge. |
| Bank matching/BRS | `banking.ts`: book entries, candidate/match/unmatch/ignore/create/rules/reconciliation; `bankqueue.ts` proposal generation/decision/CSV | Manual match line locked, amounts/direction checked; ignored bank lines remain in BRS; future book matches don't erase historical bank-only amounts. Proposals retain distinct maker/checker, rule maker provenance, direct-post override. Settlement importer/feed/provider paths not fully exercised or exhausted. |
| AR/AP and ageing | `returns.ts:outstanding` and overdue interest; `billreceipts.ts` all functions | Posted GL signed by party nature, opening included, explicit bill allocations first then FIFO, advances preserved; receipt replay/remaining capacity protected. No executed end-to-end AR/AP reconciliation in this pass. Credit-management/master and all supplier hold exceptions not fully covered. |
| Customer/supplier reconciliation | `recon.ts`: start/run/open locks, manual/unmatch, writeoff request/decision, close; `reconext.ts` exported-function inventory only | Writeoffs require separate actor and live item state, run row lock serializes competing approvals. A suspected duplicate approval was rejected after tracing `openRun`. `reconext` proposal/history internals not fully reviewed. |
| Fixed assets | `assets.ts` all functions; assets routes; domain depreciation; asset-firstuse/class-rate-lock tests | Purchase/basis/ITC facts, depreciation preview/post, lifecycle lock, dependent run cancel, disposal journal/tax snapshot, recursive tax schedule traced. AC-02 remains; C05 pure branch checked and C06 static guard checked. No independent accountant verification of tax block acquisition/disposal treatment. |
| TDS/TCS | `tds.ts` preview/record/cancel, challan capacity/record/cancel/quarter allocations; `tcs.ts` preview/record/cancel; routes; domain rules | Threshold base facts, no-PAN exception, allocations and dependent cancellation traced. AC-01. Form26Q/certificate/194Q tracker and Form27EQ were sampled, not every emitted field or tax section fully reviewed. Effective dates/rates require A5/RULE. |
| Payroll/statutory | `payroll.ts` finalization/pay/cancel/loan recovery; `statutory.ts` payment/cancel, final facts, Form16/24Q sampled; prior remediation | Finalization guard and posting sum derived from retained payslip details; loan recovery capacity checked before voucher. Salary/statutory payment reversal goes through period-controlled journal path. Attendance, all computation overrides, ECR/ESI bank exports and full annual projection not exhausted. No jurisdiction/rate legal conclusion. |
| MSME | `msme.ts` full report | Report uses outstanding AP, current supplier classification, age-based 45-day proxy and labelled simple-interest floor. No entity acceptance/contract acceptance-date evidence; full statutory deductible amount is not certified. No fresh law assertion based on comments. |
| Forex/export | source search across services and `exports.ts` shipment/realisation paths | Invoice GL is INR; currency/FOB/BRC are recorded shipment metadata. No transaction-rate, year-end monetary restatement or realised FX posting workflow found in reviewed service search. Treat need for those as ENT/POL capability acceptance, not evidence of a broken existing converter. Export incentives/LUT/refunds not exhausted here. |
| Audit | `lib/audit.ts`, app request hooks, append-only audit migration/chain references; direct mutation calls in reviewed modules | Core vouchers log actor/time and cancellation reason; stored audit evidence is immutable to app role. AC-02 supplies no evidence at all. Did not certify every mutable table, superuser controls, backup trail retention or legal audit-trail applicability. |

## Phase 6 invariant assessment for this subreview

| Invariant | Assessment | Evidence and limits |
| --- | --- | --- |
| 1 Debit = credit | Holds for traced posting path; deployment unverified | Service decimal validation and deferred DB GL constraint; balanced/reversed compound pure probes. Every other direct writer across repository not re-enumerated by this agent. |
| 2 Stock value = inventory GL | Conditional/reconciliation required by supported periodic policy | Stock close state and dated register basis intentionally distinguish live register from last closing journal. No false universal equality assertion; POL acceptance needed. |
| 3 AR/AP subledgers = controls | Supported by traced common GL basis; execution unverified | `outstanding` derives from same posted signed GL/openings with FIFO/allocations; no actual DB total run. |
| 4 Sales tax register = GL = GSTR1 | Unverified in this assignment | Tax/GST review owned by another panel member. Disposal snapshots path sampled only. |
| 5 ITC register = GL = claim | Unverified in this assignment | Asset eligible decision retains pending reconciliation; no claim certification. GST review elsewhere. |
| 6 No posted document silently edited/deleted | Broken for tax schedule basis; ledger itself protected | AC-02 silently replaces tax WDV evidence. AC-01 modifies period-closed posted no-tax facts with audit but without reopening. Core GL append-only. |
| 7 No duplicate/skipped series | Unverified globally | Row/advisory allocation and transaction rollback traced for core voucher numbering. Offline series/retries/all document types require cross-module review. Cancelled numbers remain retained by design. |
| 8 No unintended negative stock | Unverified here | Negative-stock writer policy/concurrency owned by inventory review; valuation read path inspected only. |
| 9 Full cancellation/return reversal | Holds for reviewed voucher/depreciation/payroll reversal mechanism; global unverified | Core cancels append exact reverse GL; assets disallow cancel when later runs/disposal depend; payroll cancellation restores loan recovery. All sales/purchase/POS/production returns not executed here. |

## Unreached details and next checks

No installed Windows artifact or demo database was touched. No UI/browser workflows were executed. No DB journal/period trigger was actually invoked. All accounting functions are not claimed exhausted: recurring/accrual schedules and template posting; loans/interest and employee loan origination; every direct posting caller; Tally/import studio mutation branches; cash forecast and working capital; expenses/brokerage/gift-voucher full lifecycles; stock valuation layering/production/WIP landed-cost writer paths; settlement provider imports; offline client storage/series; full statutory CSV cell-by-cell filing acceptance; admin/group/FY close concurrency; historical repair acceptance; and large-volume performance remain outside this subreview's full trace.

Prioritised parent tests: isolated-DB AC-01 closed-month zero-tax mutation; AC-02 locked-FY replacement plus audit evidence; AC-03 range against ledger statement; AC-04 compound report versus cash book. Keep A5/A6/A8 and pilot/device/DR/release-identity gates distinct from code repairs. No style/taste or invented legal-rate findings are submitted.

## Extended Phase 3 pass — payroll, loans, forecasts, reconciliation and audit

This addendum extends the first coverage table and supersedes its corresponding "not reached" statements. Product review remains static, supplemented by pure source probes; no API or DB was run by this reviewer. Three further independently evidenced code defects follow. The numeric payroll examples use the current repository table as a fixture; they are not an independent legal-rate determination.

### AC-05 — A payroll run can finalize using TDS computed before an earlier month's payroll was finalized

Type A, QA / CA / architect; suggested S1; high static confidence, domain arithmetic executed, endpoint reproduction pending.

Locations: `apps/api/src/services/payroll.ts:269–284` (`createRun`), `:37–48` (`yearToDate`), `:174–194` (annual projection and `deductedSoFar`), `:326–359` (`finalizeRun`, especially `:336`); payroll-run create/finalize routes in `apps/api/src/routes/hr.ts`.

The comment that months run in order is enforced only against *earlier existing draft rows*. The system allows May to be created when April has not been created, then allows April to be created because May is later. April may then finalize. Finalizing the existing May draft now passes the earlier-draft test because April is finalized. The May draft's employee/declaration fingerprint is unchanged, so the staleness check also passes. Its TDS still uses zero April deduction from the time it was built. Finalization neither refreshes the payslip nor verifies the previously finalized/YTD payroll basis. All actions are sequential and need no race.

Worked example: unchanged employee/structure/declaration, joined April 1, monthly gross 200,000 and a supported PT jurisdiction, no loans. Under a simplified zero-PT pure fixture, current `salaryTax` yields annual tax292,500. A May draft created before April payroll estimates April salary but has deductedSoFar0; its May TDS is26,591 (annual/11). Create and finalize April, which deducts24,375 (annual/12). The stale May still holds26,591; refreshing it after April final produces24,375. Net salary and TDS payable differ by2,216 solely because of permitted creation order. A real API fixture should retain its actual PT/deductions rather than expect exactly these simplified amounts, and compare refreshed versus stale computation.

Impact: overdeduction/underpayment of salary now and wrong monthly TDS register/payable; different prior actual/extra pay can produce other differences. Later annual reconciliation does not justify silently finalizing a known stale month.

Minimal fix: bind a draft to the finalized payroll/YTD basis used to calculate it and refuse finalization when that basis changes, with company-level ordering serialization for creation/finalization. Explicitly decide whether backfilling earlier runs is permitted; if permitted, invalidate affected later drafts and prevent silently changing the basis of later finalized runs. Checking only employee-master/declaration fingerprints is insufficient.

Regression: create May then April, finalize April, then attempt stale May finalization; require stale-basis refusal or an explicit reviewed recomputation. Verify April TDS is subtracted exactly once after refresh. Also test insertion/finalization of an earlier run after a later run is already finalized and concurrent adjacent-period finalization.

### AC-06 — A current PF-membership edit removes already-finalized employees from historical ECR

Type A, QA / CA; suggested S1; high static confidence, endpoint reproduction pending. This finding concerns evidence stability and register/GL agreement, not a certification of EPFO filing law.

Locations: `apps/api/src/services/payroll.ts:477–502` (`finalSlips`/`ecrFile`), specifically `:497` (`if (!e.pfMember) continue`) and `:498–500` (live UAN/name); employee update route `apps/api/src/routes/hr.ts:65–68`; export route `:204–205`; retained employee details at `payroll.ts:213–216`.

The finalized payslip retains PF contribution/wage amounts and a snapshot containing name/UAN. The ECR generator joins the current employee master and uses current `pfMember` to decide whether the historical slip exists in the exported file. After finalizing a PF-member payslip with nonzero contributions, an ordinary permitted employee patch `{pfMember:false}` causes the old ECR line to disappear, without changing that payslip, its payroll voucher or PF payable. No missing-member warning is emitted for the skipped row. R21 corrected Form16/24Q identity dependence; this distinct statutory export still uses live eligibility.

Impact: historical ECR can omit all retained contributions for a member while the salary register and PF payable continue to include them. Current UAN/name edits also rewrite historical identification; a genuine correction should have evidence rather than implicitly rewriting history. The ESI export similarly reads current identity/leftOn, but this finding's confirmed trigger is the PF row omission.

Minimal fix: determine historical inclusion from retained payslip eligibility/contribution facts and use its approved employee snapshot for statutory identities. Preserve required zero-contribution member rows using an explicit snapshot flag if needed; do not infer historical membership from today's master or blindly from positive contributions alone. Treat missing legacy facts as review-required. Any approved identity correction should be explicit/evidence-backed.

Regression: finalize a PF-member run, export ECR, change current pfMember to false and current name/UAN, and verify the historical export remains identical or explicitly requires a reviewed correction; PF totals must still reconcile to the finalized slip/payable. Also test a genuine historical nonmember and a zero-contribution historical member.

### AC-07 — Final settlement recovery clears salary-advance GL but leaves the same employee loan collectible

Type A, QA / CA / architect; suggested S1; high static confidence; no DB execution by this reviewer.

Locations: `apps/api/src/services/hr.ts:530–558` (`settleEmployee`), especially `:537–545`; `apps/api/src/services/hr-ops.ts:141–161` (`receiveLoan`) and `:51–53` (`listLoans`); final settlement form `apps/web/components/hr/EmployeeActions.tsx:95–111`; loan/settlement routes `apps/api/src/routes/hr.ts`.

The final-settlement form accepts recoveries, and the service credits every such amount to the same `salary_advances` control account used by employee loan origination/repayment. It never identifies, locks or updates `employee_loans.recovered` or status. The only cap is settlement earnings, not an employee's actual advance balance. Thus collection through settlement clears the control but does not consume the employee loan's remaining capacity. There is no loan/settlement DB trigger supplying the omitted update. `receiveLoan` checks that the loan is active but does not refuse a left employee, so the apparently outstanding amount can then be collected again.

Worked example: originate employee loan1,000 (salary advances Dr1,000). Settle with otherEarnings2,000 and recoveries1,000 (salary advances Cr1,000, net settlement1,000), using zero leave days and a short-tenure fixture where gratuity is zero. GL loan balance becomes zero; `/employees/:id/loans` still reports active, recovered0, balance1,000. Receive loan1,000 after settlement: the ordinary receipt accepts it, bank increases1,000 and salary advances becomes a1,000 credit balance. The employee's loan was recovered twice by two supported entry paths. Even without the second receipt, the subledger/control invariant is already broken.

Minimal fix: distinguish loan/advance recovery allocations from other final-settlement deductions. Lock referenced loans in stable order, enforce employee ownership/remaining capacity, and update recovered/status atomically with the settlement voucher. Post other recovery categories to their actual accounts, rather than manufacturing a salary-advance credit with no underlying receivable. Preserve any cancellation/restatement evidence needed to reverse the allocation.

Regression: partially and fully recover a loan through settlement and reconcile the employee subledger to salary advances; verify a subsequent receipt can collect only the remaining balance. Cover excess/no-loan recovery and concurrent cash repayment/payroll recovery/settlement so the shared capacity cannot be consumed twice.

### Additional coverage completed without further findings

| Area | Additional trace and conclusion |
| --- | --- |
| Payroll calculations | Read `payroll.ts` from YTD estimation through salary projection, arrears matching, loan instalments, draft build/refresh/adjustment, posting, cancellation and exports. Monthly calculation caps TDS to available net pay; earlier missing months use dated structures. AC-05 identifies a source-order staleness gap, not a new invented rate error. Unchanged salary-structure edits intentionally support arrears; a stale draft after arbitrary master edits was not separately counted without establishing its contract. |
| PT/ESI/PF | Read domain PF/ESI/PT rule selection, period status and service wiring. PT unknown/pre-version states return `unsupported`, and finalization refuses unsupported jurisdiction; pure probes confirm unknown state07 and Assam2014-09 unsupported, Assam2014-10 configured. Current Assam15,000 fixture returns0. No assertion this is a legally correct band: Gazette/practitioner acceptance remains RULE/A5. ECR/ESI/bank export code now reached; AC-06 concerns live eligibility in ECR. |
| Employee loans | Read `hr-ops.ts` create/cancel/receive/cancelReceipt/request/decide paths and route rights. Positive amounts/instalment cap, no recovery before loan, row-locked receipt capacity, and loan cancellation refusal after recovery are present. Payroll finalization uses same loan rows. Request approval is a role action; the existence of a direct-create right means lack of universal dual approval was not invented as a defect. AC-07 is the missing final-settlement allocation path. |
| Business loans/capex | Read all `forecast.ts` functions and domain `loans.ts`: EMI schedule, close-plan metadata, loan-funded capex commitments and planned depreciation. These are explicitly forecasts and do not post actual debt, cash or asset GL; absence of actual-disbursement posting here is not a bug. Term-only `owedNow` is scheduled balance, not proof of actual repayments. Funding excludes linked capex by its declared forecast policy; applicability needs owner acceptance. |
| Accruals/prepaids/templates | Read all `accruals.ts` functions and pure planning/legs. PostDue uses row locks, deterministic voucher IDs, savepoints and per-schedule failure blocking so reverse does not precede failed accrue. Locked dates still reach `postVoucher` and are reported rather than silently posted. Template supplier debits check payment holds. Cancellation stops unposted future schedules and preserves posted vouchers by design; not claimed to reverse actual posted expenses. |
| Recurring journals | Read all `recurring.ts`. Template row locks, deterministic date IDs, savepoint posting, supplier hold handling and audit of skipped occurrences traced. Failed date leaves later dates unposted; successful dates advance cursor transactionally. Creating a schedule is planning, not a locked-period ledger mutation. No newly confirmed defect submitted. |
| Expense claims | Read `expenses.ts`: category validation and mappings, travel/receipt caps, priced lines, draft/rejected edit, submit, approval, reject, payment, cancellation, list/detail, reader, totals and travel register. Posted approval locked via `loadClaim` and `postVoucher`; posted/paid claims cannot edit lines; approval cancellation reverses voucher; paid claims refuse cancellation. ITC claim applicability/portal inclusion handed to GST review, not certified here. Category/source edit audit completeness is not universally certified. |
| Expense allocation | Read `expensealloc.ts` weights/rounding/rules/store results. Proportional remainder allocation preserves totals, missing rules are explicitly unallocated. Scope of accounts to allocate versus costs already in gross margin needs accounting policy acceptance; no extra defect asserted without tracing profitability/COGS basis end to end. |
| AP reconciliation extensions | Read all `reconext.ts`: classify/open differences, proposals, accepted/dismissed notes, full CSV, history, open-supplier checks. Proposals are explicitly suggestions and never post vouchers. Core reconciliation run/decision locks and writeoff actual ledger entry were already traced. A status marked accepted is not falsely treated as accounting settlement by this review. |
| Close cockpit | Read all `closecockpit.ts`, including tasks/workpapers, preparer/reviewer controls and required progress passed to closeMonth. Closed-month update/delete guards exist for tasks and workpapers. Add/seed task paths do not use the guard; post-close task edits and concurrent task/close races were noted as workflow-evidence limitations rather than declared money defects without a financial trigger. |
| Audit chain | Read all `auditchain.ts` and relevant append-only/sealing grants. Sealing serializes per tenant, chains batches and verifies sequence/link/content; externally held anchors can detect truncated tails. This supplies tamper detection for recorded entries, not evidence that every business mutation was recorded. AC-02 remains a concrete missing recording path. Role/superuser access, tail-anchor custody, financial-year retention and entity-specific legal applicability remain external/unverified. No Companies Act claim made from memory. |
| MSME/forex recheck | Rechecked the source contract: MSME uses AP FIFO open items, invoice-date proxy, editable bank-rate input/default and explicitly simple interest; acceptance/contract dates/legal disallowance are not independently established. Export currencies/BRC values remain metadata in the reviewed services; no FX restatement/posting capability was found. Those are pilot applicability/capability decisions, not automatic bugs in an existing currency converter. |

### Additional executed pure-source probes

Same command mechanism as the first pass; imported current domain `payroll.ts`, `accruals.ts`, `posting.ts`, `loans.ts`; no database/network/build.

- Payroll ordering fixture: annual salary2,400,000, new-regime fixture, zero PT/PF/other deductions -> annual tax292,500; April tax24,375; May before April-final26,591; May using April-final deduction24,375. This proves the calculation sensitivity; actual endpoint order remains to be reproduced.
- Prepaid100.01 over3months starting November25 -> November30 33.34, December31 33.34, January31 33.33; sum100.01 and all three journals balance.
- Accrual100.01 dated November30 -> matching reverse December1 at100.01.
- EMI principal100,000.01 over12months at synthetic0% and12% -> total principal100,000.01 and final closing0.00 in both cases; January31 installment moves to February28 correctly.
- PT status fixture probes as described in the coverage table verify fail-visible status mechanics, not legal validity.

### Updated invariant implications and remaining limits

Invariant3 is now **broken for employee-loan controls** by AC-07, although the AR/AP common-GL path remains separately supported by static trace. Historical statutory export/posted-fact stability is broken by AC-06 even while GL entries stay immutable; invariant6 should not be read as universally proved from GL immutability. AC-05 keeps double entry balanced but changes wrong salary/TDS amounts, demonstrating why invariant1 alone is insufficient.

The extended review still does not claim execution of payroll statutory uploads, employee final-settlement APIs, actual provider/device/portal acceptance, all production WIP cost writers, all import/restore mutation branches, bank settlement integrations, every field in annual forms, all company/FY administrative concurrency, or capacity/real-business month close. These are precise coverage limits, not substitute findings. No additional legal/framework assertion was necessary for the code defects, so no unverifiable legal quotation or statutory rate was added.
