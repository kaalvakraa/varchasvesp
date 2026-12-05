import { afterEach, describe, expect, it, vi } from "vitest";

const { launch } = vi.hoisted(() => ({ launch: vi.fn() }));
vi.mock("playwright-core", () => ({ chromium: { launch } }));

import { renderInvoicePdf } from "../src/integrations/invoice-pdf.js";

describe("invoice PDF render origin", () => {
  afterEach(() => {
    launch.mockReset();
    vi.unstubAllEnvs();
  });

  it("allows the configured Compose web origin and retains the Chromium sandbox", async () => {
    vi.stubEnv("INVOICE_PDF_ORIGIN", "http://web:3100");
    launch.mockRejectedValue(new Error("browser unavailable"));

    await expect(renderInvoicePdf("http://web:3100/b/token", "invoice")).rejects.toThrow("invoice_pdf_render_failed");
    expect(launch).toHaveBeenCalledWith(expect.objectContaining({ chromiumSandbox: true }));
  });

  it.each(["http://web:3101/b/token", "http://other:3100/b/token", "http://operator@web:3100/b/token"])(
    "rejects an untrusted HTTP target %s before opening Chromium",
    async (target) => {
      vi.stubEnv("INVOICE_PDF_ORIGIN", "http://web:3100");
      await expect(renderInvoicePdf(target, "invoice")).rejects.toThrow("invoice_pdf_origin_invalid");
      expect(launch).not.toHaveBeenCalled();
    },
  );
});
