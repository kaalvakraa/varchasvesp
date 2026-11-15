import { expect, test } from "vitest";
import { createActionQueue } from "../lib/action-queue";

test("keeps reconciliation busy until reason, owner and close have finished in order", async () => {
  const busy: boolean[] = [];
  const queue = createActionQueue((value) => busy.push(value));
  let release!: () => void;
  const wait = new Promise<void>((resolve) => { release = resolve; });
  const saved = { reason: "", owner: "" };
  const reason = queue(async () => { await wait; saved.reason = "timing"; });
  const owner = queue(async () => { saved.owner = "reviewer"; });
  const close = queue(async () => { expect(saved).toEqual({ reason: "timing", owner: "reviewer" }); });
  expect(busy).toEqual([true]);
  release();
  await Promise.all([reason, owner, close]);
  expect(busy).toEqual([true, false]);
});

test("a failed save releases busy state and does not poison later attempts", async () => {
  const busy: boolean[] = [];
  const queue = createActionQueue((value) => busy.push(value));
  await expect(queue(async () => { throw new Error("save failed"); })).rejects.toThrow("save failed");
  await expect(queue(async () => "saved")).resolves.toBe("saved");
  expect(busy).toEqual([true, false, true, false]);
});
