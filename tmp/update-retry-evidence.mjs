import {readFile,writeFile} from 'node:fs/promises';
const dir='reports/panel-review-2026-11-22';
const r=JSON.parse(await readFile(`${dir}/continuation-findings.json`,'utf8'));
const item=r.findings.find(f=>f.id==='R64');
Object.assign(item,{
 actual:'Shared HTTP tenant-transaction receipts remain in place. ERP native online mutations now persist scoped pending identities before sending, block edits of uncertain submissions and share concurrent identical requests. Installed interface uses durable scoped retry transport including direct POST downloads and validates the displayed session. Counter mobile forwards its existing outbox key as the header. Provider GSP attempts commit independently before send, retain encrypted accepted results across business rollback, and block uncertain resend. Financial recurring/accrual/depreciation runners were proven under concurrent direct service invocation using their existing business identities. Demo mandatory mode is supplied by the corrected launcher; see delivery receipt for activation status.',
 alternatePaths:'Device sync retains existing opIds; auth/device/provider callback exemptions remain. GSP protection includes IRN, EWB, portal sessions/OTP, upload and filing. Uploaded return version and GSTIN/type/period identity are bound; portal username cannot bypass fiscal uncertainty. Other cron/email/report/backup/statement delivery paths are not collectively certified by the financial job tests.',
 tests:['apps/api/test/idempotency.test.ts (15)','apps/api/test/provider-retry.test.ts (8)','apps/api/test/scheduled-retry.test.ts (3)','apps/varchasv/test/api_retry_test.dart (5)','apps/varchasv/test/financial_years_test.dart (3)','apps/varchasv/test/submission_review_test.dart (2)','reports/panel-review-2026-11-22/retry-rollout-staged-acceptance.json'],
 beforeAfter:'Changed-content uncertain retry was reproduced sending again, then blocked before send. Binary backup replay reproduced HTTP 500 and then different encrypted bytes; typed receipts and encryption inside the transaction repaired both. Provider/version/context static findings were fixed and independently re-reviewed. See retry-rollout-review.md and final execution receipts.',
 status:'Active-client and GSP rollout implemented, targeted/native/build/staged acceptance verified; final backend verification and installed delivery tracked in retry-rollout verification receipts.',
 limits:'Not individually certified across every mutating handler. HTTP hook intercepts tenant transactions; raw DB and multi-transaction side effects require the broader path audit. Unknown external outcomes remain blocked for evidence/provider review; no automatic live provider reconciliation claimed. Standard development API remains optional-key compatible; installed launcher requires all covered authenticated mutations after delivery. No browser acceptance. Live provider and broader review gates remain held/unaccepted.',
 migration:'0194_provider_attempts; explicit tenant RLS/grants, durable encrypted external result evidence. 0193 posting-window rights retained.',
 historicalImpact:'No prior documents or financial facts rewritten. Operational HTTP/provider replay receipts excluded from portable business exports/test copies to avoid recursive archives and inherited external state; full database backups retain them.',
 location:'apps/api/src/lib/idempotency.ts, lib/replay-codec.ts, services/provider-receipts.ts, integrations/gsp.ts, services/filing.ts; apps/varchasv/lib/sync/api_client.dart; apps/web/lib/retry-request.ts; apps/mobile/lib/core/api.dart; scripts/demo/start-demo.ps1',
});
const rows=[
 ['R67','HTTP replay lost binary result types and re-encrypted downloads','executed','apps/api/src/lib/replay-codec.ts; routes/company.ts','Typed transaction results and encryption inside the receipt transaction preserve the original encrypted file.','apps/api/test/idempotency.test.ts'],
 ['R68','Editing an uncertain client submission created another request identity','executed','apps/varchasv/lib/sync/api_client.dart; apps/web/lib/retry-request.ts','Scope the pending slot to context/method/path, bind payload fingerprint, and block changed uncertain content before sending.','apps/varchasv/test/api_retry_test.dart'],
 ['R69','Accepted filing ARN could be applied to a changed uploaded return','proven static path; post-fix regression executed','apps/api/src/services/filing.ts; integrations/gsp.ts','Bind uploaded payload hash and reference to durable filing identity; reject changed accepted resource.','apps/api/test/provider-retry.test.ts'],
 ['R70','Portal username change bypassed fiscal submission uncertainty','proven static path; post-fix regression executed','apps/api/src/services/provider-receipts.ts','Fiscal resource is GSTIN/return type/period, independent of portal credentials.','apps/api/test/provider-retry.test.ts'],
 ['R71','A stale displayed business could adopt another tab session','proven static path; browser acceptance excluded','apps/web/components/Shell.tsx; apps/web/lib/retry-request.ts; apps/api/src/lib/idempotency.ts','Bind displayed tenant/user; compare live session and validate context headers before mutation.','apps/api/test/idempotency.test.ts; packaged TypeScript build'],
 ['R72','Forecast test assumed two pay dates always occupy different weeks','executed test failure','apps/api/test/cashforecast.test.ts','Choose the opposite half-month from the independently seeded payment date; retain the weekly-difference assertion.','apps/api/test/cashforecast.test.ts'],
];
for(const [id,title,evidenceStatus,location,repair,test]of rows){
 const finding={id,title,severity:id==='R72'?'S3':'S1',classification:id==='R72'?'test reliability':'A',evidenceStatus,location,repair,tests:[test],status:'fixed; scope-specific evidence in retry-rollout-review.md',perspectives:id==='R72'?['QA']:['QA','ARCH','CA'],limits:'No broader module or legal certification implied; browser acceptance excluded.',confidence:'high'};
 const index=r.findings.findIndex(f=>f.id===id);if(index<0)r.findings.push(finding);else r.findings[index]=finding;
}
r.updated='2026-11-24';
await writeFile(`${dir}/continuation-findings.json`,JSON.stringify(r,null,1)+'\n');
const inventory=`# Retry protection inventory — updated 24 November 2026

This supersedes the 23 November rollout inventory. Scope and limitations are detailed in [retry-rollout-review.md](retry-rollout-review.md). Activation/delivery is evidenced separately by retry-rollout-delivery.json and installed acceptance.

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
| GSP IRN/EWB/return upload/filing/session operations | Independently committed claim; encrypted accepted result; business rollback can reuse result; unknown/in-flight outcome blocks resend | Eight provider tests; staged simulator acceptance. EWB regeneration has explicit generation boundary; changed filing version and portal identity bypass blocked |
| Uncertain provider outcomes | Permission-scoped metadata/reference endpoint and native read-only Submission review tool | No timeout-based resend/reset. Live provider query/reconciliation remains external integration work |
| Communications | Earlier committed-attempt/callback inbox work retained | Not replaced or expanded in this pass |
| Other cron/report/email/backup/statement jobs | Existing controls, not collectively certified by financial scheduled tests | Broader failure/recovery audit remains open; do not infer exactly-once delivery |

Mandatory mode: corrected installed demo launcher sets IDEMPOTENCY_REQUIRED=all. Standard development API keeps optional-key compatibility; exemptions remain auth, device sync, attendance devices and provider callbacks. Hosted API/database unchanged. Business source caps, document uniqueness and permissions remain necessary; keys do not replace them.
`;
await writeFile(`${dir}/idempotency-inventory.md`,inventory);
console.log('Retry findings and inventory updated with qualified scope');
