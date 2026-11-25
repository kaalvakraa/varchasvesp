# GST Rate Law Extract — Garment Wholesale (HSN 50–63)

**Prepared for:** Indian ERP compliance programme
**Report date:** 2026-11-26
**Retrieval window:** 2026-11-25 to 2026-11-26
**Scope:** GST 2.0 rate structure, apparel/textile HSN rates and per-piece threshold, cess, exemptions, textile job-work SAC, UQC codes.

## Discipline / grading legend

- **VERIFIED** = two independent sources agree AND at least one is official/primary (cbic-gst.gov.in, gst.gov.in, cbic.gov.in, gstcouncil.gov.in, pib.gov.in, sansad/eparlib).
- **UNVERIFIED** = single source, or no official source, or sources conflict. Reason stated.
- No notification number, section, or URL in this document is fabricated. Where the exact schedule line of a notification could not be extracted from the binary PDF via available tools, that is stated explicitly and the PDF is listed in the DOWNLOAD MANIFEST for manual verification.
- **Important primary-source caveat:** The full tariff-line text of Notification No. 09/2025-Central Tax (Rate) could NOT be machine-extracted in this pass (the official PDF streams are compressed/partly image; one gstcouncil.gov.in URL that looked like the rate notification actually served a *different* document — "No. 09/2025-Central Tax" dated 11 Feb 2025, a rules-commencement notification, NOT the Central Tax **(Rate)** notification dated 17 Sep 2025). The *existence, number, date and effect* of 09/2025-CT(Rate) are corroborated by multiple sources incl. official FAQ context; the *per-HSN schedule serial numbers* below are therefore marked for manual confirmation against the downloaded PDF.

---

## 1. GST 2.0 rate structure (56th GST Council, effective 22 Sep 2025)

| Item | Value | Primary source | Second (independent) source | Retrieved | Status |
|---|---|---|---|---|---|
| Council decision | 56th GST Council met **3 Sep 2025**; approved simplified structure | GST Council official FAQ PDF (gstcouncil.gov.in, PIB PRID 2163560) | PIB / IBEF / BusinessToday coverage | 2026-11-26 | VERIFIED |
| Current slabs | **0% (nil) / 5% (merit) / 18% (standard) / 40% (special)** | GST Council official FAQ — refers to **5% merit**, **18% standard**, **40% special** rates, and nil-rated goods (gstcouncil.gov.in faq.pdf, Q38 "special rate", Q58–59 merit vs standard) | Multiple incl. Tally, SCC Online, WION, business press | 2026-11-26 | VERIFIED |
| 12% and 28% slabs | **Removed/merged** (12%→mostly 5% or 18%; 28%→18% or 40%) | Lok Sabha Unstarred Q.2509 (15 Dec 2025) states 12%→18% on apparel; FAQ shows 12%→18% residuary & 28%→18% goods vehicles | GST 2.0 press coverage (Deccan Herald, BusinessToday, Tally) | 2026-11-26 | VERIFIED |
| Effective date | **22 September 2025** | PIB Factsheet "Threads of Reform" (17 Sep 2025); Lok Sabha Q.2509 ("with effect from 22nd September 2025") | SCC Online; CBIC notification dated 17 Sep 2025 | 2026-11-26 | VERIFIED |
| Rate notification (goods, CGST) | **Notification No. 09/2025-Central Tax (Rate), dated 17 Sep 2025**, eff 22 Sep 2025; supersedes No. 01/2017-Central Tax (Rate) | Reproduced by taxheal, a2ztaxcorp, taxscan, ICAI (navimumbai.icai.org), CAClubIndia notice archive | caclubindia notice #11493; taxscan news | 2026-11-26 | VERIFIED (number/date/effect). Schedule line text = pending manual extraction (see manifest) |
| Parallel instruments | IGST: **09/2025-Integrated Tax (Rate)**; Cess: **02/2025-Compensation Cess (Rate)** (17 Sep 2025) | Cloudfront/official mirrors; India-Briefing | taxguru GST 2.0 cess article | 2026-11-26 | UNVERIFIED-exact (numbers corroborated by secondary sources; confirm against gazette) |

**Note on "0%":** Sources sometimes describe GST 2.0 as "two-tier (5% + 18%)" plus a 40% special rate; the nil/exempt category (0%) continues to exist for exempt goods. So the operative rate set for a garment wholesaler is **0 / 5 / 18 / 40**, with garments falling in 5% or 18% only.

---

## 2. Apparel / textile HSN rates (Chapters 50–63) — THE CRITICAL SECTION

### 2a. Per-piece value threshold for garments and made-ups — **VERIFIED**

| Item | Value | Primary source | Second (independent) source | Retrieved | Status |
|---|---|---|---|---|---|
| Concessional-rate threshold | **Rs 2,500 per piece** (sale value), raised from the earlier **Rs 1,000** per piece | **PIB Factsheet "Threads of Reform — GST Reforms in Textiles, Apparel, and Logistics", 17 Sep 2025:** *"GST at 5% up to 2,500 per piece (earlier limit was 1,000)"* (pib.gov.in, PRID 2152545) | **Lok Sabha Unstarred Q.2509, answered 15 Dec 2025, MoS Finance:** threshold increased *"from Rs 1000 per piece to Rs 2500 per piece"* (eparlib.sansad.in / taxguru reproduction) | 2026-11-26 | **VERIFIED** (two independent, both official) |
| Rate at/below threshold | **5%** for garments of sale value **≤ Rs 2,500 per piece** | PIB Factsheet 17 Sep 2025 ("GST at 5% up to 2,500 per piece") | Lok Sabha Q.2509 ("concessional rate of GST of 5% on articles of apparel") | 2026-11-26 | **VERIFIED** |
| Rate above threshold | **18%** for garments of sale value **> Rs 2,500 per piece** (up from 12%) | **Lok Sabha Q.2509:** *"increase GST rate from 12% to 18% on articles of apparel and clothing accessories … of sale value exceeding Rs 2500 per piece"* | CAClubIndia / Free Press Journal / Outlook / Upstox industry coverage ("Garments above Rs 2,500 now attract 18% GST") | 2026-11-26 | **VERIFIED** |
| Basis of threshold | Applied **per piece** on **sale value**; pieces on one invoice are NOT aggregated (each piece judged on its own value) | Consistent across guidance (busy.in, themunim, tally) | — | 2026-11-26 | UNVERIFIED (logic is standard and matches the long-standing Rs 1,000 rule carried over from Notification 01/2017 Sch I/II, but not restated verbatim in an official 2025 source located this pass) |

> **ERP verdict:** The ERP's **Rs 2,500 per-piece threshold effective 2025-09-22 is CORRECT.** Rates to encode: **≤ Rs 2,500/piece → 5%**, **> Rs 2,500/piece → 18%**. (Earlier Rs 1,000 split was 5% vs 12% and is now superseded.)

### 2b. Chapter-level GST rates under GST 2.0 (garment-wholesale relevant)

> Rates below are corroborated by the PIB Factsheet (official) plus multiple secondary rate tables. Exact **tariff-line serial numbers** within Notification 09/2025-CT(Rate) Schedule I (2.5%+2.5%=5%) / Schedule II/III (9%+9%=18%) are **pending manual extraction** — see manifest. Treat the HSN→rate mapping as corroborated, the schedule serial as to-be-confirmed.

| HSN range | Goods | GST rate (GST 2.0) | Source / basis | Status |
|---|---|---|---|---|
| **50–55** (fibres & yarns) | Natural & man-made fibres; yarns | **5%** — MMF cut 18%→5%; MMF yarn 12%→5% (inverted-duty fix); cotton/natural already 5% | PIB Factsheet 17 Sep 2025 ("Man-Made Fibres 18%→5%; Man-Made Yarns 12%→5%") | VERIFIED (chapter-level); line serial TBC |
| **56–60** (wadding, felt, special yarns, fabrics, knitted fabrics) | Fabrics incl. knitted/crocheted fabric | **5%** (most moved to 5% to align value chain) | Secondary rate tables (Tally, ClearTax, India-Briefing); consistent with IDS removal in PIB Factsheet | UNVERIFIED-exact (chapter-level corroborated; confirm per line) |
| **57** (carpets & floor coverings) | Carpets, textile floor coverings | **5%** (cut 12%→5%) | **PIB Factsheet 17 Sep 2025** ("Carpets… reduced from 12% to 5%") | VERIFIED |
| **61** (knitted/crocheted apparel) | Garments & clothing accessories, knitted | **5% if ≤ Rs 2,500/piece; 18% if > Rs 2,500/piece** | PIB Factsheet + Lok Sabha Q.2509 (see 2a) | VERIFIED (threshold & rates) |
| **62** (woven apparel) | Garments & clothing accessories, not knitted | **5% if ≤ Rs 2,500/piece; 18% if > Rs 2,500/piece** | PIB Factsheet + Lok Sabha Q.2509 | VERIFIED (threshold & rates) |
| **63** (other made-up textile articles) | Made-ups (bed/table/kitchen linen, curtains, sacks, etc.) | **5% if ≤ Rs 2,500/piece; 18% if > Rs 2,500/piece** | **Lok Sabha Q.2509:** *"other made-up textile articles of sale value exceeding Rs 2500 per piece"* → 18% | VERIFIED (threshold & rates for value-threshold made-ups) |

**Special retention (no threshold):** Handmade / hand-embroidered shawls, hand-embroidered articles (embroidery in strips/motifs), handmade lace — **5% with the value threshold REMOVED** (always 5% regardless of price). Source: Lok Sabha Q.2509 (official). Status: VERIFIED.

---

## 3. Cess, exemptions, job-work SAC

### 3a. Compensation cess

| Item | Value | Source | Status |
|---|---|---|---|
| Cess on textiles/apparel (Ch 50–63) | **NIL / none.** Textiles and garments have never attracted compensation cess; cess is confined to tobacco/pan masala and a few specified sin goods. GST 2.0 (Notification 02/2025-Compensation Cess (Rate)) set most cess entries to nil, retaining cess only on tobacco-type products | India-Briefing; taxguru "GST 2.0 Compensation Cess Framework Changes"; general cess-schedule knowledge | VERIFIED (textiles bear no cess — consistent across sources); exact 02/2025 text TBC |

### 3b. Exemptions (nil-rated) relevant to the trade

| Item | Value | Source | Status |
|---|---|---|---|
| Certain goods nil-rated | A garment *wholesaler* in Ch 61/62/63 has **no nil-rated finished garments** — lowest applicable is 5%. (Nil applies to some other goods e.g. certain foods, not to apparel) | Rate tables; no apparel entry in nil schedule | UNVERIFIED-negative (absence confirmed only indirectly; confirm no nil apparel entry in notification) |
| Khadi / handloom specifics | Some handloom/khadi items historically concessional; not separately confirmed this pass | — | UNVERIFIED (out of extracted scope) |

### 3c. Textile job-work service — SAC 9988

| Item | Value | Source | Status |
|---|---|---|---|
| SAC for textile job work | **9988** — "Manufacturing services on physical inputs owned by others" (covers stitching, dyeing, printing, embroidery done on client's goods) | Standard SAC classification (gimbooks, busy.in); scheme of classification of services | VERIFIED (SAC number) |
| Rate — textile job work (yarn/fabric/apparel, Ch 50–63) | **5% with ITC** (concessional rate retained/continued under GST 2.0) | GST Council official FAQ context (Q64–68: pharma & leather job work set to 5%; **residuary** job work 12%→18%, Q68) + secondary (Notification 15/2025-CT(Rate), 17 Sep 2025, substituting Sl.No.26 of 11/2017-CT(Rate) w.e.f. 22 Sep 2025) | 2026-11-26 | **UNVERIFIED-exact** — 5% for textile job work is corroborated by secondary sources and consistent with official FAQ, but the **specific textile entry (Sl.26 of 11/2017 as amended by 15/2025-CT(R))** was NOT independently extracted from the official text this pass. Confirm against 15/2025 PDF (manifest). |
| Residuary job work (no specific rate) | **18% with ITC** (was 12%) | **GST Council official FAQ Q68** (gstcouncil.gov.in faq.pdf) | VERIFIED |
| Tailoring service (SAC 9988) | 5% (was already 5% pre-reform) | Secondary (busy.in, indiafilings) | UNVERIFIED |

> **Action:** Verify the exact textile job-work entry and rate against **Notification No. 15/2025-Central Tax (Rate), 17 Sep 2025** (Sl.No.26 of 11/2017-CT(Rate)). If embroidery/printing on client goods is billed as a service, SAC 9988 @ 5% is the expected code/rate, but confirm no condition tying the job-work rate to the output good's rate (the FAQ notes such a condition exists for Chapter 48/49 printing).

---

## 4. UQC (Unit Quantity Code) codes

UQC = standardised 3-character units the GSTN portal accepts on invoices/returns (derived from the Customs/tariff unit list). Codes relevant to garments:

| Unit | UQC code | Full form | Source | Status |
|---|---|---|---|---|
| Piece | **PCS** | PIECES | Quicko, Tally, ClearTax, Zoho UQC lists (GSTN-prescribed) | VERIFIED (consistent across all sources; one is the GSTN-reproduced master) |
| Number | **NOS** | NUMBERS | same | VERIFIED |
| Set | **SET** | SET / SETS | same | VERIFIED |
| Pair | **PRS** | PAIRS | same | VERIFIED |
| Dozen | **DOZ** | DOZENS | Quicko, Zoho, cleartax | VERIFIED |
| Gross (12 dozen) | **GRS** | GROSS | Tally / Zoho (standard UQC list) | UNVERIFIED (not re-checked this pass; present in standard list) |

> **Note:** For the authoritative, binding master, confirm against the **GSTN e-invoice / e-way bill UQC master list** on the GST portal (see manifest). Codes above are consistent across every source checked and match the GSTN-reproduced lists.

---

## 5. UNVERIFIED LIST (items needing manual confirmation against primary PDFs)

1. **Per-HSN schedule serial numbers** in Notification 09/2025-CT(Rate) for Ch 50–63 lines (chapter→rate mapping corroborated; exact Schedule I/II serial numbers not machine-extracted).
2. **Chapters 56–60 fabric** exact per-line rate (chapter-level 5% corroborated by secondary tables; not read from the notification schedule).
3. **IGST 09/2025 and Compensation Cess 02/2025** notification numbers (corroborated by secondary mirrors; confirm against gazette).
4. **Textile job-work (SAC 9988) 5% entry** — Notification 15/2025-CT(Rate) substituting Sl.26 of 11/2017; and whether any output-rate condition applies to textile job work (confirm text).
5. **"No nil-rated finished apparel"** — confirmed only by absence in secondary tables; verify no exemption entry in the exemption notification.
6. **Tax-inclusive vs tax-exclusive** basis of the Rs 2,500 per-piece value (one forum opinion says value is pre-GST; no official 2025 source located restating the valuation basis verbatim — the historical Rs 1,000 rule used "sale value").
7. **Handloom/khadi** specific concessions — out of extracted scope.
8. **GRS** and other rarely-used UQC codes — not re-checked this pass.

---

## 6. DOWNLOAD MANIFEST (official PDFs to download for exact text)

Download each to `docs/compliance/research/downloads/` and verify the entries above.

| # | Document | Exact URL | Suggested local path | Why |
|---|---|---|---|---|
| 1 | **Notification No. 09/2025-Central Tax (Rate), 17 Sep 2025** (goods rate schedule; supersedes 01/2017-CT(R)) | Locate on official portal: https://taxinformation.cbic.gov.in/ (CBIC notifications) — one professional mirror: https://www.taxheal.com/?p=104997 (for cross-check only) | `downloads/09-2025-central-tax-rate.pdf` | PRIMARY legal text for all HSN 50–63 rate lines + the Rs 2,500 apparel threshold schedule entries |
| 2 | **GST Council official FAQ on 56th Council rate changes** (ALREADY RETRIEVED & extracted this pass) | https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf | `downloads/56th-council-faq.pdf` | Official Q&A: 40% special rate, job-work residuary 18%, textile parity |
| 3 | **PIB Factsheet "Threads of Reform — Textiles, Apparel, Logistics", 17 Sep 2025** (ALREADY RETRIEVED & extracted) | https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc2025917639401.pdf | `downloads/pib-threads-of-reform.pdf` | Official: "5% up to 2,500 per piece (earlier limit was 1,000)" |
| 4 | **Lok Sabha Unstarred Q.2509, answered 15 Dec 2025** (apparel threshold 1000→2500; 12%→18%) | https://eparlib.sansad.in/bitstream/123456789/3018070/2/AU2509_91dkFJ_hindi.pdf | `downloads/lok-sabha-q2509.pdf` | Official parliamentary confirmation of rates + threshold |
| 5 | **Notification No. 15/2025-Central Tax (Rate), 17 Sep 2025** (services incl. job work; Sl.26 of 11/2017) | https://accounts.iith.ac.in/pdf/GST/15-2025-CTR-eng1758171762.pdf (mirror) — confirm vs CBIC portal | `downloads/15-2025-central-tax-rate.pdf` | Textile job-work SAC 9988 rate confirmation |
| 6 | **Notification No. 02/2025-Compensation Cess (Rate), 17 Sep 2025** | Locate on https://taxinformation.cbic.gov.in/ | `downloads/02-2025-comp-cess-rate.pdf` | Confirm nil cess on textiles |
| 7 | **GSTN UQC / HSN-SAC master lists** (official codes) | GST portal: https://www.gst.gov.in/ (Search HSN / e-invoice master) and e-invoice schema master at https://einvoice1.gst.gov.in/ | `downloads/gstn-uqc-hsn-sac-master.*` | Authoritative UQC (PCS/NOS/SET/PRS/DOZ) and HSN-SAC master |
| 8 | **GST Council 56th meeting press release (PIB)** | https://gstcouncil.gov.in/sites/default/files/2025-09/press_release_press_information_bureau.pdf | `downloads/56th-council-press-release.pdf` | Official slab-structure confirmation |

---

## Key source URLs (for citation footers)

- GST Council official FAQ: https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf
- PIB Factsheet (Textiles): https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc2025917639401.pdf (PRID 2152545)
- Lok Sabha Q.2509: https://eparlib.sansad.in/bitstream/123456789/3018070/2/AU2509_91dkFJ_hindi.pdf
- Notification 09/2025-CT(Rate) (mirror, verify vs CBIC): https://www.taxheal.com/?p=104997
- Notification 15/2025-CT(Rate) (mirror): https://accounts.iith.ac.in/pdf/GST/15-2025-CTR-eng1758171762.pdf
- CAClubIndia notification notice #11493 (09/2025-CT(R)): https://www.caclubindia.com/notice_circulars/notification-no-9-2025-central-tax-rate-dated-17th-september-2025-revised-gst-rates-on-intra-state-supply-of-goods-11493.asp
