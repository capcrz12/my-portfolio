import { expect, type Page } from '@playwright/test'

/** Errores de la página y de la consola, para comprobar al final de cada test que no hay ninguno. */
export function collectErrors(page: Page): string[] {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
  page.on('console', (msg) => {
    if (msg.type() !== 'error') return
    const text = msg.text()
    // Vercel Analytics solo existe desplegado: en local su script da 404.
    if (/_vercel\/insights|Failed to load resource/.test(text)) return
    errors.push(`console: ${text}`)
  })
  return errors
}

/** El contenedor del canvas lleva la forma asentada en `data-active-shape`. */
export function scene(page: Page) {
  return page.locator('[data-active-shape]')
}

export async function expectShape(page: Page, name: string) {
  await expect(scene(page)).toHaveAttribute('data-active-shape', name, { timeout: 15_000 })
}

/** Ninguna pantalla de error de React Router ni la propia de la web. */
export async function expectNoCrash(page: Page) {
  await expect(
    page.getByText(/Unexpected Application Error|Algo se ha desmoronado|Something crumbled/),
  ).toHaveCount(0)
}

/**
 * Abre la terminal con Ctrl+K. Justo tras la carga, React puede no haber registrado aún el atajo,
 * así que se reintenta hasta que aparece. El atajo abre y cierra, y la terminal se carga aparte:
 * antes de volver a pulsar se espera lo bastante para que una pulsación anterior no la cierre
 * mientras todavía se está cargando (con WebGL por software en CI puede tardar varios segundos).
 */
export async function openTerminal(page: Page) {
  const dialog = page.getByRole('dialog', { name: 'Terminal' })
  await expect(async () => {
    if (!(await dialog.isVisible())) await page.keyboard.press('Control+k')
    await expect(dialog).toBeVisible({ timeout: 5_000 })
  }).toPass({ timeout: 20_000 })
  return dialog
}
