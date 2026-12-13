// Accessibility tests. From this folder: `npm install`, `npx playwright install chromium`, `npm run test:a11y`.
const { defineConfig, devices } = require("@playwright/test");

module.exports = defineConfig({
  testDir: ".",
  timeout: 90_000,
  use: { baseURL: "http://127.0.0.1:8791", trace: "off" },
  projects: [
    { name: "desktop", use: { viewport: { width: 1280, height: 900 } } },
    { name: "phone", use: { ...devices["iPhone 13"], browserName: "chromium" } },
  ],
  webServer: {
    command: "python3 -m http.server 8791 --directory ..",
    url: "http://127.0.0.1:8791/index.html",
    reuseExistingServer: true,
    stderr: "ignore",
  },
});
