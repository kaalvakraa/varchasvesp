import { withTimeout } from "../lib/resilience.js";
import { MAX_WHATSAPP_PDF_BYTES, MessageDeferred, MessageRejected } from "./messaging.js";

export type InvoicePdfRenderer = (url: string, invoiceId: string) => Promise<Buffer>;

/** Print the same document the buyer sees, using a throwaway browser context. */
export const renderInvoicePdf: InvoicePdfRenderer = async (url, invoiceId) => {
  const target = URL.parse(url);
  const configuredOrigin = URL.parse(process.env.INVOICE_PDF_ORIGIN ?? "")?.origin;
  const allowedHttp = target?.protocol === "http:"
    && (target.origin === configuredOrigin || ["localhost", "127.0.0.1", "[::1]"].includes(target.hostname));
  if (!target || target.username || target.password || (target.protocol !== "https:" && !allowedHttp)) {
    throw new MessageRejected("invoice_pdf_origin_invalid");
  }
  let bytes: Buffer;
  try {
    bytes = await withTimeout(async (signal) => {
      const { chromium } = await import("playwright-core");
      const executablePath = process.env.INVOICE_PDF_BROWSER?.trim();
      const browser = await chromium.launch({ headless: true, chromiumSandbox: true, timeout: 8_000,
        ...(executablePath ? { executablePath } : process.platform === "win32" ? { channel: "msedge" } : {}),
      });
      const stop = () => { void browser.close().catch(() => undefined); };
      try {
        signal.throwIfAborted();
        signal.addEventListener("abort", stop, { once: true });
        const context = await browser.newContext({ acceptDownloads: false, serviceWorkers: "block" });
        await context.route("**/*", (route) => {
          const request = route.request();
          const destination = new URL(request.url());
          if (destination.origin !== target.origin || (request.isNavigationRequest() && destination.href !== target.href)) return route.abort();
          return route.continue();
        });
        await context.routeWebSocket("**/*", (socket) => socket.close());
        const page = await context.newPage();
        const response = await page.goto(target.href, { waitUntil: "load", timeout: 12_000 });
        if (!response?.ok() || page.url() !== target.href) throw new Error("invoice_print_unavailable");
        const marker = page.locator("[data-invoice-print-id]");
        if (await marker.getAttribute("data-invoice-print-id", { timeout: 4_000 }) !== invoiceId) throw new Error("invoice_print_mismatch");
        await page.evaluate("document.fonts.ready.then(() => true)");
        return await page.pdf({ format: "A4", preferCSSPageSize: true, printBackground: true, displayHeaderFooter: false });
      } finally {
        signal.removeEventListener("abort", stop);
        await browser.close().catch(() => undefined);
      }
    }, 25_000);
  } catch {
    // Browser diagnostics can include the bearer URL. Keep only a safe error code in the outbox.
    throw new MessageDeferred("invoice_pdf_render_failed");
  }
  if (bytes.length > MAX_WHATSAPP_PDF_BYTES) throw new MessageRejected("invoice_pdf_too_large");
  return bytes;
};
