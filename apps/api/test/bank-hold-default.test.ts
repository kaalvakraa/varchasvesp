import { afterAll, beforeAll, expect, it } from "vitest";
import { testApp } from "./helpers.js";

// CS-001. The hold that makes a bank-detail change wait for a second person used to start OFF, and anyone
// holding settings.edit could switch it off again with nothing more than the ordinary permission. That is the
// control the product's own CTRL-02 claims it has, and the thing it guards against — a supplier's account
// number quietly repointed before a payment run — is the commonest invoice-fraud route there is.
//
// So: a new business starts with the hold ON; turning it OFF is the owner's decision, needs the password
// confirmed in the last few minutes, and is refused outright while changes are already queued behind it
// (switching off there would strand them). Turning it ON stays open to anyone with settings.edit — tightening
// a control should never be the harder path.
//
// Deliberately NOT done here: existing companies are left as they are. Flipping a live business to held
// without warning would stall its next payment run, and the finding says to ask the owner first.

// Two invited people, because the two halves of this need opposite permissions: `admin` carries settings.edit
// (so it can reach the switch at all) but also special.approveBankChange, which exempts its own bank change
// from the hold. The maker whose change must actually wait is therefore an `accountant`, which can edit an
// account but holds neither of those.
let t: Awaited<ReturnType<typeof testApp>>, owner: string, admin2: string, books: string, ownerEmail: string;
const id: Record<string, string> = {};
const OWNER_PASSWORD = "correct horse battery", CLERK_PASSWORD = "ledger-balanced-1";
const approvals = (cookie: string) => t.call(cookie, "GET", "/settings/approvals");
const setHold = (cookie: string, bankChange: boolean) => t.call(cookie, "PUT", "/settings/approvals", { bankChange });
const stepUp = (cookie: string, password: string) => t.call(cookie, "POST", "/auth/step-up", { password });

beforeAll(async () => {
  t = await testApp();
  const signup = await t.signup("bank-hold-default");
  owner = signup.cookie; ownerEmail = signup.email;
  const roles = (await t.call(owner, "GET", "/roles")).body as { id: string; key: string }[];
  const invite = async (email: string, roleKey: string, name: string) => {
    const inv = await t.call(owner, "POST", "/invitations", { email, roleId: roles.find((r) => r.key === roleKey)!.id });
    return (await t.call("", "POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name, password: CLERK_PASSWORD })).cookie;
  };
  admin2 = await invite(`admin2-${t.run}@test.varchasv.in`, "admin", "Second Admin");
  books = await invite(`books-${t.run}@test.varchasv.in`, "accountant", "Book Keeper");
  const groups: { id: string; key: string }[] = (await t.call(owner, "GET", "/accounts/groups")).body;
  id.supplier = (await t.call(owner, "POST", "/accounts", { name: "Hold Default Supplier", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, stateCode: "27", bank: { accountNumber: "1111222233", ifsc: "HDFC0001234" } })).body.id;
});
afterAll(() => t?.close());

it("starts a new business with the hold on", async () => {
  expect((await approvals(owner)).body).toEqual({ bankChange: true });
});

it("refuses to switch the hold off for anyone but the owner", async () => {
  // The second admin holds settings.edit and has confirmed their password, so only being the owner is missing.
  expect((await stepUp(admin2, CLERK_PASSWORD)).status).toBe(200);
  const r = await setHold(admin2, false);

  expect([r.status, r.body.error]).toEqual([403, "bank_hold_owner_only"]);
  expect((await approvals(owner)).body).toEqual({ bankChange: true });
});

it("lets anyone with settings.edit switch the hold on, with no step-up", async () => {
  // Tightening the control must never be the harder path. Switching it on from on is still allowed.
  expect((await setHold(admin2, true)).body).toEqual({ bankChange: true });
});

it("refuses to switch the hold off while changes are already waiting behind it", async () => {
  const held = await t.call(books, "PATCH", `/accounts/${id.supplier}`, { bank: { accountNumber: "2222333344", ifsc: "HDFC0001234" } });
  expect(held.body.pendingApproval, JSON.stringify(held.body)).toBeTruthy();
  id.request = held.body.pendingApproval;

  expect((await stepUp(owner, OWNER_PASSWORD)).status).toBe(200);
  const r = await setHold(owner, false);

  expect([r.status, r.body.error]).toEqual([409, "requests_pending"]);
  expect((await approvals(owner)).body).toEqual({ bankChange: true });
});

it("refuses the owner too without a freshly confirmed password", async () => {
  expect((await t.call(owner, "POST", `/change-requests/${id.request}/decide`, { decision: "reject", note: "test" })).status).toBe(200);

  // A fresh session has no step-up on it.
  const again = (await t.call("", "POST", "/auth/login", { email: ownerEmail, password: OWNER_PASSWORD })).cookie;
  const r = await setHold(again, false);

  expect([r.status, r.body.error]).toEqual([403, "step_up_required"]);
});

it("lets the owner switch it off once the password is confirmed and nothing is queued", async () => {
  expect((await stepUp(owner, OWNER_PASSWORD)).status).toBe(200);
  expect((await setHold(owner, false)).body).toEqual({ bankChange: false });

  // And with the hold off the change applies at once, as it did before.
  const r = await t.call(books, "PATCH", `/accounts/${id.supplier}`, { bank: { accountNumber: "4444555566", ifsc: "HDFC0001234" } });
  expect(r.body.pendingApproval).toBeUndefined();
});
