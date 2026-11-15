# Reconciliation repair and accounting format

Owner direction: use the common ERP balance and bill-wise approach, suitable for textile and garment trading. Work in the main checkout on main, and update the installed demo too.

## Design

Keep transaction matching and reviewed exceptions, but distinguish them from balance agreement. Store the prepared ledger opening and closing balance with the started event, alongside the party statement opening and closing balances. Do not assume a missing statement balance is zero. Keep legacy runs explicitly transaction-only.

Present a bridge from ledger closing balance to statement closing balance. Itemise timing differences and proposed corrections; show unmatched group tolerances and unexplained residuals. Assigning a reason must not silently post a voucher or certify agreement. Show the preparer and review history. Warn if ledger figures changed after preparation. Keep journal approval separate from matching.

Expose the existing matching date window and amount tolerance. Explain that the date window helps propose matches and that a timing reason is an explanation, not a write-off. Garment trade differences use existing document references, notes and evidence, including returns, claims, discounts and freight.

## Implementation slices

1. Reproduce overlapping reason/owner saves. Serialize mutations, disable controls while saving, capture values before queued work. Unit and delayed browser regression checks in source and demo.
2. Add a decimal-safe balance bridge with tests covering openings, supplier/customer sign conventions, missing balance data, matched tolerances and stale books. Persist input balances and snapshot metadata in the started event, without a schema migration.
3. Add opening/closing inputs, matching parameters, labelled bridge and review state to the screen. Retain legacy run support and translate new labels through the existing catalogue workflow.
4. Rebuild only the demo's reconciliation modules from the same source, retaining its other modules and original chunk backups. Verify browser behavior on desktop and phone.
5. Verify focused API/domain/web checks, record remaining acceptance gates, and commit the specifically requested migration documentation. Never claim CA approval, real-file acceptance or completion of the full roadmap from synthetic tests.

## Sources

- ACCA supplier statement reconciliation: https://www.accaglobal.com/hk/en/student/exam-support-resources/foundation-level-study-resources/fa1/technical-articles/supplier-statement-reconciliations.html
- Tally external confirmation and account reconciliation: https://help.tallysolutions.com/article/Tally.ERP9/Auditor_Edition/India/Statutory_Audit/External_Confirmation_third_Party.htm
- SAP balance confirmation key date: https://help.sap.com/docs/SAP_S4HANA_CLOUD/031c345485b84c8c94265be9ef61d3a8/d1c5eab082724f439bd58d470652349c.html

These establish the accounting pattern, not an assertion that every ERP uses one screen or that an entity's accountant has approved this implementation.
