import { describe, expect, it } from "vitest";
import { ALL_PERMISSIONS, MODULES, SYSTEM_ROLES, hasPermission } from "../src/permissions.js";

// The viewer is the role handed to a junior, an auditor or an outside accountant. It used to be built
// as MODULES.map((m) => `${m}.view`), which meant it read every module there was — salaries, PAN and
// employee bank details included — and that every module added later widened it again, silently.

describe("the viewer role", () => {
  it("cannot read employee or payroll data", () => {
    expect(hasPermission(SYSTEM_ROLES.viewer, "hr.view")).toBe(false);
    expect(hasPermission(SYSTEM_ROLES.viewer, "payroll.view")).toBe(false);
  });

  it("still reads the business it is there to look at", () => {
    for (const p of ["accounts.view", "sales.view", "purchase.view", "inventory.view", "gst.view", "reports.view"] as const) {
      expect(hasPermission(SYSTEM_ROLES.viewer, p), p).toBe(true);
    }
  });

  it("holds nothing but view rights", () => {
    expect(SYSTEM_ROLES.viewer.filter((p) => !p.endsWith(".view"))).toEqual([]);
  });

  it("is an explicit list, so a new module does not widen it on its own", () => {
    expect(SYSTEM_ROLES.viewer.length).toBeLessThan(MODULES.length);
  });
});

describe("the payroll viewer role (V-5)", () => {
  it("reads payroll and nothing it could change", () => {
    expect(hasPermission(SYSTEM_ROLES.payroll_viewer, "payroll.view")).toBe(true);
    expect(SYSTEM_ROLES.payroll_viewer.filter((p) => !p.endsWith(".view"))).toEqual([]);
    expect(hasPermission(SYSTEM_ROLES.payroll_viewer, "hr.view"), "no employee records, documents or bank details").toBe(false);
  });
});

describe("the permission catalogue", () => {
  it("grants every system role only permissions that exist", () => {
    for (const [role, granted] of Object.entries(SYSTEM_ROLES)) {
      expect(granted.filter((p) => !ALL_PERMISSIONS.includes(p)), role).toEqual([]);
    }
  });
});
