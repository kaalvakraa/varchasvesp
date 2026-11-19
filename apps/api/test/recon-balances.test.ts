import { afterAll, beforeAll, expect, test } from "vitest";
import { testApp } from "./helpers.js";
let t: Awaited<ReturnType<typeof testApp>>;
let cookie: string;
beforeAll(async () => { t = await testApp(); cookie = (await t.signup("balance-recon")).cookie; });
afterAll(async () => { await t.close(); });

test("retains a balance basis, distinguishes review from agreement, and catches changed books", async () => {
  const call = (method: string, url: string, body?: unknown) => t.call(cookie, method, url, body);
  const groups = (await call("GET", "/accounts/groups")).body;
  const party = (await call("POST", "/accounts", { name: "Balance QA Customer", groupId: groups.find((g: { key: string }) => g.key === "sundry_debtors").id, stateCode: "27", openingBalance: "100" })).body;
  const run = await call("POST", "/recon/runs", { kind: "customer_statement", partyId: party.id, from: "2026-11-01", to: "2026-11-30", theirOpening: "100", theirClosing: "130", theirs: [{ ref: "QA-FREIGHT", date: "2026-11-14", amount: "30" }] });
  expect(run.status).toBe(201);
  expect(run.body.balance).toMatchObject({ ledgerOpening: "100.00", ledgerClosing: "100.00", statementClosing: "130.00", unexplained: "30.00", status: "needs_review" });
  expect((await call("POST", `/recon/runs/${run.body.id}/close`, {})).status).toBe(409);
  const me = (await call("GET", "/auth/me")).body;
  const outsider = await t.signup("balance-outsider");
  const outsiderId = (await t.call(outsider.cookie, "GET", "/auth/me")).body.user.id;
  expect((await call("PATCH", `/recon/items/${run.body.items[0].id}`, { ownerId: outsiderId })).body.error).toBe("invalid_owner");
  await call("PATCH", `/recon/items/${run.body.items[0].id}`, { reasonCode: "timing", ownerId: me.user.id });
  expect((await call("GET", `/recon/runs/${run.body.id}`)).body.balance.status).toBe("timing_differences");
  const cash = (await call("GET", "/accounts")).body.find((a: { key: string }) => a.key === "cash");
  expect((await call("POST", "/vouchers", { type: "journal", date: "2026-11-15", lines: [{ accountId: party.id, debit: "10" }, { accountId: cash.id, credit: "10" }] })).status).toBe(201);
  expect((await call("GET", `/recon/runs/${run.body.id}`)).body.balance.status).toBe("books_changed");
  expect((await call("POST", `/recon/runs/${run.body.id}/close`, {})).body.error).toBe("recon_books_changed");
});

test("rejects impossible statement totals rather than accepting an incomplete import as reconciled", async () => {
  const accounts = (await t.call(cookie, "GET", "/accounts")).body;
  const party = accounts.find((a: { name: string }) => a.name === "Balance QA Customer");
  const run = await t.call(cookie, "POST", "/recon/runs", { kind: "customer_statement", partyId: party.id, from: "2026-11-01", to: "2026-11-30", theirOpening: "100", theirClosing: "140", theirs: [{ date: "2026-11-14", amount: "30" }] });
  expect(run.status).toBe(400);
  expect(run.body.error).toBe("statement_totals_mismatch");
});

test("a different reviewer can sign off explained timing items, while supplier payables use the same positive sign", async () => {
  const call = (method: string, url: string, body?: unknown) => t.call(cookie, method, url, body);
  const me = (await call("GET", "/auth/me")).body;
  const groups = (await call("GET", "/accounts/groups")).body;
  const supplier = (await call("POST", "/accounts", { name: "Balance QA Supplier", groupId: groups.find((g: { key: string }) => g.key === "sundry_creditors").id, stateCode: "27", openingBalance: "-100" })).body;
  const run = await call("POST", "/recon/runs", { kind: "supplier_statement", partyId: supplier.id, from: "2026-11-01", to: "2026-11-30", theirOpening: "100", theirClosing: "130", theirs: [{ date: "2026-11-14", amount: "30" }] });
  expect(run.body.balance.ledgerOpening).toBe("100.00");
  await call("PATCH", `/recon/items/${run.body.items[0].id}`, { reasonCode: "timing", ownerId: me.user.id });
  expect((await call("POST", `/recon/runs/${run.body.id}/close`, {})).body.error).toBe("cannot_review_own_reconciliation");
  const roles = (await call("GET", "/roles")).body;
  const invitation = await call("POST", "/invitations", { email: `balance-reviewer-${t.run}@test.varchasv.in`, roleId: roles.find((r: { key: string }) => r.key === "admin").id });
  const reviewer = await t.call("", "POST", "/invitations/accept", { token: invitation.body.inviteUrl.split("/invite/")[1], name: "Balance Reviewer", password: "ledger-balanced-1" });
  expect((await t.call(reviewer.cookie, "POST", `/recon/runs/${run.body.id}/close`, {})).status).toBe(200);
  const detail = (await call("GET", `/recon/runs/${run.body.id}`)).body;
  expect(detail).toMatchObject({ status: "closed", reviewedBy: "Balance Reviewer", balance: { status: "timing_differences", unexplained: "0.00" } });
  const writeoffRun = await call("POST", "/recon/runs", { kind: "supplier_statement", partyId: supplier.id, from: "2026-11-01", to: "2026-11-30", theirOpening: "100", theirClosing: "130", theirs: [{ date: "2026-11-14", amount: "30" }] });
  const writeoff = await call("POST", `/recon/runs/${writeoffRun.body.id}/writeoffs`, { itemIds: [writeoffRun.body.items[0].id], reasonCode: "other", note: "Accepted freight rounding difference" });
  expect((await t.call(reviewer.cookie, "POST", `/recon/writeoffs/${writeoff.body.id}/decide`, { decision: "approve" })).status).toBe(200);
  expect((await call("GET", `/recon/runs/${writeoffRun.body.id}`)).body.balance.status).toBe("adjustments_approved");
  expect((await t.call(reviewer.cookie, "POST", `/recon/runs/${writeoffRun.body.id}/close`, {})).status).toBe(200);
  const approved = (await call("GET", `/recon/runs/${writeoffRun.body.id}`)).body;
  // The adjustment's voucher belongs to the write-off, so it cannot be cancelled on its own, and the approval stands.
  const refused = await call("POST", `/vouchers/${approved.writeoffs[0].voucherId}/cancel`, { reason: "Reverse QA adjustment" });
  expect([refused.status, refused.body.error]).toEqual([409, "voucher_owned_by_document"]);
  expect((await call("GET", `/recon/runs/${writeoffRun.body.id}`)).body.balance.status).toBe("adjustments_approved");
  // Any other change to the supplier's ledger in the period still shows as the books having changed since.
  const cash = ((await call("GET", "/accounts")).body as { id: string; key: string | null }[]).find((x) => x.key === "cash")!;
  expect((await call("POST", "/vouchers", { type: "payment", date: "2026-11-20", lines: [{ accountId: supplier.id, debit: "5" }, { accountId: cash.id, credit: "5" }] })).status).toBe(201);
  expect((await call("GET", `/recon/runs/${writeoffRun.body.id}`)).body.balance.status).toBe("books_changed");
});
