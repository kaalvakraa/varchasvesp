import { describe, expect, it } from "vitest";
import { sectionOn, tdsSection } from "../src/tds.js";

const on = (code: string, date: string) => sectionOn(tdsSection(code)!, date);

describe("dated TDS rates and limits not on the owner's sheet", () => {
  // Finance (No. 2) Act, 2024: 194H cut from 5% to 2% for sums credited or paid on or after 1 October 2024.
  it("charges 194H at 5% up to 30 September 2024 and 2% from 1 October 2024", () => {
    expect(on("194H", "2024-09-30").rateIndividual).toBe("5");
    expect(on("194H", "2024-09-30").rateOther).toBe("5");
    expect(on("194H", "2024-10-01").rateIndividual).toBe("2");
    expect(on("194H", "2025-04-01")).toMatchObject({ rateIndividual: "2", annualLimit: "20000" });
  });

  // Finance Act, 2025: the 194A limit for payers other than banks, co-operative banks and the post office went from Rs 5,000 to Rs 10,000.
  it("uses the Rs 5,000 limit for 194A before 1 April 2025 and Rs 10,000 from then", () => {
    expect(on("194A", "2025-03-31").annualLimit).toBe("5000");
    expect(on("194A", "2025-04-01").annualLimit).toBe("10000");
  });
});
