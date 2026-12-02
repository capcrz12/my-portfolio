import { useContent } from '../content'
import { PRINCIPLE_IDS, type PrincipleId } from '../content/profile'
import type { ShapeName } from '../scene/shapes/generated'
import { Card, Eyebrow, H2, Section, Step } from './layout'

const SHAPE: Record<PrincipleId, ShapeName> = {
  clean: 'sphere',
  scalable: 'scalable',
  maintainable: 'scaffold',
  agile: 'agileLoop',
}

export function Principles() {
  const t = useContent()
  return (
    <Section id="principles" title={t.nav.sections.principles}>
      {PRINCIPLE_IDS.map((id, i) => {
        const p = t.principles.items[id]
        return (
          <Step key={id} shape={SHAPE[id]}>
            {i === 0 && (
              <div className="mb-6">
                <Eyebrow>03 · {t.nav.sections.principles}</Eyebrow>
                <H2>{t.principles.title}</H2>
                <p className="mt-3 text-lg text-muted">{t.principles.intro}</p>
              </div>
            )}
            <Card>
              <p className="font-mono text-sm text-accent">
                {String(i + 1).padStart(2, '0')} / {String(PRINCIPLE_IDS.length).padStart(2, '0')}
              </p>
              <h3 className="font-display mt-2 text-3xl font-semibold">{p.title}</h3>
              <p className="mt-4 leading-relaxed text-fg/90">{p.body}</p>
              <p className="mt-5 rounded-2xl bg-sage/25 px-4 py-3 text-sm">
                <span aria-hidden="true">→ </span>
                {p.proof}
              </p>
            </Card>
          </Step>
        )
      })}
    </Section>
  )
}
