import { describe, expect, it } from "vitest";
import { STANDARD_CLOSE_TASKS, canReview, cockpitProgress, missingStandardTasks } from "../src/closecockpit.js";

describe("close cockpit", () => {
  it("is ready when nothing has been set up, so a business that uses only the checklist closes as before", () => {
    expect(cockpitProgress([], [])).toMatchObject({ ready: true, percent: 100 });
  });

  it("blocks on a required step that is open, but not on one that is optional, done or skipped", () => {
    const p = cockpitProgress([
      { required: true, status: "open" }, { required: false, status: "open" }, { required: true, status: "done" }, { required: true, status: "skipped" },
    ], []);
    expect(p).toMatchObject({ tasksTotal: 4, tasksDone: 2, tasksOpenRequired: 1, ready: false, percent: 50 });
  });

  it("blocks on a required paper until it is reviewed", () => {
    expect(cockpitProgress([], [{ required: true, status: "prepared" }]).ready).toBe(false);
    expect(cockpitProgress([], [{ required: true, status: "reviewed" }, { required: false, status: "prepared" }])).toMatchObject({ ready: true, papersReviewed: 1, percent: 50 });
  });

  it("lets only a different person review", () => {
    expect(canReview("a", "a")).toBe(false);
    expect(canReview("a", "b")).toBe(true);
    expect(canReview(null, "a")).toBe(true);
  });

  it("lists the standard steps still missing for a month", () => {
    expect(missingStandardTasks([])).toHaveLength(STANDARD_CLOSE_TASKS.length);
    expect(missingStandardTasks(["bank_reconciled", "custom:x"]).map((t) => t.key)).not.toContain("bank_reconciled");
  });
});
