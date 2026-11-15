import { describe, expect, it } from "vitest";
import { reconcileFreight } from "../src/index.js";

describe("freight reconciliation", () => {
  it("is clean when we paid the freight and charged exactly that on", () => {
    expect(reconcileFreight({ recorded: "500", billed: "500", freightBy: "paid", packages: 4, boxCount: 4 })).toMatchObject({ ok: true, flags: [], difference: "0.00" });
  });
  it("flags freight not charged on, or charged on too much", () => {
    expect(reconcileFreight({ recorded: "500", billed: "300", freightBy: "paid", packages: 1 })).toMatchObject({ flags: ["unrecovered"], difference: "-200.00" });
    expect(reconcileFreight({ recorded: "500", billed: "650.50", freightBy: "paid", packages: 1 })).toMatchObject({ flags: ["over_recovered"], difference: "150.50" });
  });
  it("expects nothing billed when the customer pays the transporter on delivery", () => {
    expect(reconcileFreight({ recorded: "500", billed: "0", freightBy: "to_pay", packages: 1 }).ok).toBe(true);
    expect(reconcileFreight({ recorded: "500", billed: "500", freightBy: "to_pay", packages: 1 }).flags).toEqual(["over_recovered"]);
  });
  it("compares the transporter's bill and the carton count", () => {
    const r = reconcileFreight({ recorded: "500", billed: "500", freightBy: "paid", transporterBill: "560", packages: 3, boxCount: 4 });
    expect(r.flags).toEqual(["transporter_bill_differs", "packages_differ"]);
    expect(r.transporterDifference).toBe("60.00");
    expect(reconcileFreight({ recorded: "500", billed: "500", freightBy: "paid", transporterBill: "500.00", packages: 1 }).ok).toBe(true);
  });
});
