import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: 'tests',
  timeout: 35000,
  workers: 1,
  expect: { timeout: process.env.CI ? 20000 : 5500 },
  use: {
    baseURL: 'http://127.0.0.1:4319',
    launchOptions: { executablePath: process.env.ISLET_BROWSER, args: ['--enable-unsafe-swiftshader'] },
  },
  webServer: {
    command: 'npm run preview -- --port 4319 --strictPort',
    url: 'http://127.0.0.1:4319',
    reuseExistingServer: false,
  },
})
