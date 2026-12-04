import { describe, expect, it } from 'vitest'
import { cleanCompany, resolveCompany } from './personalize'

function memoryStorage() {
  const data = new Map<string, string>()
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
  }
}

describe('enlace personalizado', () => {
  it('lee ?para= y ?for=', () => {
    expect(resolveCompany('?para=Acme', memoryStorage())).toBe('Acme')
    expect(resolveCompany('?for=Globex%20Corp', memoryStorage())).toBe('Globex Corp')
  })

  it('recuerda la empresa en la sesión cuando la URL ya no la trae', () => {
    const storage = memoryStorage()
    resolveCompany('?para=Acme', storage)
    expect(resolveCompany('', storage)).toBe('Acme')
  })

  it('un parámetro vacío la borra', () => {
    const storage = memoryStorage()
    resolveCompany('?para=Acme', storage)
    expect(resolveCompany('?para=', storage)).toBeNull()
    expect(resolveCompany('', storage)).toBeNull()
  })

  it('limpia espacios y recorta nombres demasiado largos', () => {
    expect(cleanCompany('  Acme \n  Labs ')).toBe('Acme Labs')
    expect(cleanCompany('x'.repeat(80)).length).toBe(30)
  })
})
