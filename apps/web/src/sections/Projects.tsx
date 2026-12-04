import { Expandable } from '../components/Expandable'
import { ExternalIcon, GitHubIcon } from '../components/Icons'
import { Link } from 'react-router'
import { projectPath, useContent, useLang } from '../content'
import { PROJECT_IDS, projectMeta, type ProjectId } from '../content/profile'
import type { ShapeName } from '../scene/shapes/generated'
import { Card, Chips, Eyebrow, H2, Section, Step } from './layout'

const SHAPE: Record<ProjectId, ShapeName> = {
  entescultor: 'sculpture',
  matematicas: 'mathShape',
  sendadigital: 'mountains',
}

export function Projects() {
  const t = useContent()
  const lang = useLang()
  const l = t.projects.labels
  return (
    <Section id="projects" title={t.nav.sections.projects}>
      {PROJECT_IDS.map((id, i) => {
        const p = t.projects.items[id]
        const meta = projectMeta[id]
        return (
          <Step key={id} shape={SHAPE[id]}>
            {i === 0 && (
              // En móvil, el título lleva fondo de tarjeta para leerse sobre las bolitas.
              <div className="mb-6 max-md:clay-card max-md:p-5">
                <Eyebrow>05 · {t.nav.sections.projects}</Eyebrow>
                <H2>{t.projects.title}</H2>
                <p className="mt-3 text-lg text-muted">{t.projects.intro}</p>
              </div>
            )}
            <Card>
              <article aria-labelledby={`project-${id}`}>
                <p className="font-mono text-sm text-accent">{meta.year}</p>
                <h3 id={`project-${id}`} className="font-display mt-1 text-3xl font-semibold">
                  {p.name}
                </h3>
                <p className="mt-2 text-lg text-fg/90">{p.tagline}</p>
                <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-semibold">{l.client}</dt>
                    <dd className="text-fg/85">{p.client}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">{l.role}</dt>
                    <dd className="text-fg/85">{p.role}</dd>
                  </div>
                </dl>
                <Expandable className="mt-4">
                  <dl className="grid gap-4 text-sm sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <dt className="font-semibold">{l.problem}</dt>
                      <dd className="text-fg/85">{p.problem}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="font-semibold">{l.solution}</dt>
                      <dd className="text-fg/85">{p.solution}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="font-semibold">{l.decisions}</dt>
                      <dd>
                        <ul className="mt-1 list-disc space-y-1 pl-5 text-fg/85 marker:text-terracotta">
                          {p.decisions.map((d) => (
                            <li key={d}>{d}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="font-semibold">{l.outcome}</dt>
                      <dd className="text-fg/85">{p.outcome}</dd>
                    </div>
                  </dl>
                </Expandable>
                <div className="mt-6">
                  <p className="sr-only">{l.stack}</p>
                  <Chips items={meta.stack} />
                </div>
                {p.caseStudy ? (
                  // Con caso de estudio, una sola acción principal; el código está dentro.
                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <Link to={projectPath(lang, id)} className="clay-button">
                      {l.caseStudy} <span aria-hidden="true">→</span>
                    </Link>
                    {meta.demo && (
                      <a
                        href={meta.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
                      >
                        {l.demo} <ExternalIcon />
                      </a>
                    )}
                  </div>
                ) : (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {meta.demo && (
                      <a href={meta.demo} target="_blank" rel="noreferrer" className="clay-button">
                        {l.demo} <ExternalIcon />
                      </a>
                    )}
                    {meta.repo?.map((r) => (
                      <a
                        key={r}
                        href={r}
                        target="_blank"
                        rel="noreferrer"
                        className="clay-card inline-flex items-center gap-2 !rounded-full px-4 py-2.5 text-sm font-semibold"
                      >
                        <GitHubIcon /> {l.repo}
                        {meta.repo && meta.repo.length > 1 && (
                          <span className="font-mono text-xs text-muted">{r.split('/').pop()}</span>
                        )}
                      </a>
                    ))}
                  </div>
                )}
              </article>
            </Card>
          </Step>
        )
      })}
    </Section>
  )
}
