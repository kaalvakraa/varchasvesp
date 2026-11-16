# Accounting extension audit, 16 November 2026

Initial source inspection only. This is not a completed audit, feature delivery or accountant approval.

Subsequent slice 8 delivery: statement reconciliation now has atomic assignment of all open exceptions, active-owner validation, count-specific close errors and consistent run-first locking. It preserves main's serialized save queue and balance-review rules. The installed demo interaction and both themes/widths were checked. The rest of this audit remains initial source inspection, not D completion.

| Existing area | Evidence inspected | Reuse direction / unresolved work |
| --- | --- | --- |
| Banking | apps/api/src/routes/banking.ts and services/banking.ts | Existing statement import, matching, unmatched lines, rules, voucher creation and BRS calculation must be extended. BRS has notPresented, notCredited, bankDebits, bankCredits and statement difference. Do not add a second BRS engine. Proposal lifecycle, owner queue and exports still need detailed gap review. |
| Recurring | apps/api/src/services/recurring.ts and web/components/accounts/Recurring.tsx | Existing templates, due dates, deterministic voucher IDs, active state and failed-run reporting. Extend these for accruals and payment holds. No new recurring engine is needed. |
| Close | apps/api/src/routes/close.ts and services/close.ts | Existing registry-backed checklist, signoffs, month close/reopen and versioned trial balance, profit/loss and balance-sheet snapshots. Extend this cockpit for document/workpaper dependencies. |
| Scenarios | apps/api/src/routes/scenarios.ts and services/scenarios.ts | Existing baseline, preview and saved scenarios support hire, store, price, discount, supplier, credit, loan, demand and stock adjustments. Loan/capex forecasts need an audit of existing pure calculations before changes. |
| Statement reconciliation | apps/web/components/accounts/Reconciliation.tsx, worktree version and routes/recon.ts | Main has serialized mutation queue and balance review missing from the older worktree version. Port only bulk owner/reason assignment and clearer close error; do not replace the component wholesale. Existing per-item annotation route can be reused but partial batch failure needs explicit handling. |
| Other D requests | Not fully inspected | Import/conversion studio, inbox, CA workpapers, supplier statements and anomaly checks remain unassessed. No completion claim. |

## Delivery constraints

Keep schema ownership serial. Any new table needs tenant RLS and the next migration number with a strictly increasing journal timestamp. Update this audit and the delivery tracker as each gap is verified, implemented and checked in the installed demo.
