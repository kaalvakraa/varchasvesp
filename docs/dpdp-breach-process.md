# Personal-data breaches and consent evidence (DPDP Act 2023)

Owner decision of 8 Dec 2026 (findings CS-008 and CS-009). The section numbers below are as the review cited them and are not checked against the Act or the 2025 Rules; the CA or counsel should confirm the timelines before they are relied on.

## What the product records

**Consent.** Every consent saved through `PUT /comms/consents` (or the consent screen) stores:

- `consented_at`: when the person agreed;
- `notice_version`: the version of the privacy notice they were shown. The default is `CONSENT_NOTICE_VERSION` in `apps/api/src/services/comms.ts`. Change that constant whenever the notice text changes; a screen that shows a different notice can send its own `noticeVersion`;
- `captured_by`: the user who recorded it, and `source` (for example `counter_form`, `reply_stop`).

The audit log keeps every change, so the history of a person's choices survives later edits.

**Opt-outs on every send.** A STOP reply or an opt-out stops everything except sign-in codes, on every channel. Once a person has chosen message categories on a channel (order updates, payment reminders and so on), a category they left out is not sent on SMS, email or WhatsApp. The check runs when a message is queued and again just before it goes out. It also covers the direct send paths: CRM messages, catalogue links and consignee statements. A contact who never made a category choice still gets ordinary bill and order messages, but no marketing without a yes.

**Breaches.** The breach register is `personal_data_breaches`, reached through `GET/POST /privacy/breaches` and `PATCH /privacy/breaches/:id`. Reading it needs `settings.view`; writing needs `settings.edit`. Each record holds:

| Field | Meaning |
|---|---|
| `detectedAt` | when the business became aware of the breach |
| `description` | what happened, what was exposed, and what was done to contain it |
| `affectedCategories` | the kinds of personal data: `contact_details`, `identity_documents`, `financial`, `employment`, `purchase_history`, `credentials`, `location`, `other` |
| `affectedCount` | how many people, if known |
| `reportedToBoardAt` | when the Data Protection Board was told |
| `principalsNotifiedAt` | when the people affected were told |

A record is never deleted (the app role has no DELETE on the table). Every create and change writes an audit row with the values before and after. The API refuses a Board report or a notification dated before the detection.

## What to do when a breach is found

1. **Record it at once.** Use `POST /privacy/breaches` with the detection time and what is known so far. Fill in the rest later with `PATCH`; the audit log keeps each version.
2. **Contain it.** Revoke the sessions and passwords involved (Settings, Team), rotate any exposed keys, and take a backup of the evidence.
3. **Tell the Data Protection Board.** Do this without delay, with a fuller report within the period the Rules set (the review cited s.8(6); the 72-hour figure in the Rules is not verified here). Record the time in `reportedToBoardAt`.
4. **Tell each person affected.** Use plain language: what happened, what data was involved, what they can do, and who to contact. Record the time in `principalsNotifiedAt`. These are security and legal notices, not marketing, so send them even to people who opted out of messages.
5. **Review.** Record the cause and the fix in the description, and check that the same gap is closed for every business.

## Not built yet

These remain open under CS-008 and the gap register (DATA-01): requests from data principals to access, correct or erase their data, a retention schedule with purging, and a grievance officer contact.
