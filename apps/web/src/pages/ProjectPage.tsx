import { Fragment, useLayoutEffect } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router'
import { Header } from '../components/Header'
import { ExternalIcon, GitHubIcon } from '../components/Icons'
import { Seo } from '../components/Seo'
import { PROJECTS_SEGMENT, projectPath, useContent, useLang } from '../content'
import { PROJECT_IDS, projectMeta, type ProjectId } from '../content/profile'
import { Chips } from '../sections/layout'
import { NotFoundPage } from './NotFoundPage'

function isProjectId(value: unknown): value is ProjectId {
  return typeof value === 'string' && (PROJECT_IDS as readonly string[]).includes(value)
}

/** Caso de estudio de un proyecto: capturas, arquitectura, retos y qué haría diferente. */
export function ProjectPage() {
  const t = useContent()
  const lang = useLang()
  const { id } = useParams()
  const { pathname } = useLocation()

  // Desde la portada se llega con el scroll muy abajo: la página empieza arriba.
  // Con llaves: en Chrome reciente scrollTo devuelve una Promise, y React la tomaría por la limpieza.
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  const project = isProjectId(id) ? t.projects.items[id] : undefined
  const study = project?.caseStudy
  if (!isProjectId(id) || !project || !study) return <NotFoundPage />

  // /en/proyectos/x -> /en/projects/x
  if (pathname.split('/')[2] !== PROJECTS_SEGMENT[lang]) {
    return <Navigate to={projectPath(lang, id)} replace />
  }

  const meta = projectMeta[id]
  const l = t.projects.labels
  const c = t.projects.caseStudy
  const shots = meta.screenshots ?? []
  const desktop = shots.filter((s) => !s.mobile)
  const mobile = shots.filter((s) => s.mobile)

  const screenshot = (s: (typeof shots)[number]) => {
    const text = study.screenshots[s.id]
    return (
      <figure key={s.id}>
        <a
          href={s.src}
          target="_blank"
          rel="noreferrer"
          aria-label={`${c.openImage}: ${text?.caption ?? ''}`}
          className="block overflow-hidden rounded-2xl border border-line shadow-lg"
        >
          <img
            src={s.src}
            alt={text?.alt ?? ''}
            width={s.width}
            height={s.height}
            loading="lazy"
            decoding="async"
            className="h-auto w-full"
          />
        </a>
        {text && <figcaption className="mt-2 text-sm text-muted">{text.caption}</figcaption>}
      </figure>
    )
  }

  return (
    <>
      <Seo
        title={project.name}
        description={study.summary}
        image={meta.screenshots?.length ? `/og/${id}.jpg` : undefined}
        imageAlt={project.tagline}
      />
      <Header />
      <main id="main" className="mx-auto max-w-6xl px-5 pb-20 pt-28 md:px-8">
        <Link to={`/${lang}#projects`} className="text-sm underline-offset-4 hover:underline">
          ← {c.back}
        </Link>

        <header className="mt-4 max-w-3xl">
          <p className="font-mono text-sm text-accent">{meta.year}</p>
          <h1 className="font-display mt-1 text-5xl font-semibold tracking-tight md:text-6xl">
            {project.name}
          </h1>
          <p className="mt-3 text-xl text-fg/90">{project.tagline}</p>
          <p className="mt-6 text-lg leading-relaxed text-muted">{study.summary}</p>
          <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-semibold">{l.client}</dt>
              <dd className="text-fg/85">{project.client}</dd>
            </div>
            <div>
              <dt className="font-semibold">{l.role}</dt>
              <dd className="text-fg/85">{project.role}</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            {meta.demo && (
              <a href={meta.demo} target="_blank" rel="noreferrer" className="clay-button">
                {l.demo} <ExternalIcon />
              </a>
            )}
            {meta.repo?.map((r, _, all) => (
              <a
                key={r}
                href={r}
                target="_blank"
                rel="noreferrer"
                className="clay-card inline-flex items-center gap-2 !rounded-full px-4 py-2.5 text-sm font-semibold"
              >
                <GitHubIcon /> {l.repo}
                {/* Con varios repositorios (frontend y API), el nombre de cada uno los distingue. */}
                {all.length > 1 && ` · ${r.split('/').pop()}`}
              </a>
            ))}
          </div>
        </header>

        {shots.length > 0 && (
          <section className="mt-16" aria-labelledby="screenshots">
            <h2 id="screenshots" className="font-display text-3xl font-semibold">
              {c.screenshotsTitle}
            </h2>
            {study.screenshotsNote && (
              <p className="mt-2 max-w-3xl text-sm text-muted">{study.screenshotsNote}</p>
            )}
            <div className="mt-6 grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_220px]">
              <div className="grid gap-8">{desktop.map(screenshot)}</div>
              {mobile.length > 0 && (
                <div className="mx-auto grid w-full max-w-[260px] gap-8 md:sticky md:top-28">
                  {mobile.map(screenshot)}
                </div>
              )}
            </div>
          </section>
        )}

        <section className="mt-16" aria-labelledby="architecture">
          <h2 id="architecture" className="font-display text-3xl font-semibold">
            {c.architectureTitle}
          </h2>
          <p className="mt-3 max-w-3xl text-lg text-muted">{study.architecture.intro}</p>
          <ol className="mt-6 flex flex-col gap-3 md:flex-row md:items-stretch">
            {study.architecture.tiers.map((tier, i) => (
              <Fragment key={tier.title}>
                {i > 0 && (
                  <li
                    aria-hidden="true"
                    className="grid place-items-center font-mono text-2xl text-accent"
                  >
                    <span className="md:hidden">↓</span>
                    <span className="max-md:hidden">→</span>
                  </li>
                )}
                <li className="clay-card flex-1 p-5">
                  <p className="font-mono text-xs text-accent">0{i + 1}</p>
                  <h3 className="mt-1 font-semibold">{tier.title}</h3>
                  <ul className="mt-3 space-y-3 text-sm">
                    {tier.items.map((item) => (
                      <li key={item.name}>
                        <p className="font-semibold text-fg/90">{item.name}</p>
                        <p className="text-fg/75">{item.detail}</p>
                      </li>
                    ))}
                  </ul>
                </li>
              </Fragment>
            ))}
          </ol>
          <h3 className="mt-8 font-semibold">{c.flowsTitle}</h3>
          <ol className="mt-3 max-w-3xl list-decimal space-y-2 pl-5 text-fg/85 marker:font-mono marker:text-accent">
            {study.architecture.flows.map((flow) => (
              <li key={flow}>{flow}</li>
            ))}
          </ol>
        </section>

        <section className="mt-16" aria-labelledby="challenges">
          <h2 id="challenges" className="font-display text-3xl font-semibold">
            {c.challengesTitle}
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {study.challenges.map((ch) => (
              <article key={ch.title} className="clay-card p-7">
                <h3 className="font-display text-2xl font-semibold">{ch.title}</h3>
                <p className="mt-3 leading-relaxed text-fg/90">{ch.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div>
            <h2 className="font-display text-3xl font-semibold">{c.differentlyTitle}</h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 leading-relaxed text-fg/90 marker:text-terracotta">
              {study.differently.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold">{c.stackTitle}</h2>
            <div className="mt-6">
              <Chips items={meta.stack} />
            </div>
          </div>
        </section>

        <Link to={`/${lang}#projects`} className="clay-button mt-16">
          ← {c.back}
        </Link>
      </main>
    </>
  )
}
