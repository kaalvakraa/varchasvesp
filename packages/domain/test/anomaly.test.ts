import { describe, expect, it } from "vitest";
import { meanStd, numberTail, outlierScore, recordingLagDays, seriesGaps } from "../src/anomaly.js";

describe("anomaly helpers", () => {
  it("works out mean and sample deviation", () => {
    expect(meanStd([])).toEqual({ mean: 0, std: 0, n: 0 });
    expect(meanStd([5])).toEqual({ mean: 5, std: 0, n: 1 });
    const r = meanStd([2, 4, 4, 4, 5, 5, 7, 9]);
    expect(r.mean).toBe(5);
    expect(r.std).toBeCloseTo(2.138, 3);
  });

  it("flags an amount far above the history, and only with enough history and some spread", () => {
    const history = [1000, 1100, 900, 1050, 950, 1000, 1020, 980, 1010, 990];
    expect(outlierScore(1005, history)).toBeNull();
    expect(outlierScore(5000, history)).toBeGreaterThan(3);
    expect(outlierScore(5000, history.slice(0, 5))).toBeNull(); // too little history to say
    expect(outlierScore(5000, Array(10).fill(1000))).toBeNull(); // no spread, so no way to judge
    expect(outlierScore(10, history)).toBeNull(); // low is not flagged
  });

  it("reads the number at the end of a document number", () => {
    expect(numberTail("PAY/26-27/00012")).toBe(12);
    expect(numberTail("JV7")).toBe(7);
    expect(numberTail("NOPE")).toBeNull();
  });

  it("finds the numbers missing from a series", () => {
    expect(seriesGaps(["PAY/26-27/00001", "PAY/26-27/00002", "PAY/26-27/00005", "PAY/26-27/00008"])).toEqual([{ from: 3, to: 4 }, { from: 6, to: 7 }]);
    expect(seriesGaps(["A/1", "A/2", "A/3"])).toEqual([]);
    expect(seriesGaps(["A/1"])).toEqual([]);
    expect(seriesGaps(["A/1", "A/500"], 20)).toEqual([{ from: 2, to: 21 }]);
  });

  it("counts the days between the date of an entry and when it was recorded", () => {
    expect(recordingLagDays("2026-10-01", "2026-11-15")).toBe(45);
    expect(recordingLagDays("2026-10-05", "2026-10-05")).toBe(0);
    expect(recordingLagDays("2026-10-05", "2026-10-01")).toBe(-4);
  });
});
