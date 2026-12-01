import json, shutil
p = 'E:/Varchasv Demo/scripts/api-delivery.json'
d = json.load(open(p, encoding='utf-8-sig'))
d['backendAcceptance'] = 'passed_synthetic_2026-11-23'
d['acceptanceReceipt'] = 'E:/varchasverp/reports/panel-review-2026-11-22/artifact-acceptance-api-delivery-r63-r64.json'
d['rehearsalDatabase'] = 'varchasv_rehearsal_20261123174536 (restore of the pre-delivery backup, migrated; retained for inspection)'
d['existingDocumentsBeyondWindow'] = {'vouchers': 18, 'stockRows': 0, 'note': 'read only; not changed; listed per business by GET /reports/future-dated-postings'}
json.dump(d, open(p, 'w', encoding='utf-8'), indent=2)
shutil.copy(p, 'E:/varchasverp/reports/panel-review-2026-11-22/installed-delivery-api-20261123-r63-r64.json')

f = 'E:/varchasverp/reports/panel-review-2026-11-22/continuation-findings.json'
j = json.load(open(f, encoding='utf-8'))
j['pending'] = []
common = dict(
    module='Posting dates and retry protection', perspectives=['QA', 'CA', 'ARCH'],
    classification='C, decided by the owner, implemented as controls',
    migration='0193_posting_window_rights (adds special.setPostingWindow to the built-in owner and administrator roles)',
    historicalImpact='Existing documents are untouched. GET /reports/future-dated-postings lists documents beyond the window or outside the range; the installed demo has 18 vouchers and 0 stock rows in that state (read only, unchanged).',
)
j['findings'] += [
    dict(id='R63', title='Posting dates: 30 day window, explicit financial years, supported range', severity='S2',
         evidenceStatus='executed: before state observed in the first pass (9999-12-31 posted for the owner and a financial year was made); controls tested',
         location='apps/api/src/services/postingdate.ts assertPostingDate, called from services/accounting.ts fiscalYearForDate and services/inventory.ts postMoves; accounting.ts openFiscalYears; routes/accounting.ts POST /fiscal-years and GET /reports/future-dated-postings; routes/preferences.ts; packages/domain dates.ts, permissions.ts, preferences.ts',
         expected='Owner decision: documents up to 30 calendar days ahead (a company setting, changed only with its own right, audited); beyond that only with a specific permission, a reason and retained audit evidence, never by owner status alone; no silent creation of a financial year; the supported range enforced on every path; planned dates kept separate.',
         actual='Implemented. Default window 30 days from the India business date (the product has no other company time zone). The setting txn.futurePostingDays (0 to 365) needs special.setPostingWindow, held by the built-in owner and administrator roles (migration 0193). Beyond the window needs special.postBeyondWindow, which no built-in role holds (the owner role is built without it), and an x-posting-date-override reason of at least 10 characters; each use writes an audit entry (entity posting_date, action override) with the date, limit, window and reason. The range 2000-01-01 to 2099-12-31 is absolute, override or not. A date in a year that is not open is refused (409 financial_year_not_configured). Years are opened by POST /fiscal-years (audited) and by business set-up, which now opens every year from the start of the books to the current one. Planned dates such as a purchase order expected date are not checked (tested).',
         alternatePaths='All posting funnels through postVoucher and fiscalYearForDate, and postMoves: the only writers of the ledger and the stock book in the static writer map. Screens, device sync, imports and recurring postings meet the same check. Reversals post at the original date and are not re-checked, by design. Opening stock entries ignore the date given and use the day before the books begin.',
         tests=['apps/api/test/postingdate.test.ts (12)', 'apps/api/test/accounting.test.ts (explicit opening)', 'apps/api/test/first-use-races.test.ts (four people opening a year)'],
         beforeAfter='after: 12 of 12 pass; on the installed API with a restored copy, 31 days ahead and 9999-12-31 are refused and no year is made (acceptance 14 of 14).',
         status='implemented and tested',
         limits='Plan for this: nobody can post into the next financial year until an administrator opens it, and entries become possible 30 days before 1 April, so open the year by mid-March. There is no screen for it (web excluded); the API exists. Five tests that work at fixed future dates now widen the window to 365 days and open years in their set-up; their assertions are unchanged. Opening-stock and device clock handling were not probed separately.',
         confidence='high', **common),
    dict(id='R64', title='Retry protection for every operation that can duplicate a business effect', severity='S2',
         evidenceStatus='executed',
         location='apps/api/src/lib/idempotency.ts; packages/db/src/index.ts setTenantTxInterceptor; apps/api/src/app.ts registerIdempotency',
         expected='Owner decision: one shared implementation; a stable client key; scope company, actor and operation; same key and payload returns the original result; changed payload conflicts; concurrent retries give one effect; the operation and its receipt commit together; recognised after later state changes; durable.',
         actual='Implemented for every authenticated mutating HTTP route except the device sync batch (own opId), sign-in, attendance device and provider callback routes. The Idempotency-Key header, scoped by business, user, method, route and company; receipts in mutation_receipts without expiry, written inside the same transaction as the effect; same key with other content gives 409 idempotency_conflict; copies in flight together serialise on a database lock; a key whose first attempt was refused is not used up. IDEMPOTENCY_REQUIRED=all makes keys mandatory (428). It is off, because the web and ERP Flutter clients do not send keys yet.',
         alternatePaths='Inventory in reports/panel-review-2026-11-22/idempotency-inventory.md. Not covered by this mechanism: recurring and scheduled jobs, e-invoice and filing submissions (open); the device sync batch (own opId, not re-reviewed). Business duplicate checks are unchanged.',
         tests=['apps/api/test/idempotency.test.ts (13)'],
         beforeAfter='before (static): only sales invoice creation and bill receipts were protected. after: 13 of 13, including five copies at once, replay after cancellation, and another business using the same key; installed API acceptance repeats the concurrent and changed-content cases.',
         status='implemented and tested for HTTP routes; open for jobs and external submissions',
         limits='Not exercised per route across the 533 mutating routes with a key. A handler that opens several transactions gets one receipt per transaction, in order. A result that cannot be written as JSON is marked unavailable and a retry is refused, not repeated; no real route was shown to do this. The mobile counter app already keeps a stable requestKey for its one mutation; no client was changed.',
         confidence='medium-high', **common),
]
json.dump(j, open(f, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print([x['id'] for x in j['findings']])
