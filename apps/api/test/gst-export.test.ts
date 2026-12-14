import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import JSZip from "jszip";
import { gstr1OfflineSheets } from "@varchasv/domain";
import { testApp } from "./helpers.js";
import { exportPeriods } from "../src/services/gst-export.js";
import { threeBInputs } from "../src/services/gst-utility.js";

let t: Awaited<ReturnType<typeof testApp>>;
let owner: string;
const previous = process.env.VARCHASV_BACKUP_DIR;
beforeAll(async () => {
  process.env.VARCHASV_BACKUP_DIR = await mkdtemp(join(tmpdir(), "gst-returns-"));
  t = await testApp();
  owner = (await t.signup("gstarchive", { gstin: "27AAPFU0939F1ZV" })).cookie;
});
afterAll(async () => {
  if (previous) process.env.VARCHASV_BACKUP_DIR = previous; else delete process.env.VARCHASV_BACKUP_DIR;
  await t.close();
});

describe("GST exports", () => {
  it.skipIf(!process.env.GST_TEMPLATE_DIR)("matches every supported worksheet and header in the GSTN V2.2 template", async () => {
    const template = await JSZip.loadAsync(await readFile(join(process.env.GST_TEMPLATE_DIR!, "gstr1.xlsx")));
    const strings = await template.file("xl/sharedStrings.xml")!.async("string");
    const labels = [...strings.matchAll(/<si>([\s\S]*?)<\/si>/g)].map(m => m[1]!.replace(/<[^>]*>/g, ""));
    const book = await template.file("xl/workbook.xml")!.async("string");
    const sheets = [...book.matchAll(/<sheet name="([^"]+)".*?r:id="rId(\d+)"/g)];
    const supported = gstr1OfflineSheets({}, "");
    expect(supported).toHaveLength(16);
    for (const sheet of supported) {
      const id = sheets.find(s => s[1] === sheet.title)?.[2];
      expect(id, sheet.title).toBeDefined();
      const xml = await template.file("xl/worksheets/sheet" + id + ".xml")!.async("string");
      const row = xml.match(/<row r="4"[^>]*>(.*?)<\/row>/)![1]!;
      const headers = [...row.matchAll(/<v>(\d+)<\/v>/g)].map(m => labels[Number(m[1])]);
      expect(sheet.columns.map(c => c.label), sheet.title).toEqual(headers);
    }
  }, 30000);
  it("requires quarter ends and includes all three months", () => {
    expect(exportPeriods("032026", true)).toEqual(["012026","022026","032026"]);
    expect(exportPeriods("092026", false)).toEqual(["092026"]);
    expect(() => exportPeriods("112026", true)).toThrow();
  });
  it("uses all three months for QRMP and refuses an incomplete quarter", async () => {
    const q = (await t.signup("quarterlyexport", { gstin: "27AAPFU0939F1ZV" })).cookie;
    const post = async (url: string, body: unknown) => (await t.call(q, "POST", url, body)).body;
    const groups = (await t.call(q, "GET", "/accounts/groups")).body;
    const setup = (await t.call(q, "GET", "/inventory/setup")).body;
    const buyer = await post("/accounts", { name: "Local buyer", groupId: groups.find((g: { key: string }) => g.key === "sundry_debtors").id, stateCode: "27" });
    const item = await post("/items", { name: "Shirt", hsn: "610510", gstRate: "5", uomId: setup.uoms.find((u: { code: string }) => u.code === "PCS").id });
    await post("/stock-journals", { kind: "opening", lines: [{ itemId: item.id, warehouseId: setup.warehouses[0].id, qty: "20", rate: "300" }] });
    for (const m of [10, 11, 12]) {
      const inv = await post("/sales-invoices", { customerId: buyer.id, date: "2026-" + m + "-02", lines: [{ itemId: item.id, qty: "1", rate: "500" }] });
      expect(inv.id).toBeTruthy();
    }
    expect((await t.call(q, "PUT", "/gst/work/settings", { qrmp: true })).status).toBe(200);
    expect((await t.call(q, "POST", "/gst/exports", { period: "112026", basis: "books", fy: 2025 })).status).toBe(400);
    const batch = await post("/gst/exports", { period: "122026", basis: "books", fy: 2025 });
    expect(batch.frequency).toBe("quarterly");
    const res = await t.app.inject({ method: "GET", url: "/gst/exports/" + batch.id, headers: { cookie: q } });
    const zip = await JSZip.loadAsync(res.rawPayload);
    const one = JSON.parse(await zip.file(/GSTR1_quarterly_.*json$/)[0]!.async("string"));
    expect(one.b2cs[0].txval).toBe(1500);
    expect(one.hsn.hsn_b2c[0].qty).toBe(3);
    if (process.env.GST_TEMPLATE_DIR) {
      const three = await JSZip.loadAsync(await zip.file(/GSTR3B_quarterly_.*xlsm$/)[0]!.async("nodebuffer"));
      expect(await three.file("xl/worksheets/sheet2.xml")!.async("string")).toMatch(/<c r="C11"[^>]*><v>1500<\/v>/);
      expect(await three.file("xl/worksheets/sheet2.xml")!.async("string")).toMatch(/<c r="C16"[^>]*><f>SUM\(C11:C15\)<\/f><v>1500<\/v>/);
    }
  }, 60000);
  it("prepares only tenant-scoped exports and preserves official workbook VBA", async () => {
    const body = { period: "122026", fy: 2025, basis: "books" };
    expect((await t.call("", "POST", "/gst/exports", body)).status).toBe(401);
    const first = await t.call(owner, "POST", "/gst/exports", body);
    expect(first.status, JSON.stringify(first.body)).toBe(200);
    expect(first.body.filename).toMatch(/^GST_monthly_\d{4}-\d\d-\d\d_122026.zip$/);
    const path = "/gst/exports/" + first.body.id;
    const other = (await t.signup("otherexport")).cookie;
    expect((await t.call(other, "GET", path)).status).toBe(404);
    const res = await t.app.inject({ method: "GET", url: path, headers: { cookie: owner } });
    expect(res.statusCode).toBe(200);
    const zip = await JSZip.loadAsync(res.rawPayload);
    expect(zip.file(/\.csv$/)).toHaveLength(6);
    expect(zip.file(/\.json$/)).toHaveLength(2);
    if (process.env.GST_TEMPLATE_DIR) {
      expect(first.body.warnings).toEqual([]);
      expect(zip.file(/\.xlsm$/)).toHaveLength(4);
      for (const entry of zip.file(/\.xlsm$/)) {
        const template = entry.name.split("/")[1]!.split("_")[0]!.toLowerCase() + ".xlsm";
        const source = await JSZip.loadAsync(await readFile(join(process.env.GST_TEMPLATE_DIR, template)));
        const result = await JSZip.loadAsync(await entry.async("nodebuffer"));
        const vba = "xl/vbaProject.bin";
        expect((await result.file(vba)!.async("nodebuffer")).equals(await source.file(vba)!.async("nodebuffer"))).toBe(true);
      }
    }
    const three = (await t.call(owner,"GET","/gst/gstr3b?period=122026")).body.json;
    three.inter_sup.comp_details = [{ pos: "29", txval: 100, iamt: 5 }];
    three.inter_sup.uin_details = [{ pos: "29", txval: 50, iamt: 2.5 }];
    expect(threeBInputs([three, three, three])[2]).toMatchObject({ G5: "2026-27", G6: "December", B88: "29-Karnataka", E88: 300, F88: 15, G88: 150, H88: 7.5 });
  }, 60000);
});
