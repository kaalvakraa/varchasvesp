# Phase 4 GST and Phase 6 tax reconciliation review — 25 November 2026

## Verdict and evidence boundary

**No-go for unattended commercial GST preparation in the affected paths.** Seven evidenced defects are listed below, including a current garment invoice overcharge, registration mixing, delayed ITC suppression and purchase-return/reversal errors. Applicability is explicit: the multiple-registration defect requires multiple GSTINs in one company; the historical B2CL defect requires a period before August 2024. This is not a declaration that every customer encounters all seven.

Reviewed `E:/varchasverp`, `main`, dirty HEAD `83ad256`. No source changes, DB queries, API suites, provider calls, installed-demo changes, deployment, branches or commits were made by this reviewer. Only this report is written. The parent reviewer may separately execute API reproductions; those results must be attached separately and do not retroactively change this report's execution labels.

Read the original panel brief, `docs/HANDOFF-CLAUDE-2026-11-24-COMMERCIAL.md`, and the 22-November commercial-repair findings, accountant pack, gate register, remediation register and continuation findings. C01–C07 remain recorded fixed; none is reopened. A5/A6/A8 remain held. Synthetic JSON, simulator acceptance and parser round trips do not demonstrate GSTN utility acceptance.

The graph index was consulted as navigation only. Its recorded commit is `152877d572c6e0dc999c492586be4a1d35c85797`, older than the reviewed source. The graphify executable failed with `uv trampoline failed to canonicalize script path`; a read-only node/link traversal located GST route/service relationships. All findings below were then checked against current files, not stale graph line numbers.

## Coverage and trace map

| Area | Current source examined | What was established | Evidence limit |
| --- | --- | --- | --- |
| GSTIN and registrations | `packages/domain/src/gstin.ts`; `apps/api/src/routes/company.ts:25,32,69,86`; sales branch loading; return company filters | Format/state/check-character validation exists; branches can carry distinct valid GSTINs; returns select company scope and head-office GSTIN | No live registration lookup; no taxpayer existence/legal-name validation claim |
| Garment rate, quantities, discounts | `packages/domain/src/slab.ts:13,34,76`; `gst.ts:83,123`; `sales.ts:103,682,703`; `purchasing.ts:67,634`; POS pricing call `pos.ts:277` | Per-piece slabs are dated in code; line discount participates in slab evaluation; header discount happens later on wholesale invoice | Sets/combos, inclusive ambiguity, actual HSN classification and supplier-invoice tax applicability need CA acceptance |
| Sales invoice to GL and return | `routes/sales.ts:420`; `services/sales.ts:118,703,776,788,814,849,907,974`; `returns.ts:36,257,333` | Route → service → posted invoice/line snapshots → GL → GSTR1/3B mapped; credit-note source-head conservation exists in sales | No UI workflow, print, API transaction, cancellation/concurrency run or real portal file executed |
| HSN/nature snapshots | `sales.ts:788,946,1005`; `returns.ts:46,52,55,131,141,157,257`; migrations `0188_posted_item_facts`, `0190_pos_posted_unit_facts`, `0191_asset_purchase_facts`; tests `gst-posted-facts`, `gstnature`, `asset-gst-source` | Sales/credit/POS line statutory facts and line treatment drive ordinary returns; missing legacy facts are refused instead of guessed from current masters | All DB triggers and legacy repair paths not independently certified; turnover-dependent HSN digit enforcement not proven |
| Purchase, returns and RCM | `routes/purchasing.ts:420,444`; `purchasing.ts:62,91,634,795,834,838`; `returns.ts:360,361,406,473` | Source bill → return → input/output accounts → 3B trace completed statically; two mismatches found | No claim that legal RCM refund/credit-note timing is resolved by engineering |
| 2A/2B, IMS and amendments | `gstwork.ts:110,186,212,245,281,320`; `gstfiling.ts:66`; `returns.ts:364,370,393,399`; `gstamend.ts:26,61,86,98,142` | Parser keeps section/IMS metadata; pending/rejected and unreviewed amendments held out; import matching across periods conflicts with 3B period-restricted lookup | Downloaded real files, unsupported sections, IMS portal actions/recomputation and a cross-period claim ledger unverified |
| Rule 37/37A | `gstwork.ts:351,418,456,477`; `routes/gstwork.ts:74`; `returns.ts:383` | Proportional warning versus full-bill posting mismatch found; recorded reversals/reclaims enter 3B by reversal/reclaim dates | Actual ITC availed, partial reclaim, supplier-filing history and interest applicability not accepted |
| GSTR1 tables | `returns.ts:36–243`; `gstr.ts:8,21`; `gstr1amend.ts`; tests `gstamend`, `gstnature`, `gst-posted-facts` | B2B/B2CL/B2CS/exports, CDNR/CDNUR, POS returns, HSN B2B/B2C, nil/exempt/nonGST and document ranges inspected | Generated shape not independently portal validated; all historical schema versions not modelled/proven |
| 3B details and controls | `returns.ts:333–539`; `gst3binputs.ts`; `gstmanual.ts:62,88,112`; `gstamend.ts:164`; domain `gstr3b-details.ts`, `gstr3bcompare.ts` | ITC basis, manual imports/ISD, reversal heads, cash-only RCM, setoff, ECO/recipient controls and interest inputs mapped | Manual inputs are accountant assertions; no real cash/credit ledger settlement or statutory-payment evidence |
| GSTR1A | `gstamend.ts:77–162`; `gstamend.test.ts` | Explicit same-period correction working, revision, date/evidence checks; notices say books unchanged and not GSTN upload | No automatic propagation to statutory 3B claimed; portal comparison and A6 remain required |
| Annual 9/9C/4 | `gstannual.ts:9,31,51,67,78,106,151`; `gstannualreview.ts:29–103`; `gstr9.ts`; tests `gstr9`, `gstannualcontrols` | Workpapers clearly marked not filing-ready; calculated source is current books/monthly workings; payment is estimated setoff; filing record captures separate evidence/snapshot | Do not confuse 9C books-vs-documents with filed-return reconciliation; annual omissions listed in output are explicit supported-scope limits, not newly invented defects |
| IRN/EWB and filing failures | `sales.ts:999,1027–1120`; `gstr.ts:116–188`; `integrations/gsp.ts`; `provider-receipts.ts`; `filing.ts:70–159`; `provider-retry.test.ts` inspected | Durable independent encrypted provider attempts, uncertain-outcome block and payload/resource identity inspected; generated IRN blocks direct cancellation; uploaded/approved payload hashes compared | Default provider is simulator; no actual IRP/NIC/GSTN acceptance, credentials, rejection recovery, legal threshold applicability or device QR verification |
| Job work/ITC04 and transfers | `jobwork.ts:42,92,159`; `transfers.ts:28,60`; warehouse/branch schema references | Job-work movements/consumption and ITC04 sent/received/pending working read; generic transfer moves stock without tax | No job-work filing accepted; overdue deemed-supply taxation/EWB support not established. Cross-GSTIN transfers require explicit scope decision and controls before use |
| GST registers and GL | `ownerreports.ts:146`; `purchasing.ts:91`; `gstjv.ts:32,70`; `gstannual.ts:51,78`; `returns.ts:333` | Sales register nets active returns; tax GL position reads posted vouchers; annual reconciliation supplies difference reasons | No data-level exact register/GL/return reconciliation performed. Asset-disposal and journal bridges must be assessed separately from ordinary sales register scope |

Test files were read, not run: `gstwork`, `gstwork2`, `gstamend`, `gstmanual`, `gstannualcontrols`, `gst-posted-facts`, `gstnature`, `gstfilingrules`, `gst3b-details`, `gstr2b-sections`, `gstr2bfile`, `gstjv`, `invoicediscounts`; domain `gstfiling`, `fixtures`, `gst-input-bounds`. Read coverage is not pass evidence.

## Findings

### GST25-01 — Invoice-wide discount leaves the pre-discount garment slab rate

- **Module/personas/type/severity:** Wholesale sales; QA + CA + architecture; A, S0 under the panel's wrong-tax definition.
- **Location:** `apps/api/src/services/sales.ts:112` (`priceLines`), `:711–715` (`createSalesInvoice`), `:682–701` (`applyHeaderDiscounts`); `packages/domain/src/slab.ts:76` (`lineGstRate`).
- **Reachable trigger:** Post an apparel-slab item, one piece at 2,600, no explicit line GST override, with `discounts: {special: "10"}` on a current invoice. Route `routes/sales.ts:420,427` accepts it.
- **Actual:** `priceLines` chooses 18% on 2,600, then header-discount allocation changes taxable value to 2,340 without recalculating the rate. CGST/SGST become 210.60 each, tax421.20, rounded customer total2,761. This wrong rate is saved with the line and feeds its GL and statutory returns.
- **Expected:** For the ordinary invoice-recorded pre-supply discount example, the final sale value per piece is2,340; source slab rule gives5%, tax117, total2,457. Overcharge before invoice rounding is304.20. Authorities S1/S2 below support rate/value basis. No assertion is made about later contingent discounts or ambiguous sets.
- **Evidence status:** **Actual production functions executed without DB:** imported `applyHeaderDiscounts` from sales source, `lineGstRate` from slab source, `computeInvoiceTax` from GST source through `node --import tsx`. The original rate-resolution → allocation → tax order was called. The expected result was obtained by calling the same production `lineGstRate` on the final discounted line. This did not execute `createSalesInvoice`, DB posting or an HTTP request.
- **Minimal fix:** Preserve whether GST was explicitly overridden; allocate all invoice-recorded discounts before resolving automatic slab rates. Recompute only automatic rates after allocation. Never silently replace a consciously entered supplier/statutory override.
- **Regression:** API invoice at2,600 with10% special discount; mixed line slabs; successive special/cash discounts; exactly2,500 after discount; multiple pieces and slabPieces; historic September2025 transition; persisted GL/return amounts and partial credit note.
- **Confidence:** High engineering; CA must approve product classification and set/per-piece policy (A5), not the demonstrated stale calculation.

### GST25-02 — Company-wide returns are labelled with only the head-office GSTIN

- **Module/personas/type/severity:** Registrations/GST returns; QA + CA + architecture; A/B, S0 when one company has distinct registrations.
- **Location:** `apps/api/src/services/returns.ts:36–50,204` (`gstr1`), `:333–370` (`gstr3b`); `apps/api/src/services/filing.ts:70–89` (`prepare`, `filingRow`); `apps/api/src/routes/company.ts:69–83`; `sales.ts:710,776`.
- **Reachable trigger:** Create a company with HO GSTIN in state27 and a second branch with a valid state29 GSTIN using the supported branch route; post invoices using each `branchId`; request the company's GSTR1 or prepare upload.
- **Actual:** `gstr1` reads all company invoice dates without branch/registration filter, then writes `json.gstin = branch.gstin` where branch is HO. `gstr3b` also aggregates by company. A non-HO registration's taxable supplies therefore enter the HO return. 2B importer separately checks against HO GSTIN (`gstwork.ts:218–219`), so the inward route has the same single-registration boundary.
- **Expected:** Return rows and filing identities belong to the relevant GST registration. Branches sharing the same registration may be grouped; distinct GSTINs must be separated. S3/S4 support the registration distinction. A safe minimal implementation can reject return/export/upload when multiple distinct active GSTINs are configured until registration-scoped books are implemented.
- **Impact:** Wrong taxpayer liability, duplicate/missing branch returns and ITC matching conflicts. A perfectly balanced company GL cannot prove per-GSTIN correctness.
- **Evidence status:** Static end-to-end route/service/schema path only. No API/DB execution by this reviewer.
- **Minimal fix/test:** Introduce a retained registration identity in fiscal source facts and all workpaper/import/filing keys, filter by it, and test two registrations plus two branches sharing one GSTIN. Alternatively fail closed with a clear unsupported-registration error. Do not assume separate company setup is enforced: branch route currently accepts the second GSTIN.
- **Confidence/applicability:** High; conditional commercial blocker for multi-registration use, not a claim that the pilot has two GSTINs.

### GST25-03 — Delayed supplier filing is claimable in reconciliation but disappears from 3B

- **Module/personas/type/severity:** Purchase ITC/2B/3B; QA + CA + architecture; A, S1.
- **Location:** `apps/api/src/services/gstwork.ts:245–269` (`rematch`), `:295–296` (`reconcile2B`); `apps/api/src/services/returns.ts:369–376` (`gstr3b`); `packages/domain/src/gstfiling.ts:66,95–98` (`itcFrom2b`).
- **Reachable trigger:** Book a valid October purchase, first reported by supplier in November2B, with no October claim. Import November statement with original invoice date/number, matched and available; use `basis=2b`.
- **Actual:** Import matching and reconciliation load bills across periods and show180 claimable for a1,000+180 invoice. November3B constructs the bill map from only bills whose posting dates fall in November. The same imported matched row is absent from that map, held as `inStatementNotInBooks`, and ordinary ITC becomes0.
- **Expected:** Statement-period claim eligibility must allow earlier posted invoices where permitted, while respecting eligibility, annual limits and previous claims. GSTN expressly says delayed documents reflect in the next statement irrespective of issuance date (S5/S6).
- **Impact:** Underclaimed ITC, excess cash payment and misleading reconciliation versus actual prepared return. A global unbounded map alone is not a complete fix: prevent repeat claims across periods/reimports.
- **Evidence status:** **Production `itcFrom2b` executed** with the identical matched row and the two maps constructed according to the inspected source queries: full map returns180; empty current-period map returns0 and held180. Map membership was supplied explicitly; SQL selection, import service, reconciliation service and return service were **not executed**.
- **Minimal fix/test:** Use eligible source bills referenced by the statement independently of posting month and persist claim/reversal history. API regression with October bill/November2B, earlier-year permissible invoice, duplicate appearance, already claimed bill, and consistent reconciliation/3B figures.
- **Confidence:** High; eligibility for the real invoice remains accountant-controlled.

### GST25-04 — Purchase return recalculates tax heads from changed party/branch masters

- **Module/personas/type/severity:** Purchase returns/GL/ITC; QA + CA + architecture; A, S0.
- **Location:** `apps/api/src/services/purchasing.ts:795–805,834,838` (`createPurchaseReturn`), `:62` (`purchaseContext`), `:91` (`purchaseGlLines`). Contrast sales credit-note conservation at `sales.ts:907`.
- **Reachable trigger:** Post intra-state purchase at1,000+90CGST+90SGST. Later edit the supplier's state from27 to29 (unregistered supplier is enough to avoid a GSTIN/state-edit validation distraction), or edit a relevant branch state, then return the original line.
- **Actual:** Source quantities/rates are reused, but `purchaseContext(current supplier,current branch,bill.reverseCharge)` chooses current supply kind. Full return credits inputIGST180 instead of reversing original inputCGST90/inputSGST90. The original input heads remain and an unrelated head goes negative. Total voucher can still balance.
- **Expected:** Credit/debit movement against an original purchase conserves the original per-head tax facts and monetary residual, regardless of subsequent master edits. If a genuine legal correction is intended, use an explicit reviewed amendment, not an incidental master lookup.
- **Evidence status:** Static source return/GL trace plus **actual imported `computeInvoiceTax` execution**: state27→27 returned CGST90/SGST90; state29→27 returned IGST180. The service's use of the changed context is static; no master edit or return was posted.
- **Minimal fix/test:** Allocate returned taxable value and every original bill-line tax head, with final-residual conservation, and preserve source supply kind. Test changed supplier/branch state, UTGST, partial/final returns, rounding, cancellation and source rate changes. Do not repeat the sales-source fix only in a report.
- **Confidence:** High.

### GST25-05 — RCM purchase returns reduce ordinary ITC while leaving RCM liability unreversed

- **Module/personas/type/severity:** RCM/3B/GL reconciliation; QA + CA + architecture; A/B, S1 (exact statutory correction timing CA-VERIFY).
- **Location:** `apps/api/src/services/purchasing.ts:834–845`, `:91–119`; `apps/api/src/services/returns.ts:360–361,406,473–480`.
- **Reachable trigger:** A same-period RCM purchase for1,000 with180 tax and a full posted purchase return; no other documents. Current return route accepts RCM source bills and stores their tax heads.
- **Actual static arithmetic:** Purchase GL debits input180/credits output180; return GL credits input180/debits output180, so both net0. 3B `rcmInward` sums purchase bills only and remains180. `itcPerBooks` excludes original RCM bills but subtracts **all** returns, becoming-180 ordinary ITC. RCM available credit adds180, netting total credit0, while RCM cash liability remains180. `basis=2b` switches ordinary-credit calculation and can yield a different distortion.
- **Expected:** RCM return/correction belongs to its own tax category and an explicit legally accepted adjustment/refund process; it must not be treated as a forward-charge supplier credit note. Report and GL must have an explained bridge if law requires liability retained rather than reversed.
- **Impact:** Wrong category, potential excess RCM cash and irreconcilable source/GL/3B balances. This is established as a software classification/reconciliation defect; **not** a blanket legal instruction to net every RCM return against current liability.
- **Evidence status:** Static source and arithmetic only; the arithmetic above is explanatory, not an executed production-service reproduction.
- **Minimal fix/test:** Join returns to source bills, separate forward-charge and RCM flows, agree the legally permissible RCM reversal/refund policy with CA, and make GL and return treatment consistent. Regress same-period/cross-period/part returns, both ITC bases, return cancellation and tax heads.
- **Confidence:** High engineering; [CA-VERIFY: RCM purchase-return timing, refund/adjustment mechanism and actual taxpayer eligibility]. S5/S7 support reconciliation and RCM scrutiny generally, not the unresolved adjustment conclusion.

### GST25-06 — Rule37 action reverses a full invoice after the warning correctly prorates unpaid credit

- **Module/personas/type/severity:** ITC reversals; QA + CA + architecture; A/B, S1.
- **Location:** `apps/api/src/services/gstwork.ts:351–370` (`rule37`), `:456–473` (`reverseItc`); `apps/api/src/routes/gstwork.ts:74–77`; `returns.ts:383–408`.
- **Reachable trigger:** A1,180 non-RCM bill with180 originally availed credit, half paid590, still outstanding after180days. Use the supported Rule37 reversal action.
- **Actual:** Watchlist `creditAtStake` is180×590/1180=90. `reverseItc` never reads unpaid proportion or claimed credit: copies full bill tax heads180 into GST JV and reversal row. The route provides no amount override. 3B later consumes180 from reversal rows.
- **Expected:** For this straightforward half-paid/fully-claimed example,90 reversal. CBIC Notification26/2022 para5 expressly makes proportionate treatment effective1October2022 (S8). The remaining claimed basis, supplier returns and successive payments require retained evidence.
- **Impact:** Excess input-credit reversal and cash demand; list/action disagreement in a supported compliance workflow. The method's full-bill uniqueness also does not model successive proportional reversal/reclaim cycles.
- **Evidence status:** Static action/query/GL/report trace; numerical example is explanatory arithmetic, **not executed**. No payment or reversal posted.
- **Minimal fix/test:** Under a stable bill/payment lock, derive eligible actually-availed, unreversed tax by head and unpaid proportion as of the reversal date; store basis and incremental amounts. Do not infer the claim from gross original tax. Half-paid/API regression must compare watchlist90, JV90, saved90 and3B90; add unclaimed/returned/RCM/fully-paid/partial-reclaim cases.
- **Confidence:** High for over-reversal; [CA-VERIFY: actual claim history, interest basis and complex payment allocation].

### GST25-07 — Historical B2CL classification uses the current threshold for every return date

- **Module/personas/type/severity:** GSTR1 historical returns and credit notes; QA + CA; A/B, S1 conditional on historical-period preparation.
- **Location:** `packages/domain/src/gstr.ts:8,21` (`B2CL_THRESHOLD`, `gstr1Section`); `apps/api/src/services/returns.ts:86,126` call sites.
- **Reachable trigger:** Prepare June2024 return containing an inter-state unregistered invoice worth150,000. As of25November2026 this period is within the code's own three-year filing window. The classification API has no date input.
- **Actual:** Current100,000 cutoff returnsB2CL for every date.
- **Expected:** Up toJuly2024, GSTN manual says cutoff250,000; fromAugust2024 cutoff100,000 (S4). The example belongs toB2CS. Credit notes/amendments require period-specific classification/format policy as appropriate.
- **Evidence status:** **Production `gstr1Section` executed** and returnedB2CL for the150,000 row. Date2024-06-15 is explanatory context; function cannot receive it. ExpectedB2CS is authority-derived, not a second executed implementation. No historical upload attempted.
- **Minimal fix/test:** Effective-date classification using return/document context with correctly scoped note/amendment rules; regressJuly/August2024 at100,000/150,000/250,000 and historical credits. Keep current-period behaviour.
- **Confidence:** High on threshold/date defect; CA/portal must verify historical schema and note treatment.

## Executed production-function probe register

All commands used `node --import tsx --input-type=module -e` against source files. No database connection, test helper or `testApp` was initialized or called by these probes; importing `sales.ts` for its pure exported allocator loaded its transitive modules, including schema imports, but did not create an app or DB connection.

| Probe | Actual production calls | Observed result | Not executed |
| --- | --- | --- | --- |
| P1 | `lineGstRate`, `applyHeaderDiscounts`, `computeInvoiceTax`; recompute comparison via `lineGstRate` | Discount260; stored rate18; taxable2340; total2761 versus recalculated5% total2457 | `priceLines` query, createSalesInvoice, GL, API |
| P2 | `itcFrom2b` with same180 matched row, full map then empty map | Claim180 versus0, held180 as not in books | The SQL queries deciding maps, actual import/reconcile/3B services |
| P3 | `computeInvoiceTax` on source line with two source-context states | CGST90/SGST90 versus IGST180 | Actual master mutation/createPurchaseReturn/postVoucher |
| P4 | `gstr1Section` on inter-state150,000 unregistered row | B2CL | Date-specific alternative implementation, historical JSON/portal |

No scenario based solely on a hand-reimplemented formula/filter is labelled executed.

## Scenario and invariant assessment

| Scenario | Expected versus inspected actual | Status |
| --- | --- | --- |
| Garment invoice straddles slab after header discount | Final per-piece rate must change; stale rate demonstrated | Broken P1 + static posting path |
| Mixed lines below/above2,500 with ordinary line discounts | `lineGstRate` invoked per line before tax; no aggregate invoice slab | Static mechanism only; broader test not executed |
| Original-rate credit after rate-master change | Sales return retains original rate and tax-head allocation | Static only; not certified |
| Posted HSN/UoM master edits | Saved statutory facts used or missing facts refused | Static + existing test inspection; no run |
| Export/LUT and SEZ | Domain treats export/SEZ inter-state, LUT zero; GSTR tables distinguish | Static only; eligibility/export evidence/portal unverified |
| Two GSTIN branches | Per-registration returns required; company aggregate labelled HO | Broken static GST25-02 |
| October purchase first inNovember2B | Claimable reconciliation and3B must agree | Broken P2 + static query scope |
| IMS pending/rejected and unreviewed amendment | ITC held out; reviewed delta treated separately | Static only; no real IMS acceptance |
| Import goods amendment | Statement import controls reject amendment-review case | Static only; real BOE coverage unverified |
| Supplier-state edit before purchase return | Reverse source tax heads; recomputes current heads | Broken P3 + static return path |
| Full RCM purchase/return | Category-aware GL/report bridge; ordinary ITC subtraction observed | Broken static GST25-05 |
| Half-paid180-day invoice | Reverse90; action copies180 | Broken static GST25-06 |
| HistoricJune2024 URP150,000 | B2CS; function returnsB2CL | Broken P4 |
| IRN accepted, outer transaction rollback | Durable independent accepted receipt intended to replay | Static + existing provider-retry test inspection only |
| Unknown external provider outcome | Uncertain attempts block blind resend | Static only; live recovery gate stays open |
| Filed annual record then edit books | Snapshot retained and changed hash reported | Static only; annual return remains accountant working |
| Job work out, partial processed return, later close | Working lists sent/received/pending; current outstanding called without as-of bound inside ITC04 | Static concern only, not promoted as commercial defect without completed use-case verification |
| Generic stock transfer between distinct registrations | Needs taxable distinct-person path or explicit scope guard | Applicability/unimplemented-scope decision, not promoted blindly |

| Panel invariant | Assessment in this pass | Evidence |
| --- | --- | --- |
| 1 Debits=credits | Unverified globally | Tax-head misclassification can preserve double entry; no DB suite |
| 2 Stock ledger=inventory GL | Unreviewed in this GST assignment | Other review required |
| 3 Subledgers=controls | Unverified globally | Return tax-head conservation broken GST25-04 |
| 4 Sales register tax=GL output tax=GSTR1 | Broken registration attribution / unverified amounts globally | GST25-02; no complete dataset reconciliation |
| 5 Purchase ITC=GL input tax=claimed ITC | Broken relevant paths | GST25-03,04,05,06; legal eligibility inherently needs a reconciliation bridge rather than blind equality |
| 6 Posted document immutable | Unverified globally | Sales saved facts and selected DB protections inspected; no all-writer proof |
| 7 No duplicate/skipped numbers | Unreviewed global invariant | Document-range generator inspected; no numbering concurrency execution |
| 8 Negative stock controlled | Unreviewed global invariant | Not a GST calculation conclusion |
| 9 Returns/cancellation fully reverse | Broken purchase tax-head/category paths | GST25-04,05; other paths static only |

No numerical module score is offered as a substitute for evidence. Current invoice pricing, registration scope and purchase ITC/returns require fixes. Annual/provider/portal readiness remains unverified, with explicit scope warnings retained.

## Primary-source register and legal limits

Accessed25November2026. These sources support the narrow propositions stated; they do not close A5 or establish that every original notification remains unchanged for every taxpayer. Search snippets are distinguished from successfully opened full text. Sources are paraphrased, not copied at length.

| Ref | Source / URL | Effective date and supported proposition | Retrieval / limitations |
| --- | --- | --- | --- |
| S1 | [Gazette9/2025 CT(R) compilation](https://egazette.gov.in/WriteReadData/2025/266209.pdf); [CBIC-hosted9/2025 IT(R) text](https://courier.cbic.gov.in/advisory/2025/NOTIFICATION%20NO.%209_2025-INTEGRATED%20TAX%20%28RATE%29%20-1759486719.pdf) | Notification17Sept2025, operative22Sept2025; ordinary apparel lower slab up to2,500 per piece;5/18 schedules | Gazette found through primary search; full CBIC-hosted updated IT(R) text opened, explicitly includes corrigendum18Sept2025. Full subsequent-notification chain not audited. [CA-VERIFY actual HSN/set applicability] |
| S2 | [CBIC section15](https://taxinformation.cbic.gov.in/content-page/explore-act/1000284/1000001) | Section15(3)(a), invoice-recorded discount before/at supply excluded from value; existing GST framework | Official indexed text retrieved; full open timed out. No reliance on uncertain later-discount amendment wording. [CA-VERIFY selected transaction facts] |
| S3 | [CBIC section25](https://taxinformation.cbic.gov.in/content-page/explore-act/1000294/1000001) | Section25(4), multiple registrations treated distinctly; framework from2017 | Official indexed text retrieved; full open502. Actual entity's registrations not supplied |
| S4 | [GSTN GSTR1 manual](https://tutorial.gst.gov.in/userguide/returns/Creation_of_Outward_Supplies_Return_in_GSTR-1.htm) | B2CL threshold250,000 throughJuly2024;100,000 fromAugust2024. Current portal table12/credit-note/export sections also described | Full current manual opened; date-specific notes around lines265–280. Portal-file compatibility not executed |
| S5 | [GSTN2B advisory](https://tutorial.gst.gov.in/downloads/news/updated%20advisory_gstr_2b_12_10_2021.pdf) |12Oct2021 guidance explains document-date-independent next-statement appearance and reconciliation/no duplicate claims | Full3-page primary PDF opened. Older guidance not relied upon for current IMS monthly-generation details |
| S6 | [GSTN current2B FAQ](https://tutorial.gst.gov.in/userguide/returns/FAQ_gstr2b.htm) | Current indexed FAQ repeats next-statement treatment regardless of original issuance date | Official indexed result available; full open404. S5 independently supports the narrow delayed-invoice principle |
| S7 | [CBIC scrutiny instructions](https://taxinformation.cbic.gov.in/view-pdf/1000402/ENG/Instructions) |2022 scrutiny guidance checks RCM liability/availed credit discrepancy | Official indexed result; not a primary determination of purchase-return adjustment timing. [CA-VERIFY RCM return/refund treatment] |
| S8 | [CBIC26/2022 CT](https://cbic-gst.gov.in/pdf/central-tax/ct26-2022.pdf) |26Dec2022 para5 amends Rule37 proportional unpaid reversal with effect1Oct2022 | Full18-page primary notification opened, page2 text inspected. Rule37A appears in following paragraph; full live interest/claim-history policy remains CA acceptance |

Not certified here: e-invoice turnover/reporting-time applicability, cancellations/extension exceptions, state EWB exemptions, return due-date extensions/three-year relaxation notifications, job-work timing exceptions, blocked/mixed-use credits, exports/LUT/refund entitlement and GST TCS/TDS. The source has useful controls, but this pass did not establish their complete current legal notification chain. Do not turn this explicit uncertainty into a fabricated code defect.

## Remaining work and acceptance

1. Root API reproduction of the seven source findings, retaining actual request/result/ledger/return evidence. Only after confirmed trigger should a source fix be approved and regression expectations finalized.
2. Prioritize current-period invoice overcharge, original purchase-return tax conservation, partial-paid reversal and delayed2B. For multi-registration users, fail closed before exporting/uploading a mixed return.
3. Reconcile a real single-registration period: invoice/POS/credit/asset-disposal outward facts, source GL tax movements, manual GST JVs, purchase/returns, statement claim records, reversals/reclaims, tax payment and portal figures. Distinguish movements from closing balances and claim entitlement from gross book input.
4. Validate actual portal2B/IMS/BOE inputs and GSTN offline uploads under A6. Native screen/printing/QR/scanner and installed-demo artifact checks remain outside this read-only pass; no demo parity claim.
5. Resolve conditional scope with owner/CA: registrations; exports/SEZ; branch taxable stock movements; job-work overdue/deemed-supply process; composition; marketplace/GST TCS; combos/free samples/composite supply; actual ITC claim history and payment allocation. Unsupported or deliberately parked modules are not automatically defects.
6. Additional unverified candidates requiring investigation before findings:2B matching key ignores invoice date even though DB uniqueness includes it (`gstwork.ts:250`, `schema.ts:1001`); ITC04 historic pending uses unbounded later receipts; actual ITC availed is not a generic retained claim ledger. These are **not promoted** without completing the particular source/use-case/legal verification.

No externally accepted filings, real customer money/stock, live provider recovery, signed accountant acceptance or installed Windows workflow is claimed by this report.
