import { describe, expect, it } from 'vitest'
import { SHAPE_NAMES } from '../scene/shapes/generated'
import { certifications, certificationsByIssuer, PROJECT_IDS, projectMeta } from './profile'
import { detectLang, dictionaries, projectPath, swapLangInPath } from './index'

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

  it('traduce el segmento de las páginas de proyecto', () => {
    expect(projectPath('es', 'entescultor')).toBe('/es/proyectos/entescultor')
    expect(swapLangInPath('/es/proyectos/entescultor', 'en')).toBe('/en/projects/entescultor')
    expect(swapLangInPath('/en/projects/entescultor', 'es')).toBe('/es/proyectos/entescultor')
  })
})

describe('casos de estudio', () => {
  it('cada captura tiene texto alternativo y pie en los dos idiomas, y no sobra ninguno', () => {
    for (const id of PROJECT_IDS) {
      const ids = (projectMeta[id].screenshots ?? []).map((s) => s.id).sort()
      for (const dict of Object.values(dictionaries)) {
        const study = dict.projects.items[id].caseStudy
        if (!study) continue
        expect(Object.keys(study.screenshots).sort()).toEqual(ids)
      }
    }
  })

  it('hay al menos un caso de estudio completo', () => {
    const study = dictionaries.es.projects.items.entescultor.caseStudy
    expect(study?.challenges.length).toBeGreaterThan(0)
    expect(study?.differently.length).toBeGreaterThan(0)
    expect(projectMeta.entescultor.screenshots?.length).toBeGreaterThan(0)
  })
})

describe('certificaciones', () => {
  // Rutas de las imágenes que existen en public/, sin tipos de Node.
  const images = Object.keys(import.meta.glob('../../public/img/certifications/*')).map((f) =>
    f.replace('../../public', ''),
  )

  it('cada insignia tiene su imagen en public/ y no sobra ninguna', () => {
    const used = certifications.flatMap((c) => (c.image ? [c.image.src] : []))
    expect(used.sort()).toEqual([...images].sort())
  })

  it('los ids son únicos, las fechas válidas y las URLs públicas', () => {
    expect(new Set(certifications.map((c) => c.id)).size).toBe(certifications.length)
    for (const c of certifications) {
      expect(c.issued).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(Number.isNaN(Date.parse(c.issued))).toBe(false)
      expect(c.url).toMatch(/^https:\/\//)
    }
  })

  it('agrupa por emisor, de la más reciente a la más antigua, sin perder ninguna', () => {
    const groups = certificationsByIssuer()
    expect(groups.flatMap((g) => g.items)).toHaveLength(certifications.length)
    for (const g of groups) {
      const dates = g.items.map((c) => c.issued)
      expect(dates).toEqual([...dates].sort().reverse())
    }
  })

  it('formatea la fecha en cada idioma', () => {
    expect(dictionaries.es.certifications.issued('2026-12-08')).toBe('diciembre de 2026')
    expect(dictionaries.en.certifications.issued('2026-12-08')).toBe('December 2026')
  })
})
