import { chromium } from "../../qa/browser/node_modules/playwright/index.mjs";

const baseURL = process.env.BURNBAN_DEMO_URL || "http://127.0.0.1:4243";
const out = new URL("./captures/", import.meta.url);
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  colorScheme: "dark",
  reducedMotion: "reduce",
});
const page = await context.newPage();

await page.goto(baseURL, { waitUntil: "networkidle" });
await page.locator("#subContent").waitFor({ state: "visible" });
await page.locator("#proxyData").waitFor({ state: "visible" });
await page.waitForTimeout(600);

await page.screenshot({ path: new URL("01-dashboard-today.png", out).pathname });

await page.locator('[data-window="30d"]').click();
await page.locator('[data-window="30d"][aria-pressed="true"]').waitFor();
await page.waitForTimeout(500);
await page.screenshot({ path: new URL("02-dashboard-30-days.png", out).pathname });

await page.locator("#proxyData").scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
await page.screenshot({ path: new URL("03-api-budget.png", out).pathname });

await page.locator("#models").scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
await page.screenshot({ path: new URL("04-models-agents-waste.png", out).pathname });

await page.screenshot({
  path: new URL("05-dashboard-full.png", out).pathname,
  fullPage: true,
});

await browser.close();
