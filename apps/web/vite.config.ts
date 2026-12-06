import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

/**
 * `vite preview` sirve las páginas pre-renderizadas igual que Vercel con cleanUrls:
 * /es/cv → dist/es/cv.html. Así los tests e2e prueban el mismo HTML que se despliega.
 */
function cleanUrlsPreview(): Plugin {
  return {
    name: 'clean-urls-preview',
    configurePreviewServer(server) {
      const outDir = resolve(server.config.root, server.config.build.outDir)
      server.middlewares.use((req, _res, next) => {
        const [path = '/', query] = (req.url ?? '/').split('?')
        const clean = path.replace(/\/$/, '')
        if (clean && !clean.includes('.') && existsSync(resolve(outDir, `.${clean}.html`))) {
          req.url = `${clean}.html${query ? `?${query}` : ''}`
        }
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), cleanUrlsPreview()],
  test: {
    include: ['src/**/*.test.ts'],
  },
})
