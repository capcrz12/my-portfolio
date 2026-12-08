import { expect, test } from '@playwright/test'
import { collectErrors } from './helpers'

const SITE = 'https://carlosperezcruz.dev'

const PAGES = [
  {
    path: '/es',
    lang: 'es',
    title: 'Carlos Pérez · Ingeniero de software full-stack',
    h1: /Carlos/,
  },
  { path: '/en', lang: 'en', title: 'Carlos Pérez · Full-stack software engineer', h1: /Carlos/ },
  { path: '/es/cv', lang: 'es', title: 'Currículum · Carlos Pérez', h1: /Carlos/ },
  { path: '/en/cv', lang: 'en', title: 'Résumé · Carlos Pérez', h1: /Carlos/ },
  { path: '/es/how-its-built', lang: 'es', title: 'Cómo está hecho · Carlos Pérez', h1: /Cómo/ },
  { path: '/en/how-its-built', lang: 'en', title: 'How it’s built · Carlos Pérez', h1: /How/ },
  {
    path: '/es/proyectos/entescultor',
    lang: 'es',
    title: 'Entescultor · Carlos Pérez',
    h1: /Entescultor/,
    image: '/og/entescultor.jpg',
  },
  {
    path: '/en/projects/matematicas',
    lang: 'en',
    title: 'Matemáticas · Carlos Pérez',
    h1: /Matemáticas/,
    image: '/og/matematicas.jpg',
  },
  {
    path: '/en/projects/sendadigital',
    lang: 'en',
    title: 'SendaDigital · Carlos Pérez',
    h1: /SendaDigital/,
    image: '/og.jpg',
  },
]

test.describe('HTML pre-renderizado, sin JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  for (const p of PAGES) {
    test(`${p.path} trae su título, descripción, Open Graph y contenido`, async ({ page }) => {
      await page.goto(p.path)
      const meta = (selector: string) => page.locator(selector).first().getAttribute('content')

      await expect(page.locator('html')).toHaveAttribute('lang', p.lang)
      await expect(page).toHaveTitle(p.title)
      expect((await meta('meta[name="description"]'))?.length).toBeGreaterThan(50)
      expect(await meta('meta[property="og:title"]')).toBe(p.title)
      expect(await meta('meta[property="og:url"]')).toBe(SITE + p.path)
      expect(await meta('meta[property="og:image"]')).toBe(SITE + (p.image ?? '/og.jpg'))
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', SITE + p.path)
      await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveCount(1)
      await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveCount(1)
      // Una sola etiqueta de cada: las de index.html se sustituyen, no se suman.
      await expect(page.locator('title')).toHaveCount(1)
      await expect(page.locator('meta[name="description"]')).toHaveCount(1)
      // El texto de la página está en el HTML, sin esperar a JavaScript.
      await expect(page.locator('h1').first()).toHaveText(p.h1)
      await expect(page.locator('h1').first()).toBeVisible()
    })
  }
})

test.describe('certificaciones sin JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('la portada trae las insignias y el CV su lista', async ({ page }) => {
    await page.goto('/en')
    const section = page.locator('#certifications')
    await expect(section.getByRole('heading', { name: 'Still learning' })).toBeVisible()
    await expect(section.getByRole('link', { name: 'Verify Claude 101' })).toHaveAttribute(
      'href',
      'https://academy.claude.com/verify/87f70221290e7262ace1c872cf80227a',
    )
    await expect(section.locator('time').first()).toHaveText('December 2026')
    await page.goto('/es/cv')
    await expect(
      page.getByRole('link', { name: 'AI Fluency: Framework and foundations' }),
    ).toBeVisible()
  })
})

test('al arrancar React no quedan metadatos duplicados ni errores', async ({ page }) => {
  const errors = collectErrors(page)
  await page.goto('/es/proyectos/entescultor')
  await expect(page.getByRole('link', { name: /Volver a proyectos/ }).first()).toBeVisible()
  await expect(page.locator('title')).toHaveCount(1)
  await expect(page.locator('meta[name="description"]')).toHaveCount(1)
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(1)
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1)
  await expect(page.locator('[data-default]')).toHaveCount(0)
  expect(errors).toEqual([])
})
