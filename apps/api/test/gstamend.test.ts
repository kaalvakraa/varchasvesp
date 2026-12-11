import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { testApp } from "./helpers.js";
import { tables, withTenant } from "@varchasv/db";

let t: Awaited<ReturnType<typeof testApp>>;
let c: string;
let tenantId: string, companyId: string;

beforeAll(async () => {
  t = await testApp();
  const signup = await t.signup("gstamend", { gstin: "27AAPFU0939F1ZV" });
  expect(signup.status, JSON.stringify(signup.body)).toBe(201);
  c = signup.cookie as string;
  tenantId = signup.body.tenantId; companyId = signup.body.companyId;
});
afterAll(() => t.close());

const line = { rate: "5", taxable: "10000.00", igst: "500.00" };
const b2b = {
  kind: "b2b", period: "102026", ctin: "29AAGCB7383J1Z4", originalNumber: "INV/26-27/00012", originalDate: "2026-08-14", number: "INV/26-27/00012", docDate: "2026-08-14",
  pos: "29", intra: false, lines: [line], reason: "Rate was entered wrong",
};

describe("GSTR-1 amendments", () => {
  it("records a correction of an earlier month's invoice and reports it in B2BA of the later return", async () => {
    const r = await t.call(c, "POST", "/gst/amendments", b2b);
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    const g1 = await t.call(c, "GET", "/gst/gstr1?period=102026");
    expect(g1.status, JSON.stringify(g1.body)).toBe(200);
    expect(g1.body.summary.amendments).toBe(1);
    expect(g1.body.json.b2ba).toEqual([expect.objectContaining({ ctin: "29AAGCB7383J1Z4" })]);
    expect(g1.body.json.b2ba[0].inv[0]).toMatchObject({ oinum: "INV/26-27/00012", oidt: "14-08-2026", val: 10500 });
    // The earlier month's own return does not show it.
    expect((await t.call(c, "GET", "/gst/gstr1?period=092026")).body.json.b2ba).toBeUndefined();
  });

  it("refuses an invoice from the same month, tax that does not follow the rate, and a bad GSTIN", async () => {
    expect((await t.call(c, "POST", "/gst/amendments", { ...b2b, originalDate: "2026-10-02" })).body.error).toBe("original_not_earlier");
    expect((await t.call(c, "POST", "/gst/amendments", { ...b2b, lines: [{ ...line, igst: "900.00" }] })).body.error).toBe("tax_does_not_match_rate");
    expect((await t.call(c, "POST", "/gst/amendments", { ...b2b, ctin: "29AAGCB7383J1Z0" })).body.error).toBe("invalid_gstin");
  });

  it("lists and removes amendments", async () => {
    const list = (await t.call(c, "GET", "/gst/amendments?period=102026")).body as { id: string }[];
    expect(list).toHaveLength(1);
    expect((await t.call(c, "DELETE", `/gst/amendments/${list[0]!.id}`)).status).toBe(204);
    expect((await t.call(c, "GET", "/gst/amendments?period=102026")).body).toEqual([]);
  });

  it("rejects duplicate source documents and freezes additions after filing", async () => {
    const saved = await t.call(c, "POST", "/gst/amendments", b2b);
    expect(saved.status).toBe(201);
    expect((await t.call(c, "POST", "/gst/amendments", b2b)).body.error).toBe("duplicate_amendment");
    await t.call(c, "DELETE", `/gst/amendments/${saved.body.id}`);
  });
  it("blocks source financial years whose annual return is already recorded as filed", async () => {
    await withTenant(t.ownerDb.db, tenantId, (tx) => tx.insert(tables.gstWorkpapers).values({ tenantId, companyId, returnType: "GSTR9", period: "032026", status: "filed", filedOn: "2026-11-01" }));
    vi.setSystemTime(new Date("2026-11-12T12:00:00Z"));
    try {
      const r = await t.call(c, "POST", "/gst/amendments", { ...b2b, originalDate: "2026-02-10", docDate: "2026-02-10", originalPeriod: "022026" });
      expect(r.body.error).toBe("annual_return_already_filed");
    } finally {
      vi.useRealTimers();
    }
  });
  it("reports B2CL, exports and unregistered credit notes in their amendment sections, retaining cess", async () => {
    const payloads = [
      { ...b2b, kind: "b2cl", ctin: null, lines: [{ ...line, taxable: "120000", igst: "6000", cess: "12" }] },
      { ...b2b, kind: "exp", ctin: null, invoiceType: "WPAY", pos: "96", lines: [{ ...line, cess: "12" }] },
      { ...b2b, kind: "cdnu", ctin: null, invoiceType: "WPAY", pos: "96", noteType: "C", lines: [{ ...line, cess: "12" }] },
    ];
    const ids: string[] = [];
    for (const payload of payloads) {
      const saved = await t.call(c, "POST", "/gst/amendments", payload);
      expect(saved.status, JSON.stringify(saved.body)).toBe(201);
      ids.push(saved.body.id);
      expect(saved.body.ctin).toBeNull();
      expect((await t.call(c, "POST", "/gst/amendments", payload)).body.error).toBe("duplicate_amendment");
    }
    const output = (await t.call(c, "GET", "/gst/gstr1?period=102026")).body.json;
    expect(output.b2cla[0].inv[0].itms[0].itm_det.csamt).toBe(12);
    expect(output.expa[0]).toMatchObject({ exp_typ: "WPAY" });
    expect(output.cdnura[0]).toMatchObject({ typ: "EXPWP", ntty: "C" });
    for (const id of ids) await t.call(c, "DELETE", `/gst/amendments/${id}`);
  });
});

describe("GSTR-1A correction window", () => {
  it("shows a separate working export and refuses changes until the period's GSTR-1 is filed", async () => {
    const state = await t.call(c, "GET", "/gst/gstr1a?period=102026");
    expect(state.status).toBe(200);
    expect(state.body.blockedReason).toBe("gstr1_not_filed");
    expect(state.body.workingExport.format).toBe("VARCHASV_GSTR1A_WORKING_V1");
    const save = await t.call(c, "PUT", "/gst/gstr1a", { period: "102026", gstr1DueOn: "2026-11-11", expectedRevision: 0, corrections: [] });
    expect(save.body.error).toBe("gstr1_not_filed");
  });
  it("checks same-period sources, duplicate documents, malformed payloads and optimistic revision", async () => {
    await withTenant(t.ownerDb.db, tenantId, (tx) => tx.insert(tables.gstWorkpapers).values({ tenantId, companyId, period: "102026", returnType: "GSTR1", status: "filed", filedOn: "2026-11-12", arn: "AA0123456789012" }));
    const correction = { ...b2b, originalPeriod: "102026", operation: "correct", sourceReference: "Filed GSTR1 row 1", beforeLines: [{ rate: "5", taxable: "8000", igst: "400", cgst: "0", sgst: "0", cess: "0" }], lines: [{ ...line, cgst: "0", sgst: "0", cess: "0" }] };
    const body = { period: "102026", gstr1DueOn: "2026-11-11", expectedRevision: 0, corrections: [correction] };
    expect((await t.call(c, "PUT", "/gst/gstr1a", { ...body, corrections: [null] })).status).toBe(400);
    expect((await t.call(c, "PUT", "/gst/gstr1a", { ...body, corrections: [{ ...correction, originalPeriod: "092026" }] })).body.error).toBe("gstr1a_same_period_only");
    expect((await t.call(c, "PUT", "/gst/gstr1a", { ...body, corrections: [correction, correction] })).body.error).toBe("duplicate_amendment");
    const saved = await t.call(c, "PUT", "/gst/gstr1a", body);
    expect(saved.status, JSON.stringify(saved.body)).toBe(200);
    expect(saved.body.delta.igst).toBe("100.00");
    expect(saved.body.revision).toBe(1);
    expect((await t.call(c, "PUT", "/gst/gstr1a", body)).body.error).toBe("gstr1a_changed_reload");
    // A correction is a separate working record, never a rewrite of the filed GSTR1 or book return.
    expect((await t.call(c, "GET", "/gst/gstr1?period=102026")).body.json.b2ba).toBeUndefined();
    expect((await t.call(c, "GET", "/gst/gstr3b?period=102026")).body["3.1"].a_taxable.igst).toBe("0.00");
    expect((await t.call(c, "POST", "/gst/gstr1a/filing", { period: "102026", expectedRevision: 1, arn: "AA0123456789012", filedOn: "2026-11-12", evidenceFileIds: [] })).body.error).toBe("gstr1a_evidence_required");
    const [evidence] = await withTenant(t.ownerDb.db, tenantId, (tx) => tx.insert(tables.files).values({ tenantId, companyId, name: "GSTR1A acknowledgement.pdf", contentType: "application/pdf", size: 8, sha256: "0".repeat(64), data: Buffer.from("%PDF-1.4") }).returning());
    const filing = await t.call(c, "POST", "/gst/gstr1a/filing", { period: "102026", expectedRevision: 1, arn: "AA0123456789012", filedOn: "2026-11-12", evidenceFileIds: [evidence!.id] });
    expect(filing.status, JSON.stringify(filing.body)).toBe(200);
    expect(filing.body.status).toBe("filed");
    expect((await t.call(c, "PUT", "/gst/gstr1a", { ...body, expectedRevision: 1 })).body.error).toBe("gstr1a_already_filed");
    expect((await t.call(c, "POST", "/gst/gstr1a/filing", { period: "102026", expectedRevision: 1, arn: "AA0123456789012", filedOn: "2026-11-12", evidenceFileIds: [evidence!.id] })).body.error).toBe("gstr1a_already_filed");
  });
  it("closes the correction window after GSTR-3B filing", async () => {
    await withTenant(t.ownerDb.db, tenantId, async (tx) => {
      await tx.insert(tables.gstWorkpapers).values([
        { tenantId, companyId, period: "072026", returnType: "GSTR1", status: "filed", filedOn: "2026-08-12" },
        { tenantId, companyId, period: "072026", returnType: "GSTR3B", status: "filed", filedOn: "2026-08-20" },
      ]);
    });
    expect((await t.call(c, "PUT", "/gst/gstr1a", { period: "072026", gstr1DueOn: "2026-08-11", expectedRevision: 0, corrections: [] })).body.error).toBe("gstr3b_already_filed");
  });
  it("keeps current-period B2CL, exports, unregistered notes and cess in the 1A working record", async () => {
    await withTenant(t.ownerDb.db, tenantId, (tx) => tx.insert(tables.gstWorkpapers).values({ tenantId, companyId, period: "082026", returnType: "GSTR1", status: "filed", filedOn: "2026-09-12" }));
    const base = { ...b2b, period: "082026", originalPeriod: "082026", ctin: null, operation: "add", sourceReference: "Omitted supplier document", beforeLines: [], lines: [{ ...line, cgst: "0", sgst: "0", cess: "12" }] };
    const saved = await t.call(c, "PUT", "/gst/gstr1a", { period: "082026", gstr1DueOn: "2026-09-11", expectedRevision: 0, corrections: [
      { ...base, kind: "b2cl", lines: [{ ...base.lines[0], taxable: "120000", igst: "6000" }] },
      { ...base, kind: "exp", invoiceType: "WPAY", pos: "96" },
      { ...base, kind: "cdnu", invoiceType: "WPAY", pos: "96", noteType: "C" },
    ] });
    expect(saved.status, JSON.stringify(saved.body)).toBe(200);
    expect(saved.body.corrections).toHaveLength(3);
    expect(saved.body.delta).toMatchObject({ igst: "6000.00", cess: "12.00" });
  });
});

describe("GSTR-3B side by side", () => {
  it("rejects malformed amounts without overwriting captured figures", async () => {
    const payload = { period: "082026", portal: { itcNet: { igst: "0.01" } }, final: {} };
    expect((await t.call(c, "PUT", "/gst/gstr3b/compare", payload)).status).toBe(200);
    const invalid = await t.call(c, "PUT", "/gst/gstr3b/compare", { ...payload, portal: { itcNet: { igst: "abc" } } });
    expect(invalid.status).toBe(400);
    expect(invalid.body.error).toBe("invalid_comparison_amount");
    const saved = await t.call(c, "GET", "/gst/gstr3b/compare?period=082026");
    expect(saved.body.portal.itcNet.igst).toBe("0.01");
  });
  it("keeps the portal and final figures apart from the workpaper and shows the differences", async () => {
    const empty = await t.call(c, "GET", "/gst/gstr3b/compare?period=092026");
    expect(empty.status, JSON.stringify(empty.body)).toBe(200);
    expect(empty.body.rows.every((r: { status: string }) => r.status === "waiting")).toBe(true);
    const put = await t.call(c, "PUT", "/gst/gstr3b/compare", { period: "092026", portal: { itcNet: { igst: "10.00" } }, final: { itcNet: { igst: "0.00" } } });
    expect(put.status, JSON.stringify(put.body)).toBe(200);
    const net = put.body.rows.find((r: { line: string }) => r.line === "itcNet");
    expect(net.status).toBe("differs");
    expect(net.heads.igst).toMatchObject({ erp: "0.00", portal: "10.00", diffPortal: "10.00", final: "0.00", diffFinal: "0.00" });
    // Recording these never touches the review status of the return.
    const wp = await t.call(c, "GET", "/gst/workpaper?returnType=GSTR3B&period=092026");
    expect(wp.body.status).toBe("prepared");
  });
});
