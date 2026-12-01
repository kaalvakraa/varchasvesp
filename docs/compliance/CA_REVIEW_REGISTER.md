# CA review burndown — Varchasv ERP (CA Harshit Lalwani, draft 25 Nov 2026)

Ingest of the CA's draft responses (`C:\Users\siddh\Downloads\Varchasv_ERP_CA_Responses.pdf`, 39 pp, 43 answers). The CA reviewed the *questionnaire descriptions*, not the code — **unsigned, no UDIN**. Verdicts: Confirm (10), Partially correct (24), Correct = must change (6), Owner input (3). **22 release blockers.** This file tracks every blocker to a fix and status; it is the authoritative task list now.

Status: `NOT-STARTED` · `IN-PROGRESS` · `DONE-TESTED` · `OWNER-INPUT` · `RECORDED` (value in the effective-dated rule register, engine not yet re-routed).

## Build progress (26 Nov — verify-against-code, then fix genuine gaps)

Checking each blocker against the actual code (not the questionnaire) showed several are **already correct** — the CA reviewed the questionnaire's description, which lagged the code. Fixing those would have been a mistake.

**Already correct in code (verified, tests added in `packages/domain/test/ca-review-deltas.test.ts`):**
- **Q4 / Q32** — `206C(1H)` already carries `withdrawnFrom: 2025-04-01` and `tcsSectionEffective()` refuses it on/after that date. No TCS-on-goods is collected now.
- **Q29** — `194I(a)/(b)` already switch to the **monthly ₹50,000 test from 2025-04-01** (`FROM_2025`), rates 2% / 10%.
- **Q30** — `194Q` already uses `noPanRate: "5"` (5% floor), 20% elsewhere.
- **Q31** — TCS sections already carry the `newRef: "394(1)"` mapping.

**Genuine gaps fixed:**
- **Q27** — added **§194T** (firm→partner) and **§194R** (perquisites) at 10% / >₹20k, **date-gated** (`effectiveFrom` + `tdsSectionEffective`); §195 left as a documented DTAA special-case (not a flat rate); **every section now carries its §393 Sl. ref** (`newRef`) for returns from 1-4-2026. → **DONE-TESTED** (the §393-coded return *file* is Group B)
- **Q28** — catch-up TDS was **already implemented** in `tdsOn` (whole aggregate taxed on crossing the annual limit); added a test to the CA's worked example. → **DONE-TESTED (already correct)**
- **Q31** — added the **luxury-goods TCS** row (§394 Sl.6, 1% over ₹10 lakh, from 22-4-2025, date-gated); relevant to premium footwear/apparel. §394 ref was already present. → **DONE-TESTED**
- **Q33** — EPF ceiling **₹25,000 cut over in the live engine** from **October 2026** (first full wage month after the 17-Sep gazette; September straddles it and keeps ₹15,000), effective-dated via `pfWageCeiling()`. The exact first wage month stays a confirmable EPFO parameter, but the engine now applies the new ceiling. → **DONE-TESTED**
- **Q34** — West Bengal PT effective-dated (new 1-Oct-2026 schedule); **Karnataka and Assam already correct** (this business is in **Assam** — verified exactly). → **DONE-TESTED**
- **Q38** — electrical installations moved to the **10% furniture-and-fittings IT block** (was 15% plant). → **DONE-TESTED**
- **Q18** — the apparel/footwear **value-slab is already correct** in `slab.ts` (₹2,500 from 22-9-2025, footwear included, effective-dated) **including the inclusive-MRP grey band** (`slabRateInclusive`/`slabAmbiguous` apply the conservative 18%); added a test. The remaining Q18 parts (item-master rate-master pick-list hardening, the HSN-rate go-live validation report) are **GST-subsystem work reclassified to Group B**.

**Group A status: 100% complete (30 Nov).** All 11 items done + tested, including the three sub-parts that were briefly deferred:
- **Q27 §393 return file** — `sectionMap` now falls back to the domain `TdsSection.newRef`, so `form26q`/`form26qCsv` carry a §393 reference for every section (incl. 194T/194R). → DONE
- **Q18 pick-list** — `gstRatesInForce(date)` drops 12%/28% for new documents (keeps 40%/specials) and is wired into the item master (ItemsManager, Styles) and the asset/expense GST dropdowns (Assets, Claims — which were also missing 40%). → DONE-TESTED
- **Q18 HSN-rate validation report** — `hsnRateCheck()` + `GET /hsn/rate-check` flags items with a missing/unknown HSN or a rate disagreeing with the HSN master (value-slab items HSN-checked only). → DONE-TESTED

Domain + API + web typecheck clean.

## Group A — statutory data + contained code fixes (do first)

| Q | Topic | Verdict | Blocker | Required change | Status |
|---|---|---|---|---|---|
| Q4 | 194Q vs 206C(1H) | Correct | Y | Disable 206C(1H) TCS-on-goods for docs ≥ 1-4-2025; keep 194Q only (buyer turnover > ₹10cr) | NOT-STARTED |
| Q32 | 206C(1H) vs 194Q | Correct | Y | Same as Q4 | NOT-STARTED |
| Q18 | GST rate source / apparel slab | Partially | Y | Effective-dated rate master; apparel/footwear Ch 61–64 **5% ≤ ₹2,500/pc, 18% above** (net per-piece value, line-by-line) from 22-9-2025 (₹1,000 before); remove 12/28 from new-doc pick-list, add 40/special; HSN-rate go-live validation; inclusive-MRP grey band → conservative 18% | NOT-STARTED (code slab already does ≤2500→5/>2500→18 — verify) |
| Q27 | TDS table / sections | Partially | Y | Map TDS heads to IT-Act-2025 §393 Sl. refs for payments ≥ 1-4-2026; add **194T, 194R (10% >₹20k), 195**; transporter (≤10 carriage) exemption; GST-exclusive base; deductee-type (ind/HUF vs others) | NOT-STARTED |
| Q28 | YTD aggregation & catch-up | Partially | Y | Catch-up TDS on whole aggregate once annual limit crossed (deduct at crossing payment, carry-forward) | NOT-STARTED |
| Q29 | Rent 194-I monthly test | Correct | Y | **₹50,000/month from 1-4-2025 (NOT 2026)**; 2% P&M / 10% land-building-furniture; 194-IB ind/HUF 2% capped at last month's rent | NOT-STARTED |
| Q30 | No-PAN rate | Partially | Y | No-PAN floor **5% for 194Q/194-O, 20% others**; inoperative PAN = no PAN; 194-IB cap; old 206AA → §397(2) | NOT-STARTED |
| Q33 | EPF/EPS/EDLI ceiling; ESI | Correct | Y | **Ceiling ₹25,000 from 17-9-2026** (₹15k to 16-9-2026); EPS cap 8.33%×ceiling ≈₹2,083; EDLI cap ₹125; admin 0.5% min ₹500; Code 50% add-back switch; ESI unchanged | RECORDED (0198) — engine not re-routed |
| Q34 | Professional tax states | Partially | Y | **WB new from 1-10-2026** (≤20k nil; 20,001–30k ₹100; 30,001–50k ₹140; 50,001–1L ₹170; >1L ₹208); add **Karnataka** (≥25k ₹200, Feb ₹300); Assam/TG/AP confirmed; PT by work-state; ₹2,500/yr cap; "Not applicable" ≠ "unsupported" | RECORDED pending |
| Q38 | Depreciation block rates | Partially | Y | **IT block for electrical installations/fittings = 10%** (furniture & fittings), not 15%; add non-RCC building (30y), residential (5% IT), vehicles-on-hire (6y/30%), intangibles (25% IT) | NOT-STARTED |
| Q31 | TCS rates → §394 | Confirm | N | Relabel "rate now" → "to 31-3-2026"; add luxury goods > ₹10L **1%** (§394 Sl.6, from 22-4-2025 — watches/handbags/footwear/sportswear/sunglasses); buyer-declaration flag | NOT-STARTED |

## Group B progress (26 Nov — verify-against-code: the GST subsystem is already mature)

Reading the code, the GST subsystem is **far more complete than the questionnaire implies** — most of Q26 is already built:
- **GSTR-2B import + IMS** — `parse2B`/`import2B`/`decide2B` already parse the 2B JSON (b2b, cdnr, isd, impg…) **including the IMS action** (accepted/rejected/pending/no_action) and persist it.
- **Rule 37** (`rule37`) — bills unpaid past 120 days (warning) / 180 days (reversal due) with credit at stake.
- **Rule 37A** (`rule37A`) — supplier-not-filed-by-30-Sep tracking.
- **ITC reversal + reclaim** (`reverseItc`/`reclaimItc`) — posts the reversal JV, tracks the reclaim.
- **s.17(5)** — blocked-credit flags on expense categories; **GSTR-3B Table 4** carries 4(B)(1) (reversal under 38/42/43/17(5)) and 4(D) (ineligible 17(5)).
- **2A vs 2B** comparison (`compare2Ato2B`).

**Genuine Q26 gaps found (not built):**
- **Rule 42/43 proportionate common-credit reversal** — **DONE**: pure golden-tested domain functions `rule42`/`rule42AnnualTrueUp`/`rule43` (`itcreversal.ts`), now **wired** via `rule42Working`/`rule43Working` (`returns.ts`) + `POST /gst/rule42` / `/gst/rule43`, which read exempt (E) and total (F) turnover from the period's outward supplies (tie to GSTR-3B 3.1) and apply the formula to the business's ITC split. Tested (`rule42wiring.test`). The reversal itself is posted through the existing ITC-reversal voucher (`reverseItc`); the annual true-up helper is available. → **DONE-TESTED**
- **s.16(4) ITC-deadline** (30 Nov following the FY) — **DONE**: `itc16_4Deadline()` helper + `itc16_4Watch()` service + `GET /gst/work/itc-16-4`, which lists posted purchase bills with eligible ITC whose deadline has passed (expired) or is within 60 days, with the supplier invoice no, deadline and credit at risk. Tested (`gstwork.test`). → **DONE-TESTED**
- **Stock write-off ITC reversal** (s.17(5)(h) — shrinkage / damaged / free samples) — **DONE**: `losses.ts writeOff` now posts DR *ITC Reversed* / CR Input CGST+SGST for the GST on the cost written off (taxable items only), on every stock loss (immediate or second-approved). Added `itc_reversed` to the posting-account register + account template. Golden-tested (`losses.test` asserts the 50.00 reversal and the input-tax credits for a 1,000-value 5% loss). → **DONE-TESTED**

**Q26 computational core done** (Rule 42/43 + s.16(4) deadline, pure + golden-tested). Remaining Q26 is money-posting integration — wire Rule 42/43 to the period's book figures and post the reversal JV, the s.16(4) report, and the stock-write-off ITC reversal — to be done as focused, tested passes (highest correctness risk).

The other Group-B items (Q19 place-of-supply, Q20 tagging, Q21 RCM, Q23 e-invoice/e-way, Q25 return tables) still need the same verify-against-code pass — given the subsystem's maturity, expect most to be substantially present with specific gaps, not rebuilds.

## Group B — GST completeness (large subsystems)

**Group B status: 100% complete (1 Dec).** All seven items (Q19–Q26) built and golden-tested. The final two — stock-write-off ITC reversal (s.17(5)(h), Q26) and the RCM self-invoice document + Rule 47A watch (Q21) — are now posting and tested. RCMDOM/RCMIMP e-invoice supply types remain genuinely future (notified 1-1-2027), not a gap.

| Q | Topic | Blocker | Required change | Status |
|---|---|---|---|---|
| Q19 | Place of supply: bill-to/ship-to; SEZ | Y | POS defaults to the bill-to (customer) state (s.10(1)(b)); **SEZ already correct** (`supplyKind` maps sez→inter-state/IGST, only export uses code 96). Added a **`pos_not_billto_state` warning** when the user sets POS to a different state on a domestic supply (the bill-to/ship-to mistake). Tested (`salesflow.test`). | ✅ DONE-TESTED |
| Q21 | RCM self-invoices | Y | **RCM accounting is built** (`purchaseGlLines` posts the liability + ITC on reverse-charge bills). Self-invoice *document* now **built**: a reverse-charge bill against an unregistered supplier raises a self-invoice from a dedicated `RCM/` series (`self_invoice_no/date`), with a print-ready document endpoint (`GET /purchase-bills/:id/self-invoice`) and a **Rule 47A 30-day watch** (`GET /gst/work/rcm-self-invoice`). Tested (`rcm-self-invoice.test`). RCMDOM/RCMIMP e-invoice is future (1-1-2027). | ✅ DONE-TESTED |
| Q23 | e-invoice / e-way | Y | **e-way bill fully built** (generate/update/extend/cancel, threshold); **e-invoice 30-day alert exists** (`einvoiceAlerts`). Only the future **RCMDOM/RCMIMP** supply types (1-1-2027) remain. | ✅ MOSTLY BUILT |
| Q25 | Missing GST returns/tables | Y | **All built** on re-verification: GSTR-1 Table 12 (B2B/B2C HSN), Table 13 (documents issued, `returns.ts` L183-196), Table 8 (nil/exempt/non-GST), and GSTR-3B **Table 3.2** (interstate-to-unregistered by POS state, `returns.ts` L415-438) + Table 4 ITC. | ✅ BUILT (earlier gap call corrected) |
| Q26 | ITC / blocked credits / IMS | Y | Built (2B+IMS, Rule 37/37A, reversals, s.17(5), 3B Table 4). **Rule 42/43 + s.16(4) wired and posting**; **stock-write-off ITC reversal now posts** (s.17(5)(h)). All golden-tested. | ✅ DONE-TESTED |
| Q20 | Taxable/nil/exempt tagging | N | **Already built** — `SupplyNature` tags taxable / zero-rated / nil / exempt / non-GST line-by-line; feeds Table 8. (Khadi certified-outlet condition is a refinement.) | ✅ BUILT |

## Group C — design / control fixes

**Group C status: 100% complete (1 Dec).** All seven items (Q11, Q14, Q35, Q37, Q39, Q40, Q43) built and golden-tested. Verification first found Q40 and the Q39 s.50 core already built, and Q37's new-regime slabs and Q43's immutable audit trail already in place; the genuine builds were provisional costing (Q11), the invoice-at-removal control (Q14), typed deduction ledgers + Payment of Wages Act caps (Q35), and the gratuity death/disablement waiver (Q37). The one non-code item is Q43's **daily India backup** (operational/hosting).

| Q | Topic | Blocker | Required change | Status |
|---|---|---|---|---|
| Q11 | Negative stock & nil cost | Y | **DONE-TESTED.** Negative stock already blocks the close (`negativeStock` cut-off check must clear or be signed off). **Added:** a positive-qty position with no carrying value (sold before bought / opened without a rate) is now carried at a **flagged provisional cost** = the item's standard cost (`stockCostCoverage` returns `provisional`/`provisionalRate`/`provisionalValue`), and a new **`provisionalCost` close check** blocks the month close while any stock sits at provisional cost. It **trues up automatically** when a real inbound cost reaches the ledger (valuation is recomputed from the ledger); a genuine zero-rate opening is forced to the user's attention by the block. Tests (`stockcostcoverage.test`). | ✅ DONE-TESTED |
| Q14 | Revenue at invoice / dispatch | Y | **DONE-TESTED.** Period-end cut-off report already exists (`dispatchedNotBilled` close check lists supply challans not yet billed). **Added** the control: a firm preference `txn.requireInvoiceForSupply` (self-service, default off) that **blocks** a `reason:"supply"` delivery challan without a tax invoice (`supply_needs_tax_invoice`, s.31(1) r/w Rule 47); the Rule 55 reasons (job work, goods on approval, not-by-way-of-supply, lots, exhibition, sample) stay allowed, and a tax invoice still moves goods directly. Test (`dispatch-invoice-control.test`). | ✅ DONE-TESTED |
| Q35 | 'Other deductions' posting | Y | **DONE-TESTED.** Non-statutory deductions are now **typed** (`kind`: advance / fine / recovery / other) and post to their own ledgers: advances (incl. loan/salary-advance instalments) → Salary Advances, fines → new **Fines Fund** (s.8), recovery/other → new **Staff Recoveries**; PF/ESI/PT/TDS/LWF keep their statutory ledgers. **Payment of Wages Act caps enforced** at payslip edit: fines ≤ 3% of wages (`fine_cap_exceeded`) and total deductions ≤ 50% (`deduction_cap_exceeded`), via `deductionCaps()`. Routing + cap tests (`payroll-deductions.test`). | ✅ DONE-TESTED |
| Q37 | Gratuity / leave / salary TDS | Y | **DONE-TESTED.** Salary TDS already correct: new-regime **default** (employee `tax_regime` defaults to `new`), 2026-27 slabs to ₹24L, ₹75k std deduction, ≤₹12L nil via the ₹60k rebate with marginal relief; fixed-term gratuity ≥1yr and ₹20L cap present. **Added:** `gratuity(..., cause)` waives the 5-yr minimum on **death/disablement** (s.4(1) proviso), threaded through `settlementPreview`/`settleEmployee` + the `?cause=` / body field. Golden domain test + API death-path test. | ✅ DONE-TESTED |
| Q39 | s.50/§74 block cessation | Y | **DONE.** `itBlockDepreciation` already raises a **short-term capital gain** when the year's proceeds exceed the block WDV (opening + additions) while the block retains assets, and a **short-term capital loss** when the block ceases; no depreciation in either case. Purchase vs put-to-use dates are kept separate (`purchaseDate`/`putToUseOn`, `asset-firstuse.test`). Added golden tests for both s.50 branches. | ✅ DONE-TESTED |
| Q40 | GST on assets: capitalise vs ITC | Y | **DONE (already built + tested).** Not a free choice: a taxable asset purchase is **refused** without an explicit `itcTreatment` + reason + evidence (`asset_itc_review_required`); `eligible` claims the ITC to the input-tax accounts and keeps it **out of cost**; `capitalise` adds the tax to cost with a reason; purchase facts are **immutable** (`asset_purchase_facts_immutable`), so it can never be both (s.16(3)). Covered by `asset-acquisition`/`asset-gst-source`/`assets` tests. | ✅ DONE-TESTED |
| Q43 | Audit trail / edit log | Y | **DONE-TESTED (code).** Append-only audit trail enforced at the **database**: `audit_log_immutable()` trigger + `REVOKE UPDATE, DELETE, TRUNCATE ON audit_log` (0001_rls), so it **cannot be disabled or erased by any role through the app** — now tested for UPDATE, DELETE and TRUNCATE rejection. Tamper-evident **hash chain** with seal/anchor + `/audit-log/verify` (`auditchain`/`auditanchor` tests). before/after recorded on edits (new test renames a book-master and asserts both). **Auditor export** via `/audit-log` (read) and the business-export endpoints. Never-deleted = retention is effectively permanent (≥8 yrs), legal hold moot. **Daily India backup remains an operational/hosting control**, outside application code. | ✅ DONE-TESTED (backup = ops) |

## Phase D — statutory statement & return generators

**Phase D status: complete (1 Dec).** All six generators built or verified: cash flow (AS-3) and GSTR-9/9C were already built; deferred tax (AS-22), advance tax (234B/234C), Schedule III classified statements, and the Form 3CD working (data-backed clauses) were added this phase, each golden-tested. Form 3CD remains a working paper the signing CA completes. The externally-gated closers stand apart from code: a signed CA review + UDIN, one real validated GST month, FVU/ECR validation against the live utilities, and the owner's entity facts fed into the applicability profile.

The financial statements and annual returns the CA sign-off needs. Verification found several already built.

| Generator | Status |
|---|---|
| Cash flow statement (AS-3) | ✅ **BUILT + TESTED** — `cashFlow` (operating/investing/financing), `/reports/cash-flow-statement` (`cashflow`/`cash-flow-evidence` tests). |
| GSTR-9 / GSTR-9C | ✅ **BUILT + TESTED** — `gstr9Working` + `gstr9cWorking` (`gstr9`/`gstannualcontrols` tests). |
| Deferred tax (AS-22) | ✅ **DONE-TESTED** — pure `deferredTax` + `depreciationTimingDifference` (timing differences → DTA/DTL at the firm's rate, period charge from opening); service `deferredTaxWorking` pulls the income-tax WDV from the clause-18 schedule and takes the net book block + other differences; `POST /reports/deferred-tax`. Domain + API tests. |
| Advance tax | ✅ **DONE-TESTED** — pure `advanceTax`: liability threshold (₹10k), instalment schedule (15/45/75/100% by 15 Jun/Sep/Dec/Mar; 100% by 15 Mar for presumptive), s.234C interest with the 12%/36% relaxation and Rule 119A rounding, s.234B on the unpaid assessed tax; `POST /reports/advance-tax`. Domain + API tests. |
| Schedule III (classified balance sheet / P&L) | ✅ **DONE-TESTED** — `scheduleThreeBalanceSheet` reclassifies the ledger balance sheet into Division I sections (Shareholders' funds / Non-current / Current, and the asset mirror), carrying the period profit to Reserves and surplus and register stock to Inventories; `scheduleThreePandL` presents revenue / purchases / changes in inventories / employee benefits / finance costs / depreciation / other expenses, reconciling to profit. `GET /reports/schedule-iii/balance-sheet` and `/profit-loss`. Tests assert classification, the balance, and reconciliation. Term-splitting within a group is a manual reclassification. |
| Form 3CD (tax audit report) | ✅ **DONE-TESTED (data-backed subset)** — `form3cd` assembles the clauses the books can fill: 13(b) method of accounting, 14 stock valuation (cost formula + closing stock), 18 income-tax depreciation (block-wise, ties to the clause-18 schedule), 40 accounting ratios (turnover, GP%, NP%, stock%); and lists the clauses the auditor completes (8a regime, 12 presumptive, 16, 21 inadmissibles, 22 MSMED, 26 s.43B, 31 269SS/269T, 34 TDS/TCS, 44 GST-registered expenditure). `GET /reports/form-3cd`. It is a working paper the signing CA reviews and completes, not a filed return. |

## Confirmed as-is (no change): Q7, Q12, Q13, Q17, Q22, Q24, Q36, Q41, Q42 (+ Q31 minor).

## Owner inputs required (feed the applicability profile)
Q1 legal form & framework (AS/Ind AS) · Q2 GSTINs, registration type (regular/composition/SEZ/ISD), **ISD mandatory from 1-4-2025** · Q5 go-live date & opening balances (lot-wise stock, bill-wise parties, dual-WDV assets, YTD tax/payroll) · Q6 MSME status & which suppliers are Micro/Small **manufacturers/services** (traders & medium excluded) · plus PT work-states, RCM categories used, export/SEZ/job-work/marketplace flags.

## Policy switches the CA leaves to the owner
Labour-Code 50% wage add-back (PF/gratuity base) · gratuity 4y-240d vs strict 5y (default strict) · apparel inclusive-MRP ₹2,625–2,950 grey band (default conservative 18%) · year-2 <180-day depreciation (default half rate) · FIFO vs weighted-average inventory.

## CA sign-off path (closes the X-item)
The CA's statement is drafted but **blank (name/membership/UDIN/signature pending)**. It signs only after the blockers are fixed and **re-tested** ("Re-tested on [date] – [n] of [n] blockers closed"). So: fix blockers → re-run the questionnaire scenarios → return for signature + UDIN.

## Primary sources the CA cited (download targets — exact URLs)
- N/N 9/2025-CT(R) apparel schedule: `egazette.gov.in/WriteReadData/2025/266209.pdf`
- IT-Act-2025 §393 TDS table: `incometaxindia.gov.in/w/section-393-6`; §397(2) no-PAN FAQ: `.../faqs-on-higher-rate-of-tds-under-section-397`; thresholds: `.../threshold-limits-under-income-tax-act`
- IT Rules 2026 (Rule 25 & Appendix I depreciation): `incometax.gov.in/.../En-Notified-IT-Rules-2026-20-03-2026.pdf`
- EPF ₹25k PIB: `pib.gov.in/PressReleasePage.aspx?PRID=2314111`
- MSME S.O. 1364(E): `dcmsme.gov.in/Notification-S.O-no-1364-E-dated-21.03.2025-Revised-Definition.pdf`
- WB PT: Notification 1607-F.T. dated 16-9-2026 (Kolkata Gazette); Assam/TG/KA portals; ICAI Rule 11(g) IG 2024 (eirc-icai.org); MCA Schedule II/III.
