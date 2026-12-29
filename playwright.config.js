// @ts-check
import { defineConfig, devices } from '@playwright/test';
import AllureReporter from 'allure-playwright';

export default defineConfig({
  testDir: './tests',
  timeout: 50 * 1000,
  retries: 2,
  expect: {
    timeout: 5000
  },
  reporter: process.env.CI
    ? [
      ['blob'],
      ['allure-playwright', {
        resultsDir: 'Allure-Results'
      }]
    ]
    : [
      ['html'],
      ['allure-playwright', {
        resultsDir: 'Allure-Results'
      }]
    ],
  use: {
    browserName: 'chromium',
    headless: process.env.CI === 'true',
    actionTimeout: 30000,
    navigationTimeout: 30000,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    ignoreHTTPSErrors: true,
    permissions: ["geolocation"],
  },

  /* Configure projects for major browsers */
  // projects: [
  //   {
  //     name: 'chromium',
  //     use: { ...devices['Desktop Chrome'] },
  //   },

  // {
  //   name: 'firefox',
  //   use: { ...devices['Desktop Firefox'] },
  // },

  // {
  //   name: 'webkit',
  //   use: { ...devices['Desktop Safari'] },
  // },
  // /* Test against mobile viewports. */
  // {
  //   name: 'Mobile Chrome',
  //   use: { ...devices['Pixel 5'] },
  // },
  // {
  //   name: 'Mobile Safari',
  //   use: { ...devices['iPhone 12'] },
  // },

  /* Test against branded browsers. */
  // {
  //   name: 'Microsoft Edge',
  //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
  // },
  // {
  //   name: 'Google Chrome',
  //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
  // },
  // ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

