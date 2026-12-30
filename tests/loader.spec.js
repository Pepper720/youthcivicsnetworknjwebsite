// The loading screen must show the logo with the page itself, even if no image file arrives.
const { test, expect } = require("@playwright/test");

for (const page_ of ["index", "policy", "team", "privacy", "game"]) {
  test(`${page_}: loader shows the logo without image files, then goes away`, async ({ page }) => {
    await page.route(/\.(svg|png|jpe?g|webp)(\?|$)/, (r) => r.fulfill({ status: 404, body: "" }));
    let release;
    const held = new Promise((r) => (release = r));
    await page.route(/site\.js/, async (r) => { await held; await r.continue(); }); // keep the page "loading"
    await page.goto(`/${page_}.html`, { waitUntil: "commit" });
    const logo = page.locator("#loader svg.loader-logo");
    await expect(logo).toBeVisible();
    expect((await logo.boundingBox()).width).toBeGreaterThan(150);
    expect(await page.locator("#loader img").count()).toBe(0);
    release();
    await expect(page.locator("#loader")).toBeHidden();
  });
}
