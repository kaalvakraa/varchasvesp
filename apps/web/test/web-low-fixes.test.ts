import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";

const root = join(__dirname, "..");
const read = (rel: string) => readFileSync(join(root, rel), "utf8");
const en = JSON.parse(readFileSync(join(root, "../../packages/i18n/messages/en.json"), "utf8")) as Record<string, unknown>;

describe("QA-A-005: SalesList empty state matches entity name", () => {
  it("uses per-kind sales.<kind>.empty keys instead of vouchers.empty", () => {
    const src = read("components/sales/SalesList.tsx");
    expect(src).not.toContain('t("vouchers.empty")');
    expect(src).toContain("t(`sales.${kind}.empty`)");
    const sales = en.sales as Record<string, { empty?: string }>;
    for (const kind of ["quotations", "proformas", "orders", "deliveries", "invoices", "creditNotes"]) {
      expect(sales[kind]?.empty, `sales.${kind}.empty`).toBeTruthy();
      expect(sales[kind]?.empty).not.toBe("No vouchers in this period.");
    }
  });
});

describe("QA-A-006: hard-coded English labels moved to i18n catalogue", () => {
  it("localizes ApproveSalesOrder, Shell tour button, and CRM communications/inbox/collections", () => {
    expect(read("components/sales/ApproveSalesOrder.tsx")).not.toContain(">Approve order<");
    expect(read("components/Shell.tsx")).not.toContain("Take a tour");
    expect(read("components/crm/CollectionQueue.tsx")).toContain("useTranslations");
    expect(read("components/crm/MessageInbox.tsx")).toContain("useTranslations");
    const comms = read("components/crm/Communications.tsx");
    expect(comms).not.toContain('? "Inbox" :');
    expect(comms).not.toContain('? "Collections" :');
    expect(comms).not.toContain('"Restricted message"');
  });
});

describe("QA-A-007: remove icon buttons have >= 44 px tap target", () => {
  it("gives Tailoring and Schemes remove buttons min-h-11 min-w-11", () => {
    const tailoring = read("components/pos/Tailoring.tsx");
    const schemes = read("components/pos/Schemes.tsx");
    const tailoringBtns = tailoring.split("\n").filter((l) => l.includes('title={t("common.remove")}'));
    const schemesBtns = schemes.split("\n").filter((l) => l.includes('title={t("common.remove")}'));
    expect(tailoringBtns.length).toBeGreaterThan(0);
    expect(schemesBtns.length).toBeGreaterThan(0);
    for (const btn of [...tailoringBtns, ...schemesBtns]) {
      expect(btn).toContain("min-h-11");
      expect(btn).toContain("min-w-11");
    }
  });
});

describe("DEV-016: logout checks response and clears retry storage", () => {
  it("clears varchasv:request:* keys on success and stays on error", async () => {
    const { clearRetryStorage } = await import("../lib/retry-request");
    const { performLogout } = await import("../lib/logout");

    const store = new Map<string, string>([
      ["varchasv:request:abc", '{"key":"1","payload":"2"}'],
      ["varchasv:request:def", '{"key":"3","payload":"4"}'],
      ["varchasv.pos.browse", "1"],
    ]);
    const storage = {
      get length() { return store.size; },
      key: (i: number) => [...store.keys()][i] ?? null,
      removeItem: (k: string) => { store.delete(k); },
    };

    const onSuccessFail = vi.fn();
    const onErrorFail = vi.fn();
    const ok500 = await performLogout(
      async () => new Response(null, { status: 500 }),
      storage,
      onSuccessFail,
      onErrorFail,
    );
    expect(ok500).toBe(false);
    expect(onSuccessFail).not.toHaveBeenCalled();
    expect(onErrorFail).toHaveBeenCalledTimes(1);
    expect(store.has("varchasv:request:abc")).toBe(true);

    const onSuccessNet = vi.fn();
    const onErrorNet = vi.fn();
    const okNet = await performLogout(
      async () => { throw new Error("offline"); },
      storage,
      onSuccessNet,
      onErrorNet,
    );
    expect(okNet).toBe(false);
    expect(onSuccessNet).not.toHaveBeenCalled();
    expect(onErrorNet).toHaveBeenCalledTimes(1);

    const onSuccessOk = vi.fn();
    const onErrorOk = vi.fn();
    const ok200 = await performLogout(
      async () => new Response(null, { status: 200 }),
      storage,
      onSuccessOk,
      onErrorOk,
    );
    expect(ok200).toBe(true);
    expect(onSuccessOk).toHaveBeenCalledTimes(1);
    expect(onErrorOk).not.toHaveBeenCalled();
    expect(store.has("varchasv:request:abc")).toBe(false);
    expect(store.has("varchasv:request:def")).toBe(false);
    expect(store.has("varchasv.pos.browse")).toBe(true);

    // Direct helper test
    store.set("varchasv:request:ghi", "x");
    clearRetryStorage(storage);
    expect(store.has("varchasv:request:ghi")).toBe(false);
  });
});

describe("DEV-015: demo-entry rejects protocol-relative and backslash redirects", () => {
  it("allows only same-origin relative paths", async () => {
    const { safeDemoRedirect } = await import("../lib/demo-redirect");
    expect(safeDemoRedirect("//evil.example")).toBe("/dashboard");
    expect(safeDemoRedirect("/\\evil.example")).toBe("/dashboard");
    expect(safeDemoRedirect("https://evil.example")).toBe("/dashboard");
    expect(safeDemoRedirect("/")).toBe("/dashboard");
    expect(safeDemoRedirect("/login")).toBe("/dashboard");
    expect(safeDemoRedirect("/sales/invoices?from=2026-04-01")).toBe("/sales/invoices?from=2026-04-01");
    expect(read("app/demo-entry/route.ts")).toContain("safeDemoRedirect");
  });
});

