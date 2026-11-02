import type { Module } from "./permissions.js";

/**
 * Small named lists a business keeps for itself (G-Retail's masters): brands, fabrics, regions, return
 * reasons and so on. Each kind is one list; the module decides who may see and edit it. The kind names
 * are the menu keys (menu.i.<kind>) so the menu, the screen and the API share one word.
 */
export const LOOKUP_KINDS = {
  accountCategory: "sales", regionMaster: "sales", countryMaster: "sales", customerSubCategory: "sales", remarksMaster: "sales",
  sourceMaster: "sales", salesReturnReason: "sales", orderType: "sales",
  departmentMaster: "inventory", manufactureCompany: "inventory", brandMaster: "inventory", productMaster: "inventory", itemGroup: "inventory",
  fabric: "inventory", sleeves: "inventory", neck: "inventory", fit: "inventory", season: "inventory", styleAttr: "inventory",
  gender: "inventory", typeMaster: "inventory", subCategory9: "inventory", subCategory10: "inventory", materialMaster: "inventory",
  processMaster: "inventory", seasonMaster: "inventory",
  designation: "hr", employeeDepartment: "hr",
} as const satisfies Record<string, Module>;

export type LookupKind = keyof typeof LOOKUP_KINDS;
export const LOOKUP_KIND_NAMES = Object.keys(LOOKUP_KINDS) as LookupKind[];

/** Kinds whose entries run between two dates (a selling season with its start and end). */
export const DATED_LOOKUPS: readonly LookupKind[] = ["seasonMaster"];

export const isLookupKind = (k: string): k is LookupKind => k in LOOKUP_KINDS;
