# Research checkpoint — consolidated (26 Nov 2026)

All six domain extracts complete (`01`–`06` in this folder). This is the checkpoint the mission requires before W1/W4: what's verified, what's UNVERIFIED, the corrections the research forces, the download blocker, and the decisions needed.

## Verification reality (read this first)

Every statutory site that holds the **primary** text — CBIC (`cbic-gst.gov.in`, `taxinformation.cbic.gov.in`), `incometax.gov.in`, Protean/NSDL, MCA/eGazette, EPFO, ESIC, and the state PT portals — **refused automated fetch (403 / TLS error / binary PDF)**. So almost nothing reaches the strict bar of "two independent sources *including the primary gazette/notification PDF*". What the agents achieved instead: **two independent sources with at least one official-adjacent page** (PIB, Lok Sabha answers, ICAI, GSTN advisories, the gazette S.O./G.S.R./notification *number* quoted by multiple law firms). That is strong, but the **final primary-source lock is pending the downloads** in §D. Nothing below should be hard-coded as VERIFIED-for-build until its primary PDF is pulled and checked.

## A. VERIFIED (two independent sources, ≥1 official-adjacent)

| Item | Value | Key source(s) | File |
|---|---|---|---|
| GST 2.0 structure | slabs 0/5/18/40 eff 22 Sep 2025; 12% & 28% removed; Notif 09/2025-CT(Rate) | GST Council FAQ + PIB | 01 |
| **Apparel per-piece rate** | **≤ ₹2,500/piece → 5%; > ₹2,500 → 18%** (up from ₹1,000 / 12%); rate is a *function of per-piece value* | PIB "Threads of Reform" 17 Sep 2025 + Lok Sabha Q.2509 | 01 |
| e-invoice mandate | AATO > ₹5 cr (any FY since 2017-18); Notif 10/2023-CT, eff 1 Aug 2023 | GSTN + EY/Taxmann | 02 |
| e-invoice 30-day IRN | AATO ≥ ₹10 cr: IRN within 30 days; eff 1 Apr 2025 | GSTN Advisory 05 Nov 2024 | 02 |
| e-way bill | consignment > ₹50,000; validity 1 day/200 km; bulk JSON available | Rule 138 + NIC | 02 |
| IMS | live 1 Oct 2024; accept/reject/pending; no-action → deemed accept; 2B on 14th | GSTN advisories | 02 |
| s.34 credit-note limit | 30 Nov following FY (or annual return, earlier) | CGST s.34(2) + Notif 18/2022 | 02 |
| s.16(4) ITC limit | 30 Nov following FY | CGST s.16(4) | 02 |
| GTA (post 22 Sep 2025) | 5% no-ITC (RCM or FCM) or 18% with-ITC; Annexure V opt-in by 15 Mar | GST Council flyer | 02 |
| ITC-04 | > ₹5 cr half-yearly (25 Oct/25 Apr); ≤ ₹5 cr annual | CGST Rule 45 | 02 |
| Post-sale discount | Circular 251/08/2025 (12 Sep 2025): commercial CN → no dealer ITC reversal | CBIC circular | 02 |
| **IT Act 2025** | in force 1 Apr 2026, applies Tax Year 2026-27; 1961 Act for FY25-26 & earlier; rates unchanged | CBDT press + salient-features | 03 |
| **§ renumbering** | TDS salary → §392, other TDS → master **§393**, TCS → **§394**; forms 24Q→138, 27Q→144; FVU/RPU **1.x** | official Act 2025 map | 03 |
| **206AB / 206CCA** | **OMITTED w.e.f. 1 Apr 2025** (Finance Act 2025) | official §-pages + TaxScan/TaxGuru | 03 |
| **206C(1H) TCS-goods** | **OMITTED w.e.f. 1 Apr 2025**; 194Q is the only goods-level deduction now | official + secondary | 03 |
| **194T (new)** | firm/LLP → partner; 10%; > ₹20,000/partner/FY; from 1 Apr 2025 | official §194T + Taxmann | 03 |
| 194C / 194H / 194-I / 194Q | 1%–2% / 2% (₹20k) / 2%–10% (₹50k/mo) / 0.1% (>₹50L, buyer >₹10cr) | official chart + 2 secondary | 03 |
| 206AA | no-PAN higher rate — **remains in force** | official | 03 |
| Tax audit | 44AB ₹1 cr (₹10 cr if cash ≤5% both sides); 44ADA ₹50L/₹75L; 3CD cl.35 = quantitative details | official | 03 |
| 40A(3) | cash disallowance > ₹10,000/person/day (₹35k transporters) | official | 03 |
| Ind AS trigger | net worth ≥ ₹250 cr or listed (Phase II, once covered always covered) | ICAI + firms | 04 |
| SMC | turnover ≤ ₹250 cr & borrowings ≤ ₹50 cr; exempt AS-3 & AS-17 fully | ICAI Compendium | 04 |
| **Audit trail** | proviso to Rule 3(1): trail + edit log, **cannot be disabled**; FYs from 1 Apr 2023; auditor Rule 11(g) | ICAI IG 2024 + Deloitte | 04 |
| Backup / retention | Rule 3(5) **daily backup on servers in India**; Rule 3(6) ROC intimation; **8-yr retention** (s.128(5)) | G.S.R. 624(E) + s.128 | 04 |
| MSMED | 15-day (no agreement) / 45-day cap; interest **3× RBI Bank Rate compounded monthly**; micro & small only; s.43B(h) | MSMED Act + dcmsme | 04 |
| CARO 2020 | 21 clauses (i)–(xxi), operative FY 2021-22 | ICAI GN + KPMG | 04 |
| EPF admin | 0.50% of PF wages, **min ₹500/mo**; EDLI admin waived; EE/ER 12%; EPS 8.33%; EDLI 0.5% | S.O. 2011(E) + ESIC-adjacent | 05 |
| Labour Codes | all four in force **21 Nov 2025**; wages def = basic ≥ 50% of total; central rules notified 8 May 2026 | PIB + labour.gov.in FAQ | 05 |
| ESIC | ceiling ₹21,000 (₹25k disability); EE 0.75% / ER 3.25%; ₹176/day low-wage exempt | ESIC site + G.S.R. 638(E) | 05 |
| Gratuity / Bonus | 15/26 days-wages, ₹20L private cap; bonus 8.33–20%, ₹21k eligibility / ₹7k calc ceiling | Acts + secondary | 05 |

## B. Corrections the research FORCES (actionable deltas vs the current code / ENG-01 seed)

| # | Delta | Current state | Action | Severity |
|---|---|---|---|---|
| D1 | **EPF ceiling ₹15,000 → ₹25,000** (eff 17 Sep 2026, S.O. 5109(E)) | code `PF.wageCeiling="15000"`, register seed `PAY.PF` = 15000 | new effective-dated `PAY.PF` **version** from 2026-09-17 (ceiling 25000, EPS cap moves); keep the old version for pre-date periods | **P1** (under-computes PF) — figure UNVERIFIED (gazette not pulled; S.O. pinned) |
| D2 | **206AB / 206CCA repealed** (1 Apr 2025) | gap IT-02 said "build 206AB" | **do not build**; void IT-02; retire any non-filer-higher-rate path if present | corrects a wrong build |
| D3 | **206C(1H) TCS-on-goods repealed** (1 Apr 2025) | — | ensure no TCS-on-goods logic; 194Q only | — |
| D4 | **194T new** (firm→partner, 10%, >₹20k) | not present | add as a TDS section (effective 1 Apr 2025) | P2 |
| D5 | **IT Act 2025 renumbering** | TDS keyed by old section strings | keep old→new map (§392/393/394); any post-1 Apr 2026 return/export uses new codes | P2 (returns reject otherwise) |
| D6 | **194H = 2% / ₹20,000** (Oct24/Apr25) | verify code | confirm rate/threshold in register | P2 |
| D7 | **Audit-trail infra**: daily India-located backup + 8-yr retention + Rule 3(6) ROC intimation | hash-chain exists; backup cadence/location/retention not enforced | W8: backup config (India), retention policy, coverage audit | P1 (companies) |
| D8 | **MSME class limits revised 1 Apr 2025; small-company def ~1 Dec 2025 (₹10cr/₹100cr)** | applicability engine thresholds | update thresholds (CARO exemption, MSME class) once primaries pulled | P2 — UNVERIFIED |
| D9 | **IMS accept/reject/deemed-accept** | not built | part of GST-06 (W4) | P1 |
| D10 | **Post-sale discount** Circular 251/08/2025 | discount logic | commercial CN → no recipient ITC reversal | P2 |

## C. UNVERIFIED — needs the primary PDF or a second source (do not hard-code)

Per-HSN schedule serials in 09/2025-CT(Rate) & the textile job-work line (15/2025); EPF ₹25k gazette text + Sep-2026 pro-rata question + EPS cap figure; **most state PT slabs** (no state portal was machine-readable — Odisha abolished 1 Apr 2026, WB replaced 1 Oct 2026, the rest UNVERIFIED); ECR exact field layout; 194J threshold (₹30k vs ₹50k conflict); 44AD caps (₹2cr/₹3cr); 269SS/ST/T values; new form numbers for 26Q/27EQ; live FVU/RPU version; MSME classification-revision & small-company-threshold texts; s.17(5) verbatim wording + FA-2025 "plant and machinery" retro change; Rule 37 interest start; IMS enforcement timeline; Schedule III full line items; LWF amounts & levying states; RBI Bank Rate (for MSME interest). Full per-domain UNVERIFIED lists are in each file.

## D. Combined download manifest — THE blocker

Public, no-login official assets the agents could not fetch (gov sites blocked automation). Grouped; the **critical-for-go-live** subset is marked ★.

- **GST rate/law** ★ Notif 09/2025-CT(Rate) & 15/2025-CT(Rate) (job work); GST Council FAQ/press (PIB); Lok Sabha Q.2509.
- **GST schemas (for W4 export validation)** ★ GSTR-1/1A & GSTR-3B offline-tool JSON schemas; e-invoice NIC INV-01 **v1.1** schema + validation rules + master codes; e-way bill **bulk JSON format** + Excel→JSON converter.
- **Income-tax/TDS (W5)** ★ FVU + RPU 1.x utilities; TDS file format; Form 3CD schema/JSON; IT Act 2025 full text + salient-features; challan 281 ref.
- **Payroll (W1/W7)** ★ EPFO ₹25k ceiling gazette **S.O. 5109(E)**; ECR file-structure spec + ECR 2.0 intro; ESIC return template; **state PT schedules** (MH/KA/WB/TG/AP/GJ/TN/MP/KL + NE states); LWF state boards.
- **Standards/company law (W6/W8)** Schedule III (Div I & II) + 2021 amendment; CARO 2020 order; AS Rules 2021 + ICAI Compendium; Ind AS Rules 2015; Companies (Accounts) Rules 3; MSMED Act + classification notification + MSME-1; ICAI audit-trail IG 2024.
- **Onboarding (W9)** Tally XML/TDL format docs; Busy export formats.

Exact URLs + intended local paths under `downloads/` are in §(download manifest) of each domain file.

## E. Decisions needed before W1/W4

1. **How to get the downloads** (this gates the primary-source lock and the schema-validated exports). Options: (a) I attempt the public PDFs/schemas via the in-app browser pane (they need no login); or (b) you drop the ★ items into `docs/compliance/research/downloads/`. Until the primary PDFs are in, figures stay `IMPLEMENTED-SOURCE-UNVERIFIED`, never VERIFIED-for-build.
2. **W1/W4 kickoff order.** Proposed: W1 rule register — land the no-download-needed deltas first (D2 206AB removal, D3 206C(1H), D4 194T, and the EPF-ceiling **version** D1 pending the gazette), re-route the PT/PF/TDS engines onto the register; then W4 GST — GST-01 HSN master (needs Notif 09/2025), GST-06 ITC + IMS, GST-07 portal-uploadable JSON via the offline route (needs the schemas).
3. **Re-derivation wave.** The agents already two-sourced the critical GST/TDS figures (one official-adjacent each). Proposal: the "independent second check" for those is the **primary-PDF download**, not another agent wave. Agree, or commission a focused re-derivation agent for the apparel rate + EPF ceiling specifically?

## W1 progress (26 Nov) — first deltas recorded in the register

- **Browser-pane path confirmed working** on gov-adjacent sources. **D1 (EPF ceiling ₹25,000) is now officially corroborated**: PIB press release 22-09-2026 (pib.gov.in) states the ceiling went "15,000 to 25,000 per month … official Gazette Notification … Code on Social Security," matching S.O. 5109(E) and the multiple law-firm sources. The eGazette PDF exists (still worth pulling for the EPS-cap/pro-rata mechanics).
- **Recorded in the effective-dated register** (migration `0198`, append-only, tested): `PAY.PF` **v2** (ceiling 25,000, from 2026-09-17 — v1 ₹15,000 still resolves for earlier dates) and **`IT.TDS.194T`** (10%, >₹20,000, from 2025-04-01, mapped to the IT-Act-2025 master §393). **No engine re-routed yet**, so product behaviour is unchanged; these are reference-data corrections awaiting the engine cutover.
- Still pending for these rows: the primary gazette/bare-Act PDFs (download manifest) before they move past `IMPLEMENTED-SOURCE-UNVERIFIED`.
