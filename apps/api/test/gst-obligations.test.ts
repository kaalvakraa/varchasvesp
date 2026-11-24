import {expect, it} from "vitest";
import {latestThreeB, threeBDueOn} from "../src/services/gst-obligations.js";
it("uses the monthly due date and respects opening applicability", () => {
  expect(latestThreeB("2026-11-20", false, "27", "2026-04-01")).toBeNull();
  expect(latestThreeB("2026-11-21", false, "27", "2026-04-01")).toBe("102026");
  expect(latestThreeB("2026-04-21", false, "27", "2026-04-01")).toBeNull();
});
it("uses quarterly return periods and state-specific 22nd/24th boundaries", () => {
  expect(threeBDueOn("2026-09", true, "27")).toBe("2026-10-22");
  expect(threeBDueOn("2026-09", true, "07")).toBe("2026-10-24");
  expect(latestThreeB("2026-10-23", true, "27", "2026-04-01")).toBe("092026");
  expect(latestThreeB("2026-10-23", true, "07", "2026-04-01")).toBeNull();
  expect(latestThreeB("2027-01-25", true, "07", "2026-04-01")).toBe("122026");
});
