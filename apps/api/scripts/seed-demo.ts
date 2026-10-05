/**
 * Creates a complete demo business for hands-on testing, through the real API (every rule, posting and
 * permission check runs exactly as it does for a user):
 *
 *   npm run demo:seed                                   # a fresh business with a random tester email
 *   npm run demo:seed -- --email asha@example.test --business "Asha Foods"
 *   npm run demo:seed -- --url https://varchasv-api.vercel.app   # through a deployed API, over HTTPS
 *
 * The business is a small food maker in Pune with a café: it buys flour, sugar and butter, bakes cakes
 * and cookies, sells them wholesale on GST invoices and over the café counter, and has staff on payroll.
 * It covers April to September 2026 (FY 2026-27) so reports, the dashboard and payroll have history.
 *
 * Everyone it creates signs in with --password, or DEV_DEMO_PASSWORD from .env / .env.example.
 * Without --url it runs the API in-process, so the database must be up and migrated
 * (npm run db:up && npm run db:migrate). With --url the deployed API does the work next to its database.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const arg = (name: string) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const fromEnvFiles = (key: string) => {
  for (const f of [".env", ".env.example"]) {
    const p = resolve(root, f);
    if (!existsSync(p)) continue;
    const m = readFileSync(p, "utf8").match(new RegExp(`^${key}=(.*)$`, "m"));
    if (m?.[1]?.trim()) return m[1].trim();
  }
  return undefined;
};

const suffix = Math.random().toString(36).slice(2, 6);
const email = arg("email") ?? `tester-${suffix}@varchasv.test`;
const password = arg("password") ?? process.env.DEV_DEMO_PASSWORD ?? fromEnvFiles("DEV_DEMO_PASSWORD");
const business = arg("business") ?? "Shree Ganesh Foods";
if (!password || password.length < 8) throw new Error("Pass --password (8+ characters) or set DEV_DEMO_PASSWORD in .env");

interface Reply { status: number; body: string; session?: string }
type Send = (method: string, url: string, payload: unknown, cookie: string) => Promise<Reply>;

/** Requests go to a deployed API over HTTPS (--url), or to the API built in-process against the database. */
const remote = arg("url")?.replace(/\/$/, "");
let send: Send;
let shutdown = async () => {};
if (remote) {
  send = async (method, url, payload, cookie) => {
    const res = await fetch(`${remote}${url}`, {
      method,
      headers: { ...(cookie ? { cookie } : {}), ...(payload !== undefined ? { "content-type": "application/json" } : {}) },
      body: payload !== undefined ? JSON.stringify(payload) : undefined,
    });
    const session = res.headers.getSetCookie().find((c) => c.startsWith("vsid="))?.split(";")[0];
    return { status: res.status, body: await res.text(), session };
  };
} else {
  const [{ createDb }, { buildApp }, { LogMailer }] = await Promise.all([import("@varchasv/db"), import("../src/app.js"), import("../src/lib/mailer.js")]);
  const dbUrl = process.env.APP_DATABASE_URL || process.env.DATABASE_URL || "postgres://varchasv_app:varchasv_app_dev@localhost:5433/varchasv";
  const conn = createDb(dbUrl, { max: 4 });
  const app = await buildApp({ db: conn.db, logger: false, rateLimits: false, mailer: new LogMailer(() => {}) });
  send = async (method, url, payload, cookie) => {
    const res = await app.inject({ method: method as "GET", url, headers: cookie ? { cookie } : {}, payload: payload as object });
    const c = res.cookies.find((x) => x.name === "vsid");
    return { status: res.statusCode, body: res.body, session: c ? `vsid=${c.value}` : undefined };
  };
  shutdown = async () => {
    await app.close();
    await conn.close();
  };
}

/** The owner's session, set by the sign-up call. */
let cookie = "";
async function call<T = any>(method: string, url: string, payload?: unknown, signedIn = true): Promise<T> {
  const res = await send(method, url, payload, signedIn ? cookie : "");
  const body = res.body ? JSON.parse(res.body) : undefined;
  if (res.status >= 400) throw new Error(`${method} ${url} → ${res.status} ${JSON.stringify(body)}`);
  return body as T;
}
const get = <T = any>(url: string) => call<T>("GET", url);
const post = <T = any>(url: string, body: unknown = {}) => call<T>("POST", url, body);
const put = <T = any>(url: string, body: unknown) => call<T>("PUT", url, body);

// Deterministic "randomness", so every demo business looks alike.
let s = 42;
const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
const pick = <T>(xs: T[]) => xs[Math.floor(rnd() * xs.length)]!;
const between = (lo: number, hi: number) => Math.round(lo + rnd() * (hi - lo));
const day = (month: number, d: number) => `2026-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const step = (label: string) => process.stdout.write(`  · ${label}\n`);

try {
  console.log(`Creating demo business "${business}"…`);
  const signup = await send("POST", "/auth/signup", {
    name: "Asha Verma", email, password, businessName: business, stateCode: "27", gstin: "27AAPFU0939F1ZV", industry: "manufacturing",
  }, "");
  if ((signup.status !== 201 && signup.status !== 200) || !signup.session) throw new Error(`sign-up failed: ${signup.status} ${signup.body}`);
  cookie = signup.session;

  // ---- company, accounts, parties ----------------------------------------------------------------------
  step("company, bank and parties");
  const [company] = await get("/companies");
  await call("PATCH", `/companies/${company.id}`, { legalName: `${business} Private Limited`, pan: "AAPFU0939F" });
  await call("PATCH", `/branches/${company.branches[0].id}`, { address: { line1: "Plot 14, Bhosari MIDC", city: "Pune", pincode: "411026" } });
  const groups: { id: string; key: string }[] = await get("/accounts/groups");
  const group = (k: string) => groups.find((g) => g.key === k)!.id;
  const acc: Record<string, string> = {};
  const account = async (key: string, body: object) => (acc[key] = (await post("/accounts", body)).id);
  await account("hdfc", { name: "HDFC Bank Current A/c", groupId: group("bank_accounts"), openingBalance: "450000" });
  const customers = [
    { key: "dmart", name: "Pune Fresh Mart", gstin: "27AABCU9603R1ZN", city: "Pune", pincode: "411001", creditDays: 30, creditLimit: "300000" },
    { key: "kolhapur", name: "Kolhapur Bakers Supply", stateCode: "27", city: "Kolhapur", pincode: "416001", creditDays: 15 },
    { key: "goa", name: "Goa Coastal Cafés", gstin: "30AAACG1234F1ZH", city: "Panaji", pincode: "403001", creditDays: 30 },
    { key: "bengaluru", name: "Bengaluru Tea House", gstin: "29AAGCB7383J1Z4", city: "Bengaluru", pincode: "560001", creditDays: 45, creditLimit: "200000" },
    { key: "hotel", name: "Hotel Panchavati", stateCode: "27", city: "Nashik", pincode: "422001", creditDays: 7 },
  ];
  for (const c of customers) {
    const { key, city, pincode, ...rest } = c;
    await account(key, { ...rest, groupId: group("sundry_debtors"), address: { line1: "Main Road", city, pincode } });
  }
  await account("anand", { name: "Anand Dairy", groupId: group("sundry_creditors"), stateCode: "27" });
  await account("millers", { name: "Deccan Flour Mills", groupId: group("sundry_creditors"), stateCode: "27" });
  await account("sugar", { name: "Sahyadri Sugar Co.", groupId: group("sundry_creditors"), stateCode: "27" });
  await account("packing", { name: "Shubh Packaging", groupId: group("sundry_creditors"), stateCode: "27" });
  await account("croma", { name: "Sai Computers", groupId: group("sundry_creditors"), gstin: "27AAECS5678K1ZP" });
  for (const a of (await get("/accounts")) as { id: string; key: string | null }[]) if (a.key && !acc[a.key]) acc[a.key] = a.id;

  // ---- items and opening stock -------------------------------------------------------------------------
  step("items, recipes and opening stock");
  const setup = await get("/inventory/setup");
  const uom = (code: string) => setup.uoms.find((u: { code: string }) => u.code === code).id;
  const main = setup.warehouses[0].id;
  const cafe = (await post("/warehouses", { name: "Café store" })).id;
  const it: Record<string, string> = {};
  const item = async (key: string, body: object) => (it[key] = (await post("/items", body)).id);
  await item("flour", { name: "Maida (wheat flour)", nameHi: "मैदा", hsn: "1101", gstRate: "0", uomId: uom("KGS"), purchaseRate: "38", reorderLevel: "200", reorderQty: "500", leadTimeDays: 3 });
  await item("sugar", { name: "Sugar", nameHi: "चीनी", hsn: "1701", gstRate: "5", uomId: uom("KGS"), purchaseRate: "42", reorderLevel: "100", reorderQty: "300" });
  await item("butter", { name: "Butter", nameHi: "मक्खन", hsn: "0405", gstRate: "12", uomId: uom("KGS"), purchaseRate: "480", reorderLevel: "40", reorderQty: "100" });
  await item("milk", { name: "Milk", nameHi: "दूध", hsn: "0401", gstRate: "0", uomId: uom("LTR"), purchaseRate: "56", reorderLevel: "50", reorderQty: "200" });
  await item("box", { name: "Cake box", hsn: "4819", gstRate: "18", uomId: uom("NOS"), purchaseRate: "9", reorderLevel: "300", reorderQty: "1000" });
  await item("cake", { name: "Black Forest Cake 1kg", nameHi: "ब्लैक फॉरेस्ट केक 1 किलो", hsn: "1905", gstRate: "18", uomId: uom("NOS"), saleRate: "650", mrp: "800", barcode: "8901234500011" });
  await item("cookies", { name: "Butter Cookies 400g", nameHi: "बटर कुकीज़ 400 ग्राम", hsn: "1905", gstRate: "18", uomId: uom("PAC"), saleRate: "180", mrp: "220", barcode: "8901234500028" });
  await item("rusk", { name: "Milk Rusk 300g", nameHi: "मिल्क रस्क", hsn: "1905", gstRate: "5", uomId: uom("PAC"), saleRate: "60", mrp: "75", barcode: "8901234500035" });
  await item("coffee", { name: "Filter Coffee", nameHi: "फ़िल्टर कॉफ़ी", hsn: "996331", gstRate: "5", uomId: uom("NOS"), saleRate: "60", recipeOnSale: true });
  await item("sandwich", { name: "Veg Sandwich", nameHi: "वेज सैंडविच", hsn: "996331", gstRate: "5", uomId: uom("NOS"), saleRate: "120" });
  await item("pastry", { name: "Pastry slice", nameHi: "पेस्ट्री", hsn: "996331", gstRate: "5", uomId: uom("NOS"), saleRate: "90" });
  await item("delivery", { name: "Delivery charges", kind: "service", hsn: "996511", gstRate: "18", uomId: uom("OTH"), saleRate: "300" });
  await item("catering", { name: "Event catering", kind: "service", hsn: "996334", gstRate: "18", uomId: uom("OTH") });

  await post("/stock-journals", {
    kind: "opening", date: "2026-04-01", narration: "Opening stock",
    lines: [
      { itemId: it.flour, warehouseId: main, qty: "1500", rate: "36" },
      { itemId: it.sugar, warehouseId: main, qty: "600", rate: "40" },
      { itemId: it.butter, warehouseId: main, qty: "200", rate: "460" },
      { itemId: it.milk, warehouseId: main, qty: "300", rate: "54" },
      { itemId: it.box, warehouseId: main, qty: "3000", rate: "8" },
      { itemId: it.cake, warehouseId: main, qty: "120", rate: "380" },
      { itemId: it.cookies, warehouseId: main, qty: "800", rate: "95" },
      { itemId: it.rusk, warehouseId: main, qty: "1200", rate: "32" },
      { itemId: it.sandwich, warehouseId: cafe, qty: "60", rate: "55" },
      { itemId: it.pastry, warehouseId: cafe, qty: "80", rate: "40" },
    ],
  });

  // ---- manufacturing -----------------------------------------------------------------------------------
  step("bills of materials and production");
  const oven = (await post("/work-centres", { name: "Deck oven", costPerHour: "350" })).id;
  await post("/work-centres", { name: "Packing line", costPerHour: "150" });
  await post("/boms", {
    itemId: it.cake, outputQty: "10", overhead: "250",
    lines: [{ itemId: it.flour, qty: "3", wastagePct: "4" }, { itemId: it.sugar, qty: "2.5" }, { itemId: it.butter, qty: "1.5" }, { itemId: it.milk, qty: "2" }, { itemId: it.box, qty: "10" }],
    operations: [{ name: "Bake", workCentreId: oven, minutes: "90" }],
  });
  await post("/boms", {
    itemId: it.cookies, outputQty: "50", overhead: "150",
    lines: [{ itemId: it.flour, qty: "10", wastagePct: "3" }, { itemId: it.sugar, qty: "5" }, { itemId: it.butter, qty: "6" }],
    operations: [{ name: "Bake", workCentreId: oven, minutes: "60" }],
  });
  await post("/boms", { itemId: it.coffee, outputQty: "1", lines: [{ itemId: it.milk, qty: "0.15" }, { itemId: it.sugar, qty: "0.01" }] });
  for (const m of [4, 5, 6, 7, 8, 9]) {
    const cakes = await post("/production-orders", { itemId: it.cake, qty: "40", date: day(m, 3), release: true });
    await post(`/production-orders/${cakes.id}/complete`, { date: day(m, 4), goodQty: String(between(37, 40)), rejectedQty: "0" });
    const cookies = await post("/production-orders", { itemId: it.cookies, qty: "200", date: day(m, 10), release: true });
    await post(`/production-orders/${cookies.id}/complete`, { date: day(m, 11), goodQty: "200" });
  }
  await post("/production-orders", { itemId: it.cake, qty: "60", date: "2026-10-05" }); // planned, for testers to run

  // ---- purchasing --------------------------------------------------------------------------------------
  step("purchase orders, receipts and bills");
  const suppliers: [string, string, string][] = [["millers", "flour", "38"], ["sugar", "sugar", "42"], ["anand", "butter", "480"], ["anand", "milk", "56"], ["packing", "box", "9"]];
  let billNo = 100;
  const billed: Record<string, number> = {}; // supplier:month → bill total, to pay later
  for (const m of [4, 5, 6, 7, 8, 9]) {
    for (const [sup, itemKey, rate] of suppliers) {
      const qty = itemKey === "box" ? "800" : itemKey === "butter" ? "60" : itemKey === "milk" ? "150" : "400";
      const bill = await post("/purchase-bills", {
        supplierId: acc[sup], date: day(m, between(5, 20)), supplierInvoiceNo: `${sup.slice(0, 3).toUpperCase()}/${++billNo}`, supplierInvoiceDate: day(m, 4),
        lines: [{ itemId: it[itemKey], qty, rate }],
      });
      billed[`${sup}:${m}`] = (billed[`${sup}:${m}`] ?? 0) + Number(bill.total);
    }
  }
  const po = await post("/purchase-orders", { supplierId: acc.millers, date: "2026-09-25", lines: [{ itemId: it.flour, qty: "800", rate: "37.5" }, { itemId: it.sugar, qty: "200", rate: "42" }] });
  const poLines = (await get(`/purchase-orders/${po.id}`)).lines;
  await post("/goods-receipts", { supplierId: acc.millers, orderId: po.id, date: "2026-09-29", lines: [{ itemId: it.flour, qty: "500", orderLineId: poLines[0].id }] });
  await post("/purchase-orders", { supplierId: acc.anand, date: "2026-10-01", lines: [{ itemId: it.butter, qty: "80", rate: "475" }] });

  // ---- sales -------------------------------------------------------------------------------------------
  step("wholesale invoices, receipts, quotations and orders");
  const wholesale = ["dmart", "kolhapur", "goa", "bengaluru", "hotel"];
  const invoices: { id: string; customer: string; total: string; date: string }[] = [];
  for (const m of [4, 5, 6, 7, 8, 9]) {
    for (let n = 0; n < 6; n++) {
      const customer = pick(wholesale);
      const date = day(m, between(2, 28));
      const lines = [
        { itemId: it.cake, qty: String(between(5, 25)), rate: "650" },
        { itemId: it.cookies, qty: String(between(40, 160)), rate: "180" },
        ...(rnd() > 0.5 ? [{ itemId: it.rusk, qty: String(between(50, 200)), rate: "60" }] : []),
        ...(customer === "goa" || customer === "bengaluru" ? [{ itemId: it.delivery, qty: "1", rate: "1500" }] : []),
      ];
      const inv = await post("/sales-invoices", { customerId: acc[customer], date, lines });
      invoices.push({ id: inv.id, customer, total: inv.total, date });
    }
  }
  // Most invoices are paid; recent ones and a few old ones stay open so ageing and reminders have work.
  for (const inv of invoices) {
    const recent = inv.date >= "2026-09-01";
    if (recent || rnd() < 0.15) continue;
    const paidOn = new Date(Date.parse(inv.date) + between(5, 25) * 86_400_000).toISOString().slice(0, 10);
    await post("/vouchers", { type: "receipt", date: paidOn > "2026-09-30" ? "2026-09-30" : paidOn, reference: `UTR${between(100000, 999999)}`, lines: [{ accountId: acc.hdfc, debit: inv.total }, { accountId: acc[inv.customer], credit: inv.total }] });
  }
  // Suppliers are paid each month's bills early the next month; September's are still due.
  for (const m of [4, 5, 6, 7, 8]) {
    for (const sup of ["millers", "sugar", "anand", "packing"]) {
      const amount = billed[`${sup}:${m}`]!.toFixed(2);
      await post("/vouchers", { type: "payment", date: day(m + 1, 2), lines: [{ accountId: acc[sup], debit: amount }, { accountId: acc.hdfc, credit: amount }] });
    }
  }
  // A return.
  const returned = invoices.find((i) => i.date >= "2026-09-01")!;
  const cakeLine = (await get(`/sales-invoices/${returned.id}`)).lines[0];
  await post("/credit-notes", { invoiceId: returned.id, date: "2026-09-29", reason: "Two cakes damaged in transit", lines: [{ invoiceLineId: cakeLine.id, qty: "2" }] });
  // Pipeline documents.
  const qLines = [{ itemId: it.cake, qty: "30", rate: "620" }, { itemId: it.cookies, qty: "200", rate: "170" }];
  const quote = await post("/quotations", { customerId: acc.bengaluru, date: "2026-09-26", lines: qLines });
  await post("/quotations", { customerId: acc.hotel, date: "2026-10-01", lines: [{ itemId: it.catering, qty: "1", rate: "45000" }] });
  await post("/sales-orders", { customerId: acc.bengaluru, quotationId: quote.id, date: "2026-09-28", lines: qLines });
  await post("/sales-orders", { customerId: acc.dmart, date: "2026-10-01", lines: [{ itemId: it.rusk, qty: "300", rate: "58" }] });

  // ---- café POS ----------------------------------------------------------------------------------------
  step("café counter: tables, bills and an open order");
  await put("/pos/settings", { pricesIncludeTax: true, loyaltyEnabled: true, loyaltyPointsPer100: 2, loyaltyPointValue: "0.5", loyaltyMaxRedeemPct: "20", restaurant: true });
  const terminal = (await post("/pos/terminals", { name: "Café counter", warehouseId: cafe })).id;
  const tables: string[] = [];
  for (let n = 1; n <= 6; n++) tables.push((await post("/pos/tables", { name: `T${n}`, area: n <= 4 ? "Inside" : "Terrace", seats: n <= 4 ? 4 : 2 })).id);
  // Café stock lives in the café store.
  await post("/stock-journals", { kind: "transfer", date: "2026-09-30", lines: [{ itemId: it.milk, warehouseId: main, toWarehouseId: cafe, qty: "60" }, { itemId: it.sugar, warehouseId: main, toWarehouseId: cafe, qty: "20" }] });
  await post("/pos/sessions", { terminalId: terminal, openingCash: "2000" });
  const menu = [it.coffee, it.sandwich, it.pastry];
  for (let n = 0; n < 12; n++) {
    const lines = [{ itemId: pick(menu), qty: String(between(1, 3)) }, { itemId: it.coffee, qty: "1" }];
    const mode = pick(["cash", "upi", "upi", "card"]);
    const prices: Record<string, number> = { [it.coffee!]: 60, [it.sandwich!]: 120, [it.pastry!]: 90 };
    const total = lines.reduce((sum, l) => sum + prices[l.itemId]! * Number(l.qty), 0);
    await post("/pos/bills", {
      terminalId: terminal, ...(n % 3 === 0 ? { customerPhone: `98${between(10000000, 99999999)}`, customerName: pick(["Rohan", "Sneha", "Imran", "Kavya"]) } : {}),
      lines, payments: [{ mode, amount: String(total), ...(mode !== "cash" ? { reference: String(between(1000, 9999)) } : {}) }],
    });
  }
  const order = (await post("/pos/orders", { terminalId: terminal, tableId: tables[1], covers: 3 })).id;
  await post(`/pos/orders/${order}/kots`, { lines: [{ itemId: it.coffee, qty: "3", note: "One without sugar" }, { itemId: it.sandwich, qty: "2" }] });

  // ---- HR and payroll ----------------------------------------------------------------------------------
  step("staff, attendance, leave and three payroll runs");
  await put("/payroll/settings", { tan: "PNEG12345B" });
  await post("/shifts", { name: "Day", startTime: "09:00", endTime: "18:00", graceMinutes: 10, fullDayMinutes: 480, halfDayMinutes: 240, isDefault: true });
  await post("/holidays", { date: "2026-08-15", name: "Independence Day" });
  await post("/holidays", { date: "2026-09-14", name: "Ganesh Chaturthi" });
  await post("/holidays", { date: "2026-10-02", name: "Gandhi Jayanti" });
  const staff = [
    { name: "Ravi Kulkarni", nameHi: "रवि कुलकर्णी", gender: "male", department: "Production", designation: "Head baker", basic: "18000", hra: "7200", other: "4800", uan: "100200300400", bank: true },
    { name: "Meera Patil", nameHi: "मीरा पाटिल", gender: "female", department: "Café", designation: "Café supervisor", basic: "9000", hra: "3600", other: "2400", esi: "1234567890", bank: true },
    { name: "Arjun Shinde", nameHi: "अर्जुन शिंदे", gender: "male", department: "Sales", designation: "Sales executive", basic: "22000", hra: "8800", other: "9200", bank: true },
    { name: "Fatima Shaikh", nameHi: "फ़ातिमा शेख़", gender: "female", department: "Accounts", designation: "Accountant", basic: "20000", hra: "8000", other: "6000", bank: true },
    { name: "Suresh Pawar", nameHi: "सुरेश पवार", gender: "male", department: "Production", designation: "Baker", basic: "8000", hra: "3200", other: "1800", esi: "1234567891", bank: false },
    { name: "Lata More", nameHi: "लता मोरे", gender: "female", department: "Café", designation: "Barista", basic: "7500", hra: "3000", other: "1500", esi: "1234567892", bank: false },
  ];
  const emp: string[] = [];
  for (const [n, p] of staff.entries()) {
    emp.push((await post("/employees", {
      name: p.name, nameHi: p.nameHi, gender: p.gender, joinedOn: n < 4 ? "2025-06-01" : "2026-04-15", workState: "27", department: p.department, designation: p.designation,
      phone: `98${String(22000000 + n * 1111111).slice(0, 8)}`, pan: ["ABCPK1234F", "BCDPP2345G", "CDEPS3456H", "DEFPS4567J", "EFGPP5678K", "FGHPM6789L"][n],
      ...(p.uan ? { uan: p.uan } : {}), ...(p.esi ? { esiNumber: p.esi } : {}),
      ...(p.bank ? { paymentMode: "bank", bankName: "HDFC Bank", bankIfsc: "HDFC0001234", bankAccount: `501000${12345678 + n}` } : { paymentMode: "cash" }),
      costPerHour: String(Math.round(Number(p.basic) * 2 / 26 / 8)),
      components: [
        { code: "BASIC", name: "Basic", monthly: p.basic, pfWage: true },
        { code: "HRA", name: "HRA", monthly: p.hra, hra: true },
        { code: "SPL", name: "Special allowance", monthly: p.other },
      ],
    })).id);
  }
  const leaveTypes: { id: string; code: string }[] = await get("/leave-types");
  const lt = (code: string) => leaveTypes.find((l) => l.code === code)!.id;
  const leave = await post("/leave-requests", { employeeId: emp[1], leaveTypeId: lt("CL"), fromDate: "2026-08-20", toDate: "2026-08-21", reason: "Family function" });
  await post(`/leave-requests/${leave.id}/approve`);
  const sick = await post("/leave-requests", { employeeId: emp[4], leaveTypeId: lt("SL"), fromDate: "2026-09-08", toDate: "2026-09-09", reason: "Fever" });
  await post(`/leave-requests/${sick.id}/approve`);
  await post("/leave-requests", { employeeId: emp[2], leaveTypeId: lt("EL"), fromDate: "2026-10-19", toDate: "2026-10-23", reason: "Diwali trip home" }); // waiting for approval
  await put("/attendance", { entries: [
    { employeeId: emp[5], date: "2026-09-03", status: "absent" },
    { employeeId: emp[4], date: "2026-09-17", status: "half_day" },
    { employeeId: emp[0], date: "2026-07-22", status: "absent" },
  ] });
  for (const period of ["2026-07", "2026-08", "2026-09"]) {
    const run = await post("/payroll-runs", { period });
    await post(`/payroll-runs/${run.id}/finalize`);
    const [y, mo] = period.split("-").map(Number);
    const lastDay = new Date(Date.UTC(y!, mo!, 0)).toISOString().slice(0, 10);
    await post(`/payroll-runs/${run.id}/pay`, { accountId: acc.hdfc, date: lastDay });
  }

  // ---- fixed assets ------------------------------------------------------------------------------------
  step("fixed assets and depreciation");
  const plant = (await post("/assets/classes", { preset: "plant_machinery" })).id;
  const vehicles = (await post("/assets/classes", { preset: "vehicles" })).id;
  const computers = (await post("/assets/classes", { preset: "computers" })).id;
  const furniture = (await post("/assets/classes", { preset: "furniture" })).id;
  await post("/assets", { classId: plant, name: "Deck oven (3 deck)", purchaseDate: "2024-04-10", cost: "650000", acquisition: "opening", openingAccumulated: "123500", location: "Bhosari" });
  await post("/assets", { classId: plant, name: "Planetary mixer 40L", purchaseDate: "2025-01-15", cost: "180000", acquisition: "opening", openingAccumulated: "14250", location: "Bhosari" });
  await post("/assets", { classId: vehicles, name: "Tata Ace delivery van", purchaseDate: "2025-04-01", cost: "720000", acquisition: "opening", openingAccumulated: "89000", location: "Pune" });
  await post("/assets", { classId: computers, name: "Dell Vostro laptop", purchaseDate: "2026-06-12", cost: "58000", acquisition: "supplier", accountId: acc.croma, gstRate: "18", invoiceRef: "SC/7781" });
  await post("/assets", { classId: furniture, name: "Café tables and chairs", purchaseDate: "2026-04-20", cost: "96000", acquisition: "opening", openingAccumulated: "0", location: "Café" });
  await post("/assets/depreciation", { from: "2026-04-01", to: "2026-09-30" });

  // ---- banking -----------------------------------------------------------------------------------------
  step("bank statement import and a rule");
  // September's statement: everything booked through HDFC that month, plus three lines nobody has
  // entered yet (bank charges, an electricity autopay, a customer's UPI) for testers to reconcile.
  const ledger = await get(`/reports/ledger/${acc.hdfc}?from=2026-09-01&to=2026-09-30`);
  const fmt = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(2, 4)}`;
  const money = (n: number) => `"${n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}"`;
  let balance = Number(ledger.opening);
  const rows = ["HDFC BANK Ltd.,,,,,,", "Date,Narration,Chq./Ref.No.,Value Dt,Withdrawal Amt.,Deposit Amt.,Closing Balance"];
  const line = (date: string, narration: string, ref: string, out: number, inn: number) => {
    balance += inn - out;
    rows.push(`${fmt(date)},${narration},${ref},${fmt(date)},${out ? money(out) : ""},${inn ? money(inn) : ""},${money(balance)}`);
  };
  for (const r of ledger.rows as { date: string; debit: string; credit: string; counterparts: string; number: string; type: string }[]) {
    const who = r.counterparts.toUpperCase().replace(/[^A-Z0-9 ]/g, "").slice(0, 30);
    const ref = `N${String(between(10 ** 9, 10 ** 10 - 1))}`;
    if (Number(r.debit) > 0) line(r.date, `NEFT CR-${who}`, ref, 0, Number(r.debit));
    else line(r.date, r.type === "payment" ? `NEFT DR-${who}` : `BULK PAYMENT-${who}`, ref, Number(r.credit), 0);
  }
  line("2026-09-30", "SMS CHARGES FOR SEP", "", 17.7, 0);
  line("2026-09-30", "MSEDCL ELECTRICITY BILL AUTOPAY", "", 8640, 0);
  line("2026-09-30", "UPI-HOTEL PANCHAVATI-PANCHAVATI@OKHDFC-627499991234", "627499991234", 0, 15000);
  await post(`/banking/accounts/${acc.hdfc}/statements`, { fileName: "hdfc-september.csv", csv: rows.join("\n") });
  if (acc.bank_charges) await post("/banking/rules", { contains: "sms charges", direction: "out", accountId: acc.bank_charges, narration: "SMS alert charges" });

  // ---- expenses and projects ---------------------------------------------------------------------------
  step("expense claims and a catering project");
  const cats: { id: string; name: string }[] = await get("/expenses/categories");
  const cat = (word: string) => (cats.find((c) => c.name.toLowerCase().includes(word)) ?? cats[0]!).id;
  const claim1 = await post("/expenses/claims", { employeeId: emp[2], date: "2026-09-12", title: "Client visit, Kolhapur", submit: true, lines: [{ date: "2026-09-11", categoryId: cat("travel"), amount: "450" }, { date: "2026-09-11", categoryId: cat("meal"), amount: "320" }] });
  await post(`/expenses/claims/${claim1.id}/approve`);
  await post(`/expenses/claims/${claim1.id}/pay`, { date: "2026-09-20", accountId: acc.cash ?? acc.hdfc });
  await post("/expenses/claims", { employeeId: emp[1], date: "2026-09-28", title: "Café supplies from market", submit: true, lines: [{ date: "2026-09-27", categoryId: cat("travel"), amount: "180" }] });
  await post("/expenses/claims", { employeeId: emp[0], date: "2026-10-01", title: "Oven repair visit (draft)", lines: [{ date: "2026-09-30", categoryId: cat("travel"), amount: "260" }] });
  const project = await post("/projects", { name: "Diwali gift hampers – Hotel Panchavati", customerId: acc.hotel, billing: "fixed", contractValue: "120000", billingItemId: it.catering, budgetCost: "70000", budgetHours: "80" });
  await post(`/projects/${project.id}/milestones`, { name: "Advance on order", amount: "40000", dueOn: "2026-10-05" });
  await post(`/projects/${project.id}/milestones`, { name: "Delivery of 300 hampers", amount: "80000", dueOn: "2026-11-05" });
  for (const [e, d, h] of [[0, "2026-09-24", "6"], [2, "2026-09-25", "4"], [0, "2026-09-29", "5"]] as const) {
    await post("/timesheets", { projectId: project.id, employeeId: emp[e], date: d, hours: h });
  }

  // ---- CRM ---------------------------------------------------------------------------------------------
  step("leads and follow-ups");
  const leads = [
    { name: "Ritu Jain", organisation: "Jain Caterers", phone: "+91 99887 76655", source: "indiamart", stage: "qualified", value: "50000", city: "Pune" },
    { name: "Vikram Desai", organisation: "Desai Weddings", phone: "9822012345", source: "referral", stage: "proposal", value: "180000", city: "Mumbai" },
    { name: "Neha Kapoor", organisation: "Kapoor Corporate Gifts", phone: "9765012345", source: "website", stage: "new", value: "75000", city: "Pune" },
    { name: "Anil Gupta", organisation: "Gupta Supermarket", phone: "9890012345", source: "walk_in", stage: "contacted", value: "240000", city: "Nagpur" },
  ];
  for (const [n, l] of leads.entries()) {
    const lead = await post("/crm/leads", l);
    await post("/crm/activities", { leadId: lead.id, kind: n % 2 ? "meeting" : "call", subject: n % 2 ? "Tasting session at the café" : "Call back with price list", dueAt: new Date(Date.UTC(2026, 9, 3 + n * 2, 5, 30)).toISOString() });
  }

  // ---- team: one login per role ------------------------------------------------------------------------
  step("team members, one per role");
  const roles: { id: string; key: string; name: string }[] = await get("/roles");
  const [local, domain] = email.split("@");
  const team: string[] = [];
  for (const r of roles.filter((x) => x.key && x.key !== "owner")) {
    const memberEmail = `${local}+${r.key}@${domain}`;
    const inv = await post("/invitations", { email: memberEmail, roleId: r.id });
    const token = inv.inviteUrl.split("/invite/")[1];
    await call("POST", "/invitations/accept", { token, name: `${r.name} (demo)`, password }, false);
    team.push(`${r.name.padEnd(14)} ${memberEmail}`);
  }

  console.log(`\nDone. "${business}" is ready (books from 1 April 2026, activity to early October 2026).\n`);
  console.log(`  Owner          ${email}`);
  for (const line of team) console.log(`  ${line}`);
  console.log(`\n  Password for all of them: ${arg("password") ? "the one you passed with --password" : "DEV_DEMO_PASSWORD from .env (or .env.example)"}`);
  console.log(`  Sign in at ${process.env.WEB_ORIGIN ?? "http://localhost:3100"}/login\n`);
} finally {
  await shutdown();
}
