import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
let viewer: string;
let other: string;

const get = (cookie: string, url: string) => t.call(cookie, "GET", url);
const post = (cookie: string, url: string, body: unknown) => t.call(cookie, "POST", url, body);
const rows = (...rs: Record<string, string>[]) => rs.map((row, i) => ({ line: i + 2, row }));
const preview = (target: string, rs: Record<string, string>[], cookie = owner) => post(cookie, "/import/studio/preview", { target, rows: rows(...rs) });
const commit = (target: string, rs: Record<string, string>[], extra: Record<string, unknown> = {}, cookie = owner) => post(cookie, "/import/studio/commit", { target, rows: rows(...rs), ...extra });
const accountNames = async () => ((await get(owner, "/accounts")).body as { name: string }[]).map((a) => a.name);
const batches = async (cookie = owner) => (await get(cookie, "/import/studio/batches")).body as { id: string; target: string; status: string; created: number; updated: number; rejected: number; skipped: number; warnings: number; canUndo: boolean; fileName: string | null }[];

const GOOD_GSTIN = "24AABCA1234B1ZN";
const id: Record<string, string> = {};

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("istudio")).cookie;
  other = (await t.signup("istudioother")).cookie;
  const roles = (await get(owner, "/roles")).body as { id: string; key: string }[];
  const inv = await post(owner, "/invitations", { email: `istudio-v-${t.run}@test.varchasv.in`, roleId: roles.find((r) => r.key === "viewer")!.id });
  viewer = (await post("", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: "Viewer", password: "ledger-balanced-1" })).cookie;
  const groups = (await get(owner, "/accounts/groups")).body as { id: string; key: string }[];
  id.existing = (await post(owner, "/accounts", { name: "Already Here Traders", groupId: groups.find((g) => g.key === "sundry_debtors")!.id, stateCode: "27" })).body.id;
  id.cash = ((await get(owner, "/accounts")).body as { id: string; key: string | null }[]).find((a) => a.key === "cash")!.id;
});
afterAll(() => t.close());

describe("parties: preview, atomic commit, rejected rows, undo", () => {
  const sheet = [
    { name: "Arvind Fabrics", type: "supplier", gstin: GOOD_GSTIN, openingBalance: "1500" },
    { name: "Mehta Stores", type: "customer", phone: "98765" },
    { name: "Bad Gstin Co", type: "customer", gstin: "24AAAAA0000A1Z0" },
    { name: "Already Here Traders", type: "customer" },
    { name: "Arvind Fabrics", type: "supplier" },
  ];

  it("previews each row with the importer's own verdict, and advice that never blocks", async () => {
    const r = await preview("parties", sheet);
    expect(r.status).toBe(200);
    expect(r.body.rows.map((x: { line: number; status: string; error: string | null }) => [x.line, x.status, x.error])).toEqual([
      [2, "create", null], [3, "create", null], [4, "error", expect.stringMatching(/^gstin_/)], [5, "exists", null], [6, "exists", null],
    ]);
    expect(r.body.summary).toMatchObject({ total: 5, create: 2, error: 1, exists: 2 });
    expect(r.body.rows[0].warnings).toEqual([]);
    expect(r.body.rows[1].warnings).toEqual(["no_gstin", "phone_not_ten_digits"]);
    expect(await accountNames()).not.toContain("Arvind Fabrics"); // a preview writes nothing
  });

  it("refuses to commit with errors unless told to skip them, and writes nothing when refused", async () => {
    const r = await commit("parties", sheet);
    expect(r.status).toBe(409);
    expect(r.body.error).toBe("fix_errors_first");
    expect(await accountNames()).not.toContain("Mehta Stores");
    expect((await batches()).length).toBe(0);
  });

  it("commits the good rows in one go, logs the batch, and keeps the rejected rows for download", async () => {
    const r = await commit("parties", sheet, { skipErrors: true, fileName: "tally-ledgers.csv" });
    expect(r.status).toBe(201);
    expect(r.body.summary).toMatchObject({ create: 2, rejected: 1, exists: 2 });
    id.partyBatch = r.body.id;
    expect(await accountNames()).toEqual(expect.arrayContaining(["Arvind Fabrics", "Mehta Stores"]));
    expect(await accountNames()).not.toContain("Bad Gstin Co");
    const log = (await batches())[0]!;
    expect(log).toMatchObject({ id: id.partyBatch, target: "parties", status: "committed", created: 2, rejected: 1, skipped: 2, fileName: "tally-ledgers.csv", canUndo: true });
    const res = await t.app.inject({ method: "GET", url: `/import/studio/batches/${id.partyBatch}/rejected`, headers: { cookie: owner } });
    expect(res.statusCode).toBe(200);
    expect(res.body).toContain("Line in file,Name,Reason");
    expect(res.body).toMatch(/4,Bad Gstin Co,gstin_/);
  });

  it("takes the latest batch back when nothing uses what it made, and refuses once something does", async () => {
    expect((await post(owner, `/import/studio/batches/${id.partyBatch}/undo`, { reason: "x" })).status).toBe(400); // the reason must say something
    expect((await post(owner, `/import/studio/batches/${id.partyBatch}/undo`, { reason: "Wrong sheet" })).status).toBe(200);
    expect(await accountNames()).not.toContain("Arvind Fabrics");
    expect((await post(owner, `/import/studio/batches/${id.partyBatch}/undo`, { reason: "Again" })).body.error).toBe("already_undone");
    // Again, and this time a voucher uses one of the new ledgers.
    const again = await commit("parties", [{ name: "Used Supplier", type: "supplier" }, { name: "Unused Customer", type: "customer" }], { fileName: "second.csv" });
    expect((await post(owner, "/vouchers", { type: "journal", date: new Date().toISOString().slice(0, 10), lines: [{ accountId: ((await get(owner, "/accounts")).body as { id: string; name: string }[]).find((a) => a.name === "Used Supplier")!.id, credit: "10" }, { accountId: id.cash, debit: "10" }] })).status).toBe(201);
    const undo = await post(owner, `/import/studio/batches/${again.body.id}/undo`, { reason: "Changed my mind" });
    expect(undo.status).toBe(409);
    expect(undo.body.error).toBe("undo_not_safe");
    expect(await accountNames()).toEqual(expect.arrayContaining(["Used Supplier", "Unused Customer"])); // nothing was removed
  });

  it("only the latest batch of a kind can be undone", async () => {
    const first = await commit("parties", [{ name: "First Batch Co", type: "customer" }]);
    const second = await commit("parties", [{ name: "Second Batch Co", type: "customer" }]);
    expect((await post(owner, `/import/studio/batches/${first.body.id}/undo`, { reason: "Too late" })).body.error).toBe("not_latest_batch");
    expect((await post(owner, `/import/studio/batches/${second.body.id}/undo`, { reason: "Wrong" })).status).toBe(200);
    expect((await post(owner, `/import/studio/batches/${first.body.id}/undo`, { reason: "Now latest" })).status).toBe(200);
  });
});

describe("items and opening stock", () => {
  it("imports items with advice on missing HSN and a sale rate under cost, and undoes a batch that brought opening stock by cancelling the stock and archiving that item", async () => {
    const sheet = [
      { name: "Studio Shirt", kind: "goods", hsn: "6105", gstRate: "5", unit: "nos", purchaseRate: "400", saleRate: "300", openingQty: "12", openingRate: "400" },
      { name: "Studio Cap", kind: "goods", purchaseRate: "50", saleRate: "80" },
    ];
    const r = await commit("items", sheet);
    expect(r.status).toBe(201);
    expect(r.body.summary).toMatchObject({ create: 2, warnings: 2 }); // sale below purchase on the shirt, no HSN on the cap
    const shirtQty = async () => ((await get(owner, `/reports/stock-summary?asOf=${new Date().toISOString().slice(0, 10)}`)).body.rows as { name: string; qty: string }[]).find((x) => x.name === "Studio Shirt")?.qty;
    expect(Number(await shirtQty())).toBe(12);
    const undo = await post(owner, `/import/studio/batches/${r.body.id}/undo`, { reason: "Wrong list" });
    expect(undo.status).toBe(200);
    expect(undo.body).toMatchObject({ removed: 1, archived: 1 });   // the cap had no history and is gone; the shirt keeps its stock history and is archived
    expect(await shirtQty()).toBeUndefined();
    // Both names are free again, so the corrected list can go in.
    const again = await preview("items", sheet);
    expect(again.body.rows.map((x: { status: string }) => x.status)).toEqual(["create", "create"]);
  });

  it("refuses to undo when something other than the opening stock has used the item, and changes nothing", async () => {
    const r = await commit("items", [{ name: "Studio Belt", kind: "goods", hsn: "4203", gstRate: "12", purchaseRate: "100", openingQty: "5", openingRate: "100" }]);
    expect(r.status).toBe(201);
    const items = (await get(owner, "/items")).body as { id: string; name: string }[];
    const belt = items.find((x) => x.name === "Studio Belt")!;
    const wh = ((await get(owner, "/inventory/setup")).body.warehouses as { id: string; isDefault: boolean }[]).find((w) => w.isDefault)!;
    expect((await post(owner, "/stock-journals", { kind: "adjustment", date: new Date().toISOString().slice(0, 10), lines: [{ itemId: belt.id, warehouseId: wh.id, qty: "2", direction: "out" }] })).status).toBe(201);
    const undo = await post(owner, `/import/studio/batches/${r.body.id}/undo`, { reason: "Wrong list" });
    expect(undo.body.error).toBe("undo_not_safe");
    expect((await batches()).find((b) => b.id === r.body.id)!.status).toBe("committed");
    const stock = ((await get(owner, `/reports/stock-summary?asOf=${new Date().toISOString().slice(0, 10)}`)).body.rows as { name: string; qty: string }[]).find((x) => x.name === "Studio Belt");
    expect(Number(stock?.qty)).toBe(3);                                  // the opening stock was not cancelled
  });

  it("imports opening stock for items that already exist, as one journal, and cancels that journal on undo", async () => {
    await commit("items", [{ name: "Studio Scarf", kind: "goods", hsn: "6117", gstRate: "5", purchaseRate: "90" }, { name: "Studio Tie", kind: "goods", hsn: "6217", gstRate: "5", purchaseRate: "60" }]);
    const bad = await preview("opening_stock", [{ name: "Studio Scarf", qty: "10", rate: "90" }, { name: "No Such Item", qty: "5" }, { name: "Studio Tie", qty: "abc" }, { name: "Studio Tie", qty: "4", warehouse: "Nowhere" }]);
    expect(bad.body.rows.map((x: { status: string; error: string | null }) => x.error ?? x.status)).toEqual(["create", "item_not_found", "invalid_qty", "unknown_warehouse"]);
    const ok = await commit("opening_stock", [{ name: "Studio Scarf", qty: "10", rate: "90" }, { name: "Studio Tie", qty: "4" }], { fileName: "stock.csv" });
    expect(ok.status).toBe(201);
    expect(ok.body.summary).toMatchObject({ create: 2 });
    expect((await post(owner, "/import/studio/commit", { target: "opening_stock", rows: rows({ name: "Studio Scarf", qty: "1", rate: "1" }) })).status).toBe(201); // a second journal is allowed
    const stock = async () => ((await get(owner, `/reports/stock-summary?asOf=${new Date().toISOString().slice(0, 10)}`)).body.rows as { name: string; qty: string }[]).find((r) => r.name === "Studio Scarf")?.qty;
    expect(Number(await stock())).toBe(11);
    const latest = (await batches()).find((b) => b.target === "opening_stock" && b.canUndo)!;
    expect((await post(owner, `/import/studio/batches/${latest.id}/undo`, { reason: "Counted wrong" })).status).toBe(200);
    expect(Number(await stock())).toBe(10);
  });
});

describe("items found by code and barcode, not only by name", () => {
  it("treats a row whose code or barcode is already on an item as that item", async () => {
    expect((await commit("items", [{ name: "Coded Kurta", sku: "KUR-001", barcode: "8901234567890", kind: "goods", hsn: "6104", gstRate: "5", purchaseRate: "300", saleRate: "500" }])).status).toBe(201);
    const p = await preview("items", [
      { name: "Kurta (spelt differently)", sku: "kur-001", kind: "goods" },
      { name: "Another Kurta", barcode: "8901234567890", kind: "goods" },
      { name: "Fresh Kurta", sku: "KUR-002", barcode: "8901234567891", kind: "goods", hsn: "6104", gstRate: "5" },
      { name: "Fresh Kurta Twin", sku: "KUR-002", kind: "goods" },
      { name: "Long Code", sku: "X".repeat(41), kind: "goods" },
    ]);
    expect(p.body.rows.map((x: { error: string | null; status: string }) => x.error ?? x.status)).toEqual(["exists", "exists", "create", "exists", "code_too_long"]);
  });

  it("finds the item for opening stock by code or barcode, and stops when they disagree", async () => {
    const p = await preview("opening_stock", [
      { sku: "KUR-001", qty: "5", rate: "300" },
      { barcode: "8901234567890", qty: "3" },
      { name: "A Different Name In The Sheet", sku: "KUR-001", qty: "2", rate: "300" },
      { name: "Studio Scarf", sku: "KUR-001", qty: "1", rate: "300" },
      { sku: "NOPE-1", qty: "1" },
      { qty: "1" },
    ]);
    expect(p.body.rows.map((x: { error: string | null; status: string }) => x.error ?? x.status)).toEqual(["create", "duplicate_row", "duplicate_row", "item_ambiguous", "item_not_found", "name_required"]);
    const c = await commit("opening_stock", [{ sku: "KUR-001", qty: "5", rate: "300" }]);
    expect(c.status).toBe(201);
    const stock = ((await get(owner, `/reports/stock-summary?asOf=${new Date().toISOString().slice(0, 10)}`)).body.rows as { name: string; qty: string }[]).find((x) => x.name === "Coded Kurta");
    expect(Number(stock?.qty)).toBe(5);
  });
});

describe("opening balances", () => {
  it("shows control totals in the preview, writes the balances in one go, and puts the old ones back on undo", async () => {
    await post(owner, "/accounts", { name: "Studio Bank", groupId: ((await get(owner, "/accounts/groups")).body as { id: string; key: string }[]).find((g) => g.key === "bank_accounts")!.id, openingBalance: "5" });
    const sheet = [{ name: "Studio Bank", debit: "9000" }, { name: "Already Here Traders", credit: "9000" }];
    const p = await preview("opening_balances", sheet);
    // `difference` is the sheet's own. `resultingDifference` is what the whole opening set would be left
    // out by, and that is what a commit is refused on (QA-C-001). Earlier cases in this file set openings
    // one ledger and one party at a time, so the set is out even though this sheet balances - which is why
    // the commit below passes `allowUnbalanced`. The exact figure is incidental to this case, so it is not
    // pinned; that the field exists, is reported, and is non-zero is the part that matters.
    expect(p.body.totals).toMatchObject({ debit: "9000.00", credit: "9000.00", difference: "0.00" });
    expect(Object.keys(p.body.totals).sort()).toEqual(["credit", "debit", "difference", "resultingDifference"]);
    expect(Number(p.body.totals.resultingDifference)).not.toBe(0);
    expect(p.body.rows.map((x: { status: string }) => x.status)).toEqual(["update", "update"]);
    expect((await preview("opening_balances", [{ name: "Nobody", debit: "1" }])).body.rows[0].error).toBe("account_not_found");
    const c = await commit("opening_balances", sheet, { allowUnbalanced: true });
    expect(c.status).toBe(201);
    const bal = async (n: string) => ((await get(owner, "/accounts")).body as { name: string; openingBalance: string }[]).find((a) => a.name === n)!.openingBalance;
    expect(await bal("Studio Bank")).toBe("9000.00");
    expect(await bal("Already Here Traders")).toBe("-9000.00");
    expect((await post(owner, `/import/studio/batches/${c.body.id}/undo`, { reason: "Wrong date" })).status).toBe(200);
    expect(await bal("Studio Bank")).toBe("5.00");
    expect(await bal("Already Here Traders")).toBe("0.00");
  });
});

describe("saved mappings, rights and isolation", () => {
  it("saves a mapping by header text, replaces it by name, lists it per kind, and deletes it", async () => {
    const body = { name: "Tally ledger export", target: "parties", source: "tally", mapping: { name: "Name", type: "Under" }, defaultType: "supplier" };
    expect((await post(owner, "/import/studio/templates", body)).status).toBe(201);
    expect((await post(owner, "/import/studio/templates", { ...body, mapping: { name: "Ledger Name" } })).status).toBe(201);
    const list = (await get(owner, "/import/studio/templates?target=parties")).body as { id: string; name: string; mapping: Record<string, string>; source: string }[];
    expect(list).toEqual([expect.objectContaining({ name: "Tally ledger export", source: "tally", mapping: { name: "Ledger Name" } })]);
    expect((await get(owner, "/import/studio/templates?target=items")).body).toEqual([]);
    expect((await get(other, "/import/studio/templates")).body).toEqual([]);
    expect((await t.call(other, "DELETE", `/import/studio/templates/${list[0]!.id}`)).status).toBe(404);
    expect((await t.call(owner, "DELETE", `/import/studio/templates/${list[0]!.id}`)).status).toBe(200);
    expect((await post(owner, "/import/studio/templates", { ...body, target: "nonsense" })).status).toBe(400);
  });

  it("is closed to people without the import right, and to other businesses", async () => {
    expect((await preview("parties", [{ name: "X" }], viewer)).status).toBe(403);
    expect((await commit("parties", [{ name: "X" }], {}, viewer)).status).toBe(403);
    expect((await get(viewer, "/import/studio/batches")).status).toBe(403);
    expect((await preview("nonsense", [{ name: "X" }])).status).toBe(400);
    expect(await batches(other)).toEqual([]);
    const mine = (await batches())[0]!;
    expect((await post(other, `/import/studio/batches/${mine.id}/undo`, { reason: "Not mine" })).status).toBe(404);
    expect((await get(other, `/import/studio/batches/${mine.id}/rejected`)).status).toBe(404);
    expect((await preview("parties", [{ name: "X" }], "")).status).toBe(401);
  });
});
