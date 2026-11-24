# Scorecard comparison — original vs now (25 November 2026)

Same strict earned-evidence rubric as `SCORECARD-2026-11-23.md` (30 criteria, each 0 or 1; an unverified or externally-gated criterion earns nothing). Committed state: `bf14a30` on `main`.

| Domain | Original (23 Nov) | Now (25 Nov) | Change |
| --- | ---: | ---: | ---: |
| QA correctness | 6/10 | **6/10** | 0 |
| ARCH robustness | 7/10 | **7/10** | 0 |
| CA compliance evidence | 2/10 | **2/10** | 0 |

**The earned score is unchanged, and that is the honest result.** The points that are still at zero are gated on things this work cannot self-award: *complete* path coverage across all 85 route files, actual entity tax applicability, whole-dataset legacy reproducibility, a real GST portal file (A6), an exhaustive concurrency sweep of every mutation, every native/device context, representative capacity, and a qualified accountant's sign-off (A5). None of those changed, so no point flips.

## What did change (within the unchanged points, and toward the gates)

- **Seven commercial defects fixed (C01–C07)** that were latent inside areas already scored 1 — report-replay permission bypass, scheduled-export after revocation, backup/consignee email durability and failure isolation, pre-first-use depreciation, class-rate basis split, and CSV totals. These hardened the earned points rather than adding new ones.
- **Retry/durability/posting controls (R63, R64)** — one shared idempotency mechanism across mutating routes, durable provider-receipt delivery, and a posting-date window with explicit financial-year opening.
- **Deep executable invariant coverage added this session** — whole-workflow reconciliation (trial balance ties, balance sheet = stock register, AR/AP = control, output tax = GSTR-3B, **GSTR-1 ↔ GSTR-3B**, closed-period seal) and payroll end-to-end (balanced finalize, salary-payable = Σ net, loan recovered once and capped, finalized-payslip immutability, pay clears the payable). This strengthens QA criteria 2–4, 7–9 and CA criterion 5 (reconciliation pack) without making any of them "complete."
- **An immutable release identity now exists** — commit `bf14a30` contains the reviewed source, closing commercial-review item 7 ("the current dirty HEAD alone does not contain the changes"). This is a real readiness milestone outside the 30-criterion rubric.

## Points primed to move once the external inputs arrive

These will flip from 0 to 1 the moment the corresponding input is obtained — the work to earn them is otherwise done:

| Criterion (0 today) | What flips it |
| --- | --- |
| CA — actual entity/applicability | the entity profile + the CA's answers to `CA-REVIEW-QUESTIONS-2026-11-25.md` area A/B |
| CA — approved accounting/inventory policy | the CA confirming areas A, E4 |
| CA — all authoritative effective-dated rules | the CA confirming areas C, D, E (TDS/TCS/PT/depreciation) against the bare Act |
| CA — qualified accountant sign-off (A5) | the CA signing the reconciliation pack + evidence |
| CA — real portal-file acceptance (A6) | one real month's GSTR-1/3B validated on the portal/utility |
| QA — current report/export acceptance | same A6 validation |
| QA — tax calc and entity applicability | entity profile + CA rule confirmation (the calculation half is verified) |

If the CA answers the question set favourably and one real GST month is validated, CA plausibly reaches **5–6/10** and QA **7–8/10** without further code; the remaining zeros (exhaustive concurrency, every device, capacity, pilot, A8) need separate programmes.

## Verdict (unchanged)

Not fit for unsupervised commercial use. The remaining blockers in the reviewed phases are professional confirmations and external acceptances, not code faults. The code side of commercial readiness is materially more complete and now has an immutable release identity.
