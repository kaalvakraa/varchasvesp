# Income-tax & TDS/TCS Research Extract (India) — for ERP Compliance

**Scope:** Direct-tax / TDS / TCS rules relevant to an Indian trading business (garment trader).
**Prepared:** 2026-11-25 / 2026-11-26 (IST). **As-on law date:** FY 2026-27 (Tax Year 2026-27), Income-tax Act, 2025 now in force.
**Discipline:** Every rate/threshold/date carries value + PRIMARY source + an INDEPENDENT SECOND source + STATUS.
Official = incometax.gov.in / incometaxindia.gov.in (CBDT), TRACES, TIN-Protean (NSDL).

> **Verification constraint (read first):** Direct `WebFetch` of `incometaxindia.gov.in` and `tinpan.proteantech.in` returned **HTTP 403 / redirect blocks** during this session, so official pages could not be rendered in full. Where the status below says VERIFIED on an official source, the official text was obtained as a **quoted excerpt returned by the web-search index of that official page** (e.g., the literal `[Omitted by the Finance Act, 2025, w.e.f. 1-4-2025.]` note on the departmental section page), cross-checked against an independent secondary source. Items that rest on secondary sources only are marked **UNVERIFIED** and must be confirmed against the Act text / CBDT notification before being hard-coded into the ERP.

---

## 1. Statutory baseline — Income-tax Act, 2025

| Item | Value | Primary source | Second source | Status |
|---|---|---|---|---|
| Income-tax Act, 2025 — commencement | In force **1 April 2026** ("Save as otherwise provided, it shall come into force on the 1st April, 2026") | CBDT press release "Income-tax Act 2025 comes into force from 01 April 2026" (incometaxindia.gov.in) | IBFD "India Enacts Income-Tax Act 2025"; BusinessToday 01-04-2026 | **VERIFIED** |
| Applies from | **Tax Year 2026-27** (new "tax year" = 12-month period from 1 April); 1961 Act still governs **TY/FY 2025-26 and earlier** | CBDT salient-features doc (incometaxindia.gov.in) | DrishtiIAS; BusinessToday | **VERIFIED** |
| President's assent | 21 August 2025 (Income-Tax (No. 2) Bill, 2025) | incometaxindia.gov.in / CBDT | BusinessToday 22-08-2025 | **VERIFIED** |
| Tax **rates** | **Unchanged** / revenue-neutral; no change to slab or TDS/TCS rates vs 1961 Act | CBDT statement (via official reporting) | BusinessToday "No rate change"; Bloomberg Tax | **VERIFIED** (confirmed as instructed) |

### 1a. OLD (1961) → NEW (2025) section map — key business / TDS sections

| Topic | OLD (1961) | NEW (2025) | Source | Status |
|---|---|---|---|---|
| TDS on salary | 192 | **392** | Taxmann; Zoho Books guide | VERIFIED (2 indep.) |
| TDS — all non-salary payments (master section w/ tables) | 194, 194A, **194C, 194H, 194I, 194J, 194Q**, 194T, etc. | **393** (consolidated; each old section = a row/Sl. No. in the Section 393 tables; e.g. 194C → **393(1) Table Sl. No. 6(i)**) | incometaxindia.gov.in "section-393" page (quoted); India-Briefing; Cleartax; Taxmann | **VERIFIED** |
| TCS (incl. 206C(1)) | 206C | **394** | Taxmann comparison; India-Briefing | VERIFIED (2 indep.) |
| No-PAN higher TDS | 206AA | folded into **Section 393** framework (no-PAN rule retained) | Taxmann; Cleartax | UNVERIFIED (exact sub-section not confirmed on official text) |
| Presumptive business/profession | 44AD, 44AE, 44ADA | **Section 58** (schemes for certain residents) | Taxmann "key changes"; TMI | UNVERIFIED (single-family secondary; confirm on Act text) |
| Tax audit | 44AB | **Section 63** (reported) | TaxScan "Section 63 new Act vs 44AB"; Treelife; TaxGuru | **UNVERIFIED** (no official source located; 2 secondary agree) |
| Cash loans/deposits taken | 269SS | **Section 185** | TaxClue mapping; AUBSP comparison | UNVERIFIED |
| Cash receipt ≥ limit (one day/one event/one person) | 269ST | **Section 186** | TaxClue; AUBSP | UNVERIFIED |
| Repayment of loans/deposits in cash | 269T | **Section 188** (defs in **189**) | TaxClue; TaxHeal | UNVERIFIED |
| Prescribed e-payment modes | 269SU | **Section 187** | TaxClue | UNVERIFIED |
| Cash expenditure disallowance | 40A(3)/(3A) | mapped into new Act (number not confirmed) | TaxClue | UNVERIFIED |
| 43B / 43B(h) MSME | 43B / 43B(h) | mapped into new Act (number not confirmed) | — | **UNVERIFIED** (no source located this session) |

> **Transition rule (ERP-critical):** For a payment/credit **on or before 31-03-2026** → use **1961 section codes** (194C, 194J…). For payment/credit **on or after 01-04-2026** → use **Section 393 table item** (TDS) / **Section 394** (TCS). Trigger = earlier of payment or credit. Using old codes on post-01-04-2026 returns is reported to trigger **e-filing portal validation errors**. (Cleartax; BusinessToday explainer 16-04-2026.) Status: **VERIFIED** (2 indep. secondary; official portal behaviour not independently tested).

---

## 2. TDS / TCS chart for a trader (rates & thresholds)

Rates below are FY 2025-26 figures that the government states are **carried forward unchanged** into the Income-tax Act, 2025 (TY 2026-27). Resident-payee rates assume valid PAN furnished (else §206AA, see §3).

| Section (1961) | New-Act locus | Nature | Rate | Single-txn threshold | Annual threshold | Effective-date notes | Status |
|---|---|---|---|---|---|---|---|
| **194C** | 393 Tbl Sl.6(i) | Payment to contractor/sub-contractor | **1%** (indiv/HUF payee), **2%** (others) | **₹30,000** | **₹1,00,000** aggregate | Unchanged | **VERIFIED** (caclubindia + multiple charts agree) |
| **194H** | 393 | Commission / brokerage | **2%** | **₹20,000** | — | Rate cut 5%→**2% w.e.f. 01-10-2024** (Finance (No.2) Act 2024); threshold 15k→**20k w.e.f. 01-04-2025** | **VERIFIED** (caclubindia + current charts; older 5%/₹15k flagged) |
| **194-I(a)** | 393 | Rent — plant & machinery | **2%** | see annual | **₹50,000/month (= ₹6,00,000/yr)** | Threshold raised from ₹2,40,000/yr to **₹50,000/month w.e.f. 01-04-2025** | VERIFIED-with-caveat (caclubindia + BankBazaar/Godigit) |
| **194-I(b)** | 393 | Rent — land / building / furniture-fittings | **10%** | see annual | **₹50,000/month (= ₹6,00,000/yr)** | same as above | VERIFIED-with-caveat |
| **194J** | 393 | Fees for **technical** services / call-centre / royalty (certain) | **2%** | **₹30,000 vs ₹50,000 — CONFLICT** | per nature of payment, per year | Rate unchanged | **UNVERIFIED** (rate 2% ok; threshold disputed: long-standing ₹30,000 vs some FY25-26 charts showing ₹50,000) |
| **194J** | 393 | Fees for **professional** services / technical fees (other), director fees, non-compete | **10%** | **₹30,000 vs ₹50,000 — CONFLICT** | per nature, per year | Rate unchanged | **UNVERIFIED** (threshold disputed) |
| **194Q** | 393 | Purchase of goods by buyer whose **turnover > ₹10 cr** (prev. FY) | **0.1%** (**5%** if no PAN) | — | on value **> ₹50,00,000** per seller per FY | Unchanged; now the operative provision for goods (see §3) | **VERIFIED** (multiple + official purchase-of-goods guidance quoted) |
| **194T** | 393 | **(NEW)** Firm/LLP payment to partner — salary, remuneration, commission, bonus, **interest** (NOT profit share, exempt u/s 10(2A)) | **10%** | — | **> ₹20,000** aggregate per partner per FY (whole amount taxed once crossed) | **Introduced by Finance (No.2) Act 2024; effective 01-04-2025** (FY 2025-26) | **VERIFIED** (official section-194T page quoted + Taxmann + Cleartax) |
| **195** | 393 | Payment to non-resident | **No single statutory rate** — rate per the relevant income head / **DTAA**, plus applicable surcharge & cess | nil (applies on any sum chargeable) | — | Unchanged | **VERIFIED** (nature confirmed; caclubindia) |
| **206C(1H)** | — | TCS on **sale of goods** | **OMITTED — not applicable w.e.f. 01-04-2025** | — | (was 0.1% over ₹50L/seller) | **Omitted by Finance Act 2025** | **VERIFIED** (see §3) |

> **194T higher-rate-without-PAN:** One source reports 20% if no PAN (via §206AA). Not independently confirmed → treat as **UNVERIFIED** until checked, though §206AA logic supports it.

---

## 3. §206AA / §206AB / §206CCA / §206C(1H) status

| Provision | Current status | Effective date | Primary source | Second source | Status |
|---|---|---|---|---|---|
| **206AA** — higher TDS where **no PAN** (deduct at higher of 20% / twice the rate / rate in force) | **STILL IN FORCE** (not omitted) | continues | incometaxindia.gov.in §206AA material (quoted) | caclubindia / india-briefing TDS charts | **VERIFIED** |
| **206AB** — higher TDS for **non-filers** of ITR | **OMITTED / WITHDRAWN** | **w.e.f. 01-04-2025** | incometaxindia.gov.in "section-206ab" page: literal note **"[Omitted by the Finance Act, 2025, w.e.f. 1-4-2025.]"** | TaxGuru "Budget 2025 removal higher TDS/TCS non-filers"; TaxScan 486254 | **VERIFIED** |
| **206CCA** — higher TCS for **non-filers** | **OMITTED / WITHDRAWN** | **w.e.f. 01-04-2025** | incometaxindia.gov.in Finance Acts 2025 page: **"Section 73 — Omission of section 206CCA"**; Finance Bill note "These amendments will take effect from the 1st day of April, 2025" | TaxScan 486254; caclubindia non-filers guide | **VERIFIED** |
| **206C(1H)** — TCS on **sale of goods** (>₹50L/seller) | **OMITTED — not applicable** | **w.e.f. 01-04-2025** | incometaxindia.gov.in "TDS on purchase of goods" guidance: **"provisions of section 206C(1H) are not applicable w.e.f. 01-04-2025. Thus, provisions of section 194Q apply…"** | TaxGuru "TCS on sale of goods removed April 1 2025 FAQs"; caclubindia news 24483 | **VERIFIED** |

**194Q ↔ 206C(1H) interplay (post 01-04-2025):** With 206C(1H) gone, the earlier overlap carve-out inside §194Q(5)(b) — the words *"other than a transaction to which sub-section (1H) of section 206C applies"* — was **also omitted** by Finance Act 2025. Net effect for a trader from FY 2025-26: **seller no longer collects TCS on goods; the buyer's §194Q TDS (0.1% over ₹50L, if buyer turnover > ₹10 cr) is the only goods-level deduction.** (Primary: official purchase-of-goods guidance quoted; Second: TaxGuru FAQs.) **Status: VERIFIED.**

---

## 4. Cash-dealing provisions (40A(3), 269SS/ST/T, 43B/43B(h))

| Provision | Value | Primary source | Second source | Status |
|---|---|---|---|---|
| **40A(3)/(3A)** cash expenditure disallowance | Disallowed if cash payment **> ₹10,000 to one person in one day** (₹35,000 for transporters). Exceptions in **Rule 6DD** | Cleartax §40A(3) guide (cites Finance Act 2017 cut 20k→10k) | Bajaj Finserv; Motilal Oswal | **VERIFIED** (rate/threshold) |
| **269SS** — mode of **taking** loan/deposit/specified sum | No cash **≥ ₹20,000** (must be a/c payee cheque/draft/ECS) | Standard 1961 provision (incometaxindia.gov.in "limit on cash transactions") | caclubindia / TaxClue | **UNVERIFIED** (value from standing law; official text not rendered this session) |
| **269ST** — **receiving** cash | No person shall receive **≥ ₹2,00,000** in cash (per day / per transaction / per event from one person) | incometaxindia.gov.in cash-transaction limit page | businesstoday 08-08-2025 | **UNVERIFIED** (₹2L widely stated but not quoted off official text this session) |
| **269T** — **repayment** of loan/deposit | No cash repayment **≥ ₹20,000** | standing 1961 provision | TaxClue | **UNVERIFIED** |
| **43B** general | Certain expenses (tax, duty, PF/ESI, interest to banks/NBFC, leave encashment…) deductible only on **actual payment** (by return due date) | standing 1961 provision | — | **UNVERIFIED** (no source rendered this session) |
| **43B(h)** — MSME | Sum payable to a **micro/small enterprise** beyond the **MSMED Act §15 time limit (15 days no agreement / 45 days with agreement)** is deductible only in the year **actually paid** (no due-date relief). Inserted by Finance Act 2023, **w.e.f. AY 2024-25** | Finance Act 2023 (standing) | — | **UNVERIFIED** (no independent source captured this session — MUST re-verify) |

> **Action:** §269SS/ST/T values, §43B and §43B(h), and their **new-Act section numbers** need a dedicated confirmation pass (official Act text + one practitioner source) before coding.

---

## 5. Tax-audit thresholds (44AB / 44AD / 44ADA) & Form 3CD

| Item | Value | Primary/Official-ish source | Second source | Status |
|---|---|---|---|---|
| **44AB(a)** business turnover limit | **₹1 crore** general | caclubindia tax-audit limit article | incorpx; Treelife | **VERIFIED** |
| **44AB** enhanced limit | **₹10 crore** if **cash receipts AND cash payments each ≤ 5%** of aggregate (i.e. ≥95% digital) | caclubindia | incorpx | **VERIFIED** |
| **44ADA** professional limit | **₹50 lakh**; **₹75 lakh** if cash receipts ≤ 5% | TaxGuru ready-reckoner | Treelife | **VERIFIED** |
| **44AD** presumptive business turnover cap | **₹2 crore**; **₹3 crore** if cash receipts ≤ 5% (6%/8% deemed profit) | *(model knowledge — NOT confirmed in searches)* | — | **UNVERIFIED** (figures not returned by any source this session; confirm) |
| **44AD(4)/44AB(e)** low-profit trigger | Declaring profit **below** 6%/8% (after once opting in) → books + audit if income > basic exemption | TaxGuru 1073150 | incorpx | VERIFIED (concept) |
| Tax-audit report due date (FY 2025-26) | **30 Sep 2026** (report); ITR for audit cases **31 Oct 2026** | Treelife | Cleartax | VERIFIED (concept; confirm each year's CBDT extensions) |

**Form 3CD — Clause 35 (quantitative details):** Clause 35 requires **quantitative details of principal items of goods traded** (for a **trading concern**: opening stock, purchases, sales, closing stock, shortage/excess) and, for manufacturers, raw material/finished goods yield. **Directly relevant to a garment trader** — ERP must be able to emit opening/purchases/sales/closing quantities per principal SKU/item class. (Source: Taxmann Tax Audit ToC "Clause 35 … Quantitative Details"; TaxGuru Form 3CD reproduction based on 01-10-2020 revision.) **Status: VERIFIED (clause purpose); the current 2025/2026 3CD schema/JSON must be pulled from the e-filing portal — NOT captured this session → UNVERIFIED for latest schema version.**

---

## 6. TDS return utilities, forms & statements

> **Major change under the new Act:** From **Tax Year 2026-27** the quarterly statements were **renumbered** and a **new FVU/RPU 1.x series** replaced the legacy 9.x/5.x series.

| Item | Value (as found) | Source | Status |
|---|---|---|---|
| RPU (Return Preparation Utility) — **current for TY 2026-27** | **RPU 1.2** | tdsman; abcaus "Key Features RPU/FVU 1.2" (19-08-2026) | VERIFIED-as-of-Aug-2026 (confirm live) |
| FVU (File Validation Utility) — **current for TY 2026-27** | **FVU 1.2** (released **19-08-2026**); FVU 1.0 (01-07-2026) was first for TY 2026-27; FVU 1.1 (08-07-2026) = no functional change | blog.tdsman.com; Protean key-features PDF | VERIFIED-as-of-Aug-2026 (confirm live) |
| FVU / RPU — **legacy (FY 2025-26 & correction stmts, FY 2007-08 onward)** | **RPU 5.8** (w.e.f. 23-01-2026); **FVU 9.3**/later **9.4** (01-04-2026); FVU 2.189/2.190 for FY 2007-08→2009-10 | cleartax; abcaus; tdsman | VERIFIED-with-caveat |
| **Form renaming (new Act)** | **Form 24Q → Form No. 138**; **Form 27Q → Form No. 144**; (26Q, 27EQ also renumbered — **exact new numbers not captured**) | Protean/abcaus RPU-FVU 1.2 key-features | **PARTIAL — 24Q/27Q VERIFIED; 26Q & 27EQ new numbers UNVERIFIED** |
| 24Q/26Q/27Q/27EQ (legacy meaning) | 24Q=salary TDS; 26Q=non-salary resident TDS; 27Q=non-resident TDS; 27EQ=TCS | standing convention | VERIFIED (concept) |
| Form 16 / 16A | 16 = annual salary TDS cert; 16A = quarterly non-salary TDS cert (from TRACES) | standing | VERIFIED (concept); new-Act form numbers UNVERIFIED |
| Challan **281** | TDS/TCS deposit challan (now via e-Pay Tax / TIN 2.0) | standing | VERIFIED (concept) |
| **26AS / AIS** | 26AS = tax-credit statement; AIS = Annual Information Statement (both on e-filing portal) | standing | VERIFIED (concept) |

---

## 7. DOWNLOAD MANIFEST

> **Research-only note:** Files were **NOT downloaded** in this session (direct fetch to the official hosts returned 403/redirects, and downloading binaries requires explicit user permission). Below are the official source URLs and the intended local paths. A human/authorised run should fetch each from the **official site** and place it at the stated path.

Local base: `E:\AnvishaMain\docs\compliance\research\downloads\`

| # | Artifact | Official URL (verify host before download) | Intended local path |
|---|---|---|---|
| 1 | e-TDS/TCS **RPU** (current, TY 2026-27) | `https://www.protean-tinpan.com/downloads/e-tds/e-tds-rpu.html` → `https://tinpan.proteantech.in/downloads/e-tds/download/` | `downloads/tds-utilities/RPU_latest.zip` |
| 2 | e-TDS/TCS **FVU** (current + legacy 2.x) | same Protean e-TDS downloads page | `downloads/tds-utilities/FVU_latest.zip` |
| 3 | RPU/FVU **Key Features** PDF (v1.1 / v1.2) | `https://tinpan.proteantech.in/downloads/e-tds/download/Key Features of RPU and FVU version 1.1.pdf` ; `.../Key_Features-RPU-version_5.7.pdf` | `downloads/tds-utilities/key-features/` |
| 4 | **Income-tax Act, 2025** full text | `https://www.incometaxindia.gov.in/en/income-tax-act-2025` | `downloads/act/income-tax-act-2025.pdf` |
| 5 | **Salient features** of new Act (CBDT) | `https://www.incometaxindia.gov.in/documents/d/guest/english-salient-features-of-new-income-tax-act-pdf` | `downloads/act/salient-features-2025.pdf` |
| 6 | **Finance Bill / Act 2026** | `https://incometaxindia.gov.in/Budgets%20and%20Bills/2026/Finance_Bill-2026.pdf` | `downloads/act/finance-bill-2026.pdf` |
| 7 | **Form 3CD** schema / JSON + Tax-Audit utility | e-filing portal → Downloads → Income-Tax Forms → Form 3CA-CD/3CB-CD offline utility & schema: `https://www.incometax.gov.in/iec/foportal/downloads/income-tax-returns` (forms/utilities section) | `downloads/forms/form3cd-schema/` |
| 8 | **TDS file format / data-structure** (24Q/26Q/27Q/27EQ → 138/.../144) | Protean TIN → e-TDS/e-TCS → File Formats / Data Structure: `https://tinpan.proteantech.in/download/e-tds/eTDS-Data-Structure.html` | `downloads/tds-file-formats/` |
| 9 | Challan 281 / e-Pay Tax reference | `https://www.incometax.gov.in/iec/foportal/` (e-Pay Tax) | `downloads/challan/` |

---

## RETURN SUMMARY

**(a) 206AB / 206CCA:** Both **OMITTED (withdrawn) w.e.f. 01-04-2025** by **Finance Act 2025**. (i) 206AB — official departmental section page carries `[Omitted by the Finance Act, 2025, w.e.f. 1-4-2025.]`; (ii) 206CCA — official Finance-Acts-2025 page "Section 73 — Omission of section 206CCA". Second source: TaxScan 486254 / TaxGuru. **STATUS: VERIFIED.** (Note: 206AA no-PAN higher TDS remains in force.)

**(b) 194T:** **EXISTS.** New section, firm/LLP → partner (salary, remuneration, commission, bonus, interest; profit-share excluded). **Rate 10%, threshold aggregate > ₹20,000/partner/FY, effective 01-04-2025** (introduced by Finance (No.2) Act 2024). Official §194T page + Taxmann + Cleartax. **STATUS: VERIFIED.**

**(c) Trader TDS chart:** 194C 1%/2% (₹30k / ₹1L) VERIFIED · 194H 2% (₹20k; rate 01-10-2024, threshold 01-04-2025) VERIFIED · 194-I(a) 2% & 194-I(b) 10% (₹50k/month) VERIFIED-caveat · 194J 2%/10% (**threshold ₹30k vs ₹50k UNVERIFIED**) · 194Q 0.1% over ₹50L, buyer turnover >₹10cr VERIFIED · 194T 10% over ₹20k VERIFIED · 195 per DTAA/head VERIFIED · 206C(1H) OMITTED w.e.f. 01-04-2025 VERIFIED.

**(d) Tax-audit thresholds:** 44AB ₹1cr (₹10cr if cash in & out each ≤5%) VERIFIED · 44ADA ₹50L / ₹75L VERIFIED · **44AD ₹2cr / ₹3cr UNVERIFIED** (not returned by sources — confirm). Form 3CD **Clause 35 = quantitative details** (opening/purchases/sales/closing) — key for a garment trader.

**(e) UNVERIFIED list (must confirm before coding):** 44AB→§63 and 44AD/44ADA→§58 new-Act numbers; 269SS/ST/T values and new §185/186/188 mapping; §40A(3)/§43B/§43B(h) new-Act numbers; §43B(h) 15/45-day rule (no independent source captured); 194J threshold (₹30k vs ₹50k); 44AD ₹2cr/₹3cr caps; 194T 20%-no-PAN; latest Form 3CD schema version; new form numbers for 26Q & 27EQ; live current FVU/RPU version (last captured = 1.2, Aug 2026).

**(f) Download manifest:** 9 artifacts listed in §7 (RPU, FVU, key-features, Act 2025 text, salient features, Finance Bill 2026, Form 3CD schema, TDS file formats, challan ref) with official URLs + local paths under `downloads/`. **Files not downloaded (research-only; official hosts 403'd direct fetch).**

---
### Sources (URLs consulted)
- incometaxindia.gov.in — press release Act-2025 in force; §206AB page (omission note); §206CCA / Finance Acts 2025; §194T; §393; TDS-on-purchase-of-goods guidance; salient features; income-tax-act-2025.
- IBFD; BusinessToday; Bloomberg Tax; DrishtiIAS (Act 2025 commencement & rates).
- Taxmann (§194T; §393; Act 2025 vs 1961 mapping); Cleartax (§393; section-number mapping; §40A(3); RPU download); India-Briefing (§393; TDS rates); Zoho Books academy (TDS/TCS new Act).
- caclubindia (TDS chart FY25-26; tax-audit limits; 206C(1H) news); incorpx; Treelife; TaxGuru (tax-audit ready reckoner; TCS removal FAQs); TaxScan 486254 / Section-63.
- TaxClue / AUBSP / TaxHeal (269SS/ST/T → 185/186/188 mapping).
- blog.tdsman.com; abcaus; studycafe; Protean tinpan key-features PDFs (FVU/RPU 1.0/1.1/1.2, 5.8, 9.3/9.4; form renaming).
- Taxmann Tax Audit ToC; TaxGuru Form 3CD (Clause 35).
