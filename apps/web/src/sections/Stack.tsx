import { useEffect } from 'react'
import { useContent } from '../content'
import {
  HIGHLIGHT_TECH_IDS,
  stackGroups,
  type HighlightTechId,
  type StackGroupId,
} from '../content/profile'
import type { ShapeName } from '../scene/shapes/generated'
import { supportsWebGL2 } from '../lib/webgl'
import { useExperience } from '../store/experience'
import { Card, Chips, Eyebrow, H2, Section, Step } from './layout'
import { TECH_SHAPES } from './stackShapes'

const SHAPE: Record<HighlightTechId, ShapeName> = {
  react: 'reactAtom',
  typescript: 'tsLogo',
  three: 'threeLogo',
  django: 'djangoLogo',
}

export function Stack() {
  const t = useContent()
  const last = HIGHLIGHT_TECH_IDS.length - 1
  const pinned = useExperience((s) => s.pinnedShape)
  const setPinned = useExperience((s) => s.setPinnedShape)
  // Sin escena 3D no hay nada que formar: los chips son solo texto.
  const scene = supportsWebGL2()
  const pressable = scene
    ? {
        has: (tech: string) => tech in TECH_SHAPES,
        isPressed: (tech: string) => pinned !== null && TECH_SHAPES[tech] === pinned,
        onPress: (tech: string) => {
          const shape = TECH_SHAPES[tech] ?? null
          setPinned(shape === pinned ? null : shape)
        },
      }
    : undefined
  // Al salir de la portada, la forma fijada no debe quedarse para la próxima visita.
  useEffect(() => () => setPinned(null), [setPinned])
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
                  {scene && <p className="mt-1 text-sm text-muted">{t.stack.pressHint}</p>}
                  <dl className="mt-4 space-y-4">
                    {(Object.keys(stackGroups) as StackGroupId[]).map((g) => (
                      <div key={g}>
                        <dt className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">
                          {t.stack.groups[g]}
                        </dt>
                        <dd>
                          <Chips items={stackGroups[g]} pressable={pressable} />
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
