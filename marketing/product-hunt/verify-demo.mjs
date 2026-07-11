import assert from "node:assert/strict";
import { chromium } from "../../qa/browser/node_modules/playwright/index.mjs";

const url = process.env.BURNBAN_TOUR_URL || "http://127.0.0.1:8765";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1270, height: 760 } });

await page.goto(url, { waitUntil: "networkidle" });
assert.equal(await page.locator(".slide.active").count(), 1);
assert.match(await page.locator(".slide.active h1").innerText(), /really use/i);
assert.equal(await page.locator(".tip").first().evaluate(element => getComputedStyle(element).visibility), "hidden");

await page.locator("[data-open]").click();
await page.waitForTimeout(700);
assert.equal(await page.locator("#stepNow").innerText(), "2");
await page.locator(".slide.active .hotspot").click();
await page.waitForTimeout(260);
assert.equal(await page.locator(".slide.active .tip.show").count(), 1);

for (let step = 3; step <= 5; step += 1) {
  await page.locator("#next").click();
  await page.waitForTimeout(450);
  assert.equal(await page.locator("#stepNow").innerText(), String(step));
  const hotspot = page.locator(".slide.active .hotspot");
  if (await hotspot.count()) {
    await hotspot.click();
    await page.waitForTimeout(260);
  }
}

await page.keyboard.press("ArrowRight");
await page.waitForTimeout(450);
assert.equal(await page.locator("#stepNow").innerText(), "6");
assert.equal(await page.locator('a[href="https://burnban.sh"]').count(), 1);

const exportPage = await browser.newPage({ viewport: { width: 1270, height: 760 } });
const exportNames = ["01-hook", "02-local-usage", "03-token-breakdown", "04-budget-fuse", "05-burn-ban", "06-whatif-cta"];
for (let step = 1; step <= 6; step += 1) {
  await exportPage.goto(`${url}?export=1&step=${step}`, { waitUntil: "networkidle" });
  await exportPage.locator(".slide.active").waitFor();
  await exportPage.waitForTimeout(450);
  await exportPage.screenshot({
    path: new URL(`./provider-upload/${exportNames[step - 1]}.png`, import.meta.url).pathname,
  });
}
await exportPage.close();

const mobile = await browser.newPage({ viewport: { width: 390, height: 667 } });
await mobile.goto(url, { waitUntil: "networkidle" });
const mobileRun = mobile.locator("[data-open]");
await mobileRun.scrollIntoViewIfNeeded();
const runBox = await mobileRun.boundingBox();
assert(runBox && runBox.y >= 0 && runBox.y + runBox.height <= 667, "Run button must be reachable on a 390×667 viewport");
const mobileLayout = await mobile.evaluate(() => ({
  viewport: document.documentElement.clientWidth,
  page: document.documentElement.scrollWidth,
  stageOverflowY: getComputedStyle(document.querySelector(".stage")).overflowY,
}));
assert(mobileLayout.page <= mobileLayout.viewport + 1, "Mobile tour must not overflow horizontally");
assert.match(mobileLayout.stageOverflowY, /auto|scroll/);
await mobile.close();

await browser.close();
console.log("Interactive demo verified: 6 steps, hotspots, keyboard navigation, and CTA.");
