// Synthetic acceptance of the delivered API (C01–C07) against an isolated clone. Fake data only; no external senders. Writes a receipt; prints no configuration.
import { writeFileSync } from "node:fs";
const base = "http://127.0.0.1:4188";
let cookie = "";
const call = async (method, url, body, extra = {}) => {
  const res = await fetch(base + url, { method, headers: { "content-type": "application/json", ...(cookie ? { cookie } : {}), ...extra }, body: body === undefined ? undefined : JSON.stringify(body) });
  const set = (res.headers.getSetCookie?.() ?? [res.headers.get("set-cookie")]).filter(Boolean).join("; "); const m = /vsid=[^;]+/.exec(set); if (m) cookie = m[0];
  const text = await res.text(); let json; try { json = JSON.parse(text); } catch { json = text; }
  return { status: res.status, body: json };
};
const as = (ck) => (method, url, body, extra = {}) => { const save = cookie; cookie = ck; return call(method, url, body, extra).finally(() => { cookie = save; }); };
const checks = [];
const check = (name, ok, detail) => { checks.push({ name, ok: !!ok, detail: ok ? undefined : detail }); console.log(ok ? "PASS" : "FAIL", name, ok ? "" : JSON.stringify(detail).slice(0, 200)); };
const tag = `c01c07-${Date.now().toString(36)}`;
const today = new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);

const s = await call("POST", "/auth/signup", { name: "Accept Owner", email: `${tag}@test.varchasv.in`, password: "correct horse battery", businessName: `${tag} Traders`, stateCode: "27", gstin: "27AAPFU0939F1ZV" });
check("synthetic business created", s.status === 201 || s.status === 200, s);
const owner = cookie;
const id = {};
const accounts = (await call("GET", "/accounts")).body; for (const a of accounts) if (a.key) id[a.key] = a.id;
const groups = (await call("GET", "/accounts/groups")).body;
id.cust = (await call("POST", "/accounts", { name: "Accept Cust", groupId: groups.find((g) => g.key === "sundry_debtors").id, stateCode: "27" })).body.id;
id.bank = (await call("POST", "/accounts", { name: "Accept Bank", groupId: groups.find((g) => g.key === "bank_accounts").id, openingBalance: "2000000" })).body.id;
const setup = (await call("GET", "/inventory/setup")).body;
id.main = setup.warehouses[0].id;
id.item = (await call("POST", "/items", { name: "Accept item", hsn: "6205", gstRate: "5", uomId: setup.uoms.find((u) => u.code === "PCS").id, saleRate: "1000", purchaseRate: "500" })).body.id;
// Opening stock (100 x 500 = 50,000) plus the bank's 2,000,000 are balanced by owner's capital.
await call("PATCH", `/accounts/${id.owners_capital}`, { openingBalance: "-2050000.00" });
await call("POST", "/stock-journals", { kind: "opening", lines: [{ itemId: id.item, warehouseId: id.main, qty: "100", rate: "500" }] });
await call("POST", "/sales-invoices", { customerId: id.cust, date: today, lines: [{ itemId: id.item, qty: "2", rate: "1000" }] });

// C07: CSV totals columnar for a reordered layout.
const csv = await call("POST", "/reports/builder/csv", { name: "acc", dataset: "sales", groupBy: ["customer"], measures: ["total", "taxable"], period: { preset: "custom", from: `${today.slice(0, 7)}-01`, to: today }, layout: { columns: ["total", "customer", "taxable"] } });
const footer = String(csv.body).trim().split("\r\n").at(-1);
check("C07 CSV totals columnar (total under total column, label under dimension)", csv.status === 200 && /^\d/.test(footer) && footer.includes("Total") && !/^Total,/.test(footer), footer);

// C01: report replay re-checks permission.
const role = await call("POST", "/roles", { name: "Rep", permissions: ["sales.view", "reports.view", "reports.export"] });
const inv = await call("POST", "/invitations", { email: `rep-${tag}@test.varchasv.in`, roleId: role.body.id });
cookie = ""; // accept the invitation anonymously, so it creates the invited user's own session (not the owner's)
await call("POST", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: "Rep", password: "ledger-balanced-1" });
const repCk = cookie; // the accept response set the invited user's session cookie
cookie = owner;
const rep = as(repCk);
const cfg = { dataset: "sales", groupBy: ["customer"], measures: ["taxable", "total"], period: { preset: "custom", from: `${today.slice(0, 7)}-01`, to: today } };
const first = await rep("POST", "/reports/builder/run", cfg, { "idempotency-key": `acc-c01-${tag}` });
const patch = await as(owner)("PATCH", `/roles/${role.body.id}`, { permissions: ["reports.view", "reports.export"] }); // revoke sales.view
const replay = await rep("POST", "/reports/builder/run", cfg, { "idempotency-key": `acc-c01-${tag}` });
const freshKey = await rep("POST", "/reports/builder/run", cfg, { "idempotency-key": `acc-c01b-${tag}` });
const repMe = await rep("GET", "/auth/me");
console.log("REP /auth/me perms:", JSON.stringify(repMe.body.permissions), "role:", repMe.body.role, "email:", repMe.body.user?.email);
check("C01 revoked user's report replay refused", first.status === 200 && replay.status === 400 && replay.body.error === "missing_permission", { role: role.status, roleId: role.body?.id, patch: patch.status, patchBody: patch.body, first: first.status, replay: replay.status, fresh: freshKey.status, replayErr: replay.body?.error });

// C05: asset put to use next year is not depreciated this year.
await call("PUT", "/settings/preferences", { "txn.futurePostingDays": "365" });
await call("POST", "/fiscal-years", { fromYear: Number(today.slice(0, 4)), toYear: Number(today.slice(0, 4)) + 2 });
id.cls = (await call("POST", "/assets/classes", { preset: "computers" })).body.id;
const nextApr = `${Number(today.slice(0, 4)) + (today.slice(5) >= "04-01" ? 1 : 0)}-04-01`;
const asset = await call("POST", "/assets", { classId: id.cls, name: "Srv", purchaseDate: today, putToUseOn: nextApr, cost: "100000", acquisition: "paid", accountId: id.bank });
const sched = await call("GET", `/assets/income-tax?fy=${today.slice(0, 4)}-${String((Number(today.slice(0, 4)) + 1) % 100).padStart(2, "0")}`);
check("C05 no tax depreciation before first use", asset.status === 201 && sched.body.totals.depreciation === "0.00", { asset: asset.status, dep: sched.body?.totals?.depreciation });

// C06: class rate locked once an asset exists.
const rate = await call("PATCH", `/assets/classes/${id.cls}`, { itRate: "25" });
check("C06 class rate edit refused once assets exist", rate.status === 409 && rate.body.error === "it_rate_locked", rate);

// Sanity: balance sheet balances.
const bs = await call("GET", `/reports/balance-sheet?asOf=${today}`);
check("balance sheet difference is zero", bs.status === 200 && Number(bs.body.difference) === 0, bs.body?.difference);

const failed = checks.filter((c) => !c.ok).length;
writeFileSync("E:/varchasverp/reports/panel-review-2026-11-22/artifact-acceptance-c01-c07.json", JSON.stringify({ at: new Date().toISOString(), stage: "installed api bundle (C01-C07) against isolated clone", syntheticOnly: true, externalSendersDisabled: true, checks, failed }, null, 1));
console.log(`${checks.length - failed}/${checks.length} passed`);
process.exit(failed ? 1 : 0);
