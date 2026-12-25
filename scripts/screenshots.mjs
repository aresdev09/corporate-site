// Capture polished full-page screenshots of the site.
// Usage: node scripts/screenshots.mjs [baseUrl] [outDir]
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.argv[2] || "http://localhost:3210";
const OUT = resolve(process.argv[3] || "screenshots");
mkdirSync(OUT, { recursive: true });

const shots = [
  // Desktop 1440x900
  { name: "desktop-home-hero", path: "/", viewport: { width: 1440, height: 900 }, fullPage: false },
  { name: "desktop-home", path: "/", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "desktop-services", path: "/services", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "desktop-service-detail", path: "/services/strategy-growth", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "desktop-about", path: "/about", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "desktop-team", path: "/team", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "desktop-case-studies", path: "/case-studies", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "desktop-case-study-detail", path: "/case-studies/halloway-group", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "desktop-insights", path: "/insights", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "desktop-careers", path: "/careers", viewport: { width: 1440, height: 900 }, fullPage: true },
  { name: "desktop-contact", path: "/contact", viewport: { width: 1440, height: 900 }, fullPage: true },
  // Mobile 390x844
  { name: "mobile-home", path: "/", viewport: { width: 390, height: 844 }, fullPage: false, mobile: true },
  { name: "mobile-home-full", path: "/", viewport: { width: 390, height: 844 }, fullPage: true, mobile: true },
  { name: "mobile-team", path: "/team", viewport: { width: 390, height: 844 }, fullPage: true, mobile: true },
  { name: "mobile-contact", path: "/contact", viewport: { width: 390, height: 844 }, fullPage: true, mobile: true },
  { name: "mobile-menu", path: "/", viewport: { width: 390, height: 844 }, fullPage: false, mobile: true, openMenu: true },
];

const browser = await chromium.launch();

for (const shot of shots) {
  const context = await browser.newContext({
    viewport: shot.viewport,
    deviceScaleFactor: shot.mobile ? 2 : 1,
    isMobile: Boolean(shot.mobile),
    hasTouch: Boolean(shot.mobile),
  });
  const page = await context.newPage();
  await page.goto(BASE + shot.path, { waitUntil: "load", timeout: 60000 });
  await page.waitForTimeout(600);

  if (shot.openMenu) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.waitForTimeout(450);
  } else if (shot.fullPage) {
    // Scroll through the page so lazy images load and reveal animations complete.
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.55;
      const max = document.body.scrollHeight;
      for (let y = 0; y < max; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 130));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(1300);
  }

  const file = resolve(OUT, `${shot.name}.png`);
  await page.screenshot({ path: file, fullPage: shot.fullPage && !shot.openMenu });
  console.log(`saved ${file}`);
  await context.close();
}

await browser.close();
