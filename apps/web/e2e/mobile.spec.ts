import { expect, test } from '@playwright/test'
import { collectErrors, expectNoCrash, expectShape } from './helpers'

test.describe('portada (móvil)', () => {
  let errors: string[]
  test.beforeEach(async ({ page }) => {
    errors = collectErrors(page)
    await page.goto('/es')
  })
  test.afterEach(async ({ page }) => {
    await expectNoCrash(page)
    expect(errors).toEqual([])
  })

  test('la escena vive en la franja de arriba y nada se sale por los lados', async ({ page }) => {
    const band = page.locator('.scene-band')
    await expect(band).toBeVisible()
    const box = (await band.boundingBox())!
    const vh = page.viewportSize()!.height
    expect(box.y).toBe(0)
    expect(box.height).toBeLessThan(vh * 0.5)

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow).toBeLessThanOrEqual(0)
    await expect(page.locator('html')).toHaveClass(/snap-home/)
  })

  test('cada bloque encaja con su forma asentada y el texto bajo la franja', async ({ page }) => {
    // Recorre varias formas: con WebGL por software (CI) tarda más que el resto.
    test.slow()
    const band = (await page.locator('.scene-band').boundingBox())!
    const steps = page.locator('main [data-shape]')
    const count = await steps.count()
    expect(count).toBeGreaterThan(5)

    for (let i = 0; i < count; i++) {
      const step = steps.nth(i)
      const shape = await step.getAttribute('data-shape')
      // La misma posición que usa el director de escena en móvil: el ancla justo bajo la franja.
      // En un bloque (Step) cuenta su padding superior, que ya reserva el hueco de la franja.
      await step.evaluate((el, bandHeight) => {
        const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
        const isStep = el.classList.contains('snap-start')
        const pad = isStep ? parseFloat(getComputedStyle(el).paddingTop) : 0
        const top = el.getBoundingClientRect().top + window.scrollY + pad
        window.scrollTo({ top: top - bandHeight - 2 * rem, behavior: 'instant' })
      }, band.height)
      await expectShape(page, shape!)
      // El primer texto del bloque empieza por debajo de la franja 3D.
      const first = step.locator('h2, h3, p').first()
      if (await first.count()) {
        const top = (await first.boundingBox())!.y
        expect(top).toBeGreaterThanOrEqual(band.height - 1)
      }
    }
  })

  test('Principios se apilan en vertical, sin carril horizontal', async ({ page }) => {
    await expect(page.locator('#principles [data-shape]')).toHaveCount(4)
    await expect(page.locator('#principles .will-change-transform')).toHaveCount(0)
  })

  test('la cabecera navega al CV y vuelve', async ({ page }) => {
    await page
      .getByRole('navigation', { name: 'Principal' })
      .getByRole('link', { name: 'CV' })
      .click()
    await expect(page).toHaveURL(/\/es\/cv$/)
    await page.locator('header a[hreflang="en"]').click()
    await expect(page).toHaveURL(/\/en\/cv$/)
    await page.getByRole('link', { name: 'Home' }).first().click()
    await expect(page).toHaveURL(/\/en$/)
  })
})
