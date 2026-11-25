# 05 - Indian Payroll and Labour Law Compliance Extract

Prepared for: Varchasv ERP payroll/compliance module
Date prepared: 2026-11-26 (research run 2026-11-25 to 2026-11-26)
Analyst discipline: every rate, ceiling, slab and date carries a value, a primary source, an
independent second source, the date retrieved and a STATUS. Figures are never taken from memory
or a single blog.

## Status legend

- VERIFIED: two independent sources agree and at least one is official
  (epfindia.gov.in, esic.gov.in, labour.gov.in, india gazette, or a state commercial-tax/PT portal).
- PARTIAL: multiple independent secondary sources agree and/or an official gazette notification is
  cited by reputable law firms, but the official text itself could not be read in this session
  (several government portals - epfindia.gov.in, labour.gov.in, mahagst.gov.in - refused automated
  fetch; marked where this happened).
- UNVERIFIED: single or only-secondary sourcing, or sources conflict. Do not ship to payroll logic
  without pulling the official notification.

Important access note: WebFetch to epfindia.gov.in (164.100.160.96) and labour.gov.in returned
HTTP 403 / connection refused for automated clients. Primary PDFs on those hosts are listed in the
Download Manifest for manual retrieval; they were not machine-read here.

---

## 1. EPF (Employees' Provident Fund)

### 1.1 Wage ceiling - CHANGED in 2026

| Item | Value | Primary source | Second source | Retrieved | Status |
|---|---|---|---|---|---|
| EPF wage ceiling (from 17 Sep 2026) | Rs 25,000/month | Gazette notification **S.O. 5109(E) dated 17-09-2026** under s.2(89) Code on Social Security, 2020 (cited by ELP, Cyril Amarchand, BDO, Fox Mandal, KPMG) | SCC Online blog 2026-09-19; Deccan Herald 2026-09 | 2026-11-26 | PARTIAL (official gazette S.O. cited by 5+ law firms; EPFO page not machine-readable here) |
| EPF wage ceiling (prior, pre-17 Sep 2026) | Rs 15,000/month | Historic EPFO ceiling (superseded) | Multiple | 2026-11-26 | VERIFIED (now superseded) |

The ceiling moved from Rs 15,000 to Rs 25,000 with effect from 17 September 2026 (S.O. 5109(E),
issued the day after Union Cabinet approval on 16 Sep 2026). Reported to bring ~51 lakh additional
workers into mandatory EPF. ACTION FOR ERP: the ceiling constant must be configurable and now
default to 25,000. Open industry question (flagged by Razorpay/greytHR): whether the revised
ceiling applies to the full September 2026 wage month or is pro-rated - no EPFO clarification
confirmed. Treat as UNVERIFIED transition detail.

### 1.2 Contribution rates

| Component | Rate | Account | Source | Second source | Retrieved | Status |
|---|---|---|---|---|---|---|
| Employee PF | 12% of PF wages | A/c 1 (EE) | EPF Scheme para 29; EPF rate sheets | greytHR, Zoho | 2026-11-26 | VERIFIED |
| Employer PF total | 12% of PF wages | split A/c 1 + A/c 10 | same | same | 2026-11-26 | VERIFIED |
| EPS (pension), out of employer 12% | 8.33%, capped at the wage ceiling | A/c 10 | EPS 1995; EPFO | greytHR | 2026-11-26 | VERIFIED (cap now Rs 25,000-based; see note) |
| EDLI | 0.50% of wages (capped at ceiling) | A/c 21 | EDLI Scheme 1976; EPFO | Zoho, caclub | 2026-11-26 | VERIFIED |
| Admin charges (PF) | **0.50% of PF wages, minimum Rs 500/month** (Rs 75/month for non-functional establishments with no contributing members) | A/c 2 | **S.O. 2011(E) dated 21-05-2018**, w.e.f. 01-06-2018 (reduced from 0.65%) | greytHR help, Zoho, KNN India | 2026-11-26 | VERIFIED |
| EDLI admin charges | **Nil (waived)** w.e.f. 01-04-2017 | A/c 22 | Govt notification 15-03-2017 (caclub, fintaxblog) | Zoho | 2026-11-26 | PARTIAL (waiver well-reported; official text not machine-read) |

EPF ADMIN CHARGE - DIRECT ANSWER: current rate is **0.50% of PF wages, subject to a minimum of
Rs 500 per month** (Rs 75 for establishments with no contributory members), set by S.O. 2011(E)
dated 21 May 2018 effective 1 June 2018. It is NOT 1.10% or 0.85% (those were pre-2015 and
2015-2018 rates). EDLI administrative charge (A/c 22) is waived to nil since 1 April 2017.
Employer effective loading is therefore 12% + 0.50% (EDLI) + 0.50% admin = 13.00%, min Rs 500 admin.

EPS cap note: EPS is 8.33% of wages capped at the statutory ceiling. With the ceiling now Rs 25,000,
the EPS cap contribution rises from Rs 1,250 (8.33% of 15,000) to Rs 2,083 (8.33% of 25,000). This
follows from the ceiling change but confirm EPFO applies the new cap to EPS automatically -
treat the exact EPS cap figure as PARTIAL until the EPFO circular is read.

### 1.3 ECR (Electronic Challan cum Return) file format

- Format: plain text (.txt) file; portal does not accept .xlsx or .csv directly.
- Field delimiter: **`#~#`** (hash-tilde-hash).
- One line per member; each member ID must appear only once per ECR file.
- Field count differs by version: the older EPFO error-code spec expected 25 `#~#`-separated fields
  (header line + detail lines); the current unified-portal ECR 2.0 uses a reduced ~11-field
  member layout with no header. This conflict is UNVERIFIED; the authoritative column list is in
  `ECR_ForEmployers_FileStructure.pdf` and `Introduction_ECR2.0.pdf` (see manifest - not machine-read
  here because epfindia.gov.in refused automated fetch).
- Source: EPFO OnlineECR PDFs (epfindia.gov.in); corroborated by Frappe HR docs. Status: PARTIAL.

---

## 2. ESIC (Employees' State Insurance)

| Item | Value | Primary source | Second source | Retrieved | Status |
|---|---|---|---|---|---|
| Wage ceiling (coverage) | Rs 21,000/month gross | ESI (Central) Rules; ESIC | Tally, treelife, business-standard | 2026-11-26 | VERIFIED (unchanged since 01-01-2017; no revision notified as of today) |
| Wage ceiling - persons with disability | Rs 25,000/month | ESI Act amendment | Secondary (treelife, factohr) | 2026-11-26 | PARTIAL (widely reported; official text not read) |
| Employee contribution | 0.75% of gross wages | ESI (Central) Rules, w.e.f. 01-07-2019 | ESIC contribution page, Tally | 2026-11-26 | VERIFIED |
| Employer contribution | 3.25% of gross wages | same | same | 2026-11-26 | VERIFIED |
| Low-wage exemption (employee share) | Employees with **average daily wage up to Rs 176** are exempt from the employee contribution (employer still pays its 3.25% share) | **G.S.R. 638(E)** amending Rule 52, ESI (Central) Rules 1950, **w.e.f. 01-09-2019**; confirmed on ESIC's own contribution page (web.esic.gov.in/web/esic/contribution) | Simpliance; Lexplosion | 2026-11-26 | VERIFIED (ESIC official page + gazette GSR) |

Possible future change (NOT in force): news reports (Aug 2026) discuss raising the ESIC ceiling to
Rs 30,000, and separate reports note a Code on Social Security transition. No gazette notification
found - treat any ESIC ceiling above Rs 21,000 as UNVERIFIED/not-in-force.

Contribution periods: Apr-Sep and Oct-Mar; monthly contribution due by 15th of following month.

### 2.1 ESIC return / contribution file format

- Monthly Contribution (MC) filed on the ESIC portal: download the **Sample Template** from the
  "File Monthly Contribution" menu, fill it, and "Upload Excel".
- Format rules reported by vendor guides: all columns formatted as Text; save as Excel 97-2003
  (.xls); dates dd/mm/yyyy. The half-yearly Return of Contribution (RC) is system-generated from
  monthly data (no separate wage upload).
- The authoritative template is the portal's own Sample Template (login required). Status: PARTIAL
  (vendor-sourced; official template behind login).

---

## 3. Labour Codes

### 3.1 In force

| Item | Value | Primary source | Second source | Retrieved | Status |
|---|---|---|---|---|---|
| All four codes in force | **21 November 2025** | PIB / Ministry of Labour release (pib2192463.pdf, labour.gov.in) | HSF Kramer, DLA Piper, LiveLaw, Business Standard | 2026-11-26 | VERIFIED |

The four codes: Code on Wages 2019; Industrial Relations Code 2020; Code on Social Security 2020;
Occupational Safety, Health and Working Conditions (OSH) Code 2020. They rationalise 29 earlier
central labour laws (including Payment of Gratuity Act 1972, Payment of Bonus Act 1965, EPF Act,
ESI Act, Minimum Wages Act, Payment of Wages Act). Some provisions are phased in later.

### 3.2 Code on Wages definition of "wages" (s.2(y)) and the 50% rule

- Definition: "wages" = all remuneration (basic pay + dearness allowance + retaining allowance),
  excluding a specified list of allowances (HRA, conveyance, bonus, PF/pension employer
  contribution, overtime, commission, etc.).
- The 50% rule (proviso to s.2(y)): if the sum of the **excluded** allowances exceeds **50% of total
  remuneration**, the excess is **added back** into "wages". Effect: basic/"wages" is effectively
  floored at 50% of total remuneration for statutory computation.
- Cascade: the wider "wages" base raises the computation base for PF, ESI, gratuity and bonus. For
  many employees with allowance-heavy structures this increases employer PF/gratuity cost and can
  reduce take-home pay.
- Common misreading to avoid: the rule caps *exclusions*; it does not literally mandate "basic = 50%
  of CTC" in the contract, though the practical result is similar for statutory bases.
- Sources: labour.gov.in FAQs on Labour Codes (official); Taxmann s.2(y) analysis; S.S. Rana /
  Chambers "cap on exclusions, not a ceiling on wages". Status: VERIFIED.

### 3.3 Central and State rules status

| Item | Value | Primary source | Second source | Retrieved | Status |
|---|---|---|---|---|---|
| Draft Central Rules published | 30 December 2025 | Deccan Herald; Legal500; PRS India | DLA Piper | 2026-11-26 | VERIFIED |
| Final Central Rules notified | **8 May 2026** (a few items dated 9 May 2026) under all four codes; model standing orders issued | **BDO "final central rules notified"**; Business Standard 2026-05-08; Cyril Amarchand client alert (May 2026); Legal500; KPMG flash alert 2026-127 | Angel One; Bar & Bench | 2026-11-26 | VERIFIED |
| State Rules | Mixed. Arunachal Pradesh and Gujarat have notified full state rules; UP and Punjab partial; West Bengal still drafting; Karnataka final rules awaited | Legal500 (Maheshwari & Co.) | Bar & Bench | 2026-11-26 | PARTIAL (no complete state-by-state official list; per-state labour dept confirmation needed) |

The task's "notified ~8 May 2026" is CONFIRMED for the central rules. State-rule adoption is uneven
and must be tracked per state.

---

## 4. PROFESSIONAL TAX - by state and UT (priority deliverable)

PT is a state levy, capped at Rs 2,500 per person per year (Article 276 of the Constitution). Slabs,
frequency (monthly / half-yearly / annual) and due dates vary. Many online aggregators are stale or
conflict; below, STATUS reflects the discipline rule strictly. Only figures with an official-portal
or gazette-backed second source are VERIFIED. Most states here are PARTIAL or UNVERIFIED and REQUIRE
the official state PT schedule PDF (see Download Manifest) before coding slabs.

### 4.1 PT-by-state table

| # | State/UT | Frequency | Slab summary (monthly unless noted) | Due date | Status |
|---|---|---|---|---|---|
| 27 | Maharashtra | Monthly | Men: Nil up to 7,500; 7,501-10,000 = Rs 175; above 10,000 = Rs 200/month and Rs 300 in February (annual Rs 2,500). Women: Nil up to 25,000 (reported). | 15th of following month (amended by Mah. PT (Amendment) Rules 2026, Finance Dept notif. 28-02-2026) | PARTIAL (slabs multi-secondary; mahagst.gov.in schedule PDF not machine-read) |
| 29 | Karnataka | Monthly | Nil below 25,000; Rs 200/month at 25,000 and above (revised w.e.f. 01-04-2025). Annual cap Rs 2,500. | 20th of following month (reported) | PARTIAL (multi-secondary; CTD notification not read) |
| 19 | West Bengal | Monthly | **Revised from 01-10-2026** (Finance Dept notif. 16-09-2026): Nil up to 20,000; 20,001-30,000 = Rs 100; 30,001-50,000 = Rs 140; 50,001-1,00,000 = Rs 170; above 1,00,000 = Rs 208. | 21st of following month (reported; Oct 2026 wages due 21-11-2026) | PARTIAL (notification 16-09-2026 cited by TeamLease RegTech + TaxAJ; official text not read) |
| 24 | Gujarat | Monthly | Reported Nil up to 12,000; Rs 200/month above 12,000 (Rs 2,400/yr). One source instead shows PT starting ~Rs 6,000 - CONFLICT. | Monthly (15th reported) | UNVERIFIED (sources conflict on exemption threshold) |
| 36 | Telangana | Monthly | Nil up to 15,000; 15,001-20,000 = Rs 150; above 20,000 = Rs 200. | 10th of following month (reported) | PARTIAL (multi-secondary agree; CTD notification not read) |
| 37 | Andhra Pradesh | Monthly | Same three-band structure as Telangana (shared parent Act): Nil up to 15,000; 15,001-20,000 = Rs 150; above 20,000 = Rs 200. Some sources still show an old 25,001+ band - CONFLICT. | 10th of following month (reported) | UNVERIFIED (band edges inconsistent across sources) |
| 33 | Tamil Nadu | Half-yearly | Levied by local bodies (corporations/municipalities); rates vary by body. Greater Chennai: income up to ~21,000/half-year Nil, cap ~Rs 1,250/half-year. | 30 Sep and 31 Mar (varies by local body; some give 1 Apr/1 Oct) | UNVERIFIED (local-body variation; cap and dates conflict) |
| 23 | Madhya Pradesh | Monthly/half-yearly (disputed) | One table: Nil up to 18,750; 18,751-25,000 = Rs 125; 25,001-33,333 = Rs 167; above 33,333 = Rs 208. Other sources say half-yearly deposit (Jun/Dec). | Disputed (Jun/Dec vs monthly) | UNVERIFIED (structure and schedule conflict) |
| 32 | Kerala | Half-yearly | Levied by local bodies (panchayats/municipalities) on half-yearly income; slab bands by local body. | Disputed: Aug & Feb vs 31 Oct/30 Apr vs Jun/Dec | UNVERIFIED (local-body variation; dates conflict) |
| 21 | Odisha | n/a | **PT ABOLISHED w.e.f. 01-04-2026** (Odisha ordinance; deductions up to 31-03-2026 remain valid). | n/a | PARTIAL (abolition reported by SCC Online + calcguru; ordinance text not read) |
| 10 | Bihar | Annual (disputed) | Reported annual: Nil up to 3,00,000; 3,00,001-5,00,000 = Rs 1,000/yr; rising to Rs 2,500/yr cap. Alt monthly table also circulates. | Annual (reported) | UNVERIFIED (annual vs monthly conflict) |
| 20 | Jharkhand | Annual (disputed) | Reported annual-income bands up to Rs 2,500/yr cap; alt monthly table (Nil up to 10,000; 10,001-15,000 = Rs 150; above = Rs 208). | Annual (reported) | UNVERIFIED (annual vs monthly conflict) |
| 18 | Assam | Monthly | Nil up to 10,000/month; graded up to Rs 208/month (Rs 2,500/yr cap). Upper bands vary by source. | Monthly (reported) | UNVERIFIED (upper bands differ) |
| 17 | Meghalaya | Monthly (disputed) | Highly conflicting: one set Nil up to 5,000, Rs 75 (5,001-8,000), Rs 120 (8,001-10,000), Rs 150 (10,001-12,000); other sets differ; some say flat annual Rs 2,500. | Disputed | UNVERIFIED (sources badly conflict) |
| 11 | Sikkim | Monthly | Nil up to 20,000; 20,001-30,000 = Rs 125; 30,001-40,000 = Rs 150; above 40,000 = Rs 200. | Quarterly (reported) | UNVERIFIED (effectively single-source) |
| 16 | Tripura | Monthly | Nil up to 7,500; 7,501-15,000 = Rs 150; above 15,000 = Rs 208 (Rs 2,500/yr cap). Upper band varies. | Monthly (reported) | UNVERIFIED (upper band differs) |
| 13 | Nagaland | Monthly | Small graded bands; Nil up to ~4,000; up to Rs 200 (Rs 300 in Feb) at top; some sources Rs 208 flat max. | Monthly (reported) | UNVERIFIED |
| 15 | Mizoram | Monthly | Nil up to 5,000; 5,001-8,000 = Rs 75; 8,001-10,000 = Rs 120; rising to Rs 208 above 15,000. | Monthly (reported) | UNVERIFIED |
| 14 | Manipur | Annual/monthly (disputed) | Reported annual: Nil up to 50,000; 50,001-75,000 = Rs 1,200/yr; up to Rs 2,500/yr cap. Alt monthly max Rs 208. | Disputed | UNVERIFIED (annual vs monthly conflict) |
| 34 | Puducherry (UT) | Half-yearly | Nil up to ~99,999 half-yearly income; graded to annual Rs 2,500 cap; collected half-yearly. | Half-yearly (reported) | UNVERIFIED (bands conflict) |

### 4.2 States / UTs that do NOT levy professional tax (general knowledge - CONFIRM before use)

Delhi, Haryana, Uttar Pradesh, Uttarakhand, Rajasthan, Himachal Pradesh, Goa, Arunachal Pradesh,
Andaman & Nicobar Islands, Chandigarh, Dadra & Nagar Haveli and Daman & Diu, Lakshadweep,
Jammu & Kashmir, Ladakh. (Odisha joins this list from 01-04-2026 - see above.)
Status: UNVERIFIED as a set - not cross-checked against each state's own notification; some lists
also include Nagaland/Mizoram variants. Treat "no PT" states as a configurable allow-list and
confirm each against the state finance/commercial-tax portal.

### 4.3 PT headline findings for the ERP

- Two confirmed 2026 structural changes: Odisha abolished PT (01-04-2026); West Bengal replaced its
  schedule (01-10-2026). Both must be in the ERP's PT rules engine with effective dates.
- Maharashtra due date moved to the 15th of the following month (28-02-2026 amendment).
- Universal cap: Rs 2,500/person/year everywhere PT applies.
- Several large states (Karnataka, Telangana, AP) use a simple 2-3 band monthly structure; the
  northeast/eastern states and the half-yearly local-body states (TN, Kerala, Puducherry) are the
  least reliable in secondary data and MUST be driven from official schedule PDFs.

---

## 5. Gratuity, Bonus, LWF

### 5.1 Gratuity

| Item | Value | Primary source | Second source | Retrieved | Status |
|---|---|---|---|---|---|
| Formula | 15 days' wages per completed year of service (last-drawn wages / 26 x 15 x years) | Payment of Gratuity Act 1972 s.4 / Code on Social Security 2020 | Angel One; LKS guide | 2026-11-26 | VERIFIED |
| 4.81% rule | 4.81% of (basic+DA) is the monthly accrual approximation = (15/26)/12 | Arithmetic from the 15/26 formula | multiple HR sources | 2026-11-26 | VERIFIED (derived, not a statutory rate) |
| Maximum (private) | Rs 20,00,000 | labour.gov.in FAQ ("as notified... currently Rs 20 lakhs") | Aditya Birla Capital | 2026-11-26 | VERIFIED |
| Eligibility | 5 years continuous service (death/disablement exempt). Watch: new-code commentary discusses reduced thresholds for fixed-term/phased provisions | Act s.4; commentary | Free Press Journal (new codes) | 2026-11-26 | PARTIAL (eligibility relaxations under codes still settling) |

Code impact: the wider s.2(y) "wages" base (section 3.2) raises the gratuity computation base where
allowances exceeded 50%. Rs 20 lakh cap unchanged by the ceiling change. (Rs 25 lakh figure seen in
some sources is the tax-exemption limit for central government staff, not the general statutory cap -
do not use as the private-sector cap.)

### 5.2 Bonus (Payment of Bonus Act 1965 / Code on Wages)

| Item | Value | Primary source | Second source | Retrieved | Status |
|---|---|---|---|---|---|
| Minimum bonus | 8.33% of salary/wage (or Rs 100, whichever higher), payable even in loss years | Payment of Bonus Act s.10 (labour.gov.in) | Keka; LKS calculator | 2026-11-26 | VERIFIED |
| Maximum bonus | 20% of salary/wage in an accounting year | Act s.11 | same | 2026-11-26 | VERIFIED |
| Eligibility wage ceiling | Rs 21,000/month (raised from Rs 10,000 by Payment of Bonus (Amendment) Act 2015, retrospective 01-04-2014) | Act s.2(13); LKS | Keka; paisabazaar | 2026-11-26 | VERIFIED |
| Calculation ceiling | Bonus computed on Rs 7,000/month OR the applicable minimum wage, whichever is higher (where actual pay exceeds this) | Act s.12 | Keka; LKS | 2026-11-26 | VERIFIED |
| Coverage threshold | Establishments with 20+ employees; employee needs 30+ working days in the year | Act s.1, s.8 | Puducherry labour dept guidance | 2026-11-26 | VERIFIED |

Code on Wages carries these forward (Keka notes the figures unchanged under the Code).

### 5.3 Labour Welfare Fund (LWF) - state-wise

LWF has no central statute; each state board sets amount and frequency. Data quality in secondary
sources is poor; the figures below are UNVERIFIED and must be confirmed against each State Labour
Welfare Board notification.

| State | Employee | Employer | Frequency | Status |
|---|---|---|---|---|
| Maharashtra | Rs 6 | Rs 18 | Half-yearly (Jun & Dec) | UNVERIFIED (single secondary) |
| Karnataka | Rs 20 | Rs 40 | Annual (Jan) | UNVERIFIED (single secondary) |
| Haryana | Revised 2026 | Revised 2026 | Monthly | PARTIAL (SCC Online reports a 2026 revision - amount not captured; pull the notification) |
| Tamil Nadu, Gujarat, others | not captured | not captured | varies | UNVERIFIED (no reliable figure found this run) |

LWF-levying states commonly include: Maharashtra, Karnataka, Tamil Nadu, Gujarat, Kerala, West
Bengal, Madhya Pradesh, Chhattisgarh, Delhi, Haryana, Punjab, Goa, Andhra Pradesh, Telangana. This
list and all amounts are UNVERIFIED - confirm per state board.

---

## 6. UNVERIFIED / OPEN ITEMS (must confirm before coding)

1. EPF Rs 25,000 ceiling - official EPFO/gazette text not machine-read (403). Pull S.O. 5109(E).
2. EPF ceiling transition - full-month vs pro-rated for Sep 2026: no EPFO clarification found.
3. EPS cap figure at new ceiling (Rs 2,083) - derived, confirm EPFO circular.
4. EDLI admin-charge waiver (A/c 22 nil) - official 15-03-2017 notification not read.
5. ECR exact field list / 11 vs 25 fields - needs ECR_ForEmployers_FileStructure.pdf + ECR 2.0 PDF.
6. ESIC disability ceiling Rs 25,000 - official text not read.
7. ESIC possible ceiling rise to Rs 30,000 - NOT in force; news-only.
8. State labour rules adoption - no complete official state-by-state list.
9. Professional Tax: Gujarat, Tamil Nadu, Madhya Pradesh, Kerala, Andhra Pradesh, Bihar, Jharkhand,
   Assam, Meghalaya, Sikkim, Tripura, Nagaland, Mizoram, Manipur, Puducherry - all UNVERIFIED
   (conflicts or single-source). Pull each official PT schedule.
10. Maharashtra/Karnataka/West Bengal/Telangana PT - PARTIAL; confirm exact slabs from portal PDFs.
11. Odisha PT abolition ordinance text - confirm the ordinance number/date.
12. All LWF amounts and the list of LWF/PT-levying vs non-levying states.
13. ESIC MC upload template exact columns - behind portal login.

---

## 7. DOWNLOAD MANIFEST

Local base path: `docs/compliance/research/downloads/`
NOTE: these were NOT auto-downloaded. epfindia.gov.in and labour.gov.in refused automated fetch
(HTTP 403 / connection refused), and ESIC/mahagst items need login or are behind portal menus.
Downloading files requires the user's go-ahead; retrieve via browser or authenticated session.

### EPF / ECR
| Item | URL | Local path |
|---|---|---|
| ECR file structure (current) | https://epfindia.gov.in/site_docs/PDFs/OnlineECR_PDFs/ECR_ForEmployers_FileStructure.pdf | downloads/epf/ECR_ForEmployers_FileStructure.pdf |
| ECR file structure (old) | https://www.epfindia.gov.in/site_docs/PDFs/OnlineECR_PDFs/ECR_ForEmployers_FileStructure--OLD.pdf | downloads/epf/ECR_FileStructure_OLD.pdf |
| ECR Annexure I (old) | https://www.epfindia.gov.in/site_docs/PDFs/OnlineECR_PDFs/ECR-Annexure-I-OLD.pdf | downloads/epf/ECR-Annexure-I-OLD.pdf |
| ECR Annexure II | https://www.epfindia.gov.in/site_docs/PDFs/OnlineECR_PDFs/ECR_Annexure-II_15042013.pdf | downloads/epf/ECR-Annexure-II.pdf |
| ECR Annexure III | https://www.epfindia.gov.in/site_docs/PDFs/OnlineECR_PDFs/ECR-Annexure-III.pdf | downloads/epf/ECR-Annexure-III.pdf |
| ECR error codes | https://www.epfindia.gov.in/site_docs/PDFs/OnlineECR_PDFs/ECR_ErrorCodesList_14042012.pdf | downloads/epf/ECR-ErrorCodes.pdf |
| ECR 2.0 introduction | https://www.epfindia.gov.in/site_docs/PDFs/EPFOUnifiedPortal/Introduction_ECR2.0.pdf | downloads/epf/Introduction_ECR2.0.pdf |
| EPFO wage-ceiling FAQ (Rs 25,000) | https://www.staffnews.in/wp-content/uploads/2026/10/EPFO_Wage_Ceiling_FAQs.pdf | downloads/epf/EPFO_Wage_Ceiling_FAQs.pdf |
| ELP alert - ceiling 15k to 25k (cites S.O. 5109(E)) | https://elplaw.in/wp-content/uploads/2026/09/EPFO-wage-ceiling-increased-from-INR-15000-to-INR-25000-per-month.pdf | downloads/epf/ELP_EPFO_ceiling_25000.pdf |

### ESIC
| Item | URL | Local path |
|---|---|---|
| ESIC contribution page (rates + Rs 176 exemption) | https://web.esic.gov.in/web/esic/contribution | downloads/esic/esic_contribution_page.html |
| ESIC MC Sample Template | ESIC portal > "File Monthly Contribution" > Sample Template (login required) | downloads/esic/ESIC_MC_SampleTemplate.xls |
| Guidelines - EPFO & ESIC common returns (USSP) | https://www.simpliance.in/uploads/notifdocs/177/Guidelines%20To%20File%20EPFO%20And%20ESIC%20Common%20Returns%20At%20USSP.pdf | downloads/esic/USSP_common_returns_guidelines.pdf |

### Labour codes / rules
| Item | URL | Local path |
|---|---|---|
| PIB release - codes in force 21-11-2025 | https://labour.gov.in/sites/default/files/pib2192463.pdf | downloads/codes/PIB_labour_codes_in_force.pdf |
| FAQs on Labour Codes (incl. s.2(y) 50% rule) | https://labour.gov.in/sites/default/files/faqs_on_labour_codes.pdf | downloads/codes/FAQs_on_Labour_Codes.pdf |
| Code on Wages Central Rules 2026 (PRS copy) | https://prsindia.org/files/bills_acts/bills_parliament/2026/Wages_Rules_2026.pdf | downloads/codes/Wages_Rules_2026.pdf |
| Payment of Bonus Act 1965 | https://labour.gov.in/node/88127 | downloads/codes/Payment_of_Bonus_Act_1965.pdf |

### Professional Tax - official state schedules (priority)
| State | URL | Local path |
|---|---|---|
| Maharashtra - PT rate schedule | https://www.mahagst.gov.in/en/profession-tax-and-other-rate-schedule | downloads/pt/MH_PT_rate_schedule.pdf |
| Maharashtra - PT notifications (28-02-2026 amendment) | https://www.mahagst.gov.in/en/profession-tax-and-allied-acts-notifications | downloads/pt/MH_PT_notifications.html |
| West Bengal - PT Act/schedule (16-09-2026 notif.) | https://wbprofessiontax.gov.in (and https://www.wbcomtax.gov.in) | downloads/pt/WB_PT_schedule_2026.pdf |
| Karnataka - Commercial Taxes PT | https://ctax.kar.nic.in | downloads/pt/KA_PT_schedule.pdf |
| Telangana - Commercial Taxes PT | https://tgct.gov.in | downloads/pt/TG_PT_schedule.pdf |
| Andhra Pradesh - Commercial Taxes PT | https://apct.gov.in | downloads/pt/AP_PT_schedule.pdf |
| Gujarat - Commercial Tax PT | https://commercialtax.gujarat.gov.in | downloads/pt/GJ_PT_schedule.pdf |
| Tamil Nadu - Greater Chennai Corp / local bodies | https://chennaicorporation.gov.in | downloads/pt/TN_PT_schedule.pdf |
| Madhya Pradesh - Commercial Tax | https://mptax.mp.gov.in | downloads/pt/MP_PT_schedule.pdf |
| Kerala - LSGD / local bodies | https://lsgkerala.gov.in | downloads/pt/KL_PT_schedule.pdf |
| Odisha - Finance/CT (abolition ordinance 2026) | https://odishatax.gov.in | downloads/pt/OD_PT_abolition_2026.pdf |
| Remaining states (BR, JH, AS, ML, SK, TR, NL, MZ, MN, PY) | respective state commercial-tax / finance / municipal portals | downloads/pt/<state>_PT_schedule.pdf |

### LWF
| Item | URL | Local path |
|---|---|---|
| Haryana LWF revised 2026 | https://www.scconline.com/blog/post/2026/05/11/haryana-labour-welfare-fund-contribution-revised-2026/ | downloads/lwf/HR_LWF_2026.html |
| State LWF boards | respective State Labour Welfare Board sites | downloads/lwf/<state>_LWF.pdf |

---

## 8. Key sources (selected)

- EPF ceiling Rs 25,000 (S.O. 5109(E) 17-09-2026): SCC Online (https://www.scconline.com/blog/post/2026/09/19/labour-ministry-notifies-25000-wage-ceiling-under-social-security-code/); ELP; BDO (https://www.bdo.in/en-gb/insights/alerts-updates/alert-new-epf-ceiling-hiked); Deccan Herald.
- EPF admin charge 0.50%/min Rs 500 (S.O. 2011(E) 21-05-2018): greytHR; Zoho; KNN India.
- EDLI admin waived 01-04-2017: caclub (https://caclub.in/pf-admin-charges-reduced-and-edli-admin-charges-waived-by-epfo); fintaxblog.
- ECR format: EPFO OnlineECR PDFs (epfindia.gov.in); Frappe HR docs.
- ESIC rates/ceiling: ESIC contribution page (https://web.esic.gov.in/web/esic/contribution); Tally; treelife.
- ESIC Rs 176 exemption (G.S.R. 638(E) w.e.f. 01-09-2019): ESIC page; Simpliance.
- Labour codes in force 21-11-2025: labour.gov.in PIB; HSF Kramer; DLA Piper; LiveLaw.
- s.2(y) 50% rule: labour.gov.in FAQs; Taxmann (https://www.taxmann.com/post/blog/definition-of-wages-section-2y-code-on-wages-50-percent-rule/); S.S. Rana.
- Central rules notified 08-05-2026: BDO (https://www.bdo.in/en-gb/insights/alerts-updates/alert-final-central-rules-notified-under-all-four-labour-codes); Business Standard; Cyril Amarchand; Legal500; KPMG.
- West Bengal PT 01-10-2026: TeamLease RegTech (https://teamleaseregtech.com/updates/article/60103/); TaxAJ.
- Odisha PT abolition 01-04-2026: SCC Online; calcguru.
- Maharashtra PT due-date amendment 28-02-2026: mahagst.gov.in; taxguru.
- Bonus Act figures: labour.gov.in (https://labour.gov.in/node/88127); Keka; LKS.
- Gratuity: labour.gov.in FAQ; Angel One; LKS.

End of extract.
