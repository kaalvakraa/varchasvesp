// Run through the Playwright browser tool with an authenticated synthetic QA business.
// Uses the current page origin; does not post transactions or change real records.
async (page) => {
  const origin = new URL(page.url()).origin;
  const routes = ["/sales/invoices/new", "/sales/orders/new", "/sales/quotations/new", "/sales/proformas/new", "/sales/deliveries/new", "/sales/delivery-orders/new", "/sales/credit-notes", "/purchase/bills/new", "/purchase/orders/new", "/purchase/receipts/new", "/purchase/returns", "/accounts/vouchers/new", "/accounts/gst-jv", "/accounts/bill-receipt", "/inventory/transfers/new", "/inventory/journals/new", "/hr/employees/new", "/settings/company", "/pos/billing"];
  const results = [];
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 950 });
    for (const route of routes) {
      const response = await page.goto(origin + route);
      await page.locator("main h1").waitFor();
      if (width === 375) await page.waitForFunction(() => [...document.querySelectorAll("main table")].every(t => t.hasAttribute("data-phone") || t.hasAttribute("data-no-stack")));
      const result = await page.evaluate(({ route, status, width }) => ({
        route, status, width, documentWidth: document.documentElement.scrollWidth,
        heading: document.querySelector("main h1")?.textContent,
        hiddenTables: [...document.querySelectorAll("main table")].filter(t => getComputedStyle(t).visibility === "hidden").length,
      }), { route, status: response.status(), width });
      results.push(result);
    }
  }
  const failures = results.filter(r => r.status !== 200 || r.documentWidth > r.width || r.hiddenTables);
  return { origin, checked: results.length, failures, results };
}
