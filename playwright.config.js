import { defineConfig } from "@playwright/test";

const port = 4390;

export default defineConfig({
  testDir: "exampleSite/tests",
  snapshotPathTemplate: "{testDir}/__screenshots__/{projectName}/{arg}{ext}",
  outputDir: "test-results",
  fullyParallel: true,
  forbidOnly: true,
  retries: 0,
  reporter: [["list"], ["html", { outputFolder: "playwright-report", open: "never" }]],
  expect: {
    toHaveScreenshot: { animations: "disabled", caret: "hide", scale: "css", threshold: 0.02 },
  },
  use: {
    baseURL: `http://127.0.0.1:${port}/`,
    browserName: "chromium",
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  },
  projects: [
    { name: "desktop" },
    {
      name: "phone",
      grep: / light /,
      use: { viewport: { width: 375, height: 740 }, hasTouch: true },
    },
  ],
  webServer: {
    command: "node exampleSite/tests/serve.mjs",
    env: { PORT: String(port) },
    url: `http://127.0.0.1:${port}/llms.txt`,
    reuseExistingServer: false,
  },
});
