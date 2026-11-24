# Commercial-release review — 24 November 2026

Review target: current dirty main checkout, HEAD `83ad256`. Review-only pass: no production implementation changes. Targeted probes used new synthetic businesses/users in the retained local regression database and fake mailers. No real filing or external email was performed. Previous full-suite results are dated evidence, not a new full-suite run or proof these paths were covered.

Seven current functional defects are evidenced below. Five were exercised by targeted probes; two are confirmed static code paths and have not received database/API fault reproductions in this pass. This is a scoped commercial-readiness review, not an exhaustive certification of all modules. R73–R82 remain fixed within their recorded scope; the backup rollback finding is the different, previously disclosed external-effect failure window, not a failure of R81's concurrent-tick repair.

## Standards / architecture axis

### C01 — Report replay bypasses revoked dataset permission

- Evidence: `apps/api/src/routes/insights.ts:76–84`, `apps/api/src/services/reportbuilder.ts:114–118`, `apps/api/src/lib/idempotency.ts:90`. Authorization for the selected dataset occurs inside the intercepted callback, which receipt replay skips.
- Executed: create a custom role, request a sales report with a key, revoke that role's permissions through the supported role API, retry the old key and compare a fresh key. Old key returns 200; fresh key returns 400 `missing_permission`.
- Required fix: revalidate current dataset authorization before returning cached report data. Do not weaken financial exactly-once effects; place access checks outside the replayed work.
- Closure: original/fresh keys and CSV routes both refuse a revoked role; retained permitted roles still replay correctly.

### C02 — Scheduled export continues after export permission is revoked

- Evidence: `apps/api/src/services/reportbuilder.ts:234–240`; scheduling/manual email guards at `apps/api/src/routes/insights.ts:87,99–101`.
- Executed: remove `reports.export` from a custom role while retaining dataset view permission. Its due saved report still runs and sends one fake email.
- Required fix: check the creator's current active membership, dataset rights and export right at execution; record refusal and do not send after revocation.
- Closure: role revocation, suspension and restored permission fixtures; verify no unauthorized attachment is delivered.

### C03 — Backup email can survive rollback without a durable delivery record

- Evidence: `apps/api/src/services/backups.ts:91–119`. Email precedes backup-run insertion, schedule advancement and transaction commit.
- Executed fault injection: fake SMTP accepts one attachment, then the surrounding database transaction is rolled back before commit. Result: one accepted attachment and zero run rows. Retrying yields two accepted attachments and one persisted run.
- Required fix: a durable delivery identity/claim and accepted/uncertain outcome recording independent of the export transaction. Preserve per-recipient results; block blind resend when acceptance is unknown.
- Closure: after-acceptance rollback, unknown SMTP result, mixed-recipient failure, restart and concurrent-runner tests. Do not claim arbitrary SMTP supports guaranteed exactly-once delivery.

### C04 — A consignee email failure rolls back earlier delivery markers and aborts later work

- Static evidence: `apps/api/src/services/consignment.ts:248–262`, `apps/api/src/server.ts:43–45`. All due recipients of one tenant are processed in one transaction; the mail exception escapes the tenant loop.
- Reachable scenario: A's email is accepted, B's is rejected. A's last-sent marker rolls back; later recipients/tenants are skipped. Next run can resend A and fail at B again.
- Required fix: independently recorded per-recipient delivery attempts/results, recipient/tenant failure isolation and explicit error visibility; continue unrelated jobs.
- Closure: fake mailer accepts A/rejects B, followed by a second tenant and a retry. A is not blindly resent and unaffected recipients/tenants progress. No executed fault probe for this finding in this pass.

## Spec / accounting-output axis

### C05 — Tax depreciation is calculated before the asset's first-use date

- Evidence: `apps/api/src/services/assets.ts:116–117,382`; `packages/domain/src/depreciation.ts:104–107`; reachable through `apps/api/src/routes/assets.ts:41–51,74–76`.
- Executed API example: purchase 24 November 2026, first use 1 April 2027, cost ₹100,000, synthetic rate 40%. The 2026–27 income-tax schedule returns ₹20,000 depreciation although its year ends 31 March 2027. The input is accepted by the actual asset-create API. The rate is a test input, not a claim about the applicable legal rate.
- Required fix: distinguish additions awaiting first use from eligible additions. Zero/negative use days must not enter the full/half depreciation bands; preserve the basis for the later eligible period. Accountant approval remains necessary for the full acquisition/use-year policy.
- Closure: future use, first/last day, zero/negative days, use in a later year and subsequent-year basis carry-forward.

### C06 — Editing a class rate can split historical opening basis from its assets/disposals

- Static evidence: editable `itRate` in `apps/api/src/services/assets.ts:76–83`; current-class grouping and independently rate-bound openings in `:371–385`.
- Reachable scenario: an entered opening WDV retains its old rate, while a class-rate edit moves its assets and disposal proceeds to a new bucket. Historical schedules can then show depreciation on the stranded opening and a gain against zero basis in the new bucket. This is an internal basis-assignment problem irrespective of which legal rate should apply.
- Required fix: retain effective-dated/historical tax-block assignments and opening provenance; define an explicit reviewed restatement when correcting earlier assignments. A master edit must not silently detach or duplicate the basis.
- Closure: entered opening, registered opening asset, disposal and subsequent class-rate edit; compare prior-period output and aggregate basis/gain/loss. Code path and illustrative domain calculations were reviewed; no API/database reproduction for this finding in this pass.

### C07 — Report CSV totals are misplaced or overwritten for allowed layouts

- Evidence: allowed config in `apps/api/src/routes/insights.ts:22–26`; aligned selected-layout totals in `apps/api/src/services/reportbuilder.ts:140–146`; formatter in `:150–154`.
- Executed formatter example: columns `total,customer,taxable`, totals `[118,null,100]` produce footer `Total,118.00,100.00`. The numeric total appears under the customer column. Measure-only output also overwrites the first measure's total with the label.
- Required fix: use consistently column-aligned totals and put labels in a dimension/dedicated label column. Preserve every measure total when dimensions are absent or columns are reordered. Shared immediate/scheduled CSV attachments need the same fix.
- Closure: default/reordered layouts, measure-only layouts, count measures, null totals and emailed CSV attachments.

## Evidence files

- `commercial-backup-fault-probe.json`: actual service/database rollback plus fake external acceptance.
- `commercial-api-probes.json`: actual role revocation, scheduled export and asset-create/schedule API probes; executed CSV formatter output.
- Independent read-only architecture, spec/native and accounting reviews supplied the static traces. No penetration test or complete statutory review was performed here.

## Remaining commercial-release work — not seven more code bugs

1. **Accounting applicability and acceptance (A5/ENT/POL/RULE).** Establish the target entity/registrations and approved stock, depreciation, recognition, close and tax policies. Complete the primary-source rule/applicability register and accountant acceptance of the resulting ledgers/statements/workpapers. Apply GST/TDS/TCS/payroll/export/MSME/forex checks where the sold scope requires them. Unknown applicability is not proof the current arithmetic is wrong.
2. **Real GST inputs and accepted outputs (A6).** Test real GSTR-2B/portal files and applicable GSTR-1/3B/amendment/annual outputs against independent expected results and the current portal/utility schema. Resolve actual rejections. GSTN's [offline-tool guidance](https://tutorial.gst.gov.in/downloads/invoiceuploadofflineutility.pdf) confirms third-party JSON must match its specified format; synthetic round-trips are not portal acceptance.
3. **Recovery for enabled live provider integrations.** Demonstrate accepted/rejected/unknown result recovery in provider sandbox and controlled operation. Keep unsupported direct submission disabled/manual. A safe human-review block is not itself a duplicate-submission bug. E-way-bill API activation has a documented [pre-production testing/onboarding process](https://docs.ewaybillgst.gov.in/apidocs/on-boarding-process.html).
4. **Complete the internal scenario/invariant review.** Phases 3–6 remain open. The 92/543 keyed route-family sample leaves 451 unexercised with keys; this does not mean 451 bugs. Prioritize money/stock changes, reversals, multi-step jobs and authority changes, with balance, source-cap, stock and tax invariants and fault/restart coverage.
5. **Accept the exact Windows customer artifact.** Run install/upgrade, offline entry, restart, reconnect/replay, tenant/warehouse permissions and intended printer/scanner workflows on actual Windows devices. Compilation and widget tests are existing evidence, not a real-device acceptance result. The Electron demo was intentionally not replaced by a new native product.
6. **Finish the customer disaster-recovery/operations pack.** The restore-test and migration whole-database rehearsal already work within their documented scopes. What still needs a customer exercise is machine-loss recovery with original identity/audit history, required keys/credentials, version matching and safe offline-device reconnection, plus support/upgrade/rollback and applicable retention/access procedures.
7. **Produce an immutable commercial release identity.** Preserve reviewed source/evidence through an authorized main-branch commit/release or immutable source archive, map the distributed Windows artifact's version/hash to it, and reproduce the release build. Existing snapshots and hashes help; the current dirty HEAD alone does not contain the changes.
8. **Representative volume and supervised customer close.** Exercise the agreed customer scale and a real business period, compare stock, party balances, bank, GST and trial-balance outputs, and resolve variances. Existing five stress tests and synthetic acceptance are not a capacity/pilot result.

Conditional: G-Retail conversion validation (A8) is required when selling that migration; historic missing facts require original documents for any data actually migrated/retained; hosted parity is required if offering the hosted edition. These are not universal defects in a new Windows-only installation. Existing flagged demo dates are administrative review, not a new date-validation bug. English-only release does not require new translations. India-only timezone, parked E/LLM/F features, and absent browser checks are not added to this blocker list.

Verdict: the seven evidenced defects need fixes/regressions; the applicable acceptance/release items need recorded closure before unsupervised commercial use. This list does not certify unreviewed modules as defect-free.
