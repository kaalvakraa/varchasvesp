import { expect, test } from "vitest";
import { MODULE_HREFS } from "../lib/modules-nav";

test("fixed barcode is reachable from a module menu", () => {
  expect(MODULE_HREFS.has("/inventory/fixed-barcode")).toBe(true);
});