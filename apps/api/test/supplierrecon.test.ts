import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { parseSupplierStatement } from "@varchasv/domain";
import { testApp } from "./helpers.js";

let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
let viewer: string;
let other: string;
const id: Record<string, string> = {};
const year = new Date().getUTCFullYear();
const d = (md: string) => `${year}-${md}`;
const dmy = (md: string) => `${md.slice(3)}/${md.slice(0, 2)}/${year}`;

const get = (cookie: string, url: string) => t.call(cookie, "GET", url);
const post = (cookie: string, url: string, body: unknown) => t.call(cookie, "POST", url, body);
const journal = (date: string, reference: string, lines: { accountId: string; debit?: string; credit?: string }[]) => t.call(owner, "POST", "/vouchers", { type: "journal", date, reference, lines });

let billTotal = "";
let runId = "";
let diff: {
  status: string; missingInOurBooks: { ref: string; amount: string }[]; missingInTheirStatement: { ref: string; amount: string }[];
  amountDifferences: { ref: string; oursAmount: string; theirsAmount: string; difference: string }[];
  totals: { missingInOurBooks: string; missingInTheirStatement: string; amountDifferences: string };
  proposals: { id: string; kind: string; status: string; amount: string; voucherType: string | null; filedAs: string | null }[];
};

beforeAll(async () => {
  t = await testApp();
  owner = (await t.signup("srecon")).cookie;
  other = (await t.signup("sreconother")).cookie;
  const roles = (await get(owner, "/roles")).body as { id: string; key: string }[];
  const inv = await post(owner, "/invitations", { email: `srecon-v-${t.run}@test.varchasv.in`, roleId: roles.find((r) => r.key === "viewer")!.id });
  viewer = (await post("", "/invitations/accept", { token: inv.body.inviteUrl.split("/invite/")[1], name: "Viewer", password: "ledger-balanced-1" })).cookie;
  const groups: { id: string; key: string }[] = (await get(owner, "/accounts/groups")).body;
  const group = (k: string) => groups.find((g) => g.key === k)!.id;
  id.supplier = (await post(owner, "/accounts", { name: "Anand Dairy", groupId: group("sundry_creditors"), stateCode: "27" })).body.id;
  id.customer = (await post(owner, "/accounts", { name: "Statement Customer", groupId: group("sundry_debtors"), stateCode: "27" })).body.id;
  id.expense = (await post(owner, "/accounts", { name: "Dairy Purchases", groupId: group("purchase_accounts") })).body.id;
  for (const a of (await get(owner, "/accounts")).body as { id: string; key: string | null }[]) if (a.key) id[a.key] = a.id;
  const setup = (await get(owner, "/inventory/setup")).body as { uoms: { id: string; code: string }[] };
  id.service = (await post(owner, "/items", { name: "Dairy handling", kind: "service", hsn: "996511", gstRate: "18", uomId: setup.uoms.find((u) => u.code === "OTH")!.id })).body.id;

  // Our books: a real purchase bill (the supplier's own number is KW/101), a payment with a transfer reference, and two journals with references.
  const bill = await post(owner, "/purchase-bills", { supplierId: id.supplier, date: d("10-02"), supplierInvoiceNo: "KW/101", supplierInvoiceDate: d("10-02"), lines: [{ itemId: id.service, qty: "1", rate: "5000" }] });
  expect(bill.status).toBe(201);
  billTotal = bill.body.total;
  expect((await t.call(owner, "POST", "/vouchers", { type: "payment", date: d("10-12"), reference: "UTR9001", lines: [{ accountId: id.supplier, debit: "3000" }, { accountId: id.cash, credit: "3000" }] })).status).toBe(201);
  expect((await journal(d("10-18"), "KW/103", [{ accountId: id.expense, debit: "1000" }, { accountId: id.supplier, credit: "1000" }])).status).toBe(201);
  expect((await journal(d("10-20"), "BK-77", [{ accountId: id.expense, debit: "730" }, { accountId: id.supplier, credit: "730" }])).status).toBe(201);
});
afterAll(() => t.close());

describe("supplier statement reconciliation", () => {
  it("reads a supplier's statement with a header and a balance column, pairs it by the supplier's own numbers, and leaves the differences", async () => {
    const csv = [
      "Date,Document No,Description,Debit,Credit,Balance",
      `${dmy("10-02")},KW/101,Goods,${billTotal},,${billTotal}`,
      `${dmy("10-12")},UTR9001,NEFT payment,,3000.00,${(Number(billTotal) - 3000).toFixed(2)}`,
      `${dmy("10-15")},KW/102,Goods,2500.00,,${(Number(billTotal) - 3000 + 2500).toFixed(2)}`,
      `${dmy("10-18")},KW/103,Goods,1100.00,,${(Number(billTotal) - 3000 + 2500 + 1100).toFixed(2)}`,
      `${dmy("10-25")},CN-9,Rate difference,,150.00,${(Number(billTotal) - 3000 + 2500 + 1100 - 150).toFixed(2)}`,
      `${dmy("10-28")},PMT-5,NEFT received,,400.00,${(Number(billTotal) - 3000 + 2500 + 1100 - 150 - 400).toFixed(2)}`,
    ].join("\n");
    const parsed = parseSupplierStatement(csv);
    expect(parsed.errors).toEqual([]);
    expect(parsed.warnings).toEqual([]);
    expect(parsed.opening).toBe("0.00");
    const r = await post(owner, "/recon/runs", {
      kind: "supplier_statement", partyId: id.supplier, from: d("10-01"), to: d("10-31"), theirOpening: parsed.opening, theirClosing: parsed.closing,
      theirs: parsed.rows.map(({ date, ref, amount, description }) => ({ date, ref, amount, description })),
    });
    expect(r.status).toBe(201);
    runId = r.body.id;
    // Our side reads the supplier's numbers: the bill by its supplier invoice number, the payment by its reference.
    const ours = (r.body.items as { side: string; ref: string; description: string | null }[]).filter((i) => i.side === "ours");
    expect(ours.map((i) => i.ref).sort()).toEqual(["BK-77", "KW/101", "KW/103", "UTR9001"]);
    expect(ours.find((i) => i.ref === "KW/101")!.description).toMatch(/^PB\//);
    const matched = (r.body.items as { status: string; rule: string | null; ref: string }[]).filter((i) => i.status === "matched");
    expect(matched.map((i) => i.ref).sort()).toEqual(["KW/101", "KW/101", "UTR9001", "UTR9001"]);
    expect(new Set(matched.map((i) => i.rule))).toEqual(new Set(["reference"]));
  });

  it("sorts what is left into missing from our books, missing from their statement, and the same document for a different amount", async () => {
    const res = await get(owner, `/recon/runs/${runId}/differences`);
    expect(res.status).toBe(200);
    diff = res.body;
    expect(diff.status).toBe("open");
    expect(diff.missingInOurBooks.map((i) => i.ref).sort()).toEqual(["CN-9", "KW/102", "PMT-5"]);
    expect(diff.missingInTheirStatement.map((i) => i.ref)).toEqual(["BK-77"]);
    expect(diff.amountDifferences).toEqual([expect.objectContaining({ ref: "KW/103", oursAmount: "1000.00", theirsAmount: "1100.00", difference: "-100.00" })]);
    expect(diff.totals).toEqual({ missingInOurBooks: "3050.00", missingInTheirStatement: "730.00", amountDifferences: "100.00" });
    expect(diff.proposals).toEqual([]);
  });

  it("drafts the entry each difference calls for, once, and never posts anything", async () => {
    const before = JSON.stringify((await get(owner, "/reports/trial-balance")).body);
    const first = await post(owner, `/recon/runs/${runId}/proposals/generate`, {});
    expect(first.status).toBe(200);
    expect(first.body).toEqual({ created: 5, removed: 0 });
    expect((await post(owner, `/recon/runs/${runId}/proposals/generate`, {})).body).toEqual({ created: 0, removed: 0 });
    diff = (await get(owner, `/recon/runs/${runId}/differences`)).body;
    const kinds = Object.fromEntries(diff.proposals.map((p) => [p.kind, p]));
    expect(Object.keys(kinds).sort()).toEqual(["ask_supplier_bill", "enter_bill", "enter_credit_note", "enter_payment", "fix_amount"]);
    expect(kinds.enter_bill).toMatchObject({ amount: "2500.00", voucherType: "purchase", status: "draft" });
    expect(kinds.enter_payment).toMatchObject({ amount: "400.00", voucherType: "payment" });
    expect(kinds.enter_credit_note).toMatchObject({ amount: "150.00", voucherType: "purchase_return" });
    expect(kinds.fix_amount).toMatchObject({ amount: "100.00", voucherType: null });
    // Our books are exactly as they were: drafting posted no voucher.
    expect(JSON.stringify((await get(owner, "/reports/trial-balance")).body)).toBe(before);
  });

  it("marks a draft done only with a note, dismisses only with a reason, and lets either be put back", async () => {
    const bill = diff.proposals.find((p) => p.kind === "enter_bill")!;
    expect((await t.call(owner, "PATCH", `/recon/proposals/${bill.id}`, { status: "accepted" })).body.error).toBe("done_note_required");
    expect((await t.call(owner, "PATCH", `/recon/proposals/${bill.id}`, { status: "dismissed" })).body.error).toBe("reason_required");
    expect((await t.call(owner, "PATCH", `/recon/proposals/${bill.id}`, { status: "accepted", filedAs: "PB/26-27/00009" })).status).toBe(200);
    let now = (await get(owner, `/recon/runs/${runId}/differences`)).body as typeof diff;
    expect(now.proposals.find((p) => p.id === bill.id)).toMatchObject({ status: "accepted", filedAs: "PB/26-27/00009" });
    expect((await t.call(owner, "PATCH", `/recon/proposals/${bill.id}`, { status: "draft" })).status).toBe(200);
    now = (await get(owner, `/recon/runs/${runId}/differences`)).body as typeof diff;
    expect(now.proposals.find((p) => p.id === bill.id)).toMatchObject({ status: "draft", filedAs: null });
    const ask = diff.proposals.find((p) => p.kind === "ask_supplier_bill")!;
    expect((await t.call(owner, "PATCH", `/recon/proposals/${ask.id}`, { status: "dismissed", reason: "Supplier confirmed by phone" })).status).toBe(200);
    // A dismissed draft is kept when drafts are made again.
    expect((await post(owner, `/recon/runs/${runId}/proposals/generate`, {})).body).toEqual({ created: 0, removed: 0 });
  });

  it("drops an untouched draft once its difference is matched by hand", async () => {
    const run = (await get(owner, `/recon/runs/${runId}`)).body as { items: { id: string; side: string; ref: string; status: string }[] };
    const a = run.items.find((i) => i.ref === "KW/103" && i.side === "ours")!, b = run.items.find((i) => i.ref === "KW/103" && i.side === "theirs")!;
    expect((await post(owner, `/recon/runs/${runId}/match`, { itemIds: [a.id, b.id] })).status).toBe(200);
    const res = await post(owner, `/recon/runs/${runId}/proposals/generate`, {});
    expect(res.body).toEqual({ created: 0, removed: 1 });
    const now = (await get(owner, `/recon/runs/${runId}/differences`)).body as typeof diff;
    expect(now.amountDifferences).toEqual([]);
    expect(now.proposals.some((p) => p.kind === "fix_amount")).toBe(false);
  });

  it("refuses drafts for a customer statement, and keeps every route behind its permission and its own business", async () => {
    const c = await post(owner, "/recon/runs", { kind: "customer_statement", partyId: id.customer, from: d("10-01"), to: d("10-31"), theirs: [] });
    expect((await post(owner, `/recon/runs/${c.body.id}/proposals/generate`, {})).body.error).toBe("supplier_runs_only");
    expect((await post(viewer, `/recon/runs/${runId}/proposals/generate`, {})).status).toBe(403);
    expect((await get(viewer, `/recon/runs/${runId}/csv`)).status).toBe(403);
    expect((await get(viewer, `/recon/runs/${runId}/differences`)).status).toBe(200);
    expect((await get(other, `/recon/runs/${runId}/differences`)).status).toBe(404);
    expect((await post(other, `/recon/runs/${runId}/proposals/generate`, {})).status).toBe(404);
    const draft = (await get(owner, `/recon/runs/${runId}/differences`)).body.proposals[0] as { id: string };
    expect((await t.call(other, "PATCH", `/recon/proposals/${draft.id}`, { status: "dismissed", reason: "x" })).status).toBe(404);
    expect((await get(other, "/recon/supplier-history")).body.runs).toEqual([]);
    expect((await get("", `/recon/runs/${runId}/differences`)).status).toBe(401);
  });

  it("exports the run with its matched pairs, the differences and the drafts", async () => {
    const res = await t.app.inject({ method: "GET", url: `/recon/runs/${runId}/csv`, headers: { cookie: owner } });
    expect(res.statusCode).toBe(200);
    expect(res.headers["content-type"]).toContain("text/csv");
    expect(res.body).toContain("Supplier statement reconciliation");
    expect(res.body).toContain("Anand Dairy");
    for (const needle of ["Matched", "Missing in our books", "KW/102", "Missing in their statement", "BK-77", "Proposed entries", "enter_credit_note"]) expect(res.body).toContain(needle);
  });

  it("keeps a history per supplier with what is still open, and tells the work queue and the checks", async () => {
    const h = (await get(owner, "/recon/supplier-history")).body as { runs: { id: string; status: string; openItems: number; draftProposals: number; preparedBy: string | null }[]; suppliers: { party: string; openRuns: number; openDifferences: number; lastSignedOffTo: string | null }[] };
    expect(h.suppliers).toEqual([expect.objectContaining({ party: "Anand Dairy", openRuns: 1, lastSignedOffTo: null })]);
    expect(h.suppliers[0]!.openDifferences).toBe(4); // CN-9, KW/102, PMT-5 and BK-77: the KW/103 pair was matched by hand
    expect(h.runs[0]).toMatchObject({ id: runId, status: "open", openItems: 4 });
    expect(h.runs[0]!.preparedBy).toBeTruthy();
    expect((await get(owner, `/recon/supplier-history?partyId=${id.customer}`)).body.runs).toEqual([]);

    const queue = (await get(owner, "/work-queues/mine")).body.items as { key: string; count: number; href: string }[];
    expect(queue.find((i) => i.key === "supplierStatementDiffs")).toMatchObject({ count: 4, href: "/accounts/reconciliation" });
    expect(((await get(other, "/work-queues/mine")).body.items as { key: string }[]).some((i) => i.key === "supplierStatementDiffs")).toBe(false);

    const checks = (await get(owner, `/reports/checks?asOf=${year}-12-31`)).body as { checks: { key: string; ok: boolean; count?: number; items?: { ref: string }[] }[] };
    const c = checks.checks.find((x) => x.key === "supplierDifferencesOpen")!;
    expect(c).toBeTruthy();
    expect(c.ok).toBe(false);
    expect(c.items?.[0]?.ref).toBe("Anand Dairy");
    // Seen on the date of the statement itself, nothing is older than 30 days yet.
    const early = (await get(owner, `/reports/checks?asOf=${d("10-30")}`)).body as typeof checks;
    expect(early.checks.find((x) => x.key === "supplierDifferencesOpen")!.ok).toBe(true);
  });
});

describe("credit notes on a supplier statement", () => {
  const supplier = { id: "" };
  let bill1 = "", bill2 = "";
  const sendRun = async (theirs: { date: string; ref: string; amount: string; description?: string }[]) =>
    post(owner, "/recon/runs", { kind: "supplier_statement", partyId: supplier.id, from: d("09-01"), to: d("10-31"), theirs });
  type Item = { side: string; ref: string; status: string; rule: string | null; description: string | null; amount: string };

  beforeAll(async () => {
    const groups: { id: string; key: string }[] = (await get(owner, "/accounts/groups")).body;
    supplier.id = (await post(owner, "/accounts", { name: "Credit Note Mills", groupId: groups.find((g) => g.key === "sundry_creditors")!.id, stateCode: "27" })).body.id;
    const setup = (await get(owner, "/inventory/setup")).body as { uoms: { id: string; code: string }[]; warehouses: { id: string }[] };
    const goods = (await post(owner, "/items", { name: "Mill Cloth", kind: "goods", hsn: "5208", gstRate: "5", uomId: setup.uoms.find((u) => u.code === "NOS")!.id })).body.id;
    const bill = async (no: string, date: string) => {
      const b = await post(owner, "/purchase-bills", { supplierId: supplier.id, date, supplierInvoiceNo: no, supplierInvoiceDate: date, lines: [{ itemId: goods, qty: "10", rate: "100" }] });
      expect(b.status).toBe(201);
      return b.body as { id: string; total: string };
    };
    const b1 = await bill("CM/500", d("09-10")), b2 = await bill("CM/501", d("09-12"));
    bill1 = b1.total; bill2 = b2.total;
    const line = async (billId: string) => ((await get(owner, `/purchase-bills/${billId}`)).body.lines as { id: string }[])[0]!.id;
    // One return carries the number on the supplier's credit note; the other was entered without it.
    expect((await post(owner, "/purchase-returns", { billId: b1.id, date: d("09-20"), reason: "Faulty cloth", supplierNoteNo: "CNM-77", lines: [{ billLineId: await line(b1.id), qty: "2" }] })).status).toBe(201);
    expect((await post(owner, "/purchase-returns", { billId: b2.id, date: d("09-22"), reason: "Wrong shade", lines: [{ billLineId: await line(b2.id), qty: "1" }] })).status).toBe(201);
  });

  it("pairs a credit note by the number the supplier gave it, and one that cites the invoice by that invoice, and never pairs a credit note with the bill", async () => {
    const r = await sendRun([
      { date: d("09-10"), ref: "CM/500", amount: bill1, description: "Goods" },
      { date: d("09-12"), ref: "CM/501", amount: bill2, description: "Goods" },
      { date: d("09-21"), ref: "CNM-77", amount: "-210.00", description: "Credit note" },
      { date: d("09-30"), ref: "SCN-12", amount: "-105.00", description: "Credit note against invoice CM/501" },
    ]);
    expect(r.status).toBe(201);
    const items = r.body.items as Item[];
    expect(items.every((i) => i.status === "matched")).toBe(true);
    const byRule = (rule: string) => items.filter((i) => i.side === "theirs" && i.rule === rule).map((i) => i.ref).sort();
    expect(byRule("reference")).toEqual(["CM/500", "CM/501", "CNM-77"]);
    expect(byRule("against_bill")).toEqual(["SCN-12"]);
    // Our credit notes are named by the supplier's number when we have it, otherwise by our own debit note number, never by the bill's.
    const ours = items.filter((i) => i.side === "ours" && Number(i.amount) < 0).map((i) => i.ref);
    expect(ours).toHaveLength(2);
    expect(ours).toContain("CNM-77");
    expect(ours.filter((r) => r !== "CNM-77")[0]).toMatch(/^DN\//);
  });

  it("leaves a credit note with the wrong amount, or citing no invoice we know, as a difference", async () => {
    const r = await sendRun([
      { date: d("09-10"), ref: "CM/500", amount: bill1 }, { date: d("09-12"), ref: "CM/501", amount: bill2 },
      { date: d("09-21"), ref: "CNM-77", amount: "-210.00" },
      { date: d("09-30"), ref: "SCN-12", amount: "-999.00", description: "Credit note against invoice CM/501" },
    ]);
    const open = (r.body.items as Item[]).filter((i) => i.status === "unmatched");
    expect(open.map((i) => `${i.side}:${i.ref}`).sort()).toEqual([expect.stringMatching(/^ours:/), "theirs:SCN-12"].sort());
  });

  it("keeps the supplier's credit note number on the return, and refuses one that is too long", async () => {
    const list = (await get(owner, "/purchase-returns")).body as { supplierNoteNo: string | null }[];
    expect(list.map((x) => x.supplierNoteNo).filter((n) => n !== null)).toEqual(["CNM-77"]);
    expect(list).toHaveLength(2);
    const tooLong = await post(owner, "/purchase-returns", { billId: "00000000-0000-4000-8000-000000000000", date: d("09-25"), reason: "x long", supplierNoteNo: "N".repeat(61), lines: [{ billLineId: "00000000-0000-4000-8000-000000000000", qty: "1" }] });
    expect(tooLong.status).toBe(400);
  });
});
