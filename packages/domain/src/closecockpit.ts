/**
 * The month-end close cockpit: the steps a person ticks off, and the working papers kept for the month. The books themselves are
 * checked by the close checklist; this adds the human steps around it. A step or paper only blocks the close when the business
 * marked it required, so a business that has set up nothing closes exactly as before.
 */
export const CLOSE_TASK_STATUSES = ["open", "done", "skipped"] as const;
export type CloseTaskStatus = (typeof CLOSE_TASK_STATUSES)[number];

/** The steps most businesses repeat each month. A business can add its own and switch any of these off for a month. */
export const STANDARD_CLOSE_TASKS = [
  { key: "bank_reconciled", title: "Bank statements reconciled" },
  { key: "recurring_posted", title: "Recurring entries posted" },
  { key: "accruals_reviewed", title: "Accruals and prepayments reviewed" },
  { key: "supplier_statements", title: "Supplier statements reconciled" },
  { key: "customer_statements", title: "Customer balances confirmed" },
  { key: "fixed_assets", title: "Fixed assets and depreciation reviewed" },
  { key: "gst_prepared", title: "GST returns prepared" },
  { key: "tds_paid", title: "TDS and statutory dues paid" },
] as const;

export const CUSTOM_TASK_PREFIX = "custom:";

export interface TaskLike { required: boolean; status: string }
export interface PaperLike { required: boolean; status: string }

export interface CockpitProgress {
  tasksTotal: number; tasksDone: number; tasksOpenRequired: number;
  papersTotal: number; papersReviewed: number; papersOpenRequired: number;
  percent: number; ready: boolean;
}

/** A skipped step counts as dealt with. A paper counts once someone other than its preparer has reviewed it. */
export function cockpitProgress(tasks: readonly TaskLike[], papers: readonly PaperLike[]): CockpitProgress {
  const settled = (t: TaskLike) => t.status === "done" || t.status === "skipped";
  const tasksOpenRequired = tasks.filter((t) => t.required && !settled(t)).length;
  const papersOpenRequired = papers.filter((p) => p.required && p.status !== "reviewed").length;
  const total = tasks.length + papers.length;
  const done = tasks.filter(settled).length + papers.filter((p) => p.status === "reviewed").length;
  return {
    tasksTotal: tasks.length, tasksDone: tasks.filter(settled).length, tasksOpenRequired,
    papersTotal: papers.length, papersReviewed: papers.filter((p) => p.status === "reviewed").length, papersOpenRequired,
    percent: total === 0 ? 100 : Math.round((done / total) * 100),
    ready: tasksOpenRequired === 0 && papersOpenRequired === 0,
  };
}

/** The reviewer must be a different person from the preparer. */
export const canReview = (preparedBy: string | null, reviewer: string) => preparedBy === null || preparedBy !== reviewer;

/** Which of the standard steps are not yet set up for a month. */
export function missingStandardTasks(existingKeys: readonly string[]) {
  const have = new Set(existingKeys);
  return STANDARD_CLOSE_TASKS.filter((t) => !have.has(t.key));
}
