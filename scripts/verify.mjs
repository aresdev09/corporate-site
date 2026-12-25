// End-to-end verification of the Northline Advisory site.
// Usage: node scripts/verify.mjs [baseUrl]
import { chromium } from "playwright";

const BASE = process.argv[2] || "http://localhost:3100";
const routes = [
  "/",
  "/services",
  "/services/strategy-growth",
  "/services/digital-transformation",
  "/services/data-analytics",
  "/services/operations-supply-chain",
  "/services/organisation-change",
  "/services/transactions",
  "/about",
  "/team",
  "/case-studies",
  "/case-studies/halloway-group",
  "/case-studies/meridian-freight",
  "/case-studies/alderbrook-health",
  "/case-studies/fern-and-field",
  "/case-studies/carrow-bank",
  "/case-studies/verdant-energy",
  "/insights",
  "/insights/operating-model-is-the-strategy",
  "/insights/what-mid-market-leaders-get-wrong-about-ai",
  "/insights/pricing-is-the-fastest-lever",
  "/insights/due-diligence-before-the-data-room-opens",
  "/careers",
  "/contact",
  "/privacy",
  "/terms",
  "/sitemap.xml",
  "/robots.txt",
  "/this-page-does-not-exist-404",
];

const failures = [];
const notes = [];
const fail = (msg) => { failures.push(msg); console.log("  ✗ " + msg); };
const ok = (msg) => console.log("  ✓ " + msg);

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();

const consoleErrors = [];
page.on("console", (m) => {
  if (m.type() === "error") consoleErrors.push(`${page.url()} :: ${m.text()}`);
});
page.on("pageerror", (e) => consoleErrors.push(`${page.url()} :: PAGEERROR ${e.message}`));

console.log("\n== 1. Route, image, overflow and link checks (desktop 1440x900) ==");
const internalLinks = new Set();

for (const route of routes) {
  consoleErrors.length = 0;
  const res = await page.goto(BASE + route, { waitUntil: "load" });
  const expected = route.includes("does-not-exist") ? 404 : 200;
  if (res?.status() !== expected) fail(`${route} returned ${res?.status()} (expected ${expected})`);

  if (["/sitemap.xml", "/robots.txt"].includes(route)) {
    ok(`${route} → ${res?.status()}`);
    continue;
  }

  // scroll through the page so lazy images load and reveal animations fire
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.6;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 140));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1400);

  if (route !== "/this-page-does-not-exist-404") {
    const h1 = await page.locator("h1").first().innerText().catch(() => "");
    if (!h1.trim()) fail(`${route}: missing H1`);

    // broken images
    const badImages = await page.evaluate(() =>
      Array.from(document.querySelectorAll("img"))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.currentSrc || img.src),
    );
    if (badImages.length) fail(`${route}: images failed to load → ${badImages.join(", ")}`);

    // missing alt text
    const missingAlt = await page.evaluate(() =>
      Array.from(document.querySelectorAll("img")).filter((img) => !img.hasAttribute("alt")).length,
    );
    if (missingAlt) fail(`${route}: ${missingAlt} <img> without alt attribute`);

    // horizontal overflow
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 1) fail(`${route}: horizontal overflow of ${overflow}px at 1440`);

    // collect internal links
    const hrefs = await page.evaluate(() =>
      Array.from(document.querySelectorAll("a[href]"))
        .map((a) => a.getAttribute("href"))
        .filter((h) => h && h.startsWith("/") && !h.startsWith("/#")),
    );
    hrefs.forEach((h) => internalLinks.add(h.split("#")[0]));

    // reveal elements all visible after scroll
    const hidden = await page.evaluate(() =>
      Array.from(document.querySelectorAll(".reveal")).filter((el) => getComputedStyle(el).opacity !== "1").length,
    );
    if (hidden) fail(`${route}: ${hidden} reveal elements still invisible after scrolling`);

    // nav present
    if ((await page.locator('nav[aria-label="Primary"]').count()) === 0) fail(`${route}: primary nav missing`);
  }

  if (consoleErrors.length && route !== "/this-page-does-not-exist-404") fail(`${route}: console errors → ${consoleErrors.join(" | ")}`);
  ok(`${route} → ${res?.status()} (h1, images, overflow, reveal, console clean)`);
}

console.log("\n== 2. Internal link crawl ==");
let broken = 0;
for (const href of Array.from(internalLinks).sort()) {
  const r = await page.request.get(BASE + href);
  if (r.status() >= 400) {
    broken++;
    fail(`broken internal link: ${href} → ${r.status()}`);
  }
}
ok(`checked ${internalLinks.size} unique internal links, ${broken} broken`);

console.log("\n== 3. Desktop navigation + mobile menu ==");
await page.goto(BASE + "/", { waitUntil: "load" });
await page.locator('nav[aria-label="Primary"]').getByRole("link", { name: "Case Studies" }).click();
await page.waitForURL("**/case-studies");
if (!(await page.locator("h1").first().innerText()).includes("The work")) fail("header nav → /case-studies failed");
else ok("desktop nav link navigates to /case-studies");

await page.setViewportSize({ width: 390, height: 844 });
await page.goto(BASE + "/", { waitUntil: "load" });
const menuBtn = page.getByRole("button", { name: "Open menu" });
if (!(await menuBtn.isVisible())) fail("mobile hamburger not visible at 390px");
await menuBtn.click();
await page.waitForTimeout(200);
const panel = page.locator("#mobile-menu");
if (!(await panel.isVisible())) fail("mobile menu panel did not open");
const expanded = await page.getByRole("button", { name: "Close menu" }).getAttribute("aria-expanded");
if (expanded !== "true") fail("aria-expanded not true when menu open");
const linkCount = await panel.locator("a").count();
if (linkCount < 8) fail(`mobile menu only has ${linkCount} links`);
await page.keyboard.press("Escape");
await page.waitForTimeout(150);
if (await panel.isVisible()) fail("Escape did not close mobile menu");
else ok("Escape closes mobile menu");
await menuBtn.click();
await panel.getByRole("link", { name: "Team", exact: true }).click();
await page.waitForURL("**/team");
if (await panel.isVisible()) fail("mobile menu stayed open after navigation");
else ok(`mobile menu opens (${linkCount} links), closes on Escape, and navigates to /team`);
await page.waitForTimeout(300);

console.log("\n== 4. Mobile viewport overflow check ==");
for (const route of ["/", "/services", "/about", "/team", "/case-studies", "/case-studies/halloway-group", "/insights", "/careers", "/contact", "/privacy"]) {
  await page.goto(BASE + route, { waitUntil: "load" });
  await page.waitForTimeout(200);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const wide = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    return Array.from(document.querySelectorAll("body *"))
      .filter((el) => el.getBoundingClientRect().right > vw + 1 && getComputedStyle(el).position !== "fixed")
      .slice(0, 3)
      .map((el) => `${el.tagName.toLowerCase()}.${(el.className && el.className.toString ? el.className.toString().split(" ").slice(0, 2).join(".") : "")}`);
  });
  if (overflow > 1) fail(`${route}: horizontal overflow of ${overflow}px at 390px (${wide.join(", ")})`);
  else ok(`${route}: no horizontal overflow at 390px`);
}

console.log("\n== 5. Contact form validation + success ==");
await page.goto(BASE + "/contact", { waitUntil: "load" });
const submit = page.getByRole("button", { name: /Send message/i });
await submit.click();
await page.waitForTimeout(200);
let errorCount = await page.locator(".field-error").count();
if (errorCount !== 6) fail(`empty submit showed ${errorCount} field errors (expected 6)`);
else ok("empty submit shows 6 inline field errors");
const focused = await page.evaluate(() => document.activeElement?.getAttribute("name"));
if (focused !== "name") fail(`focus did not move to first invalid field (was ${focused})`);
else ok("focus moves to the first invalid field");

await page.fill("#name", "Alex Morgan");
await page.fill("#company", "Morgan & Co");
await page.fill("#email", "not-an-email");
await page.fill("#phone", "+44 20 7946 0000");
await page.selectOption("#service", "Strategy");
await page.fill("#message", "We are reviewing our pricing approach ahead of next year's budget.");
await submit.click();
await page.waitForTimeout(200);
if ((await page.locator("#email-error").innerText().catch(() => "")).length === 0) fail("invalid email not flagged");
else ok("invalid email is flagged inline");
await page.fill("#email", "alex.morgan@morganco.com");
await submit.click();
const loadingVisible = await page.getByRole("button", { name: /Sending/i }).isVisible().catch(() => false);
if (!loadingVisible) notes.push("loading state was too fast to observe");
else ok("loading state shown while submitting");
await page.waitForSelector('[role="status"]', { timeout: 4000 });
const successText = await page.locator('[role="status"]').innerText();
if (!successText.includes("Thank you, Alex")) fail("success panel missing personal confirmation");
else ok("success panel shown with confirmation and demo notice");
if (!successText.toLowerCase().includes("demo")) fail("success panel missing demo notice");
await page.getByRole("button", { name: /Send another message/i }).click();
await page.waitForTimeout(200);
if (!(await page.locator("#name").isVisible())) fail("reset did not restore the form");
else ok("'Send another message' restores a clean form");

console.log("\n== 6. Newsletter form validation + success ==");
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.fill("#newsletter-email", "bad-email");
await page.getByRole("button", { name: /Subscribe/i }).click();
await page.waitForTimeout(150);
if (!(await page.locator("#newsletter-error").isVisible())) fail("newsletter invalid email not flagged");
else ok("newsletter invalid email flagged");
await page.fill("#newsletter-email", "reader@example.com");
await page.getByRole("button", { name: /Subscribe/i }).click();
await page.waitForTimeout(1300);
if (!(await page.locator('footer [role="status"]').isVisible())) fail("newsletter success state not shown");
else ok("newsletter success state shown");

console.log("\n== 7. Case-study filter ==");
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(BASE + "/case-studies", { waitUntil: "load" });
const cardsBefore = await page.locator("section#case-grid-heading, main article").count();
await page.getByRole("button", { name: "Logistics", exact: true }).click();
await page.waitForTimeout(250);
const liveText = await page.locator('[aria-live="polite"]').first().innerText();
const filteredArticles = await page.locator("main article").count();
if (!liveText.includes("Showing 1 of 6") || filteredArticles !== 1) fail(`filter failed: "${liveText}", ${filteredArticles} articles`);
else ok("industry filter shows 1 Logistics case study");
await page.getByRole("button", { name: "All", exact: true }).click();
await page.waitForTimeout(250);
if ((await page.locator("main article").count()) !== 6) fail("filter 'All' did not restore 6 cards");
else ok("filter 'All' restores all 6 case studies");

console.log("\n== 8. Reduced motion respect ==");
const rmContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const rmPage = await rmContext.newPage();
await rmPage.goto(BASE + "/", { waitUntil: "load" });
await rmPage.waitForTimeout(300);
const rmState = await rmPage.evaluate(() => {
  const el = document.querySelector(".reveal");
  const style = el ? getComputedStyle(el) : null;
  return { opacity: style?.opacity, animation: getComputedStyle(document.querySelector(".hero-rise")).animationName };
});
if (rmState.opacity !== "1" || rmState.animation === "hero-rise") fail(`reduced motion not respected: ${JSON.stringify(rmState)}`);
else ok(`reduced motion: reveal opacity=${rmState.opacity}, hero animation=${rmState.animation}`);
await rmContext.close();

console.log("\n== 9. Accessibility spot checks ==");
await page.goto(BASE + "/contact", { waitUntil: "load" });
const a11y = await page.evaluate(() => {
  const inputs = Array.from(document.querySelectorAll("input, select, textarea"));
  const unlabeled = inputs.filter((el) => !el.id || !document.querySelector(`label[for="${el.id}"]`)).map((el) => el.name || el.id);
  const skips = document.querySelectorAll("a.skip-link, a[href='#main']").length;
  const lang = document.documentElement.lang;
  return { unlabeled, skips, lang };
});
if (a11y.unlabeled.length) fail(`unlabeled controls: ${a11y.unlabeled.join(", ")}`);
else ok("all form controls have explicit <label for>");
if (!a11y.lang) fail("html lang missing");
if (a11y.skips === 0) fail("skip link missing");
else ok(`skip link present, lang=${a11y.lang}`);
const ld = await page.evaluate(() => Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map((s) => { try { return JSON.parse(s.textContent)["@graph"]?.[0]?.["@type"] || JSON.parse(s.textContent)["@type"]; } catch { return "invalid"; } }));
if (!ld.includes("Organization")) fail(`Organization JSON-LD missing (found: ${ld})`);
else ok(`JSON-LD present: ${ld.join(", ")}`);
const metaDesc = await page.locator('meta[name="description"]').getAttribute("content");
const ogTitle = await page.locator('meta[property="og:title"]').getAttribute("content");
if (!metaDesc || !ogTitle) fail("meta description or og:title missing");
else ok("meta description and OG tags present");

console.log("\n== SUMMARY ==");
console.log(`Failures: ${failures.length}`);
if (notes.length) console.log("Notes:", notes.join(" | "));
failures.forEach((f) => console.log(" - " + f));
await browser.close();
process.exit(failures.length ? 1 : 0);
