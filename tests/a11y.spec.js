// WCAG 2.1 A/AA checks with axe-core on every page and every Town Hall game screen.
// A failing test prints each rule broken and the elements that break it.
const { test, expect } = require("@playwright/test");
const { AxeBuilder } = require("@axe-core/playwright");

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];
const PAGES = ["index.html", "policy.html", "team.html", "privacy.html", "game.html"];

async function expectNoViolations(page, where) {
  const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  const report = violations.map((v) => `${v.id} (${v.impact}): ${v.help}\n` +
    v.nodes.map((n) => `    ${n.target.join(" ")}`).join("\n")).join("\n");
  expect(violations, `${where}\n${report}`).toEqual([]);
}

async function open(page, path) {
  await page.goto("/" + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200); // let the calendar and loader settle
}

for (const path of PAGES) {
  test(`${path} has no WCAG 2.1 AA violations`, async ({ page }) => {
    await open(page, path);
    await expectNoViolations(page, path);
  });

  test(`${path} has one h1 and the main landmarks`, async ({ page }) => {
    await open(page, path);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main#main")).toHaveCount(1);
    await expect(page.locator("header").first()).toBeAttached();
    await expect(page.locator("footer").first()).toBeAttached();
  });
}

test("phone menu opens, closes with Escape and returns focus", async ({ page, isMobile }) => {
  test.skip(!isMobile, "The menu button only shows on small screens");
  await open(page, "index.html");
  const toggle = page.locator(".nav-toggle");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expectNoViolations(page, "index.html with the menu open");
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();
});

test("every Town Hall game screen passes", async ({ page }) => {
  await open(page, "game.html");
  await page.click(".g-start");
  const checked = new Set();
  const check = async (name) => {
    if (checked.has(name)) return;
    checked.add(name);
    await expectNoViolations(page, "game: " + name);
  };
  for (let i = 0; i < 40; i++) {
    if (await page.$(".g-report")) { await check("report card"); break; }
    if (await page.$(".g-levels")) {
      await check("whose job");
      await page.click(".g-level >> nth=0");
      await check("whose job answer");
      await page.click(".g-actions .btn");
      continue;
    }
    if (await page.$(".g-options")) {
      await check("pick a plan");
      const options = await page.$$(".g-option:not([disabled])");
      if (!options.length) {
        await page.click(".g-actions-tight .g-link");
        await page.click(".g-actions .btn");
        continue;
      }
      await options[0].click();
      continue;
    }
    if (await page.$(".g-council")) {
      const meet = await page.$(".g-meet");
      if (meet) await meet.click();
      await check("council");
      await page.click(".g-actions .btn");
      await page.waitForTimeout(2500);
      await check("vote result");
      await page.click(".g-actions .btn");
      continue;
    }
    await page.waitForTimeout(200);
  }
  expect(checked.has("report card")).toBe(true);
});

test("class list says so when Google Calendar can't be reached", async ({ page }) => {
  await page.route("**/calendar/v3/**", (route) => route.abort());
  await open(page, "index.html");
  await expect(page.locator("#class-alert")).toContainText("We couldn't load our class dates");
  await expect(page.locator(".class-row").first()).not.toContainText("coming soon");
  await expectNoViolations(page, "index.html without the calendar");
});

test("privacy links open their section on phones", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Sections are always open on larger screens");
  await open(page, "privacy.html");
  await expect(page.locator(".google-notice")).toBeHidden();
  await page.click('.policy-summary a[href="#google"]');
  await expect(page.locator(".google-notice")).toBeVisible();
  await expectNoViolations(page, "privacy.html with a section open");
});
