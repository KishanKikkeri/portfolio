import { defineConfig, devices } from "@playwright/test";

const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "http://127.0.0.1:3131",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "chromium-desktop",
      use: {
        ...devices["Desktop Chrome"],
        ...(isCI ? {} : { channel: "chrome" }),
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: "chromium-mobile",
      use: {
        ...devices["Pixel 5"],
        ...(isCI ? {} : { channel: "chrome" }),
        viewport: { width: 390, height: 844 },
      },
    },
  ],
  webServer: {
    command: "node node_modules/next/dist/bin/next start -p 3131 -H 127.0.0.1",
    url: "http://127.0.0.1:3131",
    reuseExistingServer: !isCI,
    timeout: 60_000,
  },
});
