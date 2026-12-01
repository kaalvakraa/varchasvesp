# Conformance & real-world gap register — 25 November 2026

This register extends the accounting-standards gap (CA scorecard = 2/10) to the **whole product**. It lists every place where Varchasv ERP **implements behaviour against an assumed specification that has not been confirmed against the authoritative source or accepted by the real-world system** — the same pattern as "the math is internally consistent, but conformance to the Standard is unverified."

Scope note: these are **not** code defects. The executable suite is green (1,420 tests) and the mechanisms below are built, often with effective-dating. The gap in each case is one of three kinds:

- **(C) Conformance** — does the treatment match the authoritative Standard / Act / notification? (needs a professional).
- **(V) Coverage** — is the rule implemented for *every* case the product claims to serve (every state, section, HSN, entity class)?
- **(A) Acceptance** — does the output pass the real government portal / utility / device, not a simulator?

Each gap: what is built, the authority, the gap kind, severity, and what closes it. Severity is for a *paying commercial deployment*, not for the demo.

---

## A. The structural one — statutory rates are code constants, not an admin-editable master

**Built:** GST slabs, PF/ESI rates and ceilings, professional-tax slabs, income-tax slabs and surcharge, TDS section rates live as constants in `packages/domain/src/*` (`payroll.ts` `PF`/`ESI`/`PT_RULES`/`PT_VERSIONS`, `slab.ts`, surcharge table) and service code. Several are correctly effective-dated in code (GST 2.0 dated `2025-09-22`, PT Assam/Karnataka versions, b2cl threshold `2024-08-01`).
**Authority:** the Acts/notifications change at least yearly (every Union Budget, every GST Council meeting, every state PT revision).
**Gap (A1, kind C+V, severity HIGH):** when the law changes, updating the product requires a **code change and redeploy**, not a configuration update an accountant or admin can make. For a plug-and-play product sold to many businesses, this means every statutory change is a developer release, and any business on an old build silently computes tax on stale rates. There is no rate-master table in the schema and no "effective-dated rate" admin screen.
**Closes it:** move the statutory tables (GST rate schedule, TDS sections, PT slabs, IT slabs, PF/ESI parameters) into **effective-dated master tables** with an admin/maintainer UI, seeded from the current constants; keep the code as the fallback/default. Until then, a documented release cadence tied to Budget/GST-Council dates is the interim control.

---

## B. Statutory rate/rule currency & coverage (the "effective-dated rules" family, expanded)

| ID | Area | Built | Gap | Kind | Severity | Closes it |
|----|------|-------|-----|------|---------|-----------|
| B1 | **Income-tax salary slabs** | **Effective-dated regime tables**: FY2025-26 new regime (Budget 2025 — slabs to ₹24L, ₹75k std deduction, rebate up to ₹12L / max ₹60k, marginal relief), FY2024-25 new regime (₹7L rebate), and the old regime with 80C/80CCD(1B)/surcharge/marginal relief (`payroll.ts`). This is current. | Only **CA confirmation** that the figures match the Act and that the correct FY table is selected for the deployment; and (per A1) a new FY still needs a code release | C | LOW-MEDIUM | CA sign-off of the regime tables; A1 for maintainability |
| B2 | **Professional tax** | 7 states with slabs + effective-dated versions; **honestly returns `unsupported`** for states not checked (no silent zero) | ~10+ other PT-levying states (TN, MP, Kerala, Odisha, Bihar, Jharkhand, Assam partial, Meghalaya, Sikkim, Tripura, Nagaland, Mizoram, Puducherry…) are not implemented | V | MEDIUM | add the remaining state slabs, CA-confirmed; the `unsupported` guard makes this safe-fail meanwhile |
| B3 | **GST rate / HSN master** | GST 2.0 slab changes dated `2025-09-22` for the commodity-slab items (`slab.ts`); HSN format validated (4–8 goods, SAC 6/99) | The **full HSN→rate schedule** (the 5/18/40 GST-2.0 reorganisation across all chapters) as a maintained master is not evidenced; rates per item are entered/maintained, not driven by a certified HSN rate table | C+V | HIGH | a maintained, effective-dated HSN rate master, CA-confirmed; see A1 |
| B4 | **TDS sections & higher rates** | 194C/194H/194I(a,b)/194J/194Q coverage, Form 16A, 194Q tracker (>₹10cr, 0.1%, >₹50L), section master with an "applicable rate in force" override, and **206AA** (no-PAN higher rate; 20%, 5% for 194Q) **is handled** (`tds.ts`) | **206AB** (non-filer higher rate) not evidenced; 195 (non-resident) and some 194-series sections may be absent; section-rate/threshold **currency** unconfirmed | C+V | MEDIUM | CA confirmation of the section list, rates, thresholds, and 206AB handling |
| B5 | **Depreciation masters** | Both regimes coded correctly: Companies Act Sch II (SLM/WDV, useful life, 5% residual) and IT Act s32 (blocks, WDV, half-rate <180 days) (`depreciation.ts`) | The **Schedule II useful-life table** and the **IT block-rate table** are **not built in** — life/rate are entered per asset, so a wrong entry silently yields a wrong charge | V | MEDIUM | ship the Sch II useful-life list and IT block rates as a confirmed master with per-asset defaults |
| B6 | **PF / ESI parameters** | PF ceiling ₹15,000, ESI ceiling ₹21,000 (₹25,000 disabled), ESI 0.75%/3.25%, EPS split, EDLI, admin charges | Values are current but hardcoded; a future ceiling/rate change is a code release (see A1); EPFO admin-charge rate and EDLI cap currency unconfirmed | C | MEDIUM | A1 rate master + CA/EPFO confirmation |

---

## C. Real-world acceptance — simulators, not certified endpoints (kind A)

| ID | Area | Built | Gap | Severity | Closes it |
|----|------|-------|-----|---------|-----------|
| C1 | **GST return filing (GSTR-1/3B)** | Full upload→OTP→file flow, ARN, period seal; **simulator** GSP (`SimulatorGsp`, OTP `575757`) | No real GSTN portal/GSP acceptance; JSON **schema version not pinned/certified** against the current GSTN schema | HIGH | one real month filed/validated on the portal or offline utility (this is item **A6**) + a certified GSP |
| C2 | **e-invoice (IRN)** | IRN format, duplicate check, 24h cancel window, signed QR, alerts; opt-in `einvoiceEnabled` flag | **Simulator only** (`iss: NIC-SIMULATOR`); not integrated with a live IRP; **applicability threshold (AATO ₹5cr) not auto-enforced** — relies on the business toggling it on | HIGH (for ≥₹5cr entities) | real IRP/GSP integration + certification; auto-flag applicability from turnover |
| C3 | **e-way bill** | NIC reason codes, generate/cancel in the GSP interface | Simulator; no live NIC e-way bill acceptance; distance/validity/threshold rules unconfirmed | MEDIUM-HIGH | real NIC integration + test transactions |
| C4 | **TDS returns (24Q/26Q/27Q)** | Export for the NSDL RPU (`tds.ts`) | The generated file is **not confirmed to pass the FVU** (File Validation Utility); 27A/CSI handling unverified | MEDIUM | run the export through the real RPU+FVU for one quarter |
| C5 | **PF ECR / ESI return** | Payroll produces the statutory wage figures | ECR text-file format and ESI return format **not confirmed to upload** to EPFO/ESIC portals | MEDIUM | validate one month's ECR/ESI file on the real portals |
| C6 | **Bank statement import / feeds** | Importer + reconciliation (`bankfeed.ts`, `banking.ts`) | Real bank statement formats (per-bank CSV/MT940/Excel quirks) not validated against actual customer bank files | MEDIUM | test with real statements from the banks customers use |

---

## D. Legal document & format compliance

| ID | Area | Built | Gap | Kind | Severity | Closes it |
|----|------|-------|-----|------|---------|-----------|
| D1 | **Tax-invoice mandatory fields (CGST Rule 46)** | Invoice layout, GSTIN, place of supply, tax split, round-off | A line-by-line check that **every Rule 46 mandatory field** is present (e.g. recipient GSTIN/address, HSN, "reverse charge" flag, signature/DSC) is not documented | C | MEDIUM | CA review of the invoice template against Rule 46 (in the CA question set, area to extend) |
| D2 | **Turnover-based HSN digits** | HSN format 4–8 validated | The **minimum HSN digit count by turnover** (Notification 78/2020: ≤₹5cr → 4, >₹5cr → 6, exports → 8) is not enforced per entity | V | LOW-MEDIUM | enforce minimum digits from the entity's AATO |
| D3 | **Bill of supply / composition / RCM self-invoice** | Regular tax invoice; composition `qrmp`/settings exist | Whether a **bill of supply** (composition/exempt) and an **RCM self-invoice** (s.31(3)(f)) are produced in the right cases is unconfirmed | C+V | MEDIUM | CA confirmation of which documents each registration type must issue |
| D4 | **Invoice numbering (Rule 46(b))** | Per-type, per-FY unique numbering with first-use races tested | The **16-character, single consecutive series per FY** constraint and reset-at-FY behaviour are implemented but not explicitly asserted against the rule's letter | C | LOW | document/assert the numbering against Rule 46(b) |

---

## E. Applicability auto-determination (the product can't know what applies)

**Built:** feature toggles — `einvoiceEnabled`, `qrmp`, composition, approval-required, PT by work-state.
**Gap (E1, kind C+V, severity MEDIUM-HIGH):** the product relies on the **business to know and switch on its own obligations** (e-invoicing above ₹5cr, QRMP eligibility, composition vs regular, PT applicability, TDS deductor status, 194Q applicability at ₹10cr). A business that mis-configures silently files wrong. This is the same root as the accounting "entity applicability" gap, generalised across every statutory toggle.
**Closes it:** an onboarding "statutory profile" wizard that captures turnover/state/sector/registration and **derives** the applicable obligations, plus warnings when thresholds are crossed. Several threshold alerts exist (`einvoiceAlerts`) but are not a full applicability engine.

---

## F. Data protection & security (DPDP Act 2023)

**Built:** per-tenant RLS (tested), encrypted GST portal tokens (`v1.` envelope), session expiry / step-up / rate limits, hash-chained audit trail.
**Gap (F1, kind C, severity HIGH):** the **Digital Personal Data Protection Act 2023** is not addressed as a feature: no consent capture for customer/employee personal data, no data-principal rights (access/correction/erasure) workflow, no retention/deletion policy, no breach-notification process, and PII-in-logs / PII-in-exports handling is unreviewed. The ERP stores customer phone/email/address and employee PAN/bank/Aadhaar-adjacent data, so DPDP applies.
**Gap (F2, kind C, severity MEDIUM):** a security posture review (password policy strength, encryption-at-rest of the database itself, secrets handling, dependency CVEs, backup encryption — `backupcrypt` exists) against a baseline (OWASP ASVS / CIS) has not been done.
**Closes it:** a DPDP compliance pass (consent, rights, retention, breach plan, PII map) and a security review; both are owner/professional-gated, not code-complete items.

---

## G. Messaging & communication compliance

| ID | Area | Built | Gap | Severity | Closes it |
|----|------|-------|-----|---------|-----------|
| G1 | **WhatsApp** | Cloud API with **approved templates** (template name required) (`messaging.ts`) | Good — respects Meta template approval; confirm each template is actually approved in the business's WABA | LOW | operational, per deployment |
| G2 | **SMS (TRAI DLT)** | SMS sending path | **DLT registration** (principal entity + registered template IDs) per TRAI is not evidenced in the send path; unregistered SMS is blocked by operators | MEDIUM | wire DLT template IDs / header (sender ID) and confirm registration |
| G3 | **Transactional email** | Mailer | SPF/DKIM/DMARC alignment and the business's sending domain are deployment config, not verified | LOW | per-deployment DNS setup |

---

## H. Audit-trail mandate (MCA Companies (Accounts) Rules, Rule 11(g))

**Built:** `auditchain.ts` — SHA-256 **hash-chained** audit log (`prev_hash`, `chain_seq`, genesis), sealed under an advisory lock; any change/removal/insertion breaks every following hash. This is a genuinely strong, tamper-evident foundation and is better than many commercial products.
**Gap (H1, kind C+V, severity MEDIUM-HIGH for companies):** Rule 11(g) requires the edit log to (1) record **every** create/change/delete to the books, (2) operate **throughout the year**, and (3) **not be disableable**. Confirm: that the audit log covers *all* financial mutations (not a subset of entities), that it cannot be switched off by any role, and that **retention** meets the 8-year Companies Act record rule. The mechanism is present; the *coverage completeness and non-disableability* need an explicit audit.
**Closes it:** a coverage audit mapping every financial table/mutation to an audit-log entry, a test that no role can disable it, and a stated retention policy.

---

## I. Known programme gates (carried from the scorecard, same pattern)

These are already tracked; listed so the register is complete.

- **I1 — one real validated GST month (A6):** overlaps C1/C4/C5. HIGH.
- **I2 — entity profile + CA sign-off (A5, area A/B):** the accounting-standards and applicability confirmations. HIGH.
- **I3 — representative capacity on real hardware:** measured to 400k/300k/50k on a dev machine; full target on customer-class hardware pending (`capacity-2026-11-25.md`). MEDIUM.
- **I4 — devices / native app acceptance:** printing (any printer + thermal), scanning, Win10/11, offline→reconnect→replay on real hardware (`DEVICE-READINESS-AND-PERFORMANCE-REQUIREMENTS.md`). MEDIUM.
- **I5 — legacy data reproducibility (A8):** G-Retail `.bak` migration validated on the real demo dataset. MEDIUM.
- **I6 — backup/restore disaster recovery:** backup durability/crypto tested; a full **restore onto a clean machine** drill is not evidenced. MEDIUM.

---

## Priority view

**Close before any paying go-live (HIGH):**
- A1 — statutory rate master (so law changes don't need a developer)
- B1, B3 — income-tax slab and HSN-rate currency for the deployment's FY
- C1/C2 — real GST filing + e-invoice certification (= A6)
- F1 — DPDP basics (consent, retention, rights, breach plan)
- I2 — entity profile + CA sign-off

**Close during supervised pilot (MEDIUM):**
- B2, B4, B5 — PT state coverage, TDS 206AA/AB + section currency, depreciation masters
- C3/C4/C5/C6 — e-way, TDS return FVU, PF/ESI files, real bank formats
- E1 — statutory applicability wizard
- H1 — audit-trail coverage/non-disableable/retention audit
- G2 — SMS DLT
- I3/I4/I5/I6 — capacity on real hardware, devices, legacy migration, restore drill

**Lower / operational:**
- D1–D4 invoice-format details, F2 security review, G1/G3 messaging ops.

## How this maps to the scorecard

None of these flip a code-earned point; they are the external/professional/real-world confirmations that gate CA (2/10) and the two remaining QA zeros. The product's *mechanisms* are materially complete and often ahead of the market (effective-dated rules, hash-chained audit, durable provider receipts). The honest commercial-readiness statement is: **mechanisms built and internally proven; authority-conformance, coverage completeness, and real-world/portal acceptance are the remaining work, and most of it is professional confirmation and configuration, not engineering.** The one genuine engineering item that would most reduce ongoing risk is **A1 (the effective-dated statutory rate master)**.
