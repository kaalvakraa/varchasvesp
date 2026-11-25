# Phase 1 — Applicability engine (design)

The product is a **plug-and-play ERP sold to many businesses**, so compliance behaviour must be **derived from an entity profile**, never assumed. This document specifies (1) the entity profile, (2) the applicability matrix (profile → what applies), and (3) the data model to make it configuration-driven. It is a **design** — no migration has been applied (checkpoint pending).

Design rule: the engine returns, for a given entity and date, the set of **applicable obligations** (laws, filings, rates, standards, controls) and the **feature flags** that follow. Every output is effective-dated and explainable.

## 1. Entity profile (inputs)

Per entity (multi-entity supported):

| Field | Values | Drives |
|---|---|---|
| `constitution` | proprietorship / partnership / LLP / private_ltd / public_ltd / OPC / section_8 / trust / society | CS layer (ROC forms, registers), AS vs Ind AS class, audit-trail obligation, tax regime |
| `sector` / `activity` | e.g. bakery_retail, trading, it_services, manufacturing | HSN/SAC profile, RCM categories, presumptive eligibility |
| `states[]` + `gstins[]` | state codes + GSTINs | PT by state, place-of-supply, multi-GSTIN filings |
| `gst_regime` | regular / composition / qrmp / sez / exporter_lut / unregistered | return set, invoice vs bill-of-supply, ITC, rate path |
| `aggregate_turnover` | last FY + current estimate | e-invoice (>₹5cr), 30-day IRN (≥₹10cr), HSN digits, tax audit, QRMP, 194Q (>₹10cr), AS vs Ind AS |
| `employees` | count; PF/ESI/PT coverage | EPF (≥20 / voluntary), ESI (≥10/20 by state), PT, bonus, gratuity |
| `networth_class` | SMC / non-SMC; listed / net-worth ≥ ₹250cr | **AS vs Ind AS** |
| `foreign` | import/export goods/services, foreign payments | IGST on imports, LUT/zero-rated, 15CA/15CB, FEMA, AS-11 |
| `assets` / `inventory` / `msme_vendors` | FA register, inventory type, MSME suppliers | depreciation regimes, AS-2 method, MSME 45-day |
| `financial_year` | Apr–Mar | period logic |
| `tax_year` (new) | 2026-27 onward under Income-tax Act 2025 | section mapping, reporting |

## 2. Applicability matrix (profile → obligations)

Representative rules (the full table is seeded in the rule register, Phase 3). Each row is effective-dated.

### GST
- `gst_regime = regular` → GSTR-1 (or IFF if QRMP), GSTR-3B, GSTR-9/9C (by turnover), e-invoice if AATO>₹5cr, 30-day IRN if AATO≥₹10cr, e-way bill by consignment value.
- `gst_regime = composition` → CMP-08 (quarterly), GSTR-4 (annual), **bill of supply** (no tax invoice, no ITC), composition rate by sector; **no e-invoice**.
- `gst_regime = sez / exporter_lut` → zero-rated, LUT tracking, IGST refund path.
- `states.length > 1` → per-GSTIN return sets, inter-branch as distinct supply.

### Accounting standards
- `networth_class = non-SMC / listed / NW ≥ ₹250cr` → **Ind AS** (Companies (Ind AS) Rules); else **AS** with SMC exemptions (AS-3 cash flow, AS-17, parts of AS-19/AS-25 relaxed for SMC).
- `constitution ∈ {private_ltd, public_ltd, OPC, section_8}` → **Schedule III** financial-statement format (Division I AS / II Ind AS); audit trail (Rule 3(1) proviso) and auditor Rule 11(g); CARO 2020 if not exempt.
- Non-corporate (proprietor/partnership/LLP) → no Schedule III / CARO; books per Income-tax s.44AA; LLP has its own (Form 8/11).

### Income-tax / TDS / TCS
- `aggregate_turnover > ₹10cr` (buyer) → **194Q** 0.1% on purchases > ₹50L/seller/yr; TCS 206C(1H) interplay.
- Tax-audit applicability: turnover thresholds (₹1cr / ₹10cr with ≤5% cash) and 44AD/44ADA presumptive → **Form 3CD** data readiness.
- `constitution` → tax regime options (company vs firm vs individual); 115BAA/115BAB for companies (verify under IT Act 2025 renumbering).
- Deductor always → 24Q (salary), 26Q (resident non-salary), 27Q (non-resident), 27EQ (TCS), with 206AA (no PAN) / 206AB (non-filer) higher rates.

### Payroll & labour (Labour Codes in force 21 Nov 2025)
- `employees ≥ 20` → **EPF** (or voluntary below); `≥ 10/20` (state) → **ESI** where wages ≤ ₹21,000.
- State in PT list → **Professional Tax** slab + return; else `unsupported` (honest, no silent zero).
- Codes → **wage definition** (basic ≥ 50% of total remuneration) applies to PF/gratuity/bonus/leave bases.
- Gratuity (≥5 yrs, Payment of Gratuity Act / SS Code), bonus (Payment of Bonus Act / Code), LWF by state.

### Company Secretary (only if corporate/LLP)
- `private_ltd` → AOC-4, MGT-7/7A, DIR-3 KYC, ADT-1, DPT-3, MSME-1, board/AGM minutes (SS-1/SS-2), statutory registers, ss.185/186, RPT (s.188), SBO.
- `OPC` / `section_8` / `public_ltd` → variations (OPC: MGT-7A, no AGM; public: more).
- `LLP` → Form 8, Form 11, LLP agreement changes (Form 3).
- `proprietorship / partnership (non-LLP)` → **no ROC layer** (suppress entirely).

### Controls (CPA)
- Corporate → audit trail mandatory & undisableable, read-only auditor role, maker-checker on JVs, period lock, no hard deletes, gap-free sequences, backup + retention per Companies Act (8 yrs).
- All → segregation of duties, approval thresholds, back-dated-entry control, change-control on rule tables.

### Data protection
- All handling personal data → DPDP track; substantive obligations from **13 May 2027** (notice, consent, retention, breach, children's/guardianship, SDF duties if notified).

## 3. Data model (proposed — not yet migrated)

Append-only, effective-dated. Two layers: **rule register** (the law) and **entity applicability** (what a given entity resolves to).

```
rule_register
  rule_id            text  (stable, e.g. "GST.RATE.HSN", "TDS.194Q", "PT.SLAB.27", "PAY.WAGEDEF.CODE2019")
  domain             enum  (ACC|GST|IT|TDS|PAY|CS|CTRL|DATA)
  jurisdiction       text  ("IN", or state code for PT)
  source_citation    text  (Act, section/rule, notification no., date)
  effective_from     date
  effective_to       date  null = open
  version            int
  conditions         jsonb (e.g. {turnover_gt: 100000000}, {state: "27"})
  parameters         jsonb (rates, thresholds, slabs)
  status             enum  (DRAFT|UNVERIFIED|PROFESSIONALLY-REVIEWED|RETIRED)
  verified_by        text  null
  verified_on        date  null
  -- append-only: a change inserts a new (rule_id, version); never UPDATE in place
  unique (rule_id, version)

entity_compliance_profile
  company_id         fk
  <the entity-profile fields above>
  effective_from     date   -- profiles are themselves effective-dated

entity_obligation (derived, cache of the engine output; recomputable)
  company_id, obligation_id, applies boolean, as_of date, because jsonb (which rule + condition)
```

**Resolution function** `resolveRules(companyId, domain, asOf)`:
1. load the entity profile effective at `asOf`;
2. select `rule_register` rows for `domain` where `effective_from ≤ asOf < effective_to` and `conditions` match the profile;
3. pick the **highest version** per `rule_id`;
4. return parameters + the citation + `because` (which condition matched) — so every figure is explainable (rule_id, inputs, formula, source, effective date) per non-negotiable rule 7.

Re-running a past period uses `asOf` in the past, selecting the then-current versions → **reproduces the original result** (non-negotiable rule 3).

## 4. Migration from today's constants (Phase 3)

Seed `rule_register` from the current code constants, status `IMPLEMENTED-SOURCE-UNVERIFIED` (or `-TESTED` where a golden vector exists), citing the source where known. Point the engines at the register with the **code constants as the fallback default**, behind a feature flag, so existing behaviour is byte-identical until a rule is intentionally changed (non-negotiable rule 6 — no silent behaviour change; every change gets a migration + changelog + test).

## 5. Assumptions recorded (no entity profile supplied)

Per non-negotiable rule 8, with no profile given, the engine is built generically and the gap register/worked examples use an **assumed reference entity** stated in `OPEN_QUESTIONS.md` (a GST-regular, AS-class SMB in Maharashtra). Nothing is entity-specific until you supply the profile; corporate-only (CS) and Ind AS items are `BLOCKED-NEEDS-ENTITY-FACT` until then.
