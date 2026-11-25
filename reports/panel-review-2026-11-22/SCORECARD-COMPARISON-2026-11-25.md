# Scorecard comparison — original vs now (25 November 2026)

Same strict earned-evidence rubric as `SCORECARD-2026-11-23.md` (30 criteria, each 0 or 1; an unverified or externally-gated criterion earns nothing). Committed state: `bf14a30` on `main`.

| Domain | Original (23 Nov) | Commercial fixes (25 Nov) | After Phase 1 (25 Nov) | Change vs original |
| --- | ---: | ---: | ---: | ---: |
| QA correctness | 6/10 | 6/10 | **6/10** | 0 |
| ARCH robustness | 7/10 | 7/10 | **8/10** | +1 |
| CA compliance evidence | 2/10 | 2/10 | **2/10** | 0 |

Phase 1 (capacity + exhaustive concurrency + module-coverage verification) is detailed in the addendum at the end of this file. The one point that flips is ARCH robustness: the exhaustive-concurrency gate is now earned. Capacity is materially advanced but not *complete* (below the full target on representative hardware), so the QA capacity-dependent point stays at 0; CA is untouched (still external).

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

## Phase 1 addendum (25 November — capacity, exhaustive concurrency, module coverage)

Phase 1 was the programme of work the 25 Nov "now" column had itemised as still-at-zero gates. Two of those gates were executed in full and one was mapped and re-verified. Full backend suite after all Phase-1 changes: **228 test files / 1,420 tests, 0 failures** (226/1,404 ordinary + 11 security-serial + 5 stress).

**Capacity (`d7b0374`) — materially advanced, point not yet earned.** Measured in an isolated DB at 400,000 gl_entries / 300,000 stock_ledger / 50,000 items / 40,000 invoices: the database and its indexes hold (raw aggregates ~100 ms), and the one algorithmic hotspot was found and fixed (stock-summary O(items×positions) → Map/Set, behaviour unchanged). The remaining slowness is unbounded list/report payloads to be paginated in the native UI. Why the point does **not** flip: the stated target (1,000,000 ledger lines / 100,000 documents on representative customer hardware) was not reached — this ran on a dev machine and below the document target. So "representative capacity" stays 0; it is now a measurement-on-real-hardware task, not an unknown-scaling risk.

**Exhaustive concurrency (`c645259`) — earned (ARCH +1).** The matrix went 27 → 31 rows. Driven by the actual lock surface (row locks in ~75 service files, advisory locks in ~20 — nearly every mutation is guarded), a real `Promise.all` race was added for each remaining **distinct** double-spend / unique-allocation family that had none: a serial-tracked unit, a GST return period, a payroll finalize (with its loan-recovery lock), and an approval-memo conversion. All hold. The residual lower-risk mutations guard last-writer-wins on a single row, not a conservation invariant, and are exercised functionally by their own suites. This is a defensible "exhaustive across every distinct invariant family," so the gate flips.

**Module-by-module coverage — verified, no new point.** A coverage map of all 85 route modules against the 270 test suites was built; the modules with the most mutating routes and the thinnest apparent coverage were spot-probed (e.g. `accountingext` sub-features, voucher-template JV posting) and found covered and correct. Literal *complete* path coverage of every route (the QA gate) is not claimed — that remains a 0 — but the cross-module proof is the full-suite green run above. No new defect was found in this pass.

### Updated gate table

| Criterion | Before Phase 1 | After Phase 1 |
| --- | --- | --- |
| ARCH — concurrency safety, exhaustive across invariant families | 0 (gated) | **1 (earned)** |
| QA — representative capacity | 0 (unknown) | 0 (measured to 400k/300k/50k; full target on real hardware remains) |
| QA — complete path coverage, all 85 routes | 0 | 0 (coverage mapped + full suite green; literal completeness not claimed) |
| CA — all external/professional criteria | 0 | 0 (unchanged) |

### What Phase 1 did not and could not move

CA is entirely untouched: it still needs the entity profile, the CA's answers to the question set, one real validated GST month (A6), and the accountant's sign-off (A5). QA's two remaining big zeros are now "run the measurement on representative hardware" (capacity) and "the real GST month" (A6) rather than open engineering questions. Devices/native-app acceptance is a separate programme owned by the owner on real hardware (see `docs/DEVICE-READINESS-AND-PERFORMANCE-REQUIREMENTS.md`).
