import { chromium } from "../../../qa/browser/node_modules/playwright/index.mjs";

const root = process.env.BURNBAN_VIDEO_SOURCE_URL || "http://127.0.0.1:8766/video/source/scenes.html";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1920, height: 1080 },
  deviceScaleFactor: 1,
  colorScheme: "dark",
});

for (let scene = 1; scene <= 8; scene += 1) {
  await page.goto(`${root}?scene=${scene}`, { waitUntil: "networkidle" });
  await page.locator(`.scene[data-scene="${scene}"].active`).waitFor();
  await page.locator(`.scene[data-scene="${scene}"] .captionbar`).waitFor();
  await page.screenshot({
    path: new URL(`./source/scene-${String(scene).padStart(2, "0")}.png`, import.meta.url).pathname,
  });
}

await browser.close();
console.log("Captured 8 launch-video scenes at 1920×1080.");
