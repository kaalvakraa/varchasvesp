# Phase 2 — Traceability matrix

`requirement → source → implementation → test → status`. Seeded now; grows as Phase 3 adds rule-register entries and golden-vector tests. "Test" names the file that asserts it (if any); a requirement with code but no conformance test is flagged. Status per `README.md`; **a green test means "internally consistent", not "conforms"** — conformance stays `…-SOURCE-UNVERIFIED` until a professional or a golden official vector confirms it.

| Req | Source | Implementation | Test | Status |
|---|---|---|---|---|
| Effective-dated rule register (ENG-01) | non-negotiable rule 3 | `schema.complianceRules`, migration `0196`, `services/rulereg.ts` (resolveRule/ruleHistory) | `rulereg` (drift-guard, effective-dating, determinism, append-only) | IMPLEMENTED-TESTED (foundation; engines not yet re-routed) |
| Applicability engine (Phase 1) — profile -> applicable standards/filings/controls | config-driven, non-negotiable rule 8 | `@varchasv/domain applicability.ts`, `schema.entityComplianceProfile`, migration `0197`, `services/applicability.ts`, `routes/compliance.ts` | `applicability` (private-ltd vs composition-proprietor archetypes, determinism) | IMPLEMENTED-TESTED (structure; the thresholds it keys off are per the gap register's UNVERIFIED items) |
| Vouchers balance (dr=cr) | double-entry | `services/accounting.ts` postVoucher | `accounting`, `nodoublepost`, `phase6-invariants` | IMPLEMENTED-TESTED |
| TB ties; BS diff 0; AR/AP=control; stock=register | ICAI / internal | report services | `phase6-invariants` | IMPLEMENTED-TESTED |
| Period seal after close/filing | internal control | `services/close.ts`, `monthlock` | `monthlock`, `close`, `phase6-invariants` | IMPLEMENTED-TESTED |
| FIFO valuation, NRV write-down, GST excluded from cost | AS-2 | `packages/domain/inventory.ts`, `services/stockfinance.ts` | `stockpolicy`, `stockcostcoverage`, `phase5-edge-scenarios` | IMPLEMENTED-SOURCE-UNVERIFIED (AS-2 treatment not CA-confirmed; **reversal** untested) |
| Depreciation — Sch II (SLM/WDV, life, 5% residual, pro-rata) | AS-10, Sch II | `packages/domain/depreciation.ts`, `services/assets.ts` | `assets`, `asset-firstuse`, `asset-class-rate-lock` | IMPLEMENTED-SOURCE-UNVERIFIED (life table not built-in; impairment absent) |
| Depreciation — IT block, half-rate <180d | IT Act s.32 | `packages/domain/depreciation.ts` | `assets` | IMPLEMENTED-SOURCE-UNVERIFIED (block rates not built-in) |
| Deferred tax (book-IT timing) | AS-22 | — | — | NOT-STARTED |
| Schedule III statements + cash flow | Sch III; AS-3 | — | — | NOT-STARTED |
| Revenue recognition (5-step / advances / deferred) | AS-9 / Ind AS 115 | `services/sales.ts` (invoice-basis) | `sales*`, `invoicediscounts` | IMPLEMENTED-SOURCE-UNVERIFIED (no over-time/milestone) |
| MSME 45-day ageing + interest | MSMED Act; 43B(h) | `services/msme.ts` (`MSME_DAYS=45`) | `msme` | IMPLEMENTED-SOURCE-UNVERIFIED (15-day default + compounding + 43B(h) flag missing) |
| GST intra/inter split | IGST Act | `services/sales.ts`, domain | `phase5-edge-scenarios`, `phase6-invariants` | IMPLEMENTED-SOURCE-UNVERIFIED (full POS matrix) |
| GST 2.0 rate resolution by date | 56th Council 22-Sep-2025 | `packages/domain/slab.ts` (commodity slabs) | `slabcheck`, `schemeflags` | IMPLEMENTED-SOURCE-UNVERIFIED (full HSN master) |
| HSN/SAC format | Rule 46 | `packages/domain/inventory.ts` | `hsn`, `itemcodes` | IMPLEMENTED-SOURCE-UNVERIFIED (turnover-based digits not enforced) |
| GSTR-1 ↔ GSTR-3B reconcile | GSTN | `services/gstwork.ts` | `phase6-invariants`, `gstwork*` | IMPLEMENTED-SOURCE-UNVERIFIED |
| Return upload→OTP→file, ARN, seal | GSTN portal | `services/filing.ts`, `integrations/gsp.ts` (**simulator**) | `sales`, `gstfilingrules`, `gstwork2` | IMPLEMENTED-SOURCE-UNVERIFIED (simulator; schema not pinned) — ties to A6 |
| ITC eligibility / 17(5) / 42-43 / 37 / IMS | CGST Act/Rules | partial (`assets.ts` ITC fields) | — | IMPLEMENTED-SOURCE-UNVERIFIED / partly NOT-STARTED |
| e-invoice IRN/QR, applicability, 30-day | GSTN advisory | `integrations/gsp.ts`, `gstwork.ts` (flag) | `gstwork*` | IMPLEMENTED-SOURCE-UNVERIFIED (simulator; applicability/30-day not enforced) |
| TDS sections + 194Q + Form 16A | Ch. XVII-B | `services/tds.ts`, `packages/domain/tds.ts` | `tds`, `taxevidence`, `tdsquarters` | IMPLEMENTED-SOURCE-UNVERIFIED |
| TDS 206AA no-PAN higher rate | s.206AA | `packages/domain/tds.ts` | `tds*` | IMPLEMENTED-SOURCE-UNVERIFIED |
| TDS 206AB non-filer | s.206AB | — | — | NOT-STARTED |
| TDS return FVU-valid | NSDL RPU/FVU | `services/tds.ts` export | `tds*` | IMPLEMENTED-SOURCE-UNVERIFIED (not FVU-validated) |
| Salary TDS slabs (new/old, FY25-26) | Finance Act 2025 | `packages/domain/payroll.ts` | `payroll*`, `payroll-jurisdiction` | IMPLEMENTED-SOURCE-UNVERIFIED |
| PF/ESI computation | EPF/ESI Acts | `packages/domain/payroll.ts`, `statutory.ts` | `payroll*`, `stipend` | IMPLEMENTED-SOURCE-UNVERIFIED (Code wage basis; portal file validation) |
| Professional tax by state | state PT Acts | `packages/domain/payroll.ts` (`PT_VERSIONS`) | `payroll*` | IMPLEMENTED-SOURCE-UNVERIFIED (7 states; rest `unsupported`) |
| Audit trail (edit log, undisableable) | Accounts Rules 3(1) proviso; Rule 11(g) | `services/auditchain.ts`, `lib/audit.ts` | `auditchain`, `auditanchor` | IMPLEMENTED-SOURCE-UNVERIFIED (coverage/non-disable/retention audit) |
| RBAC / approvals / period lock | internal control | `can()` preHandlers, approvals, `monthlock` | `rights`, `printrights`, `security`, `monthlock` | IMPLEMENTED-SOURCE-UNVERIFIED (SoD/maker-checker/auditor-role formalisation) |
| No hard deletes; gap-free sequences | audit evidence | reversal flows; numbering | `vouchercancel`, `first-use-races` | IMPLEMENTED-SOURCE-UNVERIFIED (delete-path audit) |
| Backups + retention | Rule 3(5); Companies Act | `services/backups.ts`, `backupcrypt` | `backup-delivery-durability`, `backupcrypt`, `restoretest` | IMPLEMENTED-SOURCE-UNVERIFIED (cadence/retention/clean-restore drill) |
| DPDP consent/rights/retention | DPDP Act/Rules (2027) | — | — | NOT-STARTED |
| Statutory registers / ROC forms | Companies Act | — | — | NOT-STARTED (BLOCKED-NEEDS-ENTITY-FACT) |

**Gaps in traceability itself:** every `IMPLEMENTED-SOURCE-UNVERIFIED` row needs a **golden official vector** (CBIC/GSTN/ICAI/IT-Dept illustrative example) added as a test in Phase 4 before it can move to `PENDING-PROFESSIONAL-REVIEW`, then to reviewed on CA sign-off.
