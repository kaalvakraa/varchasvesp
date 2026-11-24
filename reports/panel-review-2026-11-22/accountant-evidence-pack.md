# Accountant acceptance pack, 23 November 2026

This pack describes engineering evidence and outstanding acceptance. It does not certify a return or accounting policy. Baseline: `83ad256aaa6ac23d2e799d17b3f09f0171c2d82e`, with preserved local work and uncommitted remediation on `main`.

## Authorities and applicability to review

| Subject | Authority | Implemented boundary | Accountant acceptance still required |
| --- | --- | --- | --- |
| Resident rent deduction | [Section 194-I](https://wmstatic-prd.incometaxindia.gov.in/web/guest/w/section-194-i-19), [Finance Act 2025 highlights](https://incometaxindia.gov.in/news/highlights-to-finance-act-2025.pdf) | Monthly allocations and dated thresholds; building/machinery rates; later deductions protect the basis from cancellation | Actual payer/payee status, payment versus credit timing, rental contract and allocations, exceptions and section mapping |
| Withdrawn goods TCS | [Section 206C](https://wmstatic-prd.incometaxindia.gov.in/web/guest/w/section-206c-36), [Finance Act 2025 section 72](https://wmstatic-prd.incometaxindia.gov.in/web/guest/w/section-72-94) | 206C(1H) blocked for current dates; historical records remain | Original transaction applicability, historical eligible base and taxpayer classification |
| Capital-goods credit | [CGST Act section 16](https://taxinformation.cbic.gov.in/content-page/explore-act/1000285/1000001), [CBIC credit rules](https://cbic-gst.gov.in/input-tax-credit-rules.html) | Explicit eligible/capitalise decision with evidence; capitalised tax increases cost; eligible credit remains pending reconciliation | Sections 16/17 conditions, blocked/mixed-use credit, depreciation treatment, original supplier invoice, portal matching and claim period |
| QRMP obligation dates | [GSTN QRMP advisory](https://tutorial.gst.gov.in/offlineutilities/returns/QRMP_Advisory.pdf) | Monthly versus quarterly calendar and state group; standard dates only | Actual registration/election, extensions, entity-specific filing obligation |
| Professional tax | Rule fixtures and dated Assam monthly implementation | Unsupported jurisdictions cannot finalize as a silent zero | Gazette effective day, actual state, employee eligibility and every jurisdiction used by the business |

Sources above support individual controls, not the entire tax module. Some broader 2026 statutory mappings remain subject to the existing A5 review. A6 real GST files and A8 target G-Retail backup remain held.

## Reproducible accounting cases

- Voucher source cancellation, frozen openings and cross-company mutations: API `remediation-boundaries`, `vouchercancel`, `openingfreeze`, `slice9sync` suites.
- Compound voucher Dr Cash100, Dr Receivable50, Cr Sales150: cash inflow100. Ambiguous mixed cash/bank vouchers retain a ledger-net bridge and require classification review, rather than inferred gross flows.
- Partial returns preserve original discounted taxable value, each tax head and document round-off; mixed price/goods credits and concurrent notes cannot exceed the original source.
- Rent120,000 allocated60,000 to each of two months: review the dated threshold, applicable rate and recorded months. Cancellation cannot silently alter later taxable bases. Annual-limit catch-up deductions receive the same conservation protection.
- Challan100 cannot fund allocations above100 or overfund a deduction; partial funding and cross-quarter reporting follow explicit allocations, not a challan link.
- Asset purchase100,000 with18,000 tax: eligible decision posts asset100,000/input tax18,000, pending reconciliation; capitalise decision posts asset118,000 and no input credit. A disposal keeps its own outward-tax snapshot, separate from gain/loss.
- Approved payroll exports read employee, employer and declaration facts retained at approval. Changed current masters do not rewrite the approved output; stale drafts and unsupported professional-tax states are rejected.

Exact requests, assertions and expected amounts are in the regression suites. Software pass results establish implemented behavior, not independent legal acceptance.

## Historical-data findings and proposed correction process

The installed database was backed up and restored into a separate rehearsal database before migration. Existing table row counts were preserved. The read-only script `scripts/audit-historical-evidence.mts --installed-rehearsal` saves complete identifier-level findings under ignored `.cache/historical-evidence/`.

The original restored copy contains 2,413 invoice lines,29 credit-note lines and422 POS lines missing the newly required item snapshots;4 disposed assets lack disposal-tax facts;172 approved payslips lack the newly required approval facts. These counts apply to that copy, not a live customer acceptance dataset.

Four vouchers differ by7 each. All four match the `integrity Traders` synthetic fixture, whose test deliberately disables the append-only trigger and adds7 to a ledger leg. Preserve these corruption fixtures; do not present them as unexplained live-business discrepancies or silently repair them.

For genuine legacy gaps: retain the original document/export, audit history and portal evidence; identify exact affected IDs and periods; propose a versioned evidence repair or open-period correction; have a separate qualified reviewer approve it; rerun the control-account, stock, tax and return bridges. Do not populate history from today's master merely to make an export run. No automatic financial repair has been performed.

## Acceptance record

Record legal form, accounting framework, registrations/state, inventory and revenue policies, tax elections, payroll jurisdictions and periods before customer acceptance. Attach original inputs, worked calculations, vouchers/GL, subledger bridges, report exports, portal/utility validation, review qualifications and the delivered build/schema fingerprint.

Required signatures remain blank: accountant; payroll practitioner; customer migration owner; supervised pilot owner; release approver. No 10/10 compliance-evidence score or customer-ready claim is justified while these gates are unverified.
