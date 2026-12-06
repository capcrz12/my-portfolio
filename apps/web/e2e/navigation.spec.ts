import { expect, test } from '@playwright/test'
import { collectErrors, expectNoCrash } from './helpers'

const PAGES = {
  es: [
    '/es',
    '/es/cv',
    '/es/how-its-built',
    '/es/proyectos/entescultor',
    '/es/proyectos/matematicas',
    '/es/proyectos/sendadigital',
    '/es/no-existe',
  ],
  en: [
    '/en',
    '/en/cv',
    '/en/how-its-built',
    '/en/projects/entescultor',
    '/en/projects/matematicas',
    '/en/projects/sendadigital',
    '/en/missing',
  ],
}

let errors: string[]
test.beforeEach(async ({ page }) => {
  errors = collectErrors(page)
})
test.afterEach(async ({ page }) => {
  await expectNoCrash(page)
  expect(errors).toEqual([])
})

for (const [lang, pages] of Object.entries(PAGES)) {
  for (const path of pages) {
    test(`${path} carga sin errores`, async ({ page }) => {
      await page.goto(path)
      await expect(page.locator('html')).toHaveAttribute('lang', lang)
      await expect(page.locator('h1').first()).toBeVisible()
      // Nada se sale por los lados.
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow).toBeLessThanOrEqual(0)
    })
  }
}

test('el segmento del proyecto se corrige al idioma', async ({ page }) => {
  await page.goto('/en/proyectos/entescultor')
  await expect(page).toHaveURL(/\/en\/projects\/entescultor$/)
})

test('portada → CV → portada', async ({ page }) => {
  await page.goto('/es')
  await page
    .getByRole('navigation', { name: 'Principal' })
    .getByRole('link', { name: 'CV' })
    .click()
  await expect(page).toHaveURL(/\/es\/cv$/)
  await page.getByRole('link', { name: 'Inicio' }).first().click()
  await expect(page).toHaveURL(/\/es$/)
  await expect(page.locator('#hero, main h1').first()).toBeVisible()
})

test('portada → caso de estudio → portada', async ({ page }) => {
  await page.goto('/es')
  const link = page.getByRole('link', { name: /Ver caso de estudio/ }).first()
  await link.scrollIntoViewIfNeeded()
  await link.click()
  await expect(page).toHaveURL(/\/es\/proyectos\/entescultor$/)
  await expect(page.locator('h1')).toHaveText('Entescultor')
  // El caso de estudio empieza arriba aunque se llegue con la portada desplazada.
  expect(await page.evaluate(() => window.scrollY)).toBe(0)
  await page
    .getByRole('link', { name: /Volver/ })
    .first()
    .click()
  await expect(page).toHaveURL(/\/es#projects$/)
  await expect(page.locator('#projects')).toBeInViewport()
})

test('el cambio de idioma conserva la página', async ({ page }) => {
  await page.goto('/es/proyectos/entescultor')
  await page.locator('header a[hreflang="en"]').click()
  await expect(page).toHaveURL(/\/en\/projects\/entescultor$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
})
