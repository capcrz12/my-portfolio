import { Expandable } from '../components/Expandable'
import { ExternalIcon } from '../components/Icons'
import { useContent } from '../content'
import type { ShapeName } from '../scene/shapes/generated'
import { Card, Chips, Eyebrow, H2, Section, Step } from './layout'

/** Forma de la escena mientras se lee cada puesto, en el orden de `experience.items`. */
const ITEM_SHAPES: readonly ShapeName[] = ['aircraft', 'satellite']

export function Experience() {
  const t = useContent()
  const e = t.experience
  return (
    <Section id="experience" title={t.nav.sections.experience}>
      <Step>
        <Card>
          <Eyebrow>02 · git log --career</Eyebrow>
          <H2>{e.title}</H2>
          <ol className="mt-8 space-y-8 border-l-2 border-dashed border-line pl-6">
            {e.items.map((item, i) => (
              <li
                key={item.company}
                data-shape={ITEM_SHAPES[i] ?? 'satellite'}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] top-1.5 size-4 rounded-full border-4 border-surface bg-terracotta"
                />
                <p className="font-mono text-xs text-muted">{item.period}</p>
                <h3 className="mt-1 text-lg font-semibold">
                  {item.role} · <span className="text-accent">{item.company}</span>
                </h3>
                {item.client && <p className="text-sm text-muted">{item.client}</p>}
                <p className="mt-2 text-fg/90">{item.summary}</p>
                <Expandable className="mt-3">
                  <ul className="list-disc space-y-1 pl-5 text-sm text-fg/85 marker:text-terracotta">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className="mt-3">
                    <Chips items={item.tech} />
                  </div>
                </Expandable>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid gap-6 border-t border-line pt-6 text-sm sm:grid-cols-3">
            <div>
              <h3 className="font-semibold">{e.educationTitle}</h3>
              <p className="mt-1 text-fg/85">{e.education.degree}</p>
              <p className="text-muted">
                {e.education.school} · {e.education.period}
              </p>
            </div>
            <div>
              <h3 className="font-semibold">{e.languagesTitle}</h3>
              <ul className="mt-1 text-fg/85">
                {e.languages.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">{e.certificationsTitle}</h3>
              <ul className="mt-1 space-y-1">
                {e.certifications.map((c) => (
                  <li key={c.url}>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-fg/85 underline decoration-terracotta/60 underline-offset-4 hover:text-accent"
                    >
                      {c.name} <ExternalIcon />
                    </a>
                    <p className="text-muted">
                      {c.issuer} · {c.date}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      </Step>
    </Section>
  )
}
