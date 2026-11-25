# GST Procedural-Law Extract — Garment Wholesaler

**Prepared:** 2026-11-26  |  **Analyst role:** GST procedural-law research  |  **Subject profile:** Registered regular taxpayer, wholesale trade in garments (B2B), inter- and intra-state supply, likely AATO in the ₹5–50 crore band (so inside both e-invoice mandate and 30-day IRN window; GTA inward freight common; job-work to fabricators common).

---

## 0. Methodology & verification discipline

For every rule/threshold/date below: **value | PRIMARY source | INDEPENDENT SECOND source | date retrieved | STATUS**.

- **STATUS = VERIFIED** only where two independent sources agree **and** at least one is official (`cbic-gst.gov.in`, `gst.gov.in`, `gstcouncil.gov.in`, or the CBIC statutory repository `taxinformation.cbic.gov.in` which is a CBIC subdomain hosting the bare Act/Rules text). Otherwise **UNVERIFIED**.
- **Environment caveat (important):** Direct machine-fetch of `taxinformation.cbic.gov.in` returned a TLS certificate-verification error in this session, and `cbic-gst.gov.in` PDFs returned as non-extractable binary. Official statutory/notification text below was therefore corroborated through search-indexed quotations of those official pages plus independent secondary commentary, **not** by direct page load. Items marked **VERIFIED** are well-established and cross-agreed; items that are contentious, recently amended, or rested on a single class of source are marked **UNVERIFIED** and a human should confirm the primary text before filing-critical reliance. The **download manifest (§11)** lists the exact official URLs a human/agent should pull to close the loop.
- All dates are checked against **today = 2026-11-26**. Several FY 2024-25 annual-return due dates have already passed; those are flagged.

---

## 1. Input Tax Credit (ITC)

### 1.1 Section 16(2) — conditions to take ITC

| # | Condition | Primary | Second | Retrieved | Status |
|---|-----------|---------|--------|-----------|--------|
| 16(2)(a) | Possession of tax invoice / debit note (or prescribed document) | CGST Act s.16(2)(a) (cbic repository) | cleartax / tallysolutions ITC guides | 2026-11-26 | VERIFIED |
| 16(2)(aa) | Invoice/debit-note details **furnished by supplier** in his GSTR-1/IFF **and communicated** to recipient (i.e. appears in GSTR-2B) | CGST Act s.16(2)(aa) | cleartax, tally | 2026-11-26 | VERIFIED |
| 16(2)(b) | Recipient has **received** the goods or services (incl. "bill-to/ship-to" deemed receipt — first proviso) | CGST Act s.16(2)(b) + first proviso | cleartax | 2026-11-26 | VERIFIED |
| 16(2)(ba) | ITC on the communicated details is **not restricted** under s.38 (auto-populated restrictions) | CGST Act s.16(2)(ba) | tally | 2026-11-26 | VERIFIED |
| 16(2)(c) | Tax actually **paid to Government** by supplier (cash or admissible ITC) | CGST Act s.16(2)(c) | cleartax | 2026-11-26 | VERIFIED |
| 16(2)(d) | Recipient has **furnished the return** u/s 39 | CGST Act s.16(2)(d) | tally | 2026-11-26 | VERIFIED |
| 2nd proviso | Pay supplier (value + tax) within **180 days** else reverse (→ Rule 37) | CGST Act s.16(2) 2nd proviso | cleartax Rule 37 | 2026-11-26 | VERIFIED |
| 3rd proviso | Re-avail on subsequent payment | CGST Act s.16(2) 3rd proviso | cleartax | 2026-11-26 | VERIFIED |

### 1.2 Section 16(4) — time limit to claim ITC

| Value | Primary | Second | Retrieved | Status |
|-------|---------|--------|-----------|--------|
| ITC on any invoice/debit-note of a FY may be taken up to the **earlier of (i) 30th November following the end of that FY, or (ii) the date of furnishing the annual return**. (Date moved from "due date of Sep return" to **30 Nov** by Finance Act 2022; given statutory effect by **Notification 18/2022-CT dated 28-09-2022, w.e.f. 01-10-2022**.) | CGST Act s.16(4); Notification 18/2022-CT | taxguru.in s.16(4) commentary; navimumbai.icai.org | 2026-11-26 | VERIFIED |

> Practical note for FY 2024-25 purchases: last date to claim was **30-Nov-2025** (already passed as of today). FY 2025-26 purchases: **30-Nov-2026** (open; ~4 days from today).

### 1.3 Section 17(5) — blocked credits (enumerated)

Structure corroborated across multiple sources; exact sub-clause statutory wording flagged (see caveat §0). Clause list:

| Clause | Blocked credit (subject) | Key exceptions |
|--------|--------------------------|----------------|
| (a) | **Motor vehicles for transport of persons**, seating capacity **≤ 13 persons (incl. driver)** | Allowed if used for: further supply of such vehicles; transport of passengers; driving training |
| (aa) | **Vessels and aircraft** | Same-use exceptions (further supply, transport of passengers/goods, training) |
| (ab) | **General insurance, servicing, repair & maintenance** of vehicles/vessels/aircraft in (a)/(aa) | Where (a)/(aa) credit itself is allowed; or manufacturer / insurer of such |
| (b) | **Food & beverages, outdoor catering, beauty treatment, health services, cosmetic & plastic surgery; leasing/renting/hiring of motor vehicles/vessels/aircraft in (a)/(aa); life & health insurance; membership of club/health/fitness centre; travel benefits to employees on vacation (LTC/LTA)** | Allowed where inward = element of a taxable outward composite/mixed supply, **or** where **obligatory for employer under any law** |
| (c) | **Works-contract services** for construction of immovable property | Except where input for further works-contract; except **plant and machinery** |
| (d) | Goods/services received for **construction of immovable property on own account** | Except **plant and machinery** |
| (e) | Goods/services on which **composition levy** (s.10) paid | — |
| (f) | Goods/services received by a **non-resident taxable person** | Except goods imported by him |
| (fa) | Goods/services used for **CSR obligations** (s.135 Companies Act 2013) — **inserted by Finance Act 2023, w.e.f. 01-10-2023** | — |
| (g) | Goods/services used for **personal consumption** | — |
| (h) | Goods **lost, stolen, destroyed, written off**, or disposed of by **gift or free samples** | — |
| (i) | Tax paid under **s.74 / s.129 / s.130** (demand/detention/confiscation) | (wording updated for s.74A regime by Finance Act 2024) |

| Item | Primary | Second | Retrieved | Status |
|------|---------|--------|-----------|--------|
| Clause structure (a)–(i) | CGST Act s.17(5) (cbic repository; also cggst.com hosted s.17 PDF) | razorpay / motilaloswal / indiafilings s.17(5) guides | 2026-11-26 | VERIFIED (structure) |
| Clause (fa) CSR added FA-2023 w.e.f. 01-10-2023 | Finance Act 2023 | motilaloswal, taxguru, paytm blogs | 2026-11-26 | VERIFIED |
| (c)/(d) "plant **and** machinery" — FA-2025 **retrospectively** substituted "plant or machinery" → "plant and machinery" w.e.f. 01-07-2017 (overriding *Safari Retreats*) | Finance Act 2025 | motilaloswal s.17(5) 2025 guide | 2026-11-26 | UNVERIFIED (single secondary class; confirm gazette) |
| Exact seating threshold "≤13 incl. driver" & verbatim exceptions | CGST s.17(5)(a) | multiple blogs | 2026-11-26 | VERIFIED (value); verbatim text UNVERIFIED |

> Garment-wholesaler relevance: clause (h) **free samples / gifts** (promotional garment giveaways → ITC blocked); clause (g) personal use; clause (b) staff catering/insurance unless obligatory; clause (c)/(d) godown/showroom construction.

### 1.4 Rule 42 / Rule 43 — common-credit reversal method

| Item | Value | Primary | Second | Retrieved | Status |
|------|-------|---------|--------|-----------|--------|
| Rule 42 (inputs & input services) | Monthly, GSTIN-wise, separately for IGST/CGST/SGST. Common credit **C2** = Total ITC (T) − exclusively-non-business (T1) − exclusively-exempt (T2) − blocked-17(5) (T3) − exclusively-taxable-incl-zero-rated (T4). Exempt-attributable reversal **D1 = (E ÷ F) × C2** where E = exempt-supply turnover, F = total turnover in the State; **D2 = 5% of C2** (deemed non-business). Net eligible **C3 = C2 − (D1+D2)**. **Annual true-up** by 30 Sep (30-Nov-linked) of following FY, interest if short-reversed. | CGST Rule 42 (cbic repository) | taxguru Rule 42/43; indiafilings; SN Panigrahi | 2026-11-26 | VERIFIED (method); exact formula letters confirm on primary |
| Rule 43 (capital goods) | Common capital-goods credit spread over **useful life = 5 yrs (60 months)** from invoice date; monthly reversal **Tm = Tc ÷ 60**; exempt-attributable **Te = (E ÷ F) × Tm** reversed each month with interest | CGST Rule 43 (cbic repository) | taxguru; indiafilings | 2026-11-26 | VERIFIED (method) |

### 1.5 Rule 37 — 180-day non-payment reversal

| Item | Value | Primary | Second | Retrieved | Status |
|------|-------|---------|--------|-----------|--------|
| Trigger | Fail to pay supplier **value + tax within 180 days** of invoice date → reverse proportionate ITC | CGST Rule 37 (cbic repository) + s.16(2) 2nd proviso | cleartax Rule 37; grantthornton | 2026-11-26 | VERIFIED |
| Partial payment | Reversal only on ITC **proportionate to unpaid value** (post Oct-2022 amendment) | CGST Rule 37(1) | cleartax | 2026-11-26 | VERIFIED |
| When to reverse | In GSTR-3B of the tax period **immediately following expiry of 180 days** | CGST Rule 37(1)/(2) | cleartax; legaldev | 2026-11-26 | VERIFIED |
| Reclaim | Re-avail on later payment; s.16(4) time-bar **does not** apply to re-claim | CGST Rule 37(4) | cleartax (single-source on 16(4) non-applicability) | 2026-11-26 | VERIFIED (reclaim); 16(4)-exemption UNVERIFIED |
| Interest | 18% p.a.; **start date contested** — "date of availment" vs "181st day" | s.50(1)/Rule 88B | conflicting: cleartax vs taxtmi vs taxguru | 2026-11-26 | UNVERIFIED (interest start date) |

> Do not confuse with **Rule 37A** (recipient must reverse where supplier filed GSTR-1 but did **not pay tax / file GSTR-3B**; reverse by 30 Nov of next FY).

---

## 2. Invoice Management System (IMS) — current status

| Item | Value | Primary | Second | Retrieved | Status |
|------|-------|---------|--------|-----------|--------|
| Live since | **1 October 2024** on GST portal | GSTN advisories (gst.gov.in; copy on mahagst.gov.in) | cleartax IMS FAQ; tally | 2026-11-26 | VERIFIED |
| Actions | Recipient can **Accept / Reject / keep Pending** each inbound record (invoice, debit note, credit note, amendments) | GSTN advisory | cleartax; indiafilings | 2026-11-26 | VERIFIED |
| Link to GSTR-2B | **Accept → ITC Available**; **Reject → ITC Rejected**; **Pending → not in GSTR-2B** (deferred); **No-action → deemed Accepted** at 2B generation | GSTN advisory | tally "IMS impact on 2B/3B" | 2026-11-26 | VERIFIED |
| Draft GSTR-2B generation | On **14th** of following month based on actions taken till then; recipient may recompute 2B after later actions | GSTN advisory | cleartax IMS timelines | 2026-11-26 | VERIFIED |
| Mandatory to act? | **No hard block on inaction** — but "No-action = deemed accepted," so acting is **operationally necessary** to avoid wrong ITC. Not a separate mandatory-filing with penalty. | GSTN "Advisory regarding IMS during initial phase" (Oct 2025) | cleartax "Is IMS mandatory"; tally | 2026-11-26 | UNVERIFIED (exact mandatory/enforcement date — sources conflict) |
| Oct-2025 enhancements | Ability to keep a **credit note Pending** for a specified period (earlier CN had to be accepted/rejected same month); recipient can give **remarks** on rejection; phased tightening linking IMS actions to GSTR-2B/3B | GSTN advisory (Oct 2025); import-of-goods added to IMS (Jan 2026 advisory) | tally "critical changes 1 Oct 2025"; indiafilings | 2026-11-26 | VERIFIED (features exist); precise effective dates UNVERIFIED |
| Out of scope in IMS | **RCM inward invoices are NOT shown** in IMS | cleartax IMS FAQ | tally | 2026-11-26 | UNVERIFIED (single official-adjacent + secondary; confirm advisory) |

> **Summary for (c):** IMS is **live and operational (since 1-Oct-2024), presently "act-or-deemed-accept" rather than penalty-mandatory**; GSTR-2B is now IMS-driven. A garment wholesaler should treat monthly IMS review as mandatory in practice to protect ITC and avoid deemed-acceptance of wrong/duplicate invoices.

---

## 3. Place & Time of Supply (IGST ss.10–13)

| Item | Value | Primary | Second | Retrieved | Status |
|------|-------|---------|--------|-----------|--------|
| s.10(1)(a) goods with movement | POS = location where **movement terminates for delivery** to recipient | IGST Act s.10(1)(a) | taxmann POS guide; getswipe | 2026-11-26 | VERIFIED |
| **s.10(1)(b) bill-to/ship-to** | Goods delivered to a third person **on direction** of a buyer (by transfer of documents or otherwise) → POS = **principal place of business of the person who gave the direction (the "bill-to" party)**. Two invoices: supplier→bill-to, bill-to→ship-to. | IGST Act s.10(1)(b) | cleartax bill-to/ship-to; Circular 161 context | 2026-11-26 | VERIFIED |
| s.10(1)(c) no movement | POS = location of goods at delivery | IGST Act s.10(1)(c) | taxmann | 2026-11-26 | VERIFIED |
| s.10(1)(d) assembly/installation | POS = place of installation/assembly | IGST Act s.10(1)(d) | taxmann | 2026-11-26 | VERIFIED |
| s.10(1)(e) supply on conveyance | POS = place goods taken on board | IGST Act s.10(1)(e) | taxmann | 2026-11-26 | VERIFIED |
| s.11 imports/exports goods | Import POS = location of importer; Export = location outside India | IGST Act s.11 | taxmann | 2026-11-26 | VERIFIED |
| s.12 services (supplier & recipient in India) | General: registered recipient = his location; unregistered = address on record else supplier location (+ specific rules) | IGST Act s.12 | taxmann | 2026-11-26 | UNVERIFIED (headings confirmed; sub-rules not independently re-verified this session) |
| s.13 services (supplier or recipient outside India) | General default = location of recipient; specified exceptions | IGST Act s.13 | taxmann | 2026-11-26 | UNVERIFIED (as above) |
| **Time of supply — goods (CGST s.12)** | Earlier of **invoice date (or last date to issue u/s 31)** or **date of payment** (for goods, per Notification 66/2017 most suppliers pay on invoice, not advance) | CGST Act s.12 | commentary | 2026-11-26 | UNVERIFIED (not independently re-verified this session) |
| **Time of supply — services (CGST s.13)** / RCM (s.12(3)/13(3)) | Services: earlier of invoice (if within 30 days) or payment. RCM: earlier of date of receipt of goods / date of payment / 30 (goods: date after) — see §6 | CGST Act ss.12–14 | commentary | 2026-11-26 | UNVERIFIED (confirm primary) |

> For a garment wholesaler the dominant rule is **s.10(1)(a)** (POS = where transport ends) and **s.10(1)(b)** for drop-ship / "bill-to-ship-to" orders (e.g., bill a Delhi distributor, ship to its Mumbai store → POS Delhi, IGST). Getting 10(1)(b) wrong is the classic wrong-tax (CGST+SGST vs IGST) error.

---

## 4. Section 15 Valuation — discounts

| Item | Value | Primary | Second | Retrieved | Status |
|------|-------|---------|--------|-----------|--------|
| **Trade / pre-supply discount — s.15(3)(a)** | Excluded from value if **recorded in the invoice** at/before supply. No ITC reversal needed. | CGST Act s.15(3)(a) | taxmann valuation; taxguru | 2026-11-26 | VERIFIED |
| **Post-supply discount — s.15(3)(b)** | Excluded from value **only if ALL three**: (i) established in terms of an **agreement entered into at or before the time of supply**; (ii) **specifically linked to relevant invoices**; (iii) **recipient reverses the ITC** attributable to the discount. | CGST Act s.15(3)(b) | EY alert; taxmann; TaxTMI AAR summary | 2026-11-26 | VERIFIED |
| **Circular 212/06/2024 (26-06-2024)** | Mechanism for supplier to prove recipient's ITC reversal (CA/CMA certificate or undertaking) as condition for s.15(3)(b) exclusion | GST Council circular 212/06/2024-GST | EY; grantthornton | 2026-11-26 | VERIFIED; **note:** reported **withdrawn w.e.f. 01-10-2025** (one secondary) → UNVERIFIED on withdrawal |
| **Circular 251/08/2025-GST (12-09-2025)** — post-sale / secondary discounts | Clarifies: (1) routine **post-sale price reductions via financial/commercial credit note** → **no ITC reversal required** by dealer and not treated as consideration for a separate service; (2) discounts tied to **defined promotional/advertising obligations** in an agreement **are** a separate taxable supply of service by the dealer; (3) manufacturer-to-dealer competitive discounts carry no additional GST where merely price competition. Issued post 56th Council. | CBIC Circular **251/08/2025-GST** dt. 12-09-2025 (cbic-gst.gov.in) | EY 09-2025 alert; Taxmann "Circular 251/2025"; BDO; Deccan Herald | 2026-11-26 | VERIFIED |
| Finance Act 2026 amendment to s.15/CN | Proposed to **drop the "linked to invoices/agreement" linkage** requirement (keeping only ITC-reversal condition) | Budget 2026 / LKS, Taxscan | — | 2026-11-26 | UNVERIFIED (**not yet in force** per Taxscan) |

> **Garment-wholesaler relevance:** target/volume rebates and year-end "secondary discounts" to retailers — to reduce GST value you need the **pre-supply agreement + invoice linkage + dealer ITC reversal**; otherwise pass as a **commercial credit note** (no GST adjustment, and per Circular 251/2025 no dealer ITC reversal) but you then **bear GST on the gross**.

---

## 5. Section 34 — Credit / Debit notes & time limit

| Item | Value | Primary | Second | Retrieved | Status |
|------|-------|---------|--------|-----------|--------|
| **Credit note time limit — s.34(2)** | A credit note reducing output tax must be **declared in a return no later than 30th November following the end of the FY** in which the supply was made, **or** the date of furnishing the annual return, **whichever is earlier**. After that, no tax-adjusting (GST) credit note — only a commercial credit note. | CGST Act s.34(2) (cbic repository) | taxguru s.34; navimumbai.icai.org | 2026-11-26 | VERIFIED |
| Debit note — s.34(3) | Issue "as prescribed"; ITC on a debit note governed by s.16(4) (30-Nov cutoff) | CGST Act s.34(3); s.16(4) | taxguru | 2026-11-26 | VERIFIED |
| Date-change provenance | Moved Sep→**30 Nov** by Finance Act 2022 (Notification 18/2022-CT, 28-09-2022) | Notification 18/2022-CT | taxguru | 2026-11-26 | VERIFIED |

> **Summary for (d):** GST credit-note cutoff = **30 November of the following financial year** (or annual-return date if earlier). FY 2024-25 credit notes: deadline **30-Nov-2025** (passed). FY 2025-26: **30-Nov-2026**.

---

## 6. Reverse Charge Mechanism (RCM)

### 6.1 GTA (Goods Transport Agency) — current rates & options (post 22-09-2025)

| Item | Value | Primary | Second | Retrieved | Status |
|------|-------|---------|--------|-----------|--------|
| Option set (from **22-09-2025**, 56th Council rate rationalisation) | GTA may be taxed: **(i) 5% without ITC** — under **RCM or forward charge**; **or (ii) 18% with ITC** — forward charge. The **18%-with-ITC replaces the earlier 12%-with-ITC**. | 56th GST Council recommendations + rate notifications w.e.f. 22-09-2025 (gstcouncil.gov.in) | A&M, JSA, EY, Cleartax 56th-Council alerts | 2026-11-26 | VERIFIED |
| Default (no option exercised) | Specified recipients (incl. **body corporate, partnership/registered firm, registered persons**) pay **5% under RCM** | Notification 13/2017-CTR (RCM services) | motilaloswal; studycafe | 2026-11-26 | VERIFIED |
| Forward-charge opt-in | GTA files **Annexure V** declaration; deadline **15 March of the preceding FY**; once exercised **cannot be withdrawn during that FY**. (Option route introduced by **Notification 03/2022-CTR, 13-07-2022, w.e.f. 18-07-2022**.) | Notification 03/2022-CTR; Annexure V | cleartax "GTA forward charge"; indiafilings Annexure V | 2026-11-26 | VERIFIED |
| Annexure VI (opt-out) | GTA may revert to RCM for a future FY via Annexure VI | Notification | cleartax | 2026-11-26 | UNVERIFIED (secondary only; confirm) |

> Garment wholesaler (a registered body/firm) receiving road transport from a GTA that has **not** opted to forward-charge must **self-invoice & pay 5% under RCM**; that RCM tax is then ITC-eligible (freight is a business input). Note RCM invoices **do not** appear in IMS (§2).

### 6.2 s.9(3) notified RCM categories

| Item | Value | Primary | Second | Retrieved | Status |
|------|-------|---------|--------|-----------|--------|
| Notified **goods** under s.9(3) | Enumerated in **Notification 4/2017-Central Tax (Rate), 28-06-2017** (e.g. cashew (unshelled), tobacco leaves, silk yarn, raw cotton (reg. person from agriculturist), lottery, used vehicles by Govt, etc.) | Notification 4/2017-CTR | taxtmi; gstcouncil RCM flyer | 2026-11-26 | VERIFIED (notification identity); exact current list UNVERIFIED |
| Notified **services** under s.9(3) | Enumerated in **Notification 13/2017-Central Tax (Rate), 28-06-2017** — incl. **GTA, legal services by advocate/firm of advocates, sponsorship, arbitral tribunal, director services, insurance agent, recovery agent, security services, renting of motor vehicle (specified), Govt services, etc.** | Notification 13/2017-CTR | gstcouncil RCM flyer; comtax WB RCM-Services; barandbench (legal) | 2026-11-26 | VERIFIED (notification identity + GTA/legal entries); full current list UNVERIFIED |
| IGST equivalents | Goods **4/2017-IT(R)**; Services **10/2017-IT(R)** under IGST s.5(3) | Notifications | taxtmi | 2026-11-26 | VERIFIED |

> Garment-wholesaler RCM touchpoints: **GTA freight**, **advocate/legal fees** (business entity pays RCM), **security-agency** manpower, **director sitting fees**, **renting of motor vehicle** where supplier non-body-corporate opts RCM.

---

## 7. Job Work

| Item | Value | Primary | Second | Retrieved | Status |
|------|-------|---------|--------|-----------|--------|
| **ITC-04 frequency / threshold** (Rule 45(3)) | Principal with **AATO > ₹5 crore** (preceding FY): **half-yearly**, due **25 Oct** (Apr–Sep) and **25 Apr** (Oct–Mar). **AATO ≤ ₹5 crore**: **annual**, due **25 Apr**. | CGST Rule 45(3); GST portal ITC-04 manual (tutorial.gst.gov.in) | comtax WB functionality doc; cleartax ITC-04; oxyzo | 2026-11-26 | VERIFIED (threshold/frequency/dates) |
| Legal provenance of the ₹5cr split | Amended into Rule 45(3) effective **01-10-2021** | Notification **35/2021-CT (24-09-2021)** | taxclue; cleartax | 2026-11-26 | UNVERIFIED (one source cites 38/2019 — confirm notification number) |
| **Delivery challan — Rule 55** | Required for movement without an invoice (incl. goods sent to job worker, supply on approval, liquid gas, etc.). Prepared in **triplicate**: **Original — Consignee**, **Duplicate — Transporter**, **Triplicate — Consignor**. Serial-numbered; declared in GSTR-1; e-way bill on challan value where applicable. | CGST Rule 55 | cleartax; tally job-work guide | 2026-11-26 | VERIFIED |
| Return-from-job-work time limit | Inputs **1 year**, capital goods **3 years** (else deemed supply) | CGST s.143 / Rule 45 | tally | 2026-11-26 | VERIFIED |

> Garment relevance: sending fabric/cut-pieces to fabricators/embroidery job workers → **delivery challan (Rule 55)** + **ITC-04** half-yearly (if >₹5cr) or annual.

---

## 8. e-Invoice & e-Way Bill

### 8.1 e-Invoice

| Item | Value | Primary | Second | Retrieved | Status |
|------|-------|---------|--------|-----------|--------|
| **Mandatory e-invoicing threshold (AATO)** | Applies if **AATO > ₹5 crore in any FY from 2017-18 onward** (B2B, exports, credit/debit notes). Threshold lowered 10cr→5cr by **Notification 10/2023-CT, 10-05-2023, w.e.f. 01-08-2023** (amending Notification 13/2020-CT). | Notification 10/2023-CT | EY; Taxmann; Cleartax; RSM | 2026-11-26 | VERIFIED |
| **30-day IRN reporting window** | Taxpayers with **AATO ≥ ₹10 crore** must report invoices (and CN/DN) to the IRP **within 30 days of invoice date**; IRP blocks older documents. **Effective 01-04-2025** (threshold lowered from ₹100cr). | **GSTN Advisory dated 05-11-2024** ("Time Limit for Reporting e-Invoice on IRP — Lowering of Threshold to AATO 10 Cr+") (gst.gov.in; copy mahagst) | Taxmann; IndiaFilings; Taxscan; ClearTax | 2026-11-26 | VERIFIED |
| Coverage of 30-day rule | Covers **tax invoices + credit notes + debit notes** | GSTN advisory | tally; cleartax | 2026-11-26 | VERIFIED |
| Below ₹10cr | Not subject to 30-day hard block (as of advisory) | GSTN advisory | entrepreneur.in | 2026-11-26 | VERIFIED |

> A ₹5–50cr garment wholesaler: **must e-invoice** (>₹5cr) and, if **≥₹10cr**, is also under the **30-day IRN window** — report each sales invoice/CN/DN to IRP within 30 days or lose the ability to generate a valid IRN (and buyer loses ITC).

### 8.2 e-Way Bill (Rule 138)

| Item | Value | Primary | Second | Retrieved | Status |
|------|-------|---------|--------|-----------|--------|
| **Threshold** | Consignment value **> ₹50,000** (inter-state). Intra-state: state may set its own limit. | CGST Rule 138; GST Council EWB flyer (gstcouncil.gov.in) | godigit; cleartax EWB | 2026-11-26 | VERIFIED |
| **Validity** | Regular cargo: **1 day per 200 km (or part)**; Over-Dimensional Cargo: **1 day per 20 km (or part)**. Runs from first Part-B entry; expires midnight of last day. | GST Council EWB flyer / Rule 138(10) | tally EWB; cleartax | 2026-11-26 | VERIFIED |
| **Part-A / Part-B** | **Part-A** = consignment details (GSTIN, HSN, value, invoice). **Part-B** = transport details (vehicle no. / transport doc no.). Movement requires Part-B except intra-distance **≤ 50 km** consignor↔transporter (Part-A only). | CGST Rule 138(1)/(3) | GST Council flyer; godigit | 2026-11-26 | VERIFIED |
| **Bulk generation** | **Available** — official **EWB Bulk Generation Tool** (JSON upload) and consolidated EWB (Form **GST EWB-02**) on `ewaybillgst.gov.in`; converter (Excel→JSON) provided by portal. | ewaybillgst.gov.in (NIC) tools | cleartax; tally | 2026-11-26 | VERIFIED (availability); exact JSON schema — see §11 |

---

## 9. Returns, Due Dates, Set-off, Interest & Late Fee

### 9.1 Return due dates

| Return | Who / frequency | Due date | Primary | Second | Status |
|--------|-----------------|----------|---------|--------|--------|
| **GSTR-1** | Monthly filers | **11th** of next month | CGST Rule 59 / notifications | indiafilings; cleartax calendar | VERIFIED |
| **IFF** | QRMP, optional (months 1 & 2) | **13th** of next month | Rule 59(2) | cleartax | VERIFIED |
| **GSTR-1 (quarterly)** | QRMP | **13th** of month after quarter | notifications | cleartax | VERIFIED |
| **GSTR-1A** | Amendment statement (optional), to amend GSTR-1 before 3B | Available from **Aug 2024**; file after GSTR-1 and **before GSTR-3B** of same period | Notification 12/2024-CT; GSTN advisory | cleartax; tally | VERIFIED (existence/sequence); exact window UNVERIFIED |
| **GSTR-3B (monthly)** | Monthly filers | **20th** of next month | Rule 61 | indiafilings; cleartax | VERIFIED |
| **GSTR-3B (QRMP)** | Quarterly | **22nd** (Category-X states) / **24th** (Category-Y states) of month after quarter | notifications | cleartax; patronaccounting | VERIFIED |
| **CMP-08** | Composition, quarterly statement-cum-challan | **18th** of month after quarter | Rule 62 | indiafilings; cleartax | VERIFIED |
| **GSTR-4** | Composition, annual | **30 June** following FY (**FY 2024-25 onwards**; was 30 Apr) — Notification 12/2024-CT, 10-07-2024, Rule 62 | CBIC Rule 62 (amended); Notification 12/2024-CT; 53rd Council | businesstoday; vatupdate; grantthornton | VERIFIED |
| **GSTR-9** (annual) | Regular taxpayer | **31 December** following FY | Rule 80 | indiafilings; cleartax | VERIFIED (date); FY24-25 (31-12-2025) passed |
| **GSTR-9C** (reconciliation) | Regular taxpayer | with/after GSTR-9, **31 December** | Rule 80 | caclubindia; indiafilings | VERIFIED |

### 9.2 Annual-return turnover thresholds (FY 2024-25)

| Item | Value | Primary | Second | Status |
|------|-------|---------|--------|--------|
| **GSTR-9** | Mandatory if **AATO > ₹2 crore**; **optional if ≤ ₹2 crore** (exemption via Notification 15/2025-CT referenced) | Rule 80 + Notification (exemption) | icmai PPT; indiafilings; caclubindia | VERIFIED (₹2cr); exact 2025 notification number UNVERIFIED |
| **GSTR-9C** | Required if **AATO > ₹5 crore**; **self-certified** (no CA/CMA attestation) for FY 2024-25 | Rule 80(3) | caclubindia GSTR-9C FY24-25; tally; cleartax | VERIFIED |

> A ₹5–50cr garment wholesaler files **both GSTR-9 and 9C** (self-certified).

### 9.3 ITC set-off order (s.49, 49A, 49B; Rules 88A, 88B)

| Credit of | Set-off order | Primary | Second | Status |
|-----------|---------------|---------|--------|--------|
| **IGST** | First to **IGST**, then **balance to CGST and/or SGST/UTGST in any order/proportion** | CGST s.49(5), **Rule 88A**; Circular 98/17/2019 | taxtmi; cleartax ITC utilisation | VERIFIED |
| **CGST** | To **CGST**, then **IGST**. **Cannot** be used for SGST/UTGST. | s.49(5) | cleartax | VERIFIED |
| **SGST/UTGST** | To **SGST/UTGST**, then **IGST** (IGST only **after** IGST credit is fully exhausted — s.49A/49B / Rule 88A). **Cannot** be used for CGST. | s.49(5), 49A, 49B, Rule 88A | cleartax; taxtmi | VERIFIED |
| Overarching (Rule 88A) | **IGST credit must be fully utilised first** (against IGST, then CGST/SGST) **before** CGST or SGST credit is used. | Rule 88A | cleartax | VERIFIED |

### 9.4 Interest (s.50) & late fee (s.47)

| Item | Value | Primary | Second | Status |
|------|-------|---------|--------|--------|
| **Interest — delayed tax payment** | **18% p.a.** (s.50(1)); on **net cash** liability where return filed late (proviso + Rule 88B) | CGST s.50(1); **Rule 88B** (cbic repository) | indiafilings Rule 88B; cleartax | VERIFIED |
| **Interest — wrongly availed & utilised ITC** | **18% p.a.** (s.50(3), as amended; reduced from 24% by Finance Act 2022, retro 01-07-2017); runs from utilisation to reversal | CGST s.50(3); Rule 88B | cleartax; taxguru; masterindia | VERIFIED (18%); legacy 24% UNVERIFIED |
| **Late fee — GSTR-3B / GSTR-1 (s.47)** | Base **₹50/day** (₹25 CGST + ₹25 SGST); **Nil return ₹20/day** (₹10+₹10). Caps by AATO (rationalised by **Notification 19/2021** for 3B, **20/2021** for GSTR-1): Nil **₹500**; AATO ≤₹1.5cr **₹2,000**; ₹1.5–5cr **₹5,000**; >₹5cr **₹10,000** (CGST+SGST combined). | CGST s.47; Notifications 19/2021 & 20/2021-CT | indiafilings late-fee; cleartax GST late fees | VERIFIED (per-day & structure); exact AATO caps UNVERIFIED (confirm notifications) |
| **Late fee — GSTR-9/9C (s.47(2))** | ₹200/day (₹100+₹100) capped at **0.5% of turnover**; **Circular 246/03/2025** — no refund of late fee already paid; late fee for 9C counted with 9 | CGST s.47(2); Circular 246/03/2025-GST (cbic-gst.gov.in) | caclubindia; taxtmi | VERIFIED (circular identity); detailed caps UNVERIFIED |

---

## 10. UNVERIFIED items (consolidated — require human confirmation against primary text)

1. **s.17(5)(c)/(d)** — Finance Act 2025 **retrospective** "plant or machinery"→"plant and machinery" (w.e.f. 01-07-2017): single secondary class; confirm Finance Act 2025 gazette.
2. **s.17(5)** exact verbatim sub-clause wording & the ≤13-seat exceptions text (structure verified; verbatim not directly loaded — TLS cert error on CBIC repository).
3. **Rule 37 interest start date** — "date of availment" vs "181st day": sources conflict.
4. **Rule 37 reclaim** not bound by s.16(4): single-source.
5. **IMS mandatory/enforcement timeline** — exact date IMS action becomes penalty-mandatory (vs deemed-accept) and precise effective dates of Oct-2025 enhancements.
6. **IMS excludes RCM invoices** — confirm against GSTN advisory.
7. **Time of supply (CGST ss.12–14)** and **IGST ss.12–13 service sub-rules** — headings confirmed; sub-rules not independently re-verified this session.
8. **Circular 212/06/2024 withdrawal w.e.f. 01-10-2025** — one secondary; confirm.
9. **s.15 Finance Act 2026 discount-linkage amendment** — reportedly **not yet in force**.
10. **ITC-04 ₹5cr-split notification number** — 35/2021-CT vs 38/2019-CT.
11. **Annexure VI (GTA opt-out)** — secondary only.
12. **s.9(3)** full **current** enumerated lists in 4/2017-CTR & 13/2017-CTR (notification identity verified; many amendments since 2017 — pull consolidated text).
13. **Late-fee AATO caps** (₹2,000/₹5,000/₹10,000) and legacy **24%** s.50(3) rate — confirm 19/2021 & 20/2021-CT.
14. **GSTR-9 ≤₹2cr exemption** exact 2025 notification number (13/2025-CT / 15/2025-CT referenced).
15. **GSTR-1A** exact filing window wording.

---

## 11. DOWNLOAD MANIFEST — official JSON schemas / tools not extractable in this session

> Fetch each from the official source and save to the indicated local path. (Direct machine-fetch failed here due to TLS-cert verification on `taxinformation.cbic.gov.in` and binary-PDF on `cbic-gst.gov.in`; the EWB/IRP/offline-tool schema bundles are ZIP/Excel assets that must be downloaded by a browser-capable agent or human.)

| # | Asset | Official source URL | Suggested local path |
|---|-------|---------------------|----------------------|
| 1 | **GSTR-1 offline utility / "Returns Offline Tool" (incl. JSON schema & sample)** | `https://www.gst.gov.in/download/returns` (Downloads → Offline Tools → "Returns Offline Tool") | `docs/compliance/research/downloads/gstr1/returns-offline-tool.zip` |
| 2 | **GSTR-1 / GSTR-1A JSON schema & format spec (API & offline)** | GSTN developer portal `https://developer.gst.gov.in/apiportal/taxpayer/returns` (GSTR-1 "Save" schema) | `docs/compliance/research/downloads/gstr1/gstr1-json-schema.json` |
| 3 | **GSTR-3B offline / prepare-offline JSON schema & utility** | `https://www.gst.gov.in/download/returns` (GSTR-3B Offline Utility) | `docs/compliance/research/downloads/gstr3b/gstr3b-offline-utility.zip` |
| 4 | **e-Invoice (NIC IRP) JSON schema (Schema v1.1 / INV-01)** | `https://einvoice1.gst.gov.in` → Help → "Schema"; and `https://einvoice.gst.gov.in/einvoice/resources/schema` | `docs/compliance/research/downloads/einvoice/einvoice-schema-v1.1.json` |
| 5 | **e-Invoice JSON validation / e-invoice "Validations" rules (master & business validations)** | `https://einvoice1.gst.gov.in` → Documents/Help → "e-Invoice Validations" (and NIC "e-Invoice JSON Schema & Validation" PDF) | `docs/compliance/research/downloads/einvoice/einvoice-validation-rules.pdf` |
| 6 | **e-Invoice master codes (state, UQC, currency, port, HSN)** | `https://einvoice1.gst.gov.in` → Masters | `docs/compliance/research/downloads/einvoice/einvoice-master-codes.json` |
| 7 | **e-Way Bill BULK generation JSON format + sample** | `https://ewaybillgst.gov.in` → "Bulk Generation Tools" → EWB Bulk Generation (JSON format & template) | `docs/compliance/research/downloads/ewaybill/ewb-bulk-json-format.zip` |
| 8 | **e-Way Bill Excel→JSON converter / preparation tool** | `https://ewaybillgst.gov.in` → "Bulk Generation Tools" → "JSON Preparation Tool" (EWB, consolidated EWB-02) | `docs/compliance/research/downloads/ewaybill/ewb-json-preparation-tool.xlsm` |
| 9 | **e-Invoice IRP bulk IRN generation tool/format (NIC)** | `https://einvoice1.gst.gov.in` → "Tools" → "Bulk Generation Tools" | `docs/compliance/research/downloads/einvoice/einvoice-bulk-generation-tool.zip` |

---

## 12. Primary-source references (to pull for final certification)

- CGST Act 2017: ss. 15, 16, 17, 34, 47, 49, 49A, 49B, 50, 143 — `https://taxinformation.cbic.gov.in/` (CGST Act repository). *(TLS-cert error on automated fetch this session — load via browser.)*
- CGST Rules 2017: Rules 37, 37A, 42, 43, 45, 55, 59, 61, 62, 80, 88A, 88B, 138.
- IGST Act 2017: ss. 5(3), 10, 11, 12, 13.
- Notifications: 13/2017-CTR, 4/2017-CTR (s.9(3)); 03/2022-CTR (GTA FCM option); 13/2020-CT & 10/2023-CT (e-invoice threshold); 18/2022-CT (30-Nov); 19/2021 & 20/2021-CT (late fee); 35/2021-CT (ITC-04); 12/2024-CT (GSTR-4 / GSTR-1A).
- GSTN advisories: IMS (from Oct-2024; initial-phase advisory Oct-2025; import-of-goods Jan-2026); e-invoice 30-day reporting (05-11-2024).
- CBIC Circulars: 98/17/2019 (set-off), 212/06/2024 (discount ITC-reversal proof), **251/08/2025-GST** (post-sale discounts), 246/03/2025 (annual-return late fee).
- GST Council: 53rd meeting (GSTR-4 → 30 Jun); 56th meeting (22-09-2025 rate rationalisation incl. GTA).

*End of extract. Research only — no filings prepared or submitted.*
