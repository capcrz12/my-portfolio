import { Expandable } from '../components/Expandable'
import { useContent } from '../content'
import { Card, Eyebrow, H2, Section, Step } from './layout'

export function About() {
  const t = useContent()
  return (
    <Section id="about" title={t.nav.sections.about}>
      <Step shape="desk">
        <Card>
          <div className="flex items-center gap-5">
            <img
              src="/img/carlos.webp"
              alt={t.about.photoAlt}
              width={192}
              height={192}
              loading="lazy"
              decoding="async"
              className="size-20 shrink-0 rounded-[1.6rem] object-cover shadow-lg ring-4 ring-surface md:size-24"
            />
            <div>
              <Eyebrow>01 · {t.nav.sections.about}</Eyebrow>
              <H2>{t.about.title}</H2>
            </div>
          </div>
          <div className="mt-6 space-y-4 leading-relaxed text-fg/90">
            <p>{t.about.paragraphs[0]}</p>
            <Expandable className="space-y-4">
              {t.about.paragraphs.slice(1).map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </Expandable>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 text-sm">
            <span className="clay-chip">{t.about.location}</span>
            <span className="clay-chip">{t.about.availability}</span>
          </div>
        </Card>
      </Step>
    </Section>
  )
}
