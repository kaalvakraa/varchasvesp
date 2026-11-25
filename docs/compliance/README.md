# Compliance engineering — Varchasv ERP

This folder is the compliance-audit workstream: it maps the product's accounting, tax, statutory and audit-control behaviour to authoritative sources, logs every gap, and builds the evidence a practising CA/CS can sign off from.

**This is not a professional opinion and the product is not described as "compliant".** Every computed statutory figure is "conforms to `<source>` as of `<date>`, pending professional review". Licensed sign-off and real-portal acceptance are tracked as explicit open items.

## Working mode

Default: **checkpoint after Phase 2**. Phases 0–2 (orientation, applicability engine, gap register) are documentation only — **no accounting behaviour or code has been changed**. Implementation (Phase 3) begins only after you review this folder and approve priorities.

## Deliverables and status

| File | Phase | State |
|---|---|---|
| `README.md` (this) + module map below | 0 Orientation | done |
| `APPLICABILITY.md` | 1 Applicability engine | **BUILT** — `@varchasv/domain resolveApplicability`, `entity_compliance_profile` table (migration `0197`), `services/applicability.ts`, `routes/compliance.ts` (`/compliance/profile`, `/compliance/applicability`), tested |
| `GAP_REGISTER.md` | 2 Gap register | done |
| `TRACEABILITY.md` | 2 Traceability | done (seed; grows during Phase 3) |
| `OPEN_QUESTIONS.md` | 2 Entity facts / UNVERIFIED | done |
| Rule-register seed, migrations, tests | 3 Implement | **ENG-01 foundation done** (table `compliance_rules`, migration `0196`, `services/rulereg.ts`, 6 tests); engine re-routing per gap ongoing |
| `FILING_CALENDAR` generator | 3 | NOT STARTED |
| `A6_PORTAL_VALIDATION_RUNBOOK.md` | 4 | NOT STARTED |
| `CA_SIGNOFF_PACK/` | 5 | NOT STARTED |

## Status vocabulary (used everywhere in this folder)

`IMPLEMENTED-TESTED` · `IMPLEMENTED-SOURCE-UNVERIFIED` · `PENDING-PROFESSIONAL-REVIEW` · `BLOCKED-NEEDS-ENTITY-FACT` · `NOT-STARTED`. Never "compliant".

## Severity (gap register)

`P0` wrong tax / legal exposure · `P1` material misstatement or missed filing · `P2` control weakness · `P3` polish.

## Verified "recent changes" baseline (as of 2026-11-25)

Confirmed against sources this session (citations in `GAP_REGISTER.md`); all are **live law now**:

- **Income-tax Act, 2025** — in force **1 Apr 2026**, applies from **Tax Year 2026-27** (we are in it). 1961 Act governs FY2025-26 and earlier. Sections renumbered (≈819→536). Rates stated as revenue-neutral ("no rate change"). → key internal rules by **rule_id**, keep an old→new section map.
- **GST 2.0 (56th Council, eff. 22 Sep 2025)** — slabs **0 / 5 / 18 / 40**; 12% and 28% removed; many 28%→18%, 12%→5%, sin/luxury→40%; some exemptions; individual life/health insurance nil.
- **Four Labour Codes** — in force **21 Nov 2025**; central rules staged (draft 30 Dec 2025, reported notified 8 May 2026). Changes the statutory **"wages" definition** (basic ≥ 50% of total remuneration) → PF, gratuity, bonus, leave bases.
- **DPDP Rules, 2025** — notified 13–14 Nov 2025, **phased**: procedural now; Consent Manager ≈13 Nov 2026; **substantive obligations (notice, consent, security, breach, retention, children's data) from 13 May 2027**. Not a current breach — a dated deadline to build toward.
- **Audit trail** (Companies (Accounts) Rules proviso to 3(1); auditor report Rule 11(g)) — in force **1 Apr 2023** for companies keeping books in software: audit trail + edit log, **cannot be disabled**, retained for the books-retention period. Hosting may be abroad if always accessible in India; daily backup (Rule 3(5)) from 5 Aug 2022.
- **e-invoice** — mandatory at **AATO > ₹5 cr** (since 1 Aug 2023); **30-day IRN reporting** for AATO ≥ ₹10 cr (GSTN advisory, from 1 Apr 2025). e-way-bill threshold change **UNVERIFIED** — treat ₹50,000 as current unless a notification says otherwise.

## Phase 0 — module → compliance-domain map

Codebase: Turbo monorepo. API `apps/api` (Fastify + Drizzle + PostgreSQL), domain logic `packages/domain` (pure, unit-tested, built to `dist`), schema `packages/db`, web `apps/web`, Flutter `apps/varchasv`/`apps/mobile`. ~85 API route files, ~230 backend test files (1,420 tests green).

| Compliance domain | Where it lives | Rule-source form today |
|---|---|---|
| **A. Books & AS** | `services/accounting.ts` (postVoucher, double-entry), `services/stockfinance.ts` + `packages/domain/inventory.ts` (FIFO, valuation), `services/assets.ts` + `packages/domain/depreciation.ts` (Sch II + IT block), reports under `services/report*` | mixed: engine in code; some effective-dated (`slab.ts`), many figures entered per-record |
| **B. GST** | `services/gstwork.ts`, `gstamend.ts`, `gstmanual.ts`, `filing.ts`, `integrations/gsp.ts` (IRN/e-way/returns — **simulator**), `packages/domain/gstr1amend.ts`, `slab.ts` | partly effective-dated (`slab.ts` @2025-09-22, b2cl @2024-08-01); GSP is a simulator |
| **C. Income-tax / TDS / TCS** | `services/tds.ts`, `services/tcs.ts`, `packages/domain/tds.ts` (sections, 206AA, 194Q), `packages/domain/payroll.ts` (salary TDS, slabs, surcharge) | section master with "rate in force" override; IT regime tables effective-dated in code |
| **D. Payroll & labour** | `services/payroll.ts`, `services/hr*.ts`, `services/statutory.ts`, `packages/domain/payroll.ts` (PF/ESI/PT/IT) | PF/ESI/PT constants in code; PT has `PT_VERSIONS` (effective-dated) + honest `unsupported` guard |
| **E. Company Secretary** | not a built module (no ROC/registers layer found) | NOT-STARTED; applicability-gated by constitution |
| **F. Audit & controls** | `services/auditchain.ts` (SHA-256 hash chain), `lib/audit.ts`, RBAC/`can()` preHandlers, `services/close.ts`/`monthlock`, idempotency, approvals | strong mechanism; coverage/retention to be audited |
| **Data protection** | `lib/` crypto (token `v1.` envelope), `backupcrypt`, RLS | DPDP feature set NOT-STARTED (deadline 2027) |

**Hard-coded vs data-driven (the structural finding):** statutory parameters live mostly as **code constants** in `packages/domain` (`PF`, `ESI`, `PT_RULES`, income-tax `RegimeTable`s, `slab.ts`, surcharge). A few are effective-dated in code (`PT_VERSIONS`, `slab.ts`). **None are in an admin-editable, append-only rule table.** This is gap **ENG-01** and is the backbone the rest of Phase 3 should build on.
