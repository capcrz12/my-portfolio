import { useContent } from '../content'
import { HIGHLIGHT_TECH_IDS, stackGroups, type HighlightTechId, type StackGroupId } from '../content/profile'
import type { ShapeName } from '../scene/shapes/generated'
import { Card, Chips, Eyebrow, H2, Section, Step } from './layout'

const SHAPE: Record<HighlightTechId, ShapeName> = {
  react: 'reactAtom',
  typescript: 'tsLogo',
  three: 'threeLogo',
  django: 'djangoLogo',
}

export function Stack() {
  const t = useContent()
  const last = HIGHLIGHT_TECH_IDS.length - 1
  return (
    <Section id="stack" title={t.nav.sections.stack}>
      {HIGHLIGHT_TECH_IDS.map((id, i) => {
        const h = t.stack.highlights[id]
        return (
          <Step key={id} shape={SHAPE[id]}>
            {i === 0 && (
              <div className="mb-6">
                <Eyebrow>04 · {t.nav.sections.stack}</Eyebrow>
                <H2>{t.stack.title}</H2>
                <p className="mt-3 text-lg text-muted">{t.stack.intro}</p>
              </div>
            )}
            <Card>
              <h3 className="font-display text-3xl font-semibold">{h.name}</h3>
              <p className="mt-3 leading-relaxed text-fg/90">{h.body}</p>
              {i === last && (
                <div className="mt-8 border-t border-line pt-6">
                  <h3 className="font-semibold">{t.stack.groupsTitle}</h3>
                  <dl className="mt-4 space-y-4">
                    {(Object.keys(stackGroups) as StackGroupId[]).map((g) => (
                      <div key={g}>
                        <dt className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">
                          {t.stack.groups[g]}
                        </dt>
                        <dd>
                          <Chips items={stackGroups[g]} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </Card>
          </Step>
        )
      })}
    </Section>
  )
}
