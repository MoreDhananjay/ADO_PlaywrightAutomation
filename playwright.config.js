// @ts-check
const { defineConfig, devices } = require('@playwright/test');

const config = defineConfig({
  testDir: './tests',
  timeout: 60 * 1000,
  globalTimeout: 15 * 60 * 1000, // Stop the entire suite after 15 minutes
  retries: 1,
  expect: {
    timeout: 5000
  },
  reporter: 'html',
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
        headless: process.env.CI ? true : false,
        screenshot: 'only-on-failure',
        ignoreHttpsErrors: true,
        permissions: ['geolocation'],
        trace: 'retain-on-failure'
      }
    }
  ]
});

module.exports = config;
