/**
 * Permission catalogue shared by the API, the web app and the Flutter app.
 * A permission is "<module>.<action>". Roles are sets of permissions; each tenant gets the
 * system roles below and may create its own.
 */
export const MODULES = [
  "company", "users", "accounts", "sales", "purchase", "inventory", "gst", "hr", "payroll", "reports", "settings",
  "banking", "assets", "expenses", "projects", "crm",
] as const;
export type Module = (typeof MODULES)[number];

export const ACTIONS = ["view", "create", "edit", "submit", "cancel", "delete", "export", "approve", "print", "reprint"] as const;
export type Action = (typeof ACTIONS)[number];

/**
 * Special rights: single powers that sit outside the module and action grid, because a person can be allowed
 * to enter bills yet not to back-date them, or to sell below cost. They are granted per role like any permission.
 */
export const SPECIAL_RIGHTS = ["changeDate", "futureDate", "sellBelowCost", "seeAgentCommission", "importData", "approveBankChange", "changeSaleRate", "postBankDirect", "setPostingWindow", "postBeyondWindow", "approveOwnEntry", "setNegativeStock"] as const;
export type SpecialRight = (typeof SPECIAL_RIGHTS)[number];
export type SpecialPermission = `special.${SpecialRight}`;
export const SPECIAL_PERMISSIONS: SpecialPermission[] = SPECIAL_RIGHTS.map((r) => `special.${r}` as SpecialPermission);

export type Permission = `${Module}.${Action}` | SpecialPermission;

export const ALL_PERMISSIONS: Permission[] = [...MODULES.flatMap((m) => ACTIONS.map((a) => `${m}.${a}` as Permission)), ...SPECIAL_PERMISSIONS];

/** Rights an owner or administrator does not hold by default: a role must be given them on purpose, and the change is audited with the role. */
export const NOT_IMPLIED_BY_OWNER: Permission[] = ["special.postBeyondWindow"];

const all = (m: Module): Permission[] => ACTIONS.map((a) => `${m}.${a}` as Permission);
const view = (...ms: Module[]): Permission[] => ms.map((m) => `${m}.view` as Permission);
const work = (m: Module): Permission[] => (["view", "create", "edit", "submit", "export", "print"] as const).map((a) => `${m}.${a}` as Permission);

export const SYSTEM_ROLES = {
  // Posting beyond the future-date window is a deliberate grant, never implied by holding every other right (see NOT_IMPLIED_BY_OWNER).
  owner: ALL_PERMISSIONS.filter((p) => !NOT_IMPLIED_BY_OWNER.includes(p)),
  admin: ALL_PERMISSIONS.filter((p) => p !== "company.delete" && !NOT_IMPLIED_BY_OWNER.includes(p)),
  accountant: [...all("accounts"), ...all("gst"), ...work("sales"), ...work("purchase"), ...view("inventory", "company"), "reports.view", "reports.export",
    ...all("banking"), ...all("assets"), ...work("expenses"), "expenses.approve", ...view("projects", "crm"),
    "special.changeDate", "special.futureDate", "special.seeAgentCommission", "special.importData", "special.changeSaleRate", "special.postBankDirect"],
  sales: [...work("sales"), "sales.reprint", ...view("inventory", "company", "reports"), ...work("projects"), ...work("crm"), "special.changeSaleRate"],
  purchase: [...work("purchase"), ...view("inventory", "company", "reports"), "special.changeDate"],
  storekeeper: [...work("inventory"), ...view("sales", "purchase", "company")],
  // Billing counter: sells and prints, sees stock, cannot change rates, approve or reprint.
  counter: [...work("sales"), ...view("inventory", "company")],
  // Godown: picks, packs and sends. Inventory work, and enough of sales to make the challan, the LR and the proof of delivery.
  godown: [...work("inventory"), "sales.view", "sales.create", "sales.edit", "sales.print", ...view("purchase", "company")],
  // Sales coordinator: runs orders end to end (reserve, promise, release) but cannot clear a credit hold, which needs the approve right.
  coordinator: [...work("sales"), ...view("inventory", "purchase", "company", "reports"), ...work("crm")],
  hr: [...all("hr"), ...work("payroll"), ...view("company"), ...work("expenses")],
  // The viewer is an explicit list, not a map over MODULES: read-only is not a reason to see what people
  // are paid. hr and payroll are left out on purpose, so a viewer cannot read salaries, PAN or employee
  // bank details, and so a module added later never widens this role without someone deciding that it should.
  viewer: view("company", "users", "accounts", "sales", "purchase", "inventory", "gst", "reports", "settings",
    "banking", "assets", "expenses", "projects", "crm"),
  // V-5: the people who must read payroll get it from this role on purpose, read-only, and nothing else.
  payroll_viewer: view("company", "payroll"),
} satisfies Record<string, Permission[]>;

export type SystemRole = keyof typeof SYSTEM_ROLES;

export function hasPermission(granted: Iterable<string>, needed: Permission): boolean {
  for (const p of granted) if (p === needed) return true;
  return false;
}

/** The identity and compliance documents kept for an employee, with an optional expiry (licence, passport, medical fitness). */
export const EMPLOYEE_DOCUMENT_KINDS = ["aadhaar", "pan", "passport", "drivingLicence", "voterId", "bankProof", "policeVerification", "medicalFitness", "contract", "other"] as const;
export type EmployeeDocumentKind = (typeof EMPLOYEE_DOCUMENT_KINDS)[number];
