import { defineConfig, devices } from '@playwright/test'

// Sin @types/node en el proyecto: basta con declarar lo que se usa.
declare const process: { env: Record<string, string | undefined> }

const PORT = 4173
const CI = !!process.env.CI

/**
 * Tests e2e sobre el build de producción (`vite preview`), no sobre el servidor de desarrollo:
 * así se prueba lo mismo que se despliega. Hay que ejecutar `npm run build` antes.
 */
export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  forbidOnly: CI,
  retries: CI ? 1 : 0,
  // En CI la escena se renderiza por software: un solo worker para no repartir dos núcleos.
  workers: CI ? 1 : undefined,
  reporter: CI ? [['github'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'off',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
      testIgnore: /mobile\.spec/,
    },
    { name: 'mobile', use: { ...devices['Pixel 7'] }, testMatch: /(mobile|navigation)\.spec/ },
  ],
  webServer: {
    command: `npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !CI,
  },
})
