import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';

const edgePath = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:3100',
    browserName: 'chromium',
    ...(existsSync(edgePath) ? { launchOptions: { executablePath: edgePath, args: ['--no-sandbox'] } } : {}),
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run dev -- --webpack --hostname 127.0.0.1 --port 3100',
    url: 'http://127.0.0.1:3100',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
