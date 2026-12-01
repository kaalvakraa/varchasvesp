import { describe, expect, it } from "vitest";
import { advanceTax } from "../src/index.js";

// Advance tax instalments and ss. 234B/234C interest.
describe("advance tax", () => {
  it("is not required when the assessed tax is below Rs 10,000", () => {
    const r = advanceTax({ taxOnTotalIncome: "9000" });
    expect(r.liable).toBe(false);
    expect(r.interest234C).toBe("0.00");
  });

  it("charges 234C on every deferred instalment when nothing is paid", () => {
    const r = advanceTax({ taxOnTotalIncome: "100000" });
    expect(r.assessedTax).toBe("100000.00");
    expect(r.liable).toBe(true);
    // Jun 1%x3 on 15000 = 450; Sep 1%x3 on 45000 = 1350; Dec 1%x3 on 75000 = 2250; Mar 1%x1 on 100000 = 1000.
    expect(r.schedule.map((s) => s.interest)).toEqual(["450.00", "1350.00", "2250.00", "1000.00"]);
    expect(r.interest234C).toBe("5050.00");
  });

  it("applies the 12%/36% relaxation for the first two instalments", () => {
    // Paid 12% by Jun and 36% by Sep: no 234C on those two; 75%/100% still short.
    const r = advanceTax({ taxOnTotalIncome: "100000", paidByJun: "12000", paidBySep: "36000", paidByDec: "36000", paidByMar: "36000" });
    expect(r.schedule[0]!.interest).toBe("0.00");
    expect(r.schedule[1]!.interest).toBe("0.00");
    // Dec: paid 36000 < 75000 -> 1%x3 on (75000-36000)=39000 -> 1170; Mar: 1%x1 on (100000-36000)=64000 -> 640.
    expect(r.schedule[2]!.interest).toBe("1170.00");
    expect(r.schedule[3]!.interest).toBe("640.00");
  });

  it("nets TDS credit and computes 234B on the unpaid assessed tax", () => {
    // Tax 150000 less TDS 50000 -> assessed 100000; nothing paid; 234B for 4 months.
    const r = advanceTax({ taxOnTotalIncome: "150000", tdsTcsCredit: "50000", months234B: 4 });
    expect(r.assessedTax).toBe("100000.00");
    expect(r.interest234B).toBe("4000.00"); // 1% x 4 on 100000
  });

  it("asks a presumptive assessee for the whole amount by 15 March only", () => {
    const r = advanceTax({ taxOnTotalIncome: "100000", presumptive: true });
    expect(r.schedule).toHaveLength(1);
    expect(r.schedule[0]!.by).toBe("15 Mar");
    expect(r.schedule[0]!.interest).toBe("1000.00"); // 1%x1 on 100000
  });
});
