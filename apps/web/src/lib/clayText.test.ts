import { describe, expect, it } from 'vitest'
import { CLAY_TEXT_MAX, normalizeClayText, splitClayLines } from './clayText'

const latin = (c: string) => /[\p{L}\p{N}&.'-]/u.test(c) && c !== 'ß'

describe('texto en arcilla', () => {
  it('quita los caracteres sin glifo y junta los espacios', () => {
    expect(normalizeClayText('  Ana 🎉   López ', latin)).toBe('Ana López')
    expect(normalizeClayText('Straße', latin)).toBe('Strae')
  })

  it('recorta a la longitud máxima sin dejar espacios al final', () => {
    const out = normalizeClayText('Una empresa con un nombre larguísimo', latin)
    expect(out.length).toBeLessThanOrEqual(CLAY_TEXT_MAX)
    expect(out).toBe(out.trim())
  })

  it('cambia las letras acentuadas sin glifo por su letra base', () => {
    const noTilde = (c: string) => latin(c) && c !== 'ñ'
    expect(normalizeClayText('Peña', noTilde)).toBe('Pena')
    expect(normalizeClayText('Peña', latin)).toBe('Peña')
  })

  it('devuelve vacío si no queda nada moldeable', () => {
    expect(normalizeClayText('🎉🎉', latin)).toBe('')
  })

  it('parte los textos largos por el espacio más cercano a la mitad', () => {
    expect(splitClayLines('Acme')).toEqual(['Acme'])
    expect(splitClayLines('Airbus Defence')).toEqual(['Airbus', 'Defence'])
    expect(splitClayLines('Ana López')).toEqual(['Ana', 'López'])
    expect(splitClayLines('Ana Gil')).toEqual(['Ana', 'Gil'])
    expect(splitClayLines('Ana G')).toEqual(['Ana G'])
    expect(splitClayLines('Supercalifragil')).toEqual(['Supercalifragil'])
    expect(splitClayLines('')).toEqual([])
  })
})
