# Varchasv ERP — questions for the chartered accountant

**Date:** 25 November 2026
**Purpose:** The software applies a specific accounting treatment, tax rate or threshold in each area below. Before a business relies on its ledgers, financial statements and statutory returns, a chartered accountant must confirm each of these is correct for the entity. This document is written so you can answer without seeing the software: each item states plainly **what the software does today** and then asks a precise question. Please answer each with **"correct as-is"**, or state the change needed (the exact method, rate, threshold or date).

Where a question depends on the specific business, that business is a GST-registered Indian SMB (trading/retail/apparel) unless the owner tells you otherwise. Please note any answer that would differ for a different legal form (proprietorship vs partnership vs company), turnover band, or registration type.

Figures shown (₹ amounts, percentages, dates) are the values currently built into the software.

---

## A. Inventory valuation and cost

**A1. Valuation method.** The software values stock by **FIFO** (first-in, first-out). Each new business is created with FIFO as the method.
*Question:* Is FIFO the correct and intended inventory valuation method for this business? If the business uses weighted-average or another method, which?

**A2. Inventory accounting basis.** Stock is kept on a **periodic basis**: purchases are expensed to the Purchases ledger when bought, and the value of closing stock is brought into the accounts by a **closing-stock journal** (debit Closing Stock, credit Change in Stock), posted to the trading account. The profit-and-loss and balance sheet read the closing-stock value from the stock register on any date, whether or not that journal has been posted.
*Question:* Is this periodic method, with closing stock taken to the trading account, the correct presentation for this business's financial statements? Should a perpetual method (posting cost of goods sold on each sale) be used instead?

**A3. Goods returned to a supplier (purchase return / debit note).** The supplier is debited at the **original billed rate** of the returned goods. The stock reduction, however, is valued by the general **FIFO order** (the oldest remaining lot leaves first), which can differ from the billed rate of the specific goods being returned when lots of different cost are on hand. The difference flows through the change-in-stock figure; the balance sheet still balances.
*Question:* For goods returned to a supplier, should the inventory be reduced at (a) the original purchase cost of those specific goods (the billed rate), or (b) the general FIFO order as now? Which is acceptable for this business?

**A4. Goods returned by a customer (sales return / credit note).** Returned goods are put **back into stock at the cost at which they were sold** (the FIFO cost consumed by the original sale), not at the current replacement cost.
*Question:* Is returning sold goods to stock at their original sale cost correct, or should another value (e.g. current cost, or net realisable value) be used?

**A5. Selling before buying (negative stock).** The software **allows** a sale that takes stock below zero (with a warning), unless the business switches on "block negative stock". Goods sold before any purchase establishes a cost are given a **nil cost** until a later purchase sets one; the value is corrected when stock next goes positive.
*Question:* Is allowing negative stock with later cost correction acceptable, or must the business always block sales that would make stock negative? Is the nil-cost-until-priced treatment acceptable for interim reporting?

**A6. Landed cost.** Freight, insurance and other inward charges can be added to the cost of received goods and are **apportioned across the lines** (by quantity, weight or volume, or directly to one line). Recoverable (input-credit) tax on those charges is **excluded** from inventory cost.
*Question:* Is capitalising inward charges into inventory cost, with recoverable GST excluded, the correct treatment?

**A7. Round-off.** Each invoice, bill and note is **rounded to the nearest rupee** by default, with the difference posted to a Round Off ledger. (A business can switch this off to keep paise.)
*Question:* Is rounding each document to the rupee, with the difference in a Round Off account, acceptable for this business's invoices and returns?

---

## B. GST — classification and documents

**B1. Rate source.** GST rates are **entered on each item** by the business (e.g. 0%, 5%, 12%, 18%, 28%), with an option to price per piece for apparel/footwear slabs. The software does not look up the statutory rate for an HSN; it uses what is entered.
*Question:* Confirm the business is responsible for setting the correct GST rate per item/HSN, and that the software applying the entered rate (not a government rate table) is acceptable. Should a rate-vs-HSN check be required before go-live?

**B2. Place of supply drives the tax head.** The software charges **CGST + SGST** when the place of supply is in the supplier's own state and **IGST** when it is in another state. The place of supply defaults to the **customer's state**, and can be overridden per invoice (for bill-to/ship-to differences). Exports/SEZ use the place-of-supply code 96.
*Question:* Is "place of supply = ship-to state, overridable per invoice" the correct determinant of the tax head for this business's typical supplies? Any supply types where the default would be wrong (e.g. services with a special place-of-supply rule)?

**B3. Item tax treatment.** Each item is marked **taxable, nil-rated, exempt, or non-GST**. GSTR-3B 3.1 and GSTR-1 Table 8 classify each sale line by this mark.
*Question:* Are these four treatments sufficient, and is per-item classification (rather than per-HSN or per-customer) acceptable? Any item that should be treated differently?

**B4. Reverse charge (RCM).** A purchase can be marked **reverse charge**; the supplier is not charged the tax and the liability/credit is handled per the reverse-charge rules.
*Question:* Does the business have RCM supplies (e.g. GTA, legal services, notified goods)? Confirm the reverse-charge handling matches how those must be reported.

**B5. Export / SEZ under LUT.** Exports and SEZ supplies can be marked **under LUT** (zero-rated, no tax charged) or with tax.
*Question:* Does the business export or supply to SEZ? If so, is the LUT/zero-rated handling correct, and is a LUT in force?

**B6. Credit and debit notes use the original rate.** A credit note (sales return/reduction) and a purchase debit note are computed at the **rate and tax of the original invoice line**, even if the item's current rate has since changed.
*Question:* Confirm a return/adjustment should always carry the original document's rate, not the current rate.

**B7. GSTR-1 ↔ GSTR-3B.** The software produces GSTR-1 (B2B, B2CL, B2CS, exports, credit/debit notes, HSN summary, nil/exempt/non-GST Table 8) and GSTR-3B (3.1 outward, 4 ITC). For a given month these reconcile to the same outward taxable value and tax, and to the output-tax ledger.
*Question:* These are **synthetic** outputs that have **not** been filed against the live GST portal (gate A6). Will you (or a tax practitioner) validate one real month's GSTR-1 and GSTR-3B against the portal/offline-utility before reliance? Is there any table the business files that the software does not yet produce (e.g. GSTR-9/9C, amendments beyond those implemented)?

**B8. ITC eligibility.** Input tax credit is tracked as eligible / pending / blocked / reversed. Asset-purchase ITC is held in a **pending** state rather than claimed automatically.
*Question:* Confirm the default (not auto-claiming asset ITC, requiring an explicit eligible/blocked decision with evidence) matches the business's ITC policy.

---

## C. TDS and TCS (Income-tax)

The software applies this **effective-dated** table. Rates are a percentage; thresholds are in ₹. "Individual" rate applies when the deductee's PAN indicates an individual/HUF.

**C1. TDS sections and thresholds currently built in:**

| Section | Nature | Rate (individual / other) | Single-payment limit | Annual limit |
|---|---|---|---|---|
| 194C | Contractors & job work | 1% / 2% | ₹30,000 | ₹1,00,000 |
| 194H | Commission & brokerage | 2% / 2% | — | ₹20,000 |
| 194I(a) | Rent of plant & machinery | 2% / 2% | — | ₹2,40,000 (see C3) |
| 194I(b) | Rent of land, building, furniture | 10% / 10% | — | ₹2,40,000 (see C3) |
| 194J(a) | Technical services, call centres | 2% / 2% | — | ₹50,000 |
| 194J(b) | Professional fees | 10% / 10% | — | ₹50,000 |
| 194J (director) | Director's fees/commission (not salary) | 10% / 10% | — | **nil (from the first rupee)** |
| 194A | Interest (other than securities) | 10% / 10% | — | ₹10,000 |
| 194Q | Purchase of goods over ₹50 lakh | 0.1% / 0.1% | — | ₹50,00,000 (tax only the excess) |

*Question:* For each section the business uses, are the rate, the single-payment limit and the annual limit correct and current? Note any section the business needs that is missing (e.g. 194O, 195, 194N).

**C2. Threshold aggregation.** TDS is decided on the **year-to-date total** paid to the deductee under a section, not each payment alone: once the annual limit is crossed, tax applies.
*Question:* Is year-to-date aggregation per deductee-per-section the correct basis? For 194C, when the ₹1,00,000 annual limit is crossed by a payment, should tax be charged on that payment and the earlier untaxed payments caught up, or only going forward?

**C3. Rent (194I) monthly test from 1 April 2026.** From **1 April 2026** the software applies a **per-month (or part-month)** rent limit instead of the annual ₹2,40,000, aggregating instalments within a month. (Before that date, the annual ₹2,40,000 applies.)
*Question:* Confirm the rent threshold change effective 1 April 2026, the exact monthly limit amount, which deductors it covers, and the rates by payer type. **(This rule was taken from commentary; the Act text could not be read directly — please confirm against the bare Act/notification.)**

**C4. No-PAN rate (section 206AA).** Where the deductee has **no PAN**, the software deducts at the **higher of the prescribed rate or 20%** (and a lower typed rate is ignored). A rate below the prescribed one is allowed only with a recorded exception (authority, reference, validity).
*Question:* Confirm 20% as the no-PAN floor for the sections in use (and whether any section has a different 206AA treatment).

**C5. TCS under section 206C (shown with the proposed new reference 394(1)):**

| Item | Rate now | Rate from 1 Apr 2026 | No-PAN rate |
|---|---|---|---|
| Scrap | 1% | **2%** | 5% |
| Timber under a forest lease | 2.5% | **2%** (from 1 Apr 2025) | 5% |
| Tendu leaves | 5% | **2%** | 5% |
| Parking/toll/mining lease | 2% | 2% | 5% |

*Question:* Confirm each TCS rate, the effective dates of the 2025/2026 changes, the no-PAN TCS rate, and the section renumbering (206C → 394(1)). **(These rest on commentary; please confirm against the bare provision.)**

---

## D. Depreciation

**D1. Two bases.** The software keeps **Companies Act Schedule II useful lives** (for the books) and **Income-tax block rates** (for the tax computation) side by side. Current presets:

| Asset class | Book life (years, Schedule II) | Income-tax block rate |
|---|---|---|
| Buildings (non-factory) | 60 | 10% |
| Factory buildings | 30 | 10% |
| Plant & machinery | 15 | 15% |
| Furniture & fittings | 10 | 10% |
| Motor vehicles | 8 | 15% |
| Two-wheelers | 10 | 15% |
| Computers & laptops | 3 | 40% |
| Servers & networks | 6 | 40% |
| Office equipment | 5 | 15% |
| Electrical installations | 10 | 15% |
| Computer software | 5 | 40% |
| Patents, trademarks, know-how | (as entered) | (as entered) |

*Question:* Are these book lives and income-tax block rates correct and current for this business? Does the business use the Companies Act at all (a proprietorship/partnership would not), and if not, which basis should the books use?

**D2. Half-year rule (income tax).** An asset **put to use for less than 180 days** in the year of acquisition gets **half** the block rate that year; 180 days or more gets the full rate.
*Question:* Confirm the 180-day half-rate rule as applied.

**D3. First-use year.** An asset **bought in one year but first put to use in a later year** is **not depreciated until the year it is put to use**; its cost carries forward. (This was recently corrected — previously it could be depreciated early.)
*Question:* Confirm that depreciation should begin only in the year of first use, and that the cost should carry at full value until then. Is there any case where depreciation should begin at purchase?

**D4. Block ceasing / short-term capital gain.** When the last asset in an income-tax block is sold and the block empties, the software records a short-term capital gain or loss and ceases the block.
*Question:* Confirm the block-cessation and short-term capital gain/loss treatment under section 50.

---

## E. Payroll statutory

**E1. Provident fund ceiling.** The software uses an **EPF wage ceiling of ₹15,000** (contributions compulsory up to this wage).
*Question:* Confirm the ₹15,000 EPF wage ceiling and the contribution rates/accounts the business uses. Is ESI applicable (and at what wage limit/rates)?

**E2. Professional tax (state-wise).** Professional tax is deducted by **state slab**. States with slabs built in include West Bengal (19), Telangana (36), Andhra Pradesh (37), Assam (18) and others. States without slabs built in are marked **"unsupported"** on the payslip (shown explicitly, never a silent zero). Assam uses a dated schedule: nil up to ₹10,000 / ₹150 / ₹180 / ₹208 before 1 Apr 2025, and from 1 Apr 2025 nil up to ₹15,000 / ₹180 / ₹208.
*Question:* For each state the business pays professional tax in, are the slabs and amounts correct and current? Confirm the Assam 1 April 2025 change. **(The Assam revision was taken from payroll-vendor reports, not the Gazette — please confirm.)** Which states does the business actually need, so they can be added if marked unsupported?

**E4. Where "other deductions" post.** When payroll is finalized, every **manual "other deduction"** on a payslip (alongside loan/advance recoveries) is credited to the **Salary Advances** ledger. This is correct for an advance/loan recovery (it reduces the advance receivable), but a deduction that is **not** an advance (for example a fine, a uniform charge, a recovery of an overpayment, or a statutory deduction not otherwise modelled) would also reduce Salary Advances, which may misstate that account. The salary voucher still balances either way.
*Question:* Should "other deductions" be restricted to advance/loan recoveries only (posting to Salary Advances), or must the business be able to enter non-advance deductions — and if so, which ledger should each type credit (e.g. an income account, a specific liability, or a recovery account)? This determines whether a change to the posting is needed.

**E3. Approved payslip immutability.** Once a payslip is **approved**, its figures are frozen; later changes to the employee master do not change a historical payslip or its exports (Form 16/24Q use the frozen facts).
*Question:* Confirm that approved payslips must be immutable and that historical statutory exports should use the figures as they were when approved.

---

## F. Period close and audit evidence

**F1. Month/year close.** Closing a month (or locking a year) **seals** it: no posting, cancellation or stock movement dated in a closed period is allowed; reopening needs the approve right, the password again and a reason, and is audited. A correction to a closed period is made as a **dated journal** in an open period or via the audited reopening.
*Question:* Is sealing closed periods, with corrections only by dated journal or audited reopening, consistent with how the business's accountant wants to control prior-period changes?

**F2. Opening balances freeze.** Once any period is closed, **opening balances and opening stock cannot be edited**; a correction is a dated journal or an audited reopening.
*Question:* Confirm this is acceptable.

**F3. Closing-stock journal.** The closing-stock journal can be cancelled (with the approve right, not in a locked period) and re-posted; saved period reports are append-only (a re-close is a new version beside the first).
*Question:* Confirm this closing-stock journal lifecycle is acceptable.

---

## G. What the software cannot self-certify (for your awareness)

These need you or a tax practitioner, independent of the software:
- **Real GST portal acceptance (gate A6):** the GSTR-1/3B/other outputs above are internally consistent but have **not** been filed against the live portal or an offline utility. One real month should be validated end-to-end before reliance.
- **Entity applicability:** the correct accounting framework (Ind AS / AS / cash), registrations, and elections for this specific entity.
- **A full statutory review** of one closed period's ledgers, trial balance, financial statements and returns against source documents.

---

### How to return your answers

For each item (A1…G), please write **"correct as-is"** or the exact correction (method / rate / threshold / effective date), with the authority (section, notification, or standard) where a figure changes. Anything you mark for change will be treated as a release blocker until applied and re-tested.
