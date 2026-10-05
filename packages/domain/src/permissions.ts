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

export const ACTIONS = ["view", "create", "edit", "submit", "cancel", "delete", "export", "approve"] as const;
export type Action = (typeof ACTIONS)[number];

export type Permission = `${Module}.${Action}`;

export const ALL_PERMISSIONS: Permission[] = MODULES.flatMap((m) => ACTIONS.map((a) => `${m}.${a}` as Permission));

const all = (m: Module): Permission[] => ACTIONS.map((a) => `${m}.${a}` as Permission);
const view = (...ms: Module[]): Permission[] => ms.map((m) => `${m}.view` as Permission);
const work = (m: Module): Permission[] => (["view", "create", "edit", "submit", "export"] as const).map((a) => `${m}.${a}` as Permission);

export const SYSTEM_ROLES = {
  owner: ALL_PERMISSIONS,
  admin: ALL_PERMISSIONS.filter((p) => p !== "company.delete"),
  accountant: [...all("accounts"), ...all("gst"), ...work("sales"), ...work("purchase"), ...view("inventory", "company"), "reports.view", "reports.export",
    ...all("banking"), ...all("assets"), ...work("expenses"), "expenses.approve", ...view("projects", "crm")],
  sales: [...work("sales"), ...view("inventory", "company", "reports"), ...work("projects"), ...work("crm")],
  purchase: [...work("purchase"), ...view("inventory", "company", "reports")],
  storekeeper: [...work("inventory"), ...view("sales", "purchase", "company")],
  hr: [...all("hr"), ...work("payroll"), ...view("company"), ...work("expenses")],
  viewer: MODULES.map((m) => `${m}.view` as Permission),
} satisfies Record<string, Permission[]>;

export type SystemRole = keyof typeof SYSTEM_ROLES;

export function hasPermission(granted: Iterable<string>, needed: Permission): boolean {
  for (const p of granted) if (p === needed) return true;
  return false;
}
