/**
 * The business date: today in India (Asia/Kolkata, UTC+5:30, no daylight saving). Servers run in UTC,
 * so a bill rung up at 1 am in a shop must not get yesterday's date.
 */
export const businessDate = (now: Date = new Date()): string => new Date(now.getTime() + 330 * 60_000).toISOString().slice(0, 10);

/**
 * The span of dates the books support. A document outside it is refused whatever the user's rights, on every path (screens, devices, imports), so a typing
 * slip (9999-12-31) or a corrupt device clock can never open a financial year or number series for a year nobody trades in. A product limit, not an accounting rule.
 */
export const ACCOUNTING_RANGE = { from: "2000-01-01", to: "2099-12-31" } as const;
export const inAccountingRange = (iso: string): boolean => iso >= ACCOUNTING_RANGE.from && iso <= ACCOUNTING_RANGE.to;
/** How many calendar days ahead of today a financial document may be dated unless the business sets another limit (planned dates such as delivery promises are not documents). */
export const DEFAULT_FUTURE_POSTING_DAYS = 30;

/** The time of day in India as HH:MM, for offers that run between certain hours. */
export const businessTime = (now: Date = new Date()): string => new Date(now.getTime() + 330 * 60_000).toISOString().slice(11, 16);
