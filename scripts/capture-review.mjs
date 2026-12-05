import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import path from "node:path";
import { mkdir } from "node:fs/promises";

const output = "artifacts/local/ai-review-transcript.png";
await mkdir(path.dirname(output), { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
    const page = await browser.newPage({ viewport: { width: 1000, height: 1100 }, deviceScaleFactor: 1.5 });
    await page.goto(pathToFileURL(path.resolve("docs/ai-review.html")).href);
    await page.screenshot({ path: output, fullPage: true });
    console.log(`Saved transcript preview: ${output}`);
} finally {
    await browser.close();
}
