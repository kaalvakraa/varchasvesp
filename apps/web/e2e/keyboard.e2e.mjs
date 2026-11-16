// End to end checks for the keyboard system. NOT RUN: Playwright is not installed in this repository and the machine this was
// written on had no database for the app to sign in to, so these steps are untested. To use them:
//   npm i -D @playwright/test && npx playwright install chromium
//   E2E_BASE=http://localhost:3100 E2E_EMAIL=... E2E_PASSWORD=... npx playwright test apps/web/e2e --test-match "**/*.e2e.mjs"
// Sign in with a demo user that may create invoices and vouchers. Every key is a real key press, so these also exercise the browser.
import { expect, test } from "@playwright/test";

const BASE = process.env.E2E_BASE ?? "http://localhost:3100";

test.beforeEach(async ({ page }) => {
  await page.goto(`${BASE}/login`);
  await page.getByLabel(/email/i).fill(process.env.E2E_EMAIL ?? "");
  await page.getByLabel(/password/i).fill(process.env.E2E_PASSWORD ?? "");
  await page.keyboard.press("Enter");
  await page.waitForURL(/dashboard|my-menu/);
});

test("F8 from inside a text box opens a new sales invoice", async ({ page }) => {
  await page.goto(`${BASE}/accounts/vouchers/new?type=payment`);
  await page.getByLabel(/narration/i).click();
  await page.keyboard.press("F8");
  await page.waitForURL(/sales\/invoices\/new/);
});

test("Ctrl+Enter saves the invoice and opens a blank one", async ({ page }) => {
  await page.goto(`${BASE}/sales/invoices/new`);
  await page.getByRole("combobox").first().click();
  await page.keyboard.press("Enter"); // chooses the first customer and moves on
  const item = page.getByRole("combobox", { name: /item 1/i });
  await item.click();
  await page.keyboard.press("Enter");
  await page.keyboard.type("1");
  await page.keyboard.press("Control+Enter");
  await expect(page.getByText(/saved/i)).toBeVisible();
  await expect(page).toHaveURL(/sales\/invoices\/new\?n=/);
});

test("the counter's function keys do counter things, and the same keys do global things elsewhere", async ({ page }) => {
  await page.goto(`${BASE}/pos/billing`);
  await page.keyboard.press("F2");
  await expect(page.locator("#pos-search")).toBeFocused();
  await page.goto(`${BASE}/dashboard`);
  await page.keyboard.press("F2");
  await expect(page.getByRole("dialog", { name: /go to/i })).toBeVisible();
});

test("an open dialog blocks the shortcuts behind it, and Esc closes it", async ({ page }) => {
  await page.goto(`${BASE}/dashboard`);
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("dialog", { name: /go to/i })).toBeVisible();
  await page.keyboard.press("F8");
  await expect(page).not.toHaveURL(/sales\/invoices\/new/);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: /go to/i })).toBeHidden();
});

test("Esc backs out of a report one level at a time and keeps the row", async ({ page }) => {
  await page.goto(`${BASE}/reports/receivables`);
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  const row = page.locator('tr[data-active="true"]');
  const text = await row.innerText();
  await page.keyboard.press("Enter");
  await page.waitForURL((u) => !u.pathname.endsWith("receivables"));
  await page.keyboard.press("Escape");
  await expect(page.locator('tr[data-active="true"]')).toHaveText(text);
});

test("number and date boxes", async ({ page }) => {
  await page.goto(`${BASE}/sales/invoices/new`);
  const qty = page.getByRole("textbox", { name: /qty|quantity/i }).first();
  await qty.fill("12*4+3");
  await page.keyboard.press("Tab");
  await expect(qty).toHaveValue("51");
  const date = page.getByLabel(/^date$/i).first();
  await date.fill("5/3");
  await page.keyboard.press("Tab");
  await expect(date).toHaveValue(/5 Mar/);
});

test("the help list opens with ? and Ctrl+/ and closes with Esc", async ({ page }) => {
  await page.goto(`${BASE}/dashboard`);
  await page.keyboard.press("Shift+/");
  await expect(page.getByRole("dialog", { name: /keyboard shortcuts/i })).toBeVisible();
  await page.keyboard.press("Escape");
  await page.keyboard.press("Control+/");
  await expect(page.getByRole("dialog", { name: /keyboard shortcuts/i })).toBeVisible();
});
