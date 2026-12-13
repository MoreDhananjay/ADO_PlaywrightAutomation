
// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',

  timeout: 60 * 1000,

  // Allow sufficient time for the entire test suite
  globalTimeout: 30 * 60 * 1000,

  retries: process.env.CI ? 1 : 0,

  // Start with lower concurrency for CI stability
  workers: process.env.CI ? 2 : undefined,

  expect: {
    timeout: 10000
  },

  reporter: [
    ['blob']
  ],

  projects: [
    {
      name: 'safari',
      use: {
        browserName: 'webkit',
        headless: true,
        screenshot: 'off',
        trace: 'retain-on-failure',
        video: 'off'
      }
    },
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        headless: true,
        screenshot: 'only-on-failure',
        ignoreHTTPSErrors: true,
        permissions: ['geolocation'],
        trace: 'retain-on-failure'
      }
    }
  ]
});
