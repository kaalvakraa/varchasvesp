# Open questions — entity facts, UNVERIFIED items, judgment calls

Three sections: **(1)** entity facts needed from you, **(2)** items implemented but not verified against a primary source this session (need a CA/CS or a primary instrument), **(3)** judgment calls and assumptions made to continue. Nothing here is a code defect; these are the things that gate professional sign-off.

## 0. Assumed reference entity (used where no profile was given)

Per non-negotiable rule 8, with no entity profile supplied, worked examples and default applicability assume:

> A **GST-regular**, **AS-class (SMC)** small business in **Maharashtra (state 27)**, single GSTIN, AATO **below ₹5 cr** (so e-invoicing not triggered), domestic-only, with a few MSME vendors and a small payroll. Constitution **unspecified → CS/ROC and Ind AS items are `BLOCKED-NEEDS-ENTITY-FACT`**.

Change any of these and the applicability output changes. Supplying the real profile (section 1) replaces this assumption.

## 1. Entity facts — now a self-service product setup, not a developer blocker

**Design decision (25 Nov):** because the product serves many businesses, these facts are **not** asked of the developer and **not** hard-coded per customer. Each firm declares them in-product via the **compliance profile** (`GET`/`PUT /compliance/profile`), and the **applicability engine** (`@varchasv/domain` `resolveApplicability`, `GET /compliance/applicability`) derives what applies. Built and tested this session (`apps/api/test/applicability.test.ts`). So the table below is the **setup screen's fields**, not questions I need answered to proceed — the universal rules are implemented and bend to each firm's configuration. (The CA still confirms the rates themselves.)

| # | Setup field (firm declares) | What it switches on |
|---|---|---|
| Q1 | **Constitution** (proprietor / partnership / LLP / pvt ltd / public / OPC / Sec 8 / trust) | Decides the **entire CS/ROC layer** (CS-01..03), **audit-trail obligation** (CTRL-01), **Schedule III/CARO** (ACC-02, CTRL-04), and tax regime. A proprietorship suppresses domain E entirely. |
| Q2 | **Net-worth / listing class** | **AS vs Ind AS** (ACC-02..07). SMC gets AS exemptions (e.g. AS-3). |
| Q3 | **Aggregate turnover** (last FY + current) | e-invoice >₹5cr (GST-08), 30-day IRN ≥₹10cr, 194Q >₹10cr (IT-03), tax audit (IT-05), QRMP, HSN digits (GST-03). |
| Q4 | **GST regime** per GSTIN (regular/composition/QRMP/SEZ/LUT) | Return set, invoice vs bill-of-supply (GST-04), ITC (GST-06), rate path. |
| Q5 | **States of operation** | PT states (PAY-04), place-of-supply, multi-GSTIN returns. |
| Q6 | **Employee count + PF/ESI/PT coverage** | EPF/ESI/PT triggers, bonus/gratuity (PAY-02..05). |
| Q7 | **Foreign transactions?** (import/export goods/services, foreign payments) | IGST on imports, LUT, 15CA/15CB, FEMA, AS-11 (ACC-11, IT cross-border). |
| Q8 | **Sector/activity** | HSN/SAC profile, RCM categories, presumptive scheme eligibility. |
| Q9 | **Working mode** confirm: checkpoint after Phase 2 (current) vs fully autonomous for Phase 3? | Governs whether I implement P0s now or wait. |
| Q10 | **Implementation priority** at the checkpoint — start with ENG-01 (rule register) or a specific P0 (GST ITC / HSN master)? | Sequences Phase 3. |

## 2. UNVERIFIED against a primary source this session

Implemented and plausible, but **not confirmed from the Act/Rule/notification text** here. Each should be checked against the primary instrument (and, where noted, re-verified on the official portal). Rates below are what the code uses.

| Item | In code | Verify against |
|---|---|---|
| GST 2.0 **full HSN→rate** remap (GST-01) | commodity slabs @2025-09-22 in `slab.ts`; per-item rates entered | CBIC rate notifications (Sep 2025); each HSN the business uses |
| e-way-bill threshold / validity (GST-09) | assumed ₹50,000, not changed | current CBIC/NIC notification |
| e-invoice 30-day window & ₹5cr/₹10cr (GST-08) | not enforced | GSTN advisory 05-Nov-2024; confirm still current |
| TDS section **rates/thresholds currency** (IT-03) | section master values | CBDT rate chart for the current tax year under IT Act 2025 |
| PF admin-charge / EDLI parameters (PAY-02) | `payroll.ts` constants | latest EPFO circular |
| ESI rates/ceiling (PAY-03) | 0.75% / 3.25% / ₹21,000 | latest ESIC notification |
| PT slabs for the 7 states (PAY-04) | `PT_RULES`/`PT_VERSIONS` | each state's current PT schedule |
| Income-tax regime figures FY2025-26 (IT-01) | `payroll.ts` RegimeTables | Finance Act 2025 / IT Act 2025 |
| Sch II useful lives & IT block rates (ACC-06) | entered per asset | Schedule II Part C; IT depreciation table |
| Labour-Code wage definition effect (PAY-01) | not applied | Code on Wages 2019 + central/state rules (notified 8-May-2026 per secondary sources) |
| Audit-trail rule exact wording/retention (CTRL-01) | hash chain present | ICAI Implementation Guide (2024) + Accounts Rules text |
| Books server-location / daily-backup rule (CTRL-06) | not enforced | Rule 3(5) + Rule 3(6) text |

## 3. Judgment calls & assumptions (stated, to continue per rule 8)

1. **No code/behaviour changed in Phases 0–2.** All output is documentation. Phase 3 begins only on your approval (checkpoint). Rationale: non-negotiable rule 6 (no silent behaviour change) + the default working mode.
2. **"Exhaustive concurrency" and "capacity" from the prior workstream are not re-litigated here** — this audit is compliance/standards, a different lens.
3. **Rule register before rate corrections.** I propose ENG-01 (the effective-dated rule table) as the first Phase-3 item, because every other rate/threshold fix should land as a versioned, explainable rule rather than another code constant. If you prefer a specific P0 first (e.g. GST ITC), say so (Q10).
4. **A6 stays OPEN.** No portal filing, e-invoice IRP call, FVU run, or ECR/ESI upload has actually been performed this session; the simulator is not acceptance. These require the real portals and are tracked for the `A6_PORTAL_VALIDATION_RUNBOOK.md` (Phase 4).
5. **DPDP treated as a dated build-toward (13 May 2027), not a current breach** — verified phased timeline. I did not raise it to P0/P1 for "now".
6. **CS/ROC layer assumed not required** until Q1 says the entity is corporate/LLP; domain E is otherwise suppressed, not failed.
7. **Severity is for a real paying deployment**, not the demo.

## What only a practising CA/CS or the live portals can close

- Professional confirmation of every `IMPLEMENTED-SOURCE-UNVERIFIED` treatment and rate (the `CA_SIGNOFF_PACK/`, Phase 5).
- One **real GST month** validated on the portal/offline utility (A6) — GST-07.
- **FVU** validation of a real TDS return quarter (IT-04); **ECR/ESI** upload (PAY-02/03).
- CARO 2020 / Form 3CD / Schedule III sign-off (corporate) once Q1–Q2 are known.
- The entity-fact answers Q1–Q8 — without them, domains E and the AS-vs-Ind-AS split stay blocked.
