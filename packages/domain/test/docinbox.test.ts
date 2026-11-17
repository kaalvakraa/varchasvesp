import { describe, expect, it } from "vitest";
import { canAct, duplicateOf, statusAfter, waitingDays } from "../src/docinbox.js";

describe("document inbox", () => {
  it("lets a new or assigned paper be assigned, filed or rejected, and only a closed one be reopened", () => {
    for (const s of ["new", "assigned"]) for (const a of ["assign", "file", "reject"] as const) expect(canAct(s, a)).toBe(true);
    for (const s of ["filed", "rejected"]) {
      expect(canAct(s, "reopen")).toBe(true);
      for (const a of ["assign", "file", "reject"] as const) expect(canAct(s, a)).toBe(false);
    }
    expect(canAct("new", "reopen")).toBe(false);
  });

  it("gives the status each action leads to", () => {
    expect(statusAfter("assign")).toBe("assigned");
    expect(statusAfter("file")).toBe("filed");
    expect(statusAfter("reject")).toBe("rejected");
    expect(statusAfter("reopen")).toBe("new");
  });

  it("counts waiting days only for papers still open", () => {
    expect(waitingDays("new", "2026-11-10", "2026-11-17")).toBe(7);
    expect(waitingDays("assigned", "2026-11-17", "2026-11-17")).toBe(0);
    expect(waitingDays("filed", "2026-11-10", "2026-11-17")).toBeNull();
    expect(waitingDays("new", "2026-11-20", "2026-11-17")).toBe(0);
  });

  it("flags a paper whose content has arrived before", () => {
    expect(duplicateOf("abc", [{ id: "1", sha256: "zzz" }, { id: "2", sha256: "abc" }])).toBe("2");
    expect(duplicateOf("abc", [])).toBeNull();
  });
});
