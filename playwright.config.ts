
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Step 1: Identify the environment
const ENV = process.env.ENV || 'qa';
if (!['qa', 'staging', 'prod'].includes(ENV)) {
    throw new Error(`Invalid ENV: ${ENV}. Use qa, staging, or prod.`);
}

// Step 2: Load the corresponding environment file
dotenv.config({
    path: path.resolve(__dirname, `config/env/.env.${ENV}`),
});

// Step 3: Read the application URL
const BASE_URL = process.env.BASE_URL || 'https://shop.qaautomationlabs.com';

// Step 4: Display configuration
console.log('ENV =', ENV);
console.log('BASE_URL =', BASE_URL);

const authFile = 'playwright/.auth/user.json';
/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  // Maximum time allowed for one test
  timeout: 30_000,
  // Maximum time allowed for an assertion
  expect: {
  timeout: 5_000,
  },
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
      // Application URL
    baseURL: BASE_URL,

    // Browser execution
    headless: true,

    // Capture screenshot when a test fails
    screenshot: 'only-on-failure',

    // Retain video when a test fails
    video: 'retain-on-failure',

    // Collect trace when retrying failed tests
    trace: 'retain-on-failure',
  },

  projects: [
    {
        name: 'setup',
        testDir: './auth',
        testMatch: '**/auth.setup.ts',
        use: {
            ...devices['Desktop Chrome'],
        },
    },
    {
        name: 'chromium',
        dependencies: ['setup'],
        use: {
            ...devices['Desktop Chrome'],
            storageState: authFile,
        },
    },
    {
        name: 'firefox',
        dependencies: ['setup'],
        use: {
            ...devices['Desktop Firefox'],
            storageState: authFile,
        },
    },
    {
        name: 'webkit',
        dependencies: ['setup'],
        use: {
            ...devices['Desktop Safari'],
            storageState: authFile,
        },
    },
],

    /* Test against mobile viewports. */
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
  

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
