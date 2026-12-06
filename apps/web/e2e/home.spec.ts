import { expect, test } from '@playwright/test'
import { collectErrors, expectNoCrash, expectShape, openTerminal } from './helpers'

test.describe('portada (escritorio)', () => {
  let errors: string[]
  test.beforeEach(async ({ page }) => {
    errors = collectErrors(page)
    await page.goto('/es')
  })
  test.afterEach(async ({ page }) => {
    await expectNoCrash(page)
    expect(errors).toEqual([])
  })

  test('Principios: el carril, el indicador y la escena van sincronizados', async ({ page }) => {
    // Recorre varias formas: con WebGL por software (CI) tarda más que el resto.
    test.slow()
    const markers = page.locator('#principles [data-shape]')
    await expect(markers).toHaveCount(4)
    const bars = page.locator('#principles ol[aria-hidden] li')
    const shapes = await markers.evaluateAll((els) =>
      els.map((el) => el.getAttribute('data-shape')),
    )

    for (const [i, shape] of shapes.entries()) {
      await markers.nth(i).evaluate((el) => el.scrollIntoView({ block: 'center' }))
      await expectShape(page, shape!)
      await expect(bars.nth(i)).toHaveClass(/bg-terracotta/)
      await expect(page.locator('#principles ol[aria-hidden] li.bg-terracotta')).toHaveCount(1)
    }
  })

  test('terminal: se abre con Ctrl+K, responde y se cierra con exit', async ({ page }) => {
    const dialog = await openTerminal(page)

    const input = dialog.getByRole('textbox')
    await input.fill('help')
    await input.press('Enter')
    const log = dialog.getByRole('log')
    await expect(log).toContainText('Comandos disponibles:')
    await expect(log).toContainText('sudo hire carlos')

    await input.fill('lang en')
    await input.press('Enter')
    await expect(page).toHaveURL(/\/en$/)

    await input.fill('exit')
    await input.press('Enter')
    await expect(dialog).toBeHidden()
  })

  test('terminal: `cv` lleva al CV', async ({ page }) => {
    const input = (await openTerminal(page)).getByRole('textbox')
    await input.fill('cv')
    await input.press('Enter')
    await expect(page).toHaveURL(/\/es\/cv$/)
  })

  test('Juega: las bolitas moldean el nombre del visitante', async ({ page }) => {
    const play = page.locator('#play')
    await play.scrollIntoViewIfNeeded()
    await play.getByPlaceholder('Tu nombre').fill('Ana')
    await play.getByRole('button', { name: 'Moldear' }).click()
    await expectShape(page, 'visitor')
    await expect(play.getByRole('button', { name: 'Copiar enlace' })).toBeVisible()
  })

  test('Juega: un enlace compartido llega con el nombre moldeado', async ({ page }) => {
    await page.goto('/es?nombre=Ana#play')
    await expect(page.locator('#play').getByPlaceholder('Tu nombre')).toHaveValue('Ana')
    await expectShape(page, 'visitor')
  })

  test('Stack: pulsar una tecnología forma su logo y el scroll lo suelta', async ({ page }) => {
    const react = page.getByRole('button', { name: 'React', exact: true })
    const ts = page.getByRole('button', { name: 'TypeScript', exact: true })
    await react.evaluate((el) => el.scrollIntoView({ block: 'center' }))
    await expectShape(page, 'djangoLogo')

    await react.click()
    await expect(react).toHaveAttribute('aria-pressed', 'true')
    await expectShape(page, 'reactAtom')

    await ts.click()
    await expect(ts).toHaveAttribute('aria-pressed', 'true')
    await expect(react).toHaveAttribute('aria-pressed', 'false')
    await expectShape(page, 'tsLogo')

    // Volver a pulsar la suelta.
    await ts.click()
    await expect(ts).toHaveAttribute('aria-pressed', 'false')
    await expectShape(page, 'djangoLogo')

    // Seguir con el scroll también la suelta.
    await react.click()
    await expectShape(page, 'reactAtom')
    await page
      .locator('#projects [data-shape]')
      .first()
      .evaluate((el) => el.scrollIntoView({ block: 'center' }))
    await expect(react).toHaveAttribute('aria-pressed', 'false')
  })
})
