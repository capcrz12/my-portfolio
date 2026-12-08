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

  test('Certificaciones: insignias agrupadas, verificables y con su medalla', async ({ page }) => {
    const section = page.locator('#certifications')
    await section.scrollIntoViewIfNeeded()
    await expectShape(page, 'medal')
    await expect(section.getByRole('heading', { name: 'Claude Academy · Anthropic' })).toBeVisible()
    await expect(
      section.getByRole('img', { name: 'Insignia del curso Claude Code 101' }),
    ).toBeVisible()
    const verify = section.getByRole('link', { name: 'Verificar Claude Code 101' })
    await expect(verify).toHaveAttribute(
      'href',
      'https://academy.claude.com/verify/fab486b938b52b77fbccfd513a565fb1',
    )
    await expect(verify).toHaveAttribute('target', '_blank')
    // Three.js Journey no tiene imagen oficial, pero sí su enlace.
    await expect(section.getByRole('link', { name: 'Verificar Three.js Journey' })).toBeVisible()
  })

  test('Certificaciones: Experiencia y la terminal llevan a la sección', async ({ page }) => {
    await page
      .locator('#experience')
      .getByRole('link', { name: /Ver las \d+ certificaciones/ })
      .click()
    await expect(page.locator('#certifications')).toBeInViewport()
    await page.evaluate(() => window.scrollTo(0, 0))
    const dialog = await openTerminal(page)
    const input = dialog.getByRole('textbox')
    await input.fill('certifications')
    await input.press('Enter')
    await expect(page.locator('#certifications')).toBeInViewport()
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

  test('Hora: ?hora= fuerza la franja y la terminal la cambia', async ({ page }) => {
    await page.goto('/es?hora=noche')
    const scene = page.locator('[data-day-part]')
    await expect(scene).toHaveAttribute('data-day-part', 'night')
    await expect(page.locator('#hero')).toContainText('Buenas noches, soy')

    const dialog = await openTerminal(page)
    const input = dialog.getByRole('textbox')
    await input.fill('time sunset')
    await input.press('Enter')
    await expect(scene).toHaveAttribute('data-day-part', 'sunset')
    await expect(page.locator('#hero')).toContainText('Buenas tardes, soy')
  })

  test('Hora: el enlace personalizado saluda según la hora', async ({ page }) => {
    await page.goto('/es?para=Acme&hora=manana')
    await expect(page.locator('#hero')).toContainText('Buenos días, equipo de Acme 👋 Soy')
  })
})
