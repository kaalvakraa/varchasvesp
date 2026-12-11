import { describe, expect, it } from "vitest";
import { auditChanges } from "../lib/audit-changes";

// CS-004: the audit trail shows what each field was and what it became, not only the new value.
describe("auditChanges", () => {
  it("pairs the old and new value of each changed field", () => {
    expect(auditChanges({ name: "Bengaluru Trends" }, { name: "Bengaluru Trends CS-AUDIT" })).toEqual([
      { field: "name", from: "Bengaluru Trends", to: "Bengaluru Trends CS-AUDIT" },
    ]);
  });

  it("shows a created record's fields as new values, and a deleted one's as old values", () => {
    expect(auditChanges(null, { date: "2026-10-02", name: "Gandhi Jayanti" })).toEqual([
      { field: "date", to: "2026-10-02" }, { field: "name", to: "Gandhi Jayanti" },
    ]);
    expect(auditChanges({ date: "2026-10-02" }, null)).toEqual([{ field: "date", from: "2026-10-02" }]);
  });

  it("writes numbers, flags and nested values out as text, and keeps a field only the old side had", () => {
    expect(auditChanges({ archived: false, limit: 5000, tags: ["a"] }, { archived: true, limit: 7500 })).toEqual([
      { field: "archived", from: "false", to: "true" }, { field: "limit", from: "5000", to: "7500" }, { field: "tags", from: '["a"]' },
    ]);
  });

  it("returns nothing when there is nothing on either side", () => {
    expect(auditChanges(null, null)).toEqual([]);
    expect(auditChanges("not an object", undefined)).toEqual([]);
  });
});
