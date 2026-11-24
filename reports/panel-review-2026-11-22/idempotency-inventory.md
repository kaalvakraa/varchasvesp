# Retry protection inventory — updated 24 November 2026

This supersedes the 23 November rollout inventory. Scope and limitations are detailed in [retry-rollout-review.md](retry-rollout-review.md). Activation/delivery is evidenced separately by retry-rollout-delivery.json and installed acceptance.

Follow-up on 24 November: [readiness-follow-up.md](readiness-follow-up.md) records subsequent repairs and delivery. `readiness-keyed-coverage.json` contains 111 successful post-fix replay observations across 92 of 543 registered mutating route families, with response equality and isolated coarse ledger/stock/audit/fake-mail checks. This is selected execution evidence, not each route/branch or a legal correctness claim. Native protocol and backend test evidence do not imply browser acceptance.

Business creation (`POST /tenants`) now has a separate authenticated-user receipt committed atomically with business creation and session selection (migration 0195). Its client identity survives business selection and reload following a lost response; ordinary mutations retain their tenant binding. Invitation tokens are recoverable from encrypted cached results, and email uses durable provider attempts. Legacy invitation receipts without a recoverable token stop for review; unknown email/provider outcomes remain blocked rather than resent. Email attempt metadata requires `users.view` in addition to access to the provider review endpoint.

| Path | Protection | Evidence / limits |
| --- | --- | --- |
| Authenticated mutating HTTP routes using tenant transactions | Durable actor/tenant/operation/key receipt, atomic with transaction; same content replays, changed content conflicts; typed date/binary results | 15 idempotency tests. Not every handler/raw-DB/multi-transaction side effect is individually certified |
| ERP native online mutations | Encrypted-local-DB pending identities, stable across restart/unknown result, scoped to server/session/method/path, changed uncertain payload blocked before send, overlapping identical calls shared | Five native retry tests; actual AppState supplies durable store. Default memory store is for independent/test consumers, not production AppState |
| Existing installed interface | Common durable transport, displayed identity check, pending payload hash, step-up/passcode retention, complete response-body receipt before acknowledgement; direct CSV/backup POSTs included | Final production package/typecheck; no browser/web UI test suite by owner instruction |
| Counter mobile | Persisted outbox requestKey remains authoritative, now also sent as Idempotency-Key | Complete counter suite 69 passed; server body receipt retained |
| Device sync | Existing durable operation IDs and canonical server replay | Exempt from generic header requirement; existing regressions retained |
| Recurring journals | Existing template/date business identity and locked template progression | Concurrent direct service runner test, plus existing recurring tests |
| Accruals | Existing posting identity, locked scheduled posting, atomic voucher/status | Concurrent direct service runner test, plus existing accrual tests |
| Depreciation | Existing asset lifecycle lock and dated charge history | Concurrent direct service test proves one charge and explicit no-work results |
| Backup scheduler | Enabled/due state rechecked under schedule row lock after selecting global candidates; stale candidates skipped | Controlled two-worker real-query regression verifies one fake-email attachment and one recorded run. Forced/manual behavior unchanged. External acceptance followed by DB rollback/unknown result remains uncertified |
| GSP IRN/EWB/return upload/filing/session operations | Independently committed claim; encrypted accepted result; business rollback can reuse result; unknown/in-flight outcome blocks resend | Eight provider tests; staged simulator acceptance. EWB regeneration has explicit generation boundary; changed filing version and portal identity bypass blocked |
| Uncertain provider outcomes | Permission-scoped metadata/reference endpoint and native read-only Submission review tool | No timeout-based resend/reset. Live provider query/reconciliation remains external integration work |
| Communications | Earlier committed-attempt/callback inbox work retained | Not replaced or expanded in this pass |
| Other cron/report/email/backup/statement jobs | Existing controls, not collectively certified by financial scheduled tests | Broader failure/recovery audit remains open; do not infer exactly-once delivery |

Mandatory mode: corrected installed demo launcher sets IDEMPOTENCY_REQUIRED=all. Standard development API keeps optional-key compatibility; exemptions remain auth, device sync, attendance devices and provider callbacks. Hosted API/database unchanged. Business source caps, document uniqueness and permissions remain necessary; keys do not replace them.
