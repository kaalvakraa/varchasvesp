import { describe, expect, it } from "vitest";
import { reportCsv } from "../src/services/reportbuilder.js";

// C07: the totals row must align each measure total under its own column and the label under a dimension (or a dedicated leading cell when there is no dimension),
// for the default layout, a reordered/selected layout and a measure-only layout. Executed formatter evidence: columns total,customer,taxable put the total under customer.
const footer = (csv: string) => csv.trimEnd().split("\r\n").at(-1)!;
const base = { from: "2026-11-01", to: "2026-11-30" };

describe("report CSV totals placement (C07)", () => {
  it("default layout: label under the first dimension, each measure total under its measure", () => {
    const csv = reportCsv("R", { ...base, columns: ["customer", "total", "taxable"], rows: [["Acme", "118.00", "100.00"]], totals: ["118.00", "100.00"], dimensions: 1 });
    expect(footer(csv)).toBe("Total,118.00,100.00");
  });

  it("reordered/selected layout: a measure before the dimension keeps its total under it, not under the dimension", () => {
    // runReport's layout branch returns column-aligned totals (null under the dimension column).
    const csv = reportCsv("R", { ...base, columns: ["total", "customer", "taxable"], rows: [["118.00", "Acme", "100.00"]], totals: ["118.00", null, "100.00"], dimensions: 1 });
    expect(footer(csv)).toBe("118.00,Total,100.00");
  });

  it("measure-only layout: every measure total is kept, none overwritten by the label", () => {
    const csv = reportCsv("R", { ...base, columns: ["total", "taxable"], rows: [["118.00", "100.00"]], totals: ["118.00", "100.00"], dimensions: 0 });
    expect(footer(csv)).toBe("Total,118.00,100.00");
  });

  it("null totals (count measures) print blank under their column, not shifted", () => {
    const csv = reportCsv("R", { ...base, columns: ["customer", "documents", "total"], rows: [["Acme", "3", "118.00"]], totals: [null, "118.00"], dimensions: 1 });
    expect(footer(csv)).toBe("Total,,118.00");
  });

  it("two measures with a trailing dimension keep both totals columnar", () => {
    const csv = reportCsv("R", { ...base, columns: ["taxable", "tax", "customer"], rows: [["100.00", "18.00", "Acme"]], totals: ["100.00", "18.00", null], dimensions: 1 });
    expect(footer(csv)).toBe("100.00,18.00,Total");
  });
});
