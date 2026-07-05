const { defineConfig, devices } = require('@playwright/test');

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',

 use: {
  headless: false,
  viewport: null,
  launchOptions: {
    args: ['--start-maximized']
  }
},

projects: [
  {
    name: 'chromium',
  },
],});