# Deep review across phases 0–6 (QA / CA / ARCH), 25 November 2026

**Reviewer:** Claude Opus 4.8. **Baseline:** dirty `main` at `83ad256`, source unchanged since the C01–C07 pass (fingerprint `f50c96b1…`), schema `0195`. No commit/push; English only; no browser checks.

## What was reviewed and how

Continuing the areas the previous session flagged (mixed-cost FIFO stock, purchase returns, GST period selection, closed-period controls) and the phase 5/6 cross-workflow gap (component tests existed but did not cross-check stock + ledger + tax over a whole workflow). The method was executable probes with hand-computed numbers that assert the **hard invariants**, run against the real database.

New regression suites added this pass (no source change was required — see verdict):

- `apps/api/test/phase6-invariants.test.ts` (7) — a full mixed-cost workflow: two purchases at ₹100 and ₹150, a sale of 12 (FIFO cost ₹1,300), a purchase return, a sales credit note, and a closing-stock journal, asserting after each step: trial balance ties, balance-sheet difference is zero, the balance sheet's stock equals the register, AR/AP equal their control ledgers, the output-tax ledger equals GSTR-3B, GSTR-3B is in the right month, **GSTR-1 reconciles to GSTR-3B**, and a closed month is sealed against a backdated sale while the open month still posts.
- `apps/api/test/phase5-edge-scenarios.test.ts` (3) — the inter-state vs intra-state tax head (CGST+SGST within the state, IGST across, each once); valuation held through an oversell into negative stock and a later receipt (balance sheet balanced throughout, never a negative stock value on the balance sheet); and multi-line rounding on odd prices/quantities (line tax sums to the header, voucher balances).

All 10 assertions pass. Supporting reads confirmed: TDS decisions aggregate year-to-date per deductee per section; place of supply defaults to the customer's state and is overridable; credit/debit notes carry the original line's rate.

## Result by perspective

- **QA (correctness):** the probed money/stock/tax paths are internally correct on every hard invariant. No new code defect was reproduced in these paths. The earlier commercial defects C01–C07 remain fixed.
- **ARCH (robustness):** transaction boundaries hold — each workflow step leaves the trial balance tied and the balance sheet balanced; the closed-period seal holds across posting paths. Concurrency and durability were covered by the earlier passes (first-use races, cancel races, idempotency, durable delivery).
- **CA (compliance):** the software is internally consistent, but it **embeds accounting-policy and statutory choices** (inventory method and return valuation, GST classification and place-of-supply, the TDS/TCS table with 2025/2026 changes, Schedule II lives and income-tax block rates, professional-tax slabs) that a chartered accountant must confirm for the entity. These are not code defects the software can self-validate; they are the real commercial-fitness gate. They are written up as answerable questions in `docs/CA-REVIEW-QUESTIONS-2026-11-25.md`.

## Items routed to the CA (human action)

Fully enumerated in `docs/CA-REVIEW-QUESTIONS-2026-11-25.md` (areas A–G): inventory method and the supplier-return / customer-return / negative-stock valuation choices; GST rate source, place-of-supply determinant, item tax treatment, RCM, LUT/export, credit-note rate, GSTR-1/3B/ITC, and real-portal acceptance (A6); the full TDS section table with aggregation, the 1 April 2026 rent monthly test, the 206AA no-PAN 20% floor, and the 2025/2026 TCS rates; depreciation book lives and income-tax block rates, the 180-day and first-use rules, and block cessation; EPF ceiling, ESI and state professional-tax slabs (incl. the Assam 1 April 2025 change); and period-close / opening-freeze controls. The rent, TCS and Assam figures rest on commentary because the bare Act text could not be fetched, and are marked for confirmation against the primary source.

## Verdict

No new code defect was found in the reviewed phase 0–6 paths, so no source change was made this pass (making an unprompted change to a policy choice — e.g. supplier-return lot valuation — without the CA's answer would risk introducing an error, so those are left as questions). The software is **not yet fit for unsupervised commercial use**, but the remaining blockers in these areas are **professional confirmations, not code faults**: closing them means a CA answering `CA-REVIEW-QUESTIONS-2026-11-25.md`, a real GST month validated against the portal (A6), and the other external gates in `gate-register.md` (A5, A8, entity/policy, Windows-device acceptance, release identity, capacity/pilot). Any answer the CA marks for change becomes a release blocker to apply and re-test.
