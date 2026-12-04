import { describe, expect, it } from 'vitest'
import { analyticsUrl, companySlug } from './analytics'

const BASE = 'https://portfolio.example'

describe('analítica', () => {
  it('no envía los nombres de los visitantes', () => {
    expect(analyticsUrl(`${BASE}/es?nombre=Ana#play`, null)).toBe(`${BASE}/es#play`)
    expect(analyticsUrl(`${BASE}/en?name=Bob&utm_source=li`, null)).toBe(`${BASE}/en?utm_source=li`)
  })

  it('registra la empresa del enlace personalizado como ruta', () => {
    expect(analyticsUrl(`${BASE}/es?para=Airbus%20Defence`, 'Airbus Defence')).toBe(
      `${BASE}/es/para/airbus-defence`,
    )
    expect(analyticsUrl(`${BASE}/en/cv`, 'Acme')).toBe(`${BASE}/en/cv/para/acme`)
  })

  it('genera slugs legibles', () => {
    expect(companySlug('  Peña & Núñez, S.L. ')).toBe('pena-nunez-s-l')
    expect(companySlug('🎉')).toBe('')
  })
})
