import { expect, test } from "vitest";
import { MODULE_HREFS, MODULE_TABS } from "../lib/modules-nav";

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

test("stock-to-ledger reconciliation is reachable from Inventory reports", () => {
  expect(MODULE_HREFS.has("/reports/stock-ledger-reconciliation")).toBe(true);
});

test("English-only feature labels bypass locale catalog lookup", () => {
  const paths = ["/inventory/fixed-barcode", "/masters/ledger-parameters", "/masters/tcs-tax", "/inventory/repack-box", "/inventory/reopen-box", "/reports/tcs"];
  const labels = MODULE_TABS.flatMap((tab) => tab.columns.flatMap((column) => column.items))
    .filter((item) => paths.includes(item.href ?? "")).map((item) => item.label);
  expect(labels).toHaveLength(paths.length);
  expect(labels.every((label) => label.startsWith("en:"))).toBe(true);
});
