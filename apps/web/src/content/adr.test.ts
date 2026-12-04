import { describe, expect, it } from 'vitest'
import readme from '../../../../README.md?raw'
import { dictionaries } from '.'

// Vite lista los ficheros de docs/adr sin depender de las APIs de Node.
const files = Object.keys(
  import.meta.glob('../../../../docs/adr/*.md', { query: '?raw', import: 'default' }),
)
  .map((path) => path.split('/').pop()!)
  .filter((f) => /^\d{4}-.+\.md$/.test(f))
  .sort()

describe('ADR', () => {
  it('encuentra las decisiones en docs/adr', () => {
    expect(files.length).toBeGreaterThanOrEqual(8)
  })

  it('el README enlaza todas las decisiones', () => {
    for (const file of files) expect(readme).toContain(`(docs/adr/${file})`)
  })

  it('la página «Cómo está hecho» lista todas las decisiones, en los dos idiomas', () => {
    for (const lang of ['es', 'en'] as const) {
      const adrs = dictionaries[lang].howItsBuilt.adrs
      expect(adrs.map((a) => a.file)).toEqual(files)
      for (const a of adrs) expect(a.file.startsWith(a.id)).toBe(true)
    }
  })
})
