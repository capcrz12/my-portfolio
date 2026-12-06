import { describe, expect, it } from 'vitest'
import vercel from '../../vercel.json'
import { chooseLang, parseAcceptLanguage, readLangCookie } from './langPref'

describe('idioma de la primera visita', () => {
  it('lee la cookie de idioma entre otras', () => {
    expect(readLangCookie('theme=dark; lang=en; x=1')).toBe('en')
    expect(readLangCookie('lang=fr')).toBeNull()
    expect(readLangCookie('')).toBeNull()
  })

  it('la elección manual manda sobre el navegador', () => {
    expect(chooseLang('lang=es', ['en-US', 'en'])).toBe('es')
    expect(chooseLang('lang=en', ['es-ES'])).toBe('en')
  })

  it('sin elección, el primer idioma del navegador que tiene la web; si no, español', () => {
    expect(chooseLang('', ['en-GB', 'es'])).toBe('en')
    expect(chooseLang('', ['es-ES', 'en'])).toBe('es')
    expect(chooseLang('', ['fr-FR', 'en-US'])).toBe('en')
    expect(chooseLang('', ['de-DE', 'fr'])).toBe('es')
  })
})

describe('redirecciones de vercel.json', () => {
  const root = vercel.redirects.filter((r) => r.source === '/')
  const headerRule = root.find((r) => r.has?.[0]?.type === 'header')!
  // El patrón lleva sus propios ^ y $: decide igual tanto si Vercel compara el valor entero como si busca dentro.
  const pattern = new RegExp(headerRule.has![0]!.value)

  it('la cookie va antes que el idioma del navegador, y español es el último recurso', () => {
    const kinds = root.map((r) => r.has?.[0]?.type ?? 'default')
    expect(kinds).toEqual(['cookie', 'cookie', 'header', 'default'])
    expect(root.at(-1)?.destination).toBe('/es')
  })

  it.each([
    'en-US,en;q=0.9',
    'en',
    'EN-gb',
    'es-ES,es;q=0.9,en;q=0.8',
    'fr-FR,fr;q=0.9,en-US;q=0.8,en;q=0.7',
    'de-DE,de;q=0.9',
    'eu-ES,eu;q=0.9,es;q=0.8,en;q=0.7',
    'eu,en;q=0.5',
    '*',
    'pt-BR, en;q=0.6',
  ])('Accept-Language «%s» decide lo mismo en Vercel y en el navegador', (header) => {
    const client = chooseLang('', parseAcceptLanguage(header))
    const server = pattern.test(header.toLowerCase()) ? 'en' : 'es'
    expect(server).toBe(client)
  })
})
