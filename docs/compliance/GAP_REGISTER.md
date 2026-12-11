# Phase 2 — Gap register

Every place where behaviour is compared to an authoritative source and a gap exists. Severity = `P0` wrong tax/legal exposure · `P1` material misstatement/missed filing · `P2` control weakness · `P3` polish. Status vocabulary per `README.md`. **"Tests pass" ≠ "conforms"** — the suite being green (1,420 tests) is reported separately from conformance.

Convention: *Current* = what the code does today (grounded in the source files named); *Required* = the authoritative behaviour; *Source* cited to the primary instrument where known, else the item is `IMPLEMENTED-SOURCE-UNVERIFIED` and listed in `OPEN_QUESTIONS.md`.

---

## ENG — Rule governance (the backbone)

| ID | Source | Current | Required | Sev | Status |
|---|---|---|---|---|---|
| ENG-01 | Non-negotiable rule 3; MCA change-control expectations | **Foundation built** (`compliance_rules` table, migration `0196`, resolver `services/rulereg.ts`, seed of PF/ESI/PT.27 from the constants, 6 tests incl. drift-guard + determinism). Engines still compute from code constants; the register does not yet drive runtime. | Re-route each engine onto the register (per gap, byte-identical, tested) so a law change is a new rule **version**, not a redeploy; add the admin maintenance screen. | P1 | **IMPLEMENTED-TESTED** (foundation); engine re-routing per gap = ongoing |
| ENG-02 | Rule 7 (explainability) | Computed figures are not accompanied by a rule_id + source trail. | Each tax/accounting figure carries its rule_id, inputs, formula, source, effective date. | P2 | NOT-STARTED |
| ENG-03 | IT Act 2025 (eff. 1 Apr 2026) | Some logic/reporting keys off **section numbers** (e.g. 194-series strings in `tds.ts`). Act renumbered ≈819→536 sections; rates stated revenue-neutral. | Key rules by **rule_id**; maintain an **old(1961)→new(2025) section map** for display/returns; computations unchanged where rates unchanged. | P2 | IMPLEMENTED-SOURCE-UNVERIFIED |

---

## A — Books & Accounting Standards

| ID | Source | Current | Required | Sev | Status |
|---|---|---|---|---|---|
| ACC-01 | Double-entry; ICAI | `postVoucher` enforces balanced vouchers; TB ties; BS diff 0; AR/AP = control; closing-stock journal; period seal. Proven by `phase6-invariants`, `payroll-run-invariants`. | (met, mechanically) | — | **IMPLEMENTED-TESTED** |
| ACC-02 | Schedule III, Companies Act 2013 (Div I AS / II Ind AS) | No evidence of a **Schedule III-format** financial-statement generator with the mandated line items, notes and ratios. | Schedule III P&L/BS (by division), note structure, CARO-relevant disclosures; applicability-gated to corporates. | P1 | NOT-STARTED (BLOCKED-NEEDS-ENTITY-FACT: corporate?) |
| ACC-03 | AS-3 / Ind AS 7 | **Cash-flow statement** generator not evidenced. | Cash-flow statement (indirect/direct), SMC exemption respected. | P1 | NOT-STARTED |
| ACC-04 | AS-22 / Ind AS 12 | **Deferred tax** (book-vs-IT depreciation and other timing differences) not evidenced, though both depreciation regimes exist (`depreciation.ts`). | Deferred-tax asset/liability from timing differences; disclosure. | P1 | NOT-STARTED |
| ACC-05 | AS-2 / Ind AS 2 | FIFO periodic register, valuation, NRV write-down (`stockfinance.ts`, `inventory.ts`). LIFO not used (correct). Recoverable GST excluded from cost — **verify**. | FIFO or weighted-average only; lower of cost & NRV; cost composition; write-down **and reversal**. | P2 | IMPLEMENTED-SOURCE-UNVERIFIED |
| ACC-06 | AS-10 / Ind AS 16, Sch II; AS-28 | Sch II (SLM/WDV, useful life, 5% residual, pro-rata) + IT block both coded correctly (`depreciation.ts`). **Useful-life table and IT block-rate table are not built-in** (entered per asset). **Impairment (AS-28)** not evidenced. Component approach not evidenced. | Ship Sch II useful-life master + IT block rates; component accounting; impairment test. | P1 | IMPLEMENTED-SOURCE-UNVERIFIED |
| ACC-07 | AS-9 / Ind AS 115 | Revenue on invoice; advances, returns, discounts handled. **Five-step / over-time / milestone** recognition and **deferred revenue** not evidenced. | Ind AS 115 five-step where applicable (e.g. services/projects); AS-9 otherwise. | P1 | IMPLEMENTED-SOURCE-UNVERIFIED |
| ACC-08 | MSMED Act; s.43B(h)-type | `msme.ts` ages MSME payables against **45 days**, interest, Udyam/`msmeClass`. | The Act's **15-day default** (no written agreement) vs **≤45 with agreement**; interest at 3× bank rate **compounded monthly**; 43B(h) disallowance flag for the ITR. | P1 | IMPLEMENTED-SOURCE-UNVERIFIED |
| ACC-09 | AS-18 / Ind AS 24 | **Manual flag + period summary built** (`services/controls.ts` `relatedParties`, `setRelatedParty`; `routes/controls.ts` `GET /controls/related-parties`, `PUT /accounts/:id/related-party`; web `/settings/controls`; tested in `controls.test.ts`). Formal director/relative/s.188 register and CARO/3CD feed are not built. | Related-party identification + disclosure; feeds CARO/Form 3CD. | P2 | IMPLEMENTED-SOURCE-UNVERIFIED |
| ACC-10 | AS-29 / Ind AS 37 | Provisions/contingencies handling not evidenced. | Provision vs contingent-liability classification + disclosure. | P2 | NOT-STARTED |
| ACC-11 | AS-11 (FX) | FX revaluation not evidenced. | If `foreign`, monetary-item restatement, exchange diff to P&L. | P2 | BLOCKED-NEEDS-ENTITY-FACT (foreign?) |

---

## B — GST

| ID | Source | Current | Required | Sev | Status |
|---|---|---|---|---|---|
| GST-01 | 56th Council, eff. 22 Sep 2025 (GST 2.0) | `slab.ts` tracks 22-Sep-2025 for **commodity-slab items** (footwear/textile value slabs). The **full HSN→rate master** reorganisation (28%→18%, 12%→5%, →40%, exemptions) as a maintained table is not evidenced; item rates are entered/kept per item. | Effective-dated HSN rate master reflecting GST 2.0; any item still at 12%/28% is **wrong tax**. | **P0** | IMPLEMENTED-SOURCE-UNVERIFIED |
| GST-02 | IGST Act ss.10–13 | Intra vs inter (CGST+SGST vs IGST) handled + tested (`phase5-edge-scenarios`). Full **place-of-supply** matrix (services, specific cases) not fully evidenced. | Complete POS rules incl. service-specific. | P1 | IMPLEMENTED-SOURCE-UNVERIFIED |
| GST-03 | CGST Rule 46 | Invoice has GSTIN/POS/tax split/round-off. Line-by-line **Rule 46 mandatory-field** audit not documented; **turnover-based HSN digits** (Notif. 78/2020: ≤₹5cr→4, >₹5cr→6, export→8) not enforced. | All Rule 46 fields; HSN digits from AATO. | P1 | IMPLEMENTED-SOURCE-UNVERIFIED |
| GST-04 | Rule 46 / composition / s.31(3)(f) | Tax invoice path present. **Bill of supply** (composition/exempt) and **RCM self-invoice** not confirmed. | Right document per registration/supply type. | P1 | IMPLEMENTED-SOURCE-UNVERIFIED |
| GST-05 | Notif. 13/2017 etc. (RCM) | RCM referenced; full **RCM category list + self-invoice + RCM-ITC timing** not evidenced. | RCM supply list, self-invoice, liability then ITC. | P1 | IMPLEMENTED-SOURCE-UNVERIFIED |
| GST-06 | s.17(5); Rules 42/43; Rule 37 | ITC present (asset ITC treatment in `assets.ts`). **Blocked credits (17(5))**, **common-credit reversal (42/43)**, **180-day non-payment reversal (37)**, **IMS accept/reject/pending** not evidenced. | Full ITC eligibility + reversals + IMS flow + 2B matching. | **P0** | IMPLEMENTED-SOURCE-UNVERIFIED |
| GST-07 | GSTN schema; CBIC | GSTR-1/3B upload→OTP→file + ARN + period seal, but via **simulator GSP** (`integrations/gsp.ts`); JSON **schema version not pinned/certified**. | Certified GSP + schema-validated JSON; GSTR-9/9C, CMP-08/4, IFF, ITC-04 as applicable; due-date calendar; interest/late-fee. | **P0** | IMPLEMENTED-SOURCE-UNVERIFIED |
| GST-08 | GSTN advisory 05 Nov 2024 (eff. 1 Apr 2025) | e-invoice is an opt-in flag (`einvoiceEnabled`); IRN simulator. **AATO>₹5cr applicability** not auto-derived; **30-day IRN window (AATO≥₹10cr)** not enforced. | Auto-applicability from turnover; 30-day block; real IRP. | P1 | IMPLEMENTED-SOURCE-UNVERIFIED |
| GST-09 | Rule 138 / NIC | e-way bill in simulator; thresholds/validity/Part-A/B/consolidated/exemptions **UNVERIFIED** (no change confirmed; assume ₹50,000). | Real NIC; current thresholds/validity. | P1 | IMPLEMENTED-SOURCE-UNVERIFIED |
| GST-10 | Reconciliation discipline | Books↔GSTR-1↔GSTR-3B reconcile + GSTR-1↔3B tested (`phase6-invariants`). 2B/e-invoice/e-way reconciliations partial. | Full set incl. 2B and IMS. | P2 | IMPLEMENTED-SOURCE-UNVERIFIED |

---

## C — Income-tax / TDS / TCS

| ID | Source | Current | Required | Sev | Status |
|---|---|---|---|---|---|
| IT-01 | Finance Act 2024/2025; IT Act 2025 | Salary TDS with **effective-dated** new-regime tables incl. **FY2025-26 Budget 2025** (slabs to ₹24L, ₹75k std, rebate ≤₹12L/₹60k, marginal relief) + FY2024-25 + old regime + surcharge/marginal relief (`payroll.ts`). Current. | CA confirmation of figures + correct FY-table selection; align to IT Act 2025 reporting. | P2 | IMPLEMENTED-SOURCE-UNVERIFIED |
| IT-02 | s.206AA / 206AB / 206C(1H) | **206AA** (no-PAN higher rate) **is handled**. Research finding: **206AB and 206CCA were OMITTED w.e.f. 1 Apr 2025** (Finance Act 2025), and **206C(1H) TCS-on-goods was also omitted** — so 194Q is now the only goods-level deduction. | **Do NOT build 206AB** (void). Keep 206AA. Ensure no TCS-on-goods path. **Add §194T** (firm→partner, 10%, >₹20k, from 1 Apr 2025). See `research/RESEARCH_CHECKPOINT.md` §B. | P2 | corrected by research |
| IT-03 | Ch. XVII-B/C | Sections 194C/194H/194I(a,b)/194J/194Q, 194Q tracker (>₹10cr/0.1%/>₹50L), Form 16A, section master w/ rate override (`tds.ts`). **195 (non-resident)** and some sections may be absent; thresholds/rates **currency** unconfirmed. | Full section set, thresholds, rates per source + effective dates. | P1 | IMPLEMENTED-SOURCE-UNVERIFIED |
| IT-04 | NSDL RPU / FVU | TDS export for the NSDL RPU (`tds.ts`). **FVU validity / 27A / CSI** not confirmed. | FVU-valid 24Q/26Q/27Q/27EQ; 26AS/AIS reconciliation. | P1 | IMPLEMENTED-SOURCE-UNVERIFIED |
| IT-05 | s.44AB; 44AD/44ADA | **Tax-audit applicability** and **Form 3CD clause-wise data readiness** not evidenced. | Applicability engine (₹1cr/₹10cr/5% cash); 3CD data; presumptive. | P1 | NOT-STARTED |
| IT-06 | ss.40A(3)/269SS/269ST/269T | **Cash-limit / loan-mode / TDS-default disallowance flags** not evidenced (MSME day-45 exists). | Flags for cash payment/receipt limits, loan modes, statutory-dues-by-due-date. | P1 | NOT-STARTED |
| IT-07 | s.208–211; 234B/C | **Advance-tax schedule + interest** not evidenced. | Advance-tax instalments + 234B/234C interest. | P2 | NOT-STARTED |

---

## D — Payroll & labour

| ID | Source | Current | Required | Sev | Status |
|---|---|---|---|---|---|
| PAY-01 | Code on Wages 2019 (in force 21 Nov 2025) | Salary components are user-defined (basic/HRA/special with `pfWage` flags). The Code's **"wages" definition (basic ≥ 50% of total remuneration)** for PF/gratuity/bonus/leave bases is **not enforced**. | Enforce/flag the 50% rule in the statutory base; recompute PF/gratuity/bonus on code basis once central/state rules settle. | **P1** | IMPLEMENTED-SOURCE-UNVERIFIED |
| PAY-02 | EPF & MP Act | PF ceiling ₹15,000, EPS split, EDLI, admin charges (`payroll.ts`); ECR export (`statutory.ts`). | Confirm current admin-charge/EDLI params; **ECR file validated** on EPFO portal; Code-basis wage. | P1 | IMPLEMENTED-SOURCE-UNVERIFIED |
| PAY-03 | ESI Act | ESI ceiling ₹21,000 (₹25,000 disabled), 0.75%/3.25% (`payroll.ts`). | Confirm rates current; **ESI return file validated** on ESIC portal. | P2 | IMPLEMENTED-SOURCE-UNVERIFIED |
| PAY-04 | State PT Acts | **7 states** with effective-dated slabs (`PT_VERSIONS`/`PT_RULES`); honest `unsupported` for the rest (no silent zero). | Add remaining ~10+ PT states; per-state returns. | P2 | IMPLEMENTED-SOURCE-UNVERIFIED (BLOCKED-NEEDS-ENTITY-FACT: states) |
| PAY-05 | Gratuity/Bonus/LWF (and SS Code) | Gratuity/bonus/LWF handling not fully evidenced. | Gratuity (≥5yr), bonus (Payment of Bonus Act/Code), LWF by state; Code-basis wage. | P2 | NOT-STARTED |

---

## E — Company Secretary (applicability-gated to corporate/LLP)

| ID | Source | Current | Required | Sev | Status |
|---|---|---|---|---|---|
| CS-01 | Companies Act 2013 ss.88 etc. | **Statutory registers** (members, directors, charges, loans/investments s.186, RPT s.189, SBO) not evidenced. | Registers per constitution. | P2 | NOT-STARTED (BLOCKED-NEEDS-ENTITY-FACT) |
| CS-02 | MCA Rules; SS-1/SS-2 | **ROC forms + due dates + additional fee** (AOC-4, MGT-7/7A, ADT-1, DIR-3 KYC, DPT-3, **MSME-1**, SBO), board/AGM minutes not evidenced. | Form calendar + additional-fee calc + minutes/resolution tracking. | P2 | NOT-STARTED (BLOCKED-NEEDS-ENTITY-FACT) |
| CS-03 | ss.185/186/188; CSR s.135 | Loans/guarantees limits, RPT approvals, managerial remuneration, CSR applicability not evidenced. | Checks + disclosures by threshold. | P2 | NOT-STARTED (BLOCKED-NEEDS-ENTITY-FACT) |

> If the entity is a proprietorship/partnership, domain E is **not applicable** and is suppressed by the applicability engine.

---

## F — Audit & internal controls (CPA lens)

| ID | Source | Current | Required | Sev | Status |
|---|---|---|---|---|---|
| CTRL-01 | Companies (Accounts) Rules, proviso to 3(1); auditor Rule 11(g) (eff. 1 Apr 2023) | `auditchain.ts`: **SHA-256 hash-chained** audit log (prev_hash, chain_seq, genesis), advisory-locked seal — tamper-evident, strong. | Confirm it covers **every** financial create/change/delete, **cannot be disabled by any role**, and is **retained** for the books period (8 yrs). | P1 | IMPLEMENTED-SOURCE-UNVERIFIED |
| CTRL-02 | SA 240/330; internal control | RBAC via `can()` preHandlers; approvals; `monthlock`/`close`; idempotency. **Maker-checker on JVs, SoD matrix, back-dated-entry control, read-only auditor role** not fully evidenced. | Formal SoD, maker-checker on manual JVs, auditor role, back-dating controls, change-control on rule tables. | P2 | IMPLEMENTED-SOURCE-UNVERIFIED |
| CTRL-03 | SA 240 (JE testing) | **Heuristic JE-testing report built** (`services/controls.ts` `journalChecks` flags `round`, `weekend`, `backdated`, `afterHours`, `cashOrBank`, `duplicate`; `routes/controls.ts` `GET /controls/journals`; web `/settings/controls`; tested in `controls.test.ts`). Heuristics only, not a full audit/anomaly suite. | JE-testing report: manual JVs, round amounts, weekend/period-end/back-dated postings, duplicate invoices, unusual party patterns. | P2 | IMPLEMENTED-SOURCE-UNVERIFIED |
| CTRL-04 | CARO 2020 | Not evidenced (corporate-only). | CARO clause-wise data report. | P2 | NOT-STARTED (BLOCKED-NEEDS-ENTITY-FACT) |
| CTRL-05 | No-hard-delete / gap-free sequences | Reversals used; first-use numbering races tested (`first-use-races`). Confirm **no hard deletes** anywhere on financial data + gap-free per FY/type. | Audit all delete paths; assert sequences. | P2 | IMPLEMENTED-SOURCE-UNVERIFIED |
| CTRL-06 | Rule 3(5) daily backup (eff. 5 Aug 2022); records retention | Backup durability + crypto tested (`backup-delivery-durability`, `backupcrypt`). **Daily-backup cadence, India-accessibility, 8-yr retention, restore-on-clean-machine drill** not evidenced. | Daily backup, retention policy, restore drill, accessibility-in-India. | P2 | IMPLEMENTED-SOURCE-UNVERIFIED |

---

## DATA — Data protection & security

| ID | Source | Current | Required | Sev | Status |
|---|---|---|---|---|---|
| DATA-01 | DPDP Act 2023 + Rules 2025 (substantive from **13 May 2027**) | No consent/rights/retention/breach feature set. RLS + encrypted tokens + backup crypto exist. | Notice, consent capture, data-principal rights (access/correct/erase), retention/erasure, breach process, children's/guardianship, PII map. **Deadline 13 May 2027** (not a current breach). | P2 | NOT-STARTED |
| DATA-02 | OWASP ASVS / CIS | No documented security posture review (password policy, encryption-at-rest of DB, secrets, dependency CVEs, PAN/Aadhaar masking, PII-in-logs). | Security review against a baseline. | P2 | NOT-STARTED |
| DATA-03 | TRAI DLT; Meta | WhatsApp uses **approved templates** (good). **SMS DLT** (principal entity + template IDs) not evidenced. | Wire DLT template IDs/sender header. | P3 | IMPLEMENTED-SOURCE-UNVERIFIED |

---

## Summary counts

| Severity | Count | Of which tested-OK | Needs source verification | Not started |
|---|---:|---:|---:|---:|
| P0 | 3 (GST-01, GST-06, GST-07) | 0 | 3 | 0 |
| P1 | ~17 | ACC-01 (base mechanics) | ~10 | ~6 |
| P2 | ~15 | — | ~6 | ~9 |
| P3 | 1 | — | 1 | — |

**Reported separately (rule 4):** the executable suite is **green — 228 files / 1,420 tests**. That demonstrates internal consistency and regression safety; it is **not** evidence of conformance. The P0 items in particular are coverage/currency/certification gaps, not failing tests.

## P0 — must be closed before any paying go-live

- **GST-01** — confirm the HSN→rate master reflects GST 2.0 (no item still at 12%/28%).
- **GST-06** — ITC: blocked credits s.17(5), Rules 42/43/37, IMS flow.
- **GST-07** — certified GSP + schema-valid returns + one real month (ties to A6 in `OPEN_QUESTIONS.md`).

Full requirement→source→implementation→test→status rows are in `TRACEABILITY.md`; entity facts and UNVERIFIED items in `OPEN_QUESTIONS.md`.
