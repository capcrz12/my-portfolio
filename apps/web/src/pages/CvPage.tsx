import { Link } from 'react-router'
import { Header } from '../components/Header'
import { Seo } from '../components/Seo'
import { useContent, useLang } from '../content'
import {
  certificationsByIssuer,
  PROJECT_IDS,
  profile,
  projectMeta,
  stackGroups,
  type StackGroupId,
} from '../content/profile'

/** Modo reclutador: todo el perfil en 2D, listo para imprimir o guardar como PDF. */
export function CvPage() {
  const t = useContent()
  const lang = useLang()
  const e = t.experience

  return (
    <>
      <Seo title={t.cv.title} description={t.cv.summary} />
      <Header />
      <main id="main" className="mx-auto max-w-4xl px-5 pb-20 pt-28 print:pt-0">
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link to={`/${lang}`} className="text-sm underline-offset-4 hover:underline">
            ← {t.cv.back}
          </Link>
          <button type="button" onClick={() => window.print()} className="clay-button">
            {t.cv.print}
          </button>
        </div>

        <article className="clay-card p-8 md:p-12 print:rounded-none print:border-0 print:p-0 print:shadow-none">
          <header className="grid gap-5 border-b border-line pb-6 sm:grid-cols-[auto_minmax(0,1fr)] print:grid-cols-[auto_minmax(0,1fr)]">
            {/* En escritorio y en el PDF ocupa toda la altura de la cabecera: la celda se
                estira con el texto y la imagen, absoluta, no influye en esa altura. */}
            <div className="relative size-24 sm:aspect-square sm:h-full sm:w-auto print:aspect-square print:h-full print:w-auto">
              <img
                src="/img/carlos.webp"
                alt={t.about.photoAlt}
                width={192}
                height={192}
                decoding="async"
                className="absolute inset-0 size-full rounded-[1.6rem] object-cover shadow-lg ring-4 ring-surface print:rounded-2xl print:shadow-none print:ring-0"
              />
            </div>
            <div className="min-w-0">
              <h1 className="font-display text-5xl font-semibold tracking-tight">
                {profile.fullName}
              </h1>
              <p className="mt-2 text-xl">{t.hero.role}</p>
              <p className="text-muted">{t.hero.degree}</p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                <li>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </li>
                <li>
                  <a href={profile.links.linkedin}>linkedin.com/in/carlosperezcruz</a>
                </li>
                <li>
                  <a href={profile.links.github}>github.com/capcrz12</a>
                </li>
                <li>
                  {t.about.location} · {t.contact.availability}
                </li>
              </ul>
            </div>
          </header>

          <section className="mt-8 print-break-avoid">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {t.cv.summaryTitle}
            </h2>
            <p className="mt-3 leading-relaxed">{t.cv.summary}</p>
          </section>

          <section className="mt-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {t.cv.experienceTitle}
            </h2>
            <ol className="mt-3 space-y-6">
              {e.items.map((item) => (
                <li key={item.company} className="print-break-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold">
                      {item.role} · {item.company}
                    </h3>
                    <p className="font-mono text-sm text-muted">{item.period}</p>
                  </div>
                  {item.client && <p className="text-sm text-muted">{item.client}</p>}
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {t.cv.projectsTitle}
            </h2>
            <ul className="mt-3 space-y-4">
              {PROJECT_IDS.map((id) => {
                const p = t.projects.items[id]
                const meta = projectMeta[id]
                return (
                  <li key={id} className="print-break-avoid">
                    <h3 className="font-semibold">
                      {p.name}{' '}
                      <span className="font-mono text-sm font-normal text-muted">
                        · {meta.year}
                      </span>
                    </h3>
                    <p className="text-sm">{p.tagline}</p>
                    <p className="text-sm text-muted">{meta.stack.join(' · ')}</p>
                    {meta.demo && (
                      <a href={meta.demo} className="text-sm text-accent">
                        {meta.demo.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                      </a>
                    )}
                  </li>
                )
              })}
            </ul>
          </section>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <section className="print-break-avoid">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {t.cv.skillsTitle}
              </h2>
              <dl className="mt-3 space-y-2 text-sm">
                {(Object.keys(stackGroups) as StackGroupId[]).map((g) => (
                  <div key={g}>
                    <dt className="font-semibold">{t.stack.groups[g]}</dt>
                    <dd className="text-fg/85">{stackGroups[g].join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section className="print-break-avoid">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {e.educationTitle}
              </h2>
              <p className="mt-3 text-sm font-semibold">{e.education.degree}</p>
              <p className="text-sm text-muted">
                {e.education.school} · {e.education.period}
              </p>
              <h2 className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {e.languagesTitle}
              </h2>
              <ul className="mt-3 text-sm">
                {e.languages.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <h2 className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {e.certificationsTitle}
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {certificationsByIssuer()
                  .flatMap((g) => g.items)
                  .map((c) => (
                    <li key={c.id}>
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold underline underline-offset-4"
                      >
                        {c.name}
                      </a>
                      <p className="text-muted">
                        {t.certifications.issuers[c.issuer]} · {t.certifications.issued(c.issued)}
                      </p>
                      <p className="break-all font-mono text-[10px] text-muted">
                        {c.url.replace('https://', '')}
                      </p>
                    </li>
                  ))}
              </ul>
            </section>
          </div>
        </article>
      </main>
    </>
  )
}
