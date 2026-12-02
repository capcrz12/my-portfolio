import { describe, expect, it } from 'vitest'
import { SHAPE_NAMES } from '../scene/shapes/generated'
import { detectLang, dictionaries, swapLangInPath } from './index'

/** Estructura de un objeto: claves y longitudes de arrays, sin los textos. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape)
  if (typeof value === 'function') return 'fn'
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]))
  }
  return typeof value
}

describe('contenido', () => {
  it('español e inglés tienen exactamente la misma estructura', () => {
    expect(shape(dictionaries.en)).toEqual(shape(dictionaries.es))
  })

  it('hay una descripción accesible para cada forma', () => {
    for (const dict of Object.values(dictionaries)) {
      for (const name of SHAPE_NAMES) expect(dict.shapes[name]).toBeTruthy()
    }
  })

  it('no hay textos vacíos', () => {
    const walk = (v: unknown): void => {
      if (typeof v === 'string') expect(v.trim().length).toBeGreaterThan(0)
      else if (v && typeof v === 'object') Object.values(v).forEach(walk)
    }
    Object.values(dictionaries).forEach(walk)
  })
})

describe('idioma', () => {
  it('detecta el idioma del navegador con español por defecto', () => {
    expect(detectLang(['en-GB', 'es'])).toBe('en')
    expect(detectLang(['fr-FR'])).toBe('es')
  })

  it('cambia el prefijo de idioma de la ruta', () => {
    expect(swapLangInPath('/es/cv', 'en')).toBe('/en/cv')
    expect(swapLangInPath('/en', 'es')).toBe('/es')
    expect(swapLangInPath('/', 'en')).toBe('/en/')
  })
})
