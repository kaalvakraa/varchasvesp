import { expect, test } from "vitest";
import { MODULE_HREFS } from "../lib/modules-nav";

test("fixed barcode is reachable from a module menu", () => {
  expect(MODULE_HREFS.has("/inventory/fixed-barcode")).toBe(true);
});

test("ledger posting defaults are reachable from a module menu", () => {
  expect(MODULE_HREFS.has("/masters/ledger-parameters")).toBe(true);
});

test("TCS Tax Master and TCS Report are reachable from module menus", () => {
  expect(MODULE_HREFS.has("/masters/tcs-tax")).toBe(true);
  expect(MODULE_HREFS.has("/reports/tcs")).toBe(true);
});

test("Re-pack Box and Re-open Box are reachable from Inventory transaction menus", () => {
  expect(MODULE_HREFS.has("/inventory/repack-box")).toBe(true);
  expect(MODULE_HREFS.has("/inventory/reopen-box")).toBe(true);
});
