import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'http://127.0.0.1:4311',
    headless: true,
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'node ../../../node_modules/@angular/cli/bin/ng.js serve --host 127.0.0.1 --port 4311',
    url: 'http://127.0.0.1:4311',
    reuseExistingServer: !process.env.CI,
    stdout: 'pipe',
    stderr: 'pipe',
    timeout: 120000,
  },
});