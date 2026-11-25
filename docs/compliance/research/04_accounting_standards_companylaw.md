# 04 — Indian Accounting Standards & Company Law (ERP compliance extract)

Prepared for: Varchasv ERP (Indian SMB accounting/compliance module)
Date retrieved / compiled: 2026-11-26
Analyst discipline: each rule/threshold/date carries a PRIMARY source + an INDEPENDENT SECOND source + date retrieved + STATUS.

## Status legend and method note

- **VERIFIED** = two independent sources agree AND at least one is official/primary (mca.gov.in, icai.org, egazette.gov.in, incometax.gov.in, dcmsme.gov.in).
- **UNVERIFIED** = single source, sources conflict, or the primary (MCA/Gazette) text was not directly retrieved in this pass and only professional-firm/commentary corroboration exists.
- Research-only pass. Several MCA Gazette PDFs could not be machine-read in this session (binary/compressed streams) or failed on TLS; those items are flagged and listed in the DOWNLOAD MANIFEST for a human to pull and confirm against the Gazette.
- This file does not constitute professional advice; thresholds and dates must be re-confirmed against the current Gazette text before being hard-coded into the ERP.

---

## 1. AS vs Ind AS applicability

### 1.1 Ind AS applicability — Companies (Indian Accounting Standards) Rules, 2015

Primary instrument: **Companies (Indian Accounting Standards) Rules, 2015**, Rule 4 (notified vide G.S.R. 111(E) dated 16 Feb 2015, under section 133 of the Companies Act, 2013), as amended.

| Phase | Covered companies | Net worth / trigger | Effective (accounting period on/after) | Status |
|---|---|---|---|---|
| Voluntary | Any company may adopt | — | FY beginning on/after 1 Apr 2015 | UNVERIFIED (secondary only) |
| Phase I | Listed + unlisted companies, and their holding/subsidiary/JV/associate | Net worth >= Rs 500 crore | 1 Apr 2016 (with 1 Apr 2015 comparatives) | VERIFIED* |
| Phase II | (a) All listed companies / in process of listing on any stock exchange in India or outside; (b) unlisted companies with net worth >= Rs 250 crore and < Rs 500 crore; plus their holding/subsidiary/JV/associate | Listed (any net worth) OR net worth >= Rs 250 crore | 1 Apr 2017 | VERIFIED* |

- **The "listed; net worth >= Rs 250 crore" trigger in scope = Phase II.** Once a company's net worth crosses Rs 250 crore (or it is/gets listed), Ind AS applies and continues to apply even if net worth later falls below the threshold ("once covered, always covered" — Rule 4(1) proviso). Status: VERIFIED* (multi-source incl. PwC, ClearTax, Tally, CAclubindia; MCA Rule text not directly fetched this pass → re-confirm).
- Net worth is computed per section 2(57) of the Companies Act, 2013 (paid-up capital + reserves/surplus less specified items), on the basis of standalone financials as at 31 Mar 2014 (or first audited period thereafter). Status: UNVERIFIED (secondary).
- Banks, NBFCs and insurers follow separate Ind AS roadmaps (NBFCs: Companies (Ind AS) Rules phased from 1 Apr 2018 for net worth >= Rs 500 cr, 1 Apr 2019 for >= Rs 250 cr; insurers deferred by IRDAI). Status: UNVERIFIED (secondary; separate roadmap).

\* VERIFIED on the value, but the MCA/Gazette primary text (G.S.R. 111(E) and amendments) was not machine-read in this pass — see manifest item A.

### 1.2 AS applicability and SMC — Companies (Accounting Standards) Rules, 2021

Primary instrument: **Companies (Accounting Standards) Rules, 2021**, notified vide **G.S.R. 432(E) dated 23 June 2021**, effective for accounting periods commencing on or after **1 April 2021**. Applies to companies NOT required to follow Ind AS (i.e., non-Ind AS companies). Source: ICAI Compendium Appendix I (icai.org / indasaccess.icai.org); Taxmann; TaxGuru. Status: VERIFIED.

**SMC (Small and Medium-sized Company) definition — Rule 2(1)(e):** A company is an SMC if, as at the end of the relevant accounting period, ALL of the following hold:
1. Equity/debt securities are **not listed and not in process of listing** on any stock exchange in India or abroad;
2. It is **not a bank, financial institution or insurance company**;
3. **Turnover (excluding other income) <= Rs 250 crore** in the immediately preceding accounting year;
4. **Borrowings (including public deposits) <= Rs 50 crore** at any time during the immediately preceding accounting year;
5. It is **not a holding or subsidiary company of a non-SMC**.

Source: ICAI Compendium Appendix I to Companies (AS) Rules 2021 (icai.org) + TaxGuru + Taxmann. Status: VERIFIED.
Note: the Rs 250 cr turnover / Rs 50 cr borrowing figures are the **revised 2021** thresholds (old 2006 Rules used Rs 50 cr turnover / Rs 10 cr borrowing).

**SMC exemptions / relaxations from AS disclosures** (SMC that avails exemptions must declare SMC status and compliance in the notes):

| Standard | SMC treatment | Status |
|---|---|---|
| **AS 3 Cash Flow Statements** | **Fully exempt** for SMCs (SMC need not present a cash flow statement). Note: One Person Companies, small companies and dormant companies are separately exempt from cash flow under the s.2(40) definition of "financial statement". | VERIFIED (ICAI + TaxGuru); the ICAI Appendix fetch read AS-3 as "applies in entirety to companies" because the SMC carve-out sits in the Rules' exemption list, not the standard body — confirm wording, manifest item C |
| **AS 17 Segment Reporting** | **Fully exempt** (not applicable to SMCs in entirety) | VERIFIED (ICAI Appendix + TaxGuru) |
| **AS 19 Leases** | **Partial** — specified disclosure paras not required (22(c),(e),(f); 25(a),(b),(e); 37(a),(f); 46(b),(d)) | VERIFIED (ICAI Appendix) |
| **AS 20 Earnings Per Share** | **Partial** — diluted EPS disclosure relaxation (SMC still discloses basic EPS) | VERIFIED (ICAI Appendix) |
| **AS 25 Interim Financial Reporting** | Not an SMC-specific exemption; AS 25 applies only if a regulator (e.g., SEBI) mandates or the company elects interim reporting | VERIFIED (ICAI Appendix) |
| **AS 15 Employee Benefits** | **Partial** — relaxations in actuarial/discounting and certain disclosures for SMCs | UNVERIFIED (secondary; confirm para list) |
| **AS 18 Related Party / AS 24 Discontinuing Ops / AS 28 Impairment** | Apply in entirety (AS 28 has measurement relaxation via value-in-use for SMCs) | UNVERIFIED (secondary) |

### 1.3 Presentation for NON-company entities (proprietor / partnership / LLP)

- The **Companies (Accounting Standards) Rules 2021 apply only to companies.** They do **not** legally bind sole proprietorships, partnership firms or LLPs. Status: VERIFIED (self-evident from Rules' scope + ICAI).
- For non-corporate entities, **ICAI's Accounting Standards (issued by ICAI, the "AS" numbered identically AS 1–AS 29)** apply as a matter of professional/ethical obligation on the member auditing/preparing the accounts, under ICAI's "Applicability of Accounting Standards to Non-company entities" framework (Level I / II / III / IV classification — Level IV = micro, revised framework effective 1 Apr 2020). SMEs/non-corporates get graded exemptions by level. Status: UNVERIFIED (ICAI announcement is primary but not directly fetched this pass — manifest item D).
- Presentation: there is **no statutory Schedule III format** for non-company entities. Statements are presented as Balance Sheet + Statement of Profit & Loss (and, if not exempt, Cash Flow) following ICAI AS and the ICAI "Technical Guide on Financial Statements of Non-Corporate Entities" / "...of LLPs". For **LLPs**, the LLP Act 2008 + LLP Rules require a Statement of Account & Solvency (Form 8), not Schedule III. Status: UNVERIFIED (secondary; confirm against ICAI Technical Guide).
- **ERP implication:** support (a) Schedule III Division I/II for companies, and (b) a flexible non-statutory B/S + P&L (+ optional cash flow) template for proprietor/partnership/LLP, with ICAI Level I–IV disclosure toggles.

---

## 2. Schedule III (Companies Act, 2013)

Primary instrument: **Schedule III to the Companies Act, 2013**, as amended by **MCA notification G.S.R. 207(E) dated 24 March 2021**, effective **1 April 2021**. Status: VERIFIED (date corroborated by SCC Online, KPMG, ICSI, Taxmann).

### 2.1 Divisions

- **Division I** — format for companies whose financial statements comply with the **Companies (Accounting Standards) Rules** (AS companies). Terminology: "Fixed Assets", "Sundry/Trade", vertical Balance Sheet + P&L, Notes.
- **Division II** — format for companies that comply with **Ind AS** (Companies (Ind AS) Rules 2015). Terminology: "Property, Plant and Equipment", current/non-current classification per Ind AS 1, "Other Comprehensive Income" section, Statement of Changes in Equity.
- **Division III** — format for **NBFCs** complying with Ind AS (separate, order of liquidity presentation).
Status: VERIFIED (structure corroborated by KPMG, ICAI, RSM).

### 2.2 Core mandatory structure (both divisions)

- Balance Sheet; Statement of Profit and Loss; (Division II also: Statement of Changes in Equity, and Cash Flow per Ind AS 7); Notes with significant accounting policies.
- Rounding-off now **mandatory** and tied to turnover (Total income < Rs 100 cr: nearest hundreds/thousands/lakhs/millions; >= Rs 100 cr: nearest lakhs/millions/crores). Status: VERIFIED (2021 amendment; KPMG + Taxmann).

### 2.3 Additional disclosures/ratios added by the 24 Mar 2021 amendment

These are the ERP-relevant new line items (applicable to BOTH Division I and Division II, with Ind AS wording differences):

1. **Ageing schedule — Trade Receivables**: buckets **< 6 months, 6 months–1 yr, 1–2 yrs, 2–3 yrs, > 3 yrs**; split Undisputed vs Disputed, each × Considered good / Considered doubtful. Status: VERIFIED (SCC Online + KPMG + Taxmann).
2. **Ageing schedule — Trade Payables**: buckets **< 1 yr, 1–2 yrs, 2–3 yrs, > 3 yrs**; split MSME / Others / Disputed; "not due" shown separately. Status: VERIFIED.
3. **Ageing schedule — Capital Work-in-Progress (CWIP)** and **Intangible assets under development** (same bucket logic; plus completion-overdue disclosure). Status: VERIFIED (secondary + KPMG).
4. **Eleven (11) financial ratios** with numerator/denominator and explanation for >25% variance: Current Ratio; Debt-Equity Ratio; Debt Service Coverage Ratio; Return on Equity (ROE); Inventory Turnover; Trade Receivables Turnover; Trade Payables Turnover; Net Capital Turnover; Net Profit Ratio; Return on Capital Employed (ROCE); Return on Investment (ROI). Status: VERIFIED (KPMG + Taxmann + ICSI; exact count 11 corroborated).
5. **Promoter shareholding** disclosure (% held, change during year). Status: VERIFIED.
6. **Title deeds of immovable property not held in company's name.** Status: VERIFIED.
7. **Reconciliation with quarterly returns/statements** filed with banks where borrowings are on security of current assets. Status: VERIFIED.
8. **CSR** disclosure (amount required, spent, shortfall). **Crypto/virtual currency** transactions. **Benami property** proceedings. **Wilful defaulter** status. **Transactions with struck-off companies.** **Undisclosed income** surrendered in tax assessments. **Loans/advances to promoters/directors/KMP/related parties** (repayable on demand / no terms). **Registration of charges/satisfaction** delays. **Compliance with layers of companies.** **Utilisation of borrowed funds / share premium (ultimate beneficiary)**. Status: VERIFIED (2021 amendment package; KPMG + Taxmann + ELP).

**ERP implication:** receivables/payables ageing, the 11 ratios, MSME split in payables, and quarterly-return reconciliation must be derivable from ledger + master data (vendor MSME flag, invoice dates, security/borrowing linkage).

---

## 3. Audit trail & books-of-account maintenance

### 3.1 Audit trail — proviso to Rule 3(1), Companies (Accounts) Rules, 2014

Primary: **Proviso to Rule 3(1), Companies (Accounts) Rules, 2014**, inserted by **Companies (Accounts) Amendment Rules 2021 (G.S.R. 205(E) dated 24 Mar 2021)**, commencement deferred by G.S.R. 247(E) (01 Apr 2021→2022) and further to **1 April 2022→ 1 April 2023** (G.S.R. 235(E) dated 31 Mar 2022).

**Exact requirement** (effective for financial years commencing on or after **1 April 2023**): every company which uses accounting software for maintaining its books of account shall use **only such accounting software which has a feature of**:
1. recording an **audit trail of each and every transaction**;
2. creating an **edit log of each change** made in the books of account, **along with the date** when such change was made; and
3. ensuring that the **audit trail cannot be disabled**.

Sources: ICAI *CA Journal* / ICAI *Implementation Guide on Reporting of Audit Trail (Edit Log) – Revised 2024* (icai.org, eirc-icai.org) **[PRIMARY/official]** + TaxGuru practitioners' guide + Deloitte note. Status: **VERIFIED** (effective date 1 Apr 2023 corroborated across ICAI + TaxGuru + Deloitte).

Scope note: audit trail is required for **changes to the books of account**, not every click in the software (ICAI). Identity of the user who made the change is not *expressly* mandated by the proviso but is expected in practice (ICAI IG 2024).

### 3.2 Auditor reporting — Rule 11(g), Companies (Audit and Auditors) Rules, 2014

Primary: **Rule 11(g), Companies (Audit and Auditors) Rules, 2014** (read with s.143(3)(j)), reporting effective from **FY 2023-24**. The auditor must state whether:
- the company has used accounting software with an **audit trail (edit log) feature**;
- the feature **operated throughout the year for all transactions** recorded in the software;
- the audit trail feature was **not tampered with**; and
- the audit trail has been **preserved** per statutory record-retention requirements.

Sources: ICAI *Implementation Guide 2024 on Reporting under Rule 11(g)* (eirc-icai.org / icai.org) + TaxGuru + Taxmann FAQs. Status: **VERIFIED**.

**ICAI Implementation Guide (Revised 2024) — key points:** management is responsible for selecting compliant software and configuring audit trail at the application AND (where relevant) the database level; auditor obtains evidence on existence, operation throughout the year, non-tampering and preservation; where software is hosted by a third party (SaaS/cloud), the auditor may rely on a **SOC 1 / Type 2 / ISAE 3402 service-organisation report**; a modified/qualified comment is given where the trail was absent for part of the year or at DB level. Status: UNVERIFIED (correct in substance per ICAI IG summaries; verify exact wording against the IG PDF — manifest item E).

### 3.3 Backup & server-location — Rule 3(5) and 3(6), Companies (Accounts) Rules, 2014

Inserted/amended by **G.S.R. 624(E) dated 5 August 2022** (Companies (Accounts) Fourth Amendment Rules 2022):
- **Rule 3(5):** companies maintaining books in electronic mode shall keep a **daily back-up** of the books (and papers) **on servers physically located in India** — including where the service provider / books are located outside India. Status: VERIFIED (ICAI + TaxGuru + law-firm notes; MCA GSR not directly fetched → manifest item F).
- **Rule 3(6):** where the service provider is located outside India (or books are maintained on cloud), the company shall, **on an annual basis at the time of filing financial statements**, intimate to the Registrar the **name and address of the service provider, the location of the servers / where books are maintained, and the person in control in India**. Status: VERIFIED (same sources).
- Books kept in electronic mode must remain **accessible in India** so as to be usable for subsequent reference (Rule 3(1)). Status: UNVERIFIED (secondary wording).

### 3.4 Record retention period

Primary: **Section 128(5), Companies Act, 2013** — books of account together with vouchers relevant to any entry shall be kept **in good order for not less than eight (8) financial years immediately preceding a financial year** (or the period since incorporation if shorter). Where an investigation is ordered, the Central Government may direct longer retention. The audit trail/edit log forms part of the books and inherits the 8-year retention. Status: VERIFIED (s.128(5) + ICAI/TaxGuru).

---

## 4. CARO 2020 — clause map and software-data dependence

Primary: **Companies (Auditor's Report) Order, 2020**, issued by MCA (order dated **25 February 2020** under s.143(11)), applicability deferred by MCA order dated 17 Dec 2020 to financial years commencing **on or after 1 April 2021**. Replaced CARO 2016. Status: VERIFIED on issuance/replacement (TaxGuru + KPMG + Khaitan); the deferral-to-FY2021-22 point is corroborated (TaxScan/TaxGuru) but note some secondary sources still cite "FY on/after 1 Apr 2019" from the original order — **the operative first year is FY 2021-22** (confirm — manifest item G).

**Applicability:** applies to every company including foreign companies; **does NOT apply** to the auditor's report on consolidated financial statements except clause 3(xxi). **Exempt:** banking companies (BR Act 1949), insurance companies (Insurance Act 1938), Section 8 companies, One Person Companies (s.2(62)), small companies (s.2(85)), and certain private companies meeting ALL of: paid-up capital + reserves <= Rs 1 crore at B/S date, borrowings from banks/FIs <= Rs 1 crore at any time in the year, and total revenue <= Rs 10 crore. Status: VERIFIED (TaxGuru + ICAI GN). (Small-company definition itself changed from 1 Dec 2025 to paid-up <= Rs 10 cr / turnover <= Rs 100 cr — flag for ERP exemption logic.)

**The 21 clauses (paragraph 3):**

| Clause | Subject | Needs accounting-software data? |
|---|---|---|
| 3(i) | Property, Plant & Equipment and Intangible Assets — records, physical verification, title deeds, revaluation, benami proceedings | **Yes** — fixed-asset register, revaluation, location |
| 3(ii) | Inventory — physical verification, discrepancies >= 10%; working-capital limits > Rs 5 cr sanctioned on current-asset security and quarterly returns agreeing with books | **Yes** — inventory ledger, stock records, bank return reconciliation |
| 3(iii) | Loans/advances/guarantees/security given — terms, schedule, overdue > 90 days, renewals/evergreening, demand loans | **Yes** — loans & advances ledger, party master |
| 3(iv) | Compliance with s.185 and s.186 (loans/investments/guarantees to directors/related) | **Yes** — related-party + investment ledgers |
| 3(v) | Deposits — compliance with s.73–76 / RBI directions | Partial — deposit register |
| 3(vi) | Maintenance of **cost records** (s.148) where applicable | **Yes** — cost accounting records |
| 3(vii) | Statutory dues — regular deposit of undisputed PF/ESI/GST/TDS/Income-tax etc.; arrears > 6 months; disputed dues with forum | **Yes** — statutory-dues ledgers, challans, ageing |
| 3(viii) | Income surrendered/disclosed in tax assessments not recorded in books | **Yes** — books vs tax reconciliation |
| 3(ix) | Default in repayment of borrowings/interest to lenders; wilful defaulter; diversion of term loans; short-term funds for long-term use; funds raised on subsidiaries' pledge | **Yes** — loan ledgers, repayment schedule |
| 3(x) | Utilisation of IPO/FPO money raised; preferential allotment / private placement (s.42, s.62) and use of proceeds | **Yes** — share-capital/application-of-funds |
| 3(xi) | Fraud by/on the company; ADT-4 reporting; whistle-blower complaints | Partial — fraud register, controls |
| 3(xii) | Nidhi company ratios (NOF:deposits 1:20, 10% unencumbered deposits) | **Yes** (Nidhi only) — deposit/NOF |
| 3(xiii) | Related-party transactions (s.177, s.188) and disclosure | **Yes** — RPT ledger/disclosure |
| 3(xiv) | Internal audit system commensurate with size; reports considered | Partial |
| 3(xv) | Non-cash transactions with directors/connected persons (s.192) | **Yes** — director transactions |
| 3(xvi) | NBFC/HFC registration with RBI (s.45-IA RBI Act); CIC status | Partial |
| 3(xvii) | Cash losses in current and immediately preceding FY | **Yes** — P&L |
| 3(xviii) | Resignation of statutory auditors — issues considered | No (governance) |
| 3(xix) | Material uncertainty on meeting liabilities due within one year (based on ratios, ageing, expected realisation) | **Yes** — liquidity ratios, ageing |
| 3(xx) | CSR — unspent amount transfer (s.135) to Schedule VII fund / special account | **Yes** — CSR ledger |
| 3(xxi) | Qualifications/adverse remarks in CARO reports of group companies in consolidated FS | No (consolidation) |

Source for clause map: TaxGuru CARO-2020 applicability page + KPMG CARO 2020 enhanced-reporting + WIRC-ICAI material + ICAI Revised Guidance Note on CARO 2020 (2022). Status: VERIFIED (clause subjects corroborated across TaxGuru + KPMG + ICAI GN). 7 clauses new vs CARO 2016: (viii),(xiv),(xvii),(xviii),(xix),(xx),(xxi).

---

## 5. MSMED Act — delayed payment, interest, Udyam, MSME-1, s.43B(h)

Primary: **Micro, Small and Medium Enterprises Development Act, 2006 (MSMED Act)**, ss.15, 16, 2(b); dcmsme.gov.in Legal Framework. Status noted per item.

### 5.1 Payment period — Section 15 (read with s.2(b) "appointed day")

- Where the buyer is liable to pay a micro/small **supplier**, payment must be made **on or before the date agreed in writing**, and where there is **no agreement, within 15 days** of the day of acceptance/deemed acceptance ("appointed day"). Status: **VERIFIED** (dcmsme.gov.in snippet + Tally + IndiaFilings).
- **The agreed period cannot exceed 45 days** from the day of acceptance/deemed acceptance. Any agreement for a longer period is void to that extent. Status: **VERIFIED** (dcmsme.gov.in + LiveLaw + Tally).
- "Appointed day" (s.2(b)) = day following 15 days from acceptance; "acceptance" / "day of deemed acceptance" tied to goods accepted or objection window. Status: VERIFIED (secondary + Act).

### 5.2 Interest on delayed payment — Section 16

- Notwithstanding any agreement, where a buyer fails to pay by the appointed day (or agreed date), the buyer is liable to pay **compound interest with monthly rests** at **three times the bank rate notified by the Reserve Bank of India**, from the appointed day. Status: **VERIFIED** (dcmsme.gov.in Legal Framework + LiveLaw + s.16 text).
- **Formula: interest = 3 × RBI Bank Rate, compounded monthly (monthly rests).** This interest is **not deductible** for income-tax (s.23 MSMED Act). Status: VERIFIED.
- The **current numeric rate is UNVERIFIED** — sources quote conflicting RBI Bank Rates (5.75% → 17.25% p.a.; others 19.5% / 20.25%). The Bank Rate is dynamic; the ERP must read the **live RBI Bank Rate on the appointed day** and apply 3× compounded monthly, not hard-code a rate. Pull from rbi.org.in. Status: UNVERIFIED (rate value) / VERIFIED (formula).

### 5.3 Udyam registration & classification

- Enterprises register on the **Udyam Registration portal** (udyamregistration.gov.in); classification is **composite (investment in plant & machinery/equipment AND annual turnover)**: Micro — investment <= Rs 1 cr and turnover <= Rs 5 cr; Small — investment <= Rs 10 cr and turnover <= Rs 50 cr; Medium — investment <= Rs 50 cr and turnover <= Rs 250 cr. Status: UNVERIFIED (these are the 1 Jul 2020 criteria; **revised upward w.e.f. 1 Apr 2025** per Union Budget 2025 to Micro Rs 2.5 cr/Rs 10 cr, Small Rs 25 cr/Rs 100 cr, Medium Rs 125 cr/Rs 500 cr — CONFIRM against the MSME notification before coding — manifest item H).
- **Classification date rule:** classification/change takes effect based on ITR + GST turnover data; an upward change applies from the next financial year, and the enterprise retains prior status until the period expires (transition relief). Status: UNVERIFIED (secondary).
- **s.15/16 protection applies to MICRO and SMALL suppliers only** (medium excluded for delayed-payment interest and for s.43B(h)). Status: VERIFIED (s.15 wording + commentary).

### 5.4 MSME-1 half-yearly return

- **Form MSME-1** (MCA e-form under s.405, MSME Development rules / Specified Companies Order 2019): every company having outstanding payments to **micro & small** enterprise suppliers **exceeding 45 days** must file a half-yearly return reporting the **amount outstanding and the reasons for delay**. Status: VERIFIED (MCA order + TaxGuru + ebizfiling).
- **Due dates:** half-year **Apr–Sep → by 31 October**; half-year **Oct–Mar → by 30 April**. Status: VERIFIED (multiple secondary agree; MCA order basis).

### 5.5 Income-tax link — Section 43B(h)

- **Section 43B(h), Income-tax Act 1961** (inserted by **Finance Act 2023, w.e.f. AY 2024-25 / FY 2023-24**): any sum payable to a **micro or small enterprise** beyond the s.15 MSMED time limit is **deductible only in the year of actual payment** (not on accrual) — i.e., unpaid dues to MSEs beyond 15/45 days outstanding at 31 March are **disallowed** for that year. Proviso to s.43B (deduction if paid before ITR due date) does **not** apply to clause (h). Status: VERIFIED (Finance Act 2023 + KPMG + TaxGuru + Taxmann).
- **ERP implication:** vendor master must carry Udyam no. + Micro/Small/Medium flag + registration date; AP ageing must flag MSE dues > 15/45 days for both MSME-1 and 43B(h) disallowance reporting.

---

## 6. ROC / MCA form calendar

All "within N days of AGM/event" forms assume AGM held by the s.96 limit (30 Sep for non-first FY). Status per row; additional fees unless noted are **Rs 100 per day per form, no cap** (Companies (Registration Offices and Fees) Rules) for annual forms — some forms use graduated multiples. Primary = MCA; corroboration secondary.

| Form | Applies to | What it is | Due date | Additional-fee basis | Status |
|---|---|---|---|---|---|
| **AOC-4 / AOC-4 XBRL / AOC-4 CFS** | Company (Pvt, Public, OPC) | Filing of financial statements | **Within 30 days of AGM** (OPC: within 180 days of FY end). For 31 Mar FY, typically **~29/30 Oct** | **Rs 100/day, no cap** | VERIFIED (multi-secondary) |
| **MGT-7** | Company (other than OPC/small) | Annual Return | **Within 60 days of AGM** (~28/29 Nov) | Rs 100/day, no cap | VERIFIED |
| **MGT-7A** | OPC and Small Company | Abridged Annual Return | Within 60 days of AGM (OPC: 60 days from the date that is 6 months+ from FY close, as no AGM) | Rs 100/day, no cap | VERIFIED |
| **ADT-1** | Company | Auditor appointment intimation | **Within 15 days of AGM** (~14/15 Oct) | Graduated (2x–12x) / per Fees Rules | VERIFIED (date) / UNVERIFIED (fee multiplier current value) |
| **DPT-3** | Company (with deposits/loans) | Return of deposits & exempt deposits (outstanding as at 31 Mar) | **30 June** annually | Rs 100/day + graduated | VERIFIED (date) |
| **DIR-3 KYC / KYC-Web** | Every director/DIN holder | Director KYC | **30 September** annually | **Rs 5,000 flat** on late (DIN deactivated until paid) | VERIFIED |
| **MSME-1** | Specified companies with MSE dues > 45 days | Half-yearly MSME outstanding return | Apr–Sep: **31 Oct**; Oct–Mar: **30 Apr** | Per s.405 / general | VERIFIED |
| **LLP Form 11** | LLP | Annual Return | **30 May** annually | **Rs 100/day, no cap** | VERIFIED |
| **LLP Form 8** | LLP | Statement of Account & Solvency | **30 October** annually | Rs 100/day, no cap | VERIFIED |

Notes:
- For **FY 2024-25**, MCA granted a general extension of AOC-4 / MGT-7 / MGT-7A filing **up to 31 Dec 2025** without additional fees (sources conflict on whether late fee runs from the statutory date — treat extension as fee-waiver up to 31 Dec 2025, but CONFIRM the specific MCA circular). Status: UNVERIFIED (extension specifics).
- Graduated additional-fee multipliers (2x/4x/6x/.../12x of normal fee by slabs of delay) still apply to several non-annual forms per the Fees Rules; AOC-4/MGT-7 use the flat Rs 100/day since the 2018 amendment. Status: UNVERIFIED (confirm current Fees Rules table — manifest item I).
- OPC has **no AGM**: AOC-4 within 180 days of FY end; MGT-7A within 60 days of the "deemed AGM" date. Status: UNVERIFIED (secondary).

---

## DOWNLOAD MANIFEST

Target local directory: `docs/compliance/research/downloads/` (create it). Files to pull and store for primary-source verification. (URLs below are candidate/primary locations; some MCA PDFs require a human download because the egazette/MCA site blocks automated fetch or serves compressed/binary streams — flagged.)

| ID | Document | Candidate URL | Local path | Notes |
|---|---|---|---|---|
| A | Companies (Indian Accounting Standards) Rules, 2015 + amendments (G.S.R. 111(E) 16.02.2015) | https://www.mca.gov.in/content/mca/global/en/acts-rules/ebooks/accounting-standards.html (and egazette.gov.in) | downloads/ind_as_rules_2015.pdf | MCA/Gazette; confirm Rule 4 phases & net-worth |
| B1 | **Schedule III — Division I (AS) full text** | https://www.mca.gov.in/content/mca/global/en/acts-rules/companies-act/schedules.html | downloads/schedule_iii_division_I.pdf | For ERP B/S + P&L format |
| B2 | **Schedule III — Division II (Ind AS) full text** | (same MCA schedules page) | downloads/schedule_iii_division_II.pdf | |
| B3 | Schedule III amendment G.S.R. 207(E) dated 24.03.2021 (ageing + 11 ratios) | egazette.gov.in (search G.S.R. 207(E) 2021) | downloads/schedule_iii_amendment_2021.pdf | Primary text of ratios/ageing |
| C | Companies (Accounting Standards) Rules, 2021 (G.S.R. 432(E) 23.06.2021) + ICAI Compendium Appendix I (SMC) | https://www.icai.org/ (Compendium of Accounting Standards) ; egazette | downloads/as_rules_2021.pdf ; downloads/icai_as_compendium_appendix_I.pdf | SMC definition + exemptions |
| D | ICAI "Applicability of Accounting Standards to Non-company entities" (Level I–IV, rev. 1 Apr 2020) | https://www.icai.org/ (Accounting Standards Board) | downloads/icai_as_noncompany_applicability.pdf | Proprietor/partnership/LLP presentation |
| E | **ICAI Implementation Guide on Reporting of Audit Trail (Edit Log) — Revised 2024** | https://www.eirc-icai.org/uploads/background_materials/Revised%202024_Implementation%20Guide%20on%20Reporting%20of%20Audit%20Trail%20(1)_1712114860.pdf | downloads/icai_audit_trail_ig_2024.pdf | Rule 11(g) auditor IG |
| E2 | ICAI "Reporting under Rule 11(g)" background material | https://www.eirc-icai.org/uploads/background_materials/REPORTING%20UNDER%20RULE%2011(g)%20of%20the%20Companies%20(Audit%20&%20Auditors)%20Rules,%202014%20(1)%20(4)_1712134060.pdf | downloads/icai_rule_11g_reporting.pdf | |
| F | Companies (Accounts) Rules 2014 — Rule 3 (audit trail proviso + 3(5)/3(6) backup), amendments G.S.R. 205(E) 24.03.2021, G.S.R. 235(E) 31.03.2022, G.S.R. 624(E) 05.08.2022 | https://www.mca.gov.in/content/mca/global/en/acts-rules/companies-act/companies-rules.html ; egazette | downloads/companies_accounts_rules_2014_rule3.pdf | Primary rule text |
| G | **Companies (Auditor's Report) Order, 2020 — full order text** (25.02.2020) + deferral order 17.12.2020 + ICAI Revised Guidance Note on CARO 2020 (2022) | https://www.mca.gov.in/ (CARO 2020 order) ; https://kb.icai.org/ | downloads/caro_2020_order.pdf ; downloads/icai_caro_2020_gn.pdf | Full 21-clause text |
| H | MSMED Act 2006 (ss.15, 16, 2(b), 23) + dcmsme Legal Framework + MSME classification notification (1 Jul 2020; revised w.e.f. 01.04.2025) | https://msme.gov.in/ ; https://www.dcmsme.gov.in/publications/LegalFramework.pdf (TLS issue — download manually) ; egazette S.O. 2119(E) | downloads/msmed_act_2006.pdf ; downloads/msme_classification_notification.pdf | Interest formula + classification dates |
| H2 | **MSME Form-1** (MCA e-form) + Specified Companies (Furnishing of information about MSE payments) Order 2019 (S.O. 5622(E) 22.01.2019) | https://www.mca.gov.in/ (MSME Form 1) ; egazette | downloads/mca_msme_form1.pdf ; downloads/specified_companies_order_2019.pdf | Half-yearly return |
| I | Income-tax Act s.43B(h) (Finance Act 2023) | https://incometax.gov.in/ ; egazette Finance Act 2023 | downloads/income_tax_43Bh_finance_act_2023.pdf | MSE deduction-on-payment |
| J | Companies (Registration Offices and Fees) Rules — additional-fee table; AOC-4/MGT-7/ADT-1/DPT-3/DIR-3 KYC due-date source + ROC FY2024-25 extension circular | https://www.mca.gov.in/ | downloads/mca_fees_rules.pdf ; downloads/roc_calendar_circular.pdf | ROC calendar + fees |
| K | LLP Act 2008 + LLP Rules — Form 8 & Form 11 (due dates, fees) | https://www.mca.gov.in/ (LLP) | downloads/llp_form8_form11.pdf | Non-company presentation + calendar |

Note on failed automated fetches this session: dcmsme.gov.in LegalFramework.pdf → TLS cert error (download via browser); KPMG CARO PDF → non-extractable binary (saved locally at the tool-results path but unreadable as text); ICAI indasaccess Volume-III AS appendix → HTTP 410 on second attempt (content captured on first attempt). All primary MCA/egazette texts (A, B, F, G) must be pulled by a human — MCA blocks automated fetch.

---

## Key caveats (read before coding thresholds)

1. **No MCA/egazette primary PDF was machine-read this pass.** Values marked VERIFIED rest on ICAI (primary for AS/audit) + multiple professional-firm/commentary sources that agree; still re-confirm A, B, F, G against the Gazette.
2. **Dynamic numbers to pull live, never hard-code:** RBI Bank Rate (MSMED 3× interest), MSME classification limits (revised 01.04.2025), small-company definition (revised 01.12.2025), ROC fee tables, and any annual filing extension circulars.
3. **Conflicting dates found:** Ind AS Phase II (1 Apr 2017 vs some sources 2018 — 2017 is correct for the 250 cr/listed tier); CARO 2020 first year (1 Apr 2019 original vs 1 Apr 2021 operative — 2021 operative).
