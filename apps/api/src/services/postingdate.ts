import { ACCOUNTING_RANGE, businessDate, addDaysIso, inAccountingRange, DEFAULT_FUTURE_POSTING_DAYS } from "@varchasv/domain";
import { sql } from "drizzle-orm";
import type { Tx } from "@varchasv/db";
import { audit } from "../lib/audit.js";
import { badRequest, forbidden } from "../lib/errors.js";
import { requestContext } from "../lib/requestcontext.js";
import { readPrefs } from "./prefsread.js";

/** The shortest reason accepted for posting beyond the window; the reason is kept with the audit entry. */
export const MIN_OVERRIDE_REASON = 10;

/**
 * The date a financial document or stock entry carries must be one the books support, and not further ahead than the business allows.
 *
 * - Outside the supported range (2000-01-01 to 2099-12-31) it is always refused, whatever the user's rights.
 * - Up to `txn.futurePostingDays` ahead of today (30 unless the business set another number), it is allowed.
 * - Beyond that, only a person holding special.postBeyondWindow (a right no built-in role holds, the owner's included) may, for that one document, and only with a
 *   reason of at least ten characters sent in the `x-posting-date-override` header. The use is written to the audit trail with the date, the limit and the reason.
 *
 * Planned dates (delivery promises, purchase schedules, forecasts, recurring schedules) are not financial postings and do not come through here.
 * "Today" is the business date in India (UTC+5:30); the product has no other company time zone.
 */
export async function assertPostingDate(tx: Tx, companyId: string, date: string) {
  if (!inAccountingRange(date)) throw badRequest("date_out_of_range");
  const prefs = await readPrefs(tx, companyId);
  const raw = Number(prefs["txn.futurePostingDays"]);
  const days = Number.isInteger(raw) && raw >= 0 ? raw : DEFAULT_FUTURE_POSTING_DAYS;
  const today = businessDate();
  const limit = addDaysIso(today, days);
  if (date <= limit) return;
  const ctx = requestContext.getStore()?.posting;
  if (!ctx || !ctx.permissions.has("special.postBeyondWindow")) throw forbidden("beyond_posting_window");
  const reason = ctx.overrideReason?.trim() ?? "";
  if (reason.length < MIN_OVERRIDE_REASON) throw badRequest("override_reason_required");
  if (ctx.audited.has(date)) return;
  ctx.audited.add(date);
  await audit(tx, {
    tenantId: ctx.tenantId, userId: ctx.userId, action: "override", entity: "posting_date", entityId: companyId,
    after: { date, today, windowDays: days, latestWithoutOverride: limit, reason, request: ctx.route }, ip: ctx.ip,
  });
}

/**
 * Documents already in the books that the date rules would not allow today: dated beyond today plus the window, or outside the supported range. Read only:
 * nothing is changed or removed, because a posted document is history. The list is for the owner and the accountant to review (move, reverse or accept).
 */
export async function futureDatedPostings(tx: Tx, companyId: string) {
  const prefs = await readPrefs(tx, companyId);
  const raw = Number(prefs["txn.futurePostingDays"]);
  const days = Number.isInteger(raw) && raw >= 0 ? raw : DEFAULT_FUTURE_POSTING_DAYS;
  const latest = addDaysIso(businessDate(), days);
  const vouchers = await tx.execute<{ id: string; number: string; type: string; date: string; status: string }>(sql`
    select id::text, number, type, date::text, status from vouchers
    where company_id = ${companyId}::uuid and status <> 'cancelled' and (date > ${latest}::date or date < ${ACCOUNTING_RANGE.from}::date or date > ${ACCOUNTING_RANGE.to}::date)
    order by date desc limit 500`);
  const stock = await tx.execute<{ source_type: string; source_id: string; date: string; rows: number }>(sql`
    select source_type, source_id::text, date::text, count(*)::int as rows from stock_ledger
    where company_id = ${companyId}::uuid and not is_reversal and (date > ${latest}::date or date < ${ACCOUNTING_RANGE.from}::date or date > ${ACCOUNTING_RANGE.to}::date)
    group by source_type, source_id, date order by date desc limit 500`);
  return { window: { days, latestWithoutOverride: latest, supportedRange: ACCOUNTING_RANGE }, vouchers: [...vouchers], stock: [...stock] };
}
