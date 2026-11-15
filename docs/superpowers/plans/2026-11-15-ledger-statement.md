# A1: ledger statement

Direction approved by the owner on 15 November 2026: start with the ledger statement, retain the account-creation form. Work on main and verify the installed demo too.

## Design

The accountant's question is: how did this party's opening balance become its closing balance, and which bill, receipt, return or adjustment explains it? Retain the existing blue-grey work surface, Indian-language fonts and ruled money columns. Use a compact shared balance strip, not separate decorative metric cards. The closing balance leads; date, voucher reference and original running balance remain beside each entry. No new global shell styling.

Domain objects: party account, signed opening, debit, credit, running balance, reversal, narration, counterpart ledger, voucher and financial period. The signature is the exact equation opening + debit - credit = closing, with monthly reconciliation beneath it. No charts, invented growth figures or ornamental badges.

Desktop keeps the ruled statement with monthly subtotals. Phones get dated entry cards with voucher link, explanation, debit/credit and original balance. Print uses the complete ruled table. GET filters work without client JavaScript and remain shareable; a result subset never acquires an invented opening or closing balance. CSV identifies period totals versus filtered totals and neutralises spreadsheet formulas through the existing CSV encoder.

## Steps

1. Add a pure decimal-safe ledger view/export model and failing tests: filtered rows retain original balances, monthly totals add exactly, reversal signs remain intact, and CSV distinguishes filtered movement from full-period closing.
2. Implement the shared model, retaining existing ledger API JSON. Add optional CSV export to the permission-checked ledger endpoint; test authentication, period validation, exact figures and tenant isolation.
3. Reshape the server-rendered ledger page: date/search/type/side filters, period summary, result count, monthly subtotals, voucher links, print and CSV, phone cards and honest empty states. Add catalogue keys through the existing English-first workflow.
4. Compile the ledger module from the same source into the known installed demo build. Preserve adjacent bundled factories and other demo features; back up changes and fail before writing if the build identity differs.
5. Run focused model/API tests, typechecks, catalogue check and production build as appropriate. Verify realistic posted/cancelled transactions at 375px, 768px and desktop, filter totals, voucher links, export and print. Update the tracker, inventory and build log. No commit or push without explicit instruction.

## Acceptance

- Opening plus full-period debit less credit equals closing to the paise.
- Filtered totals are explicitly filtered; running balances remain the original books' balances.
- Reversal entries remain visible and recognisable; none silently disappear from accounting totals.
- Empty period, empty result, unknown account, invalid period and permission denial behave predictably.
- The installed demo and main source show the same ledger content and behavior.
- No horizontal document overflow at 375px; all money and references remain readable.
