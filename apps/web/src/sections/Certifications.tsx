import { ExternalIcon } from '../components/Icons'
import { useContent } from '../content'
import { certificationsByIssuer, type Certification } from '../content/profile'
import { Card, Eyebrow, H2, Section, Step } from './layout'

export function Certifications() {
  const t = useContent()
  const c = t.certifications
  return (
    <Section id="certifications" title={t.nav.sections.certifications}>
      <Step shape="medal">
        <div className="w-full">
          <div className="mb-6">
            <Eyebrow>06 · {t.nav.sections.certifications}</Eyebrow>
            <H2>{c.title}</H2>
            <p className="mt-3 text-lg text-muted">{c.intro}</p>
          </div>
          <Card keepOnMobile>
            <div className="space-y-8">
              {certificationsByIssuer().map((group) => (
                <section key={group.issuer} aria-labelledby={`issuer-${group.issuer}`}>
                  <h3
                    id={`issuer-${group.issuer}`}
                    className="font-mono text-xs uppercase tracking-widest text-muted"
                  >
                    {c.issuers[group.issuer]}
                  </h3>
                  <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                    {group.items.map((cert) => (
                      <li key={cert.id}>
                        <Badge cert={cert} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </Card>
        </div>
      </Step>
    </Section>
  )
}

function Badge({ cert }: { cert: Certification }) {
  const c = useContent().certifications
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/60">
      {cert.image ? (
        <img
          src={cert.image.src}
          width={cert.image.width}
          height={cert.image.height}
          alt={c.badgeAlt(cert.name)}
          loading="lazy"
          decoding="async"
          className="aspect-[480/327] w-full object-cover"
        />
      ) : (
        // Sin imagen oficial: una placa con el nombre, del mismo tamaño que las insignias.
        <div
          aria-hidden="true"
          className="font-display flex aspect-[480/327] w-full items-center justify-center bg-terracotta/15 px-4 text-center text-2xl font-semibold"
        >
          {cert.name}
        </div>
      )}
      <div className="flex flex-1 flex-col p-4">
        <h4 className="font-semibold leading-snug">{cert.name}</h4>
        <p className="mt-1 text-sm text-muted">
          <time dateTime={cert.issued}>{c.issued(cert.issued)}</time>
        </p>
        <a
          href={cert.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${c.verify} ${cert.name}`}
          className="mt-3 inline-flex items-center gap-1 self-start text-sm text-fg/85 underline decoration-terracotta/60 underline-offset-4 hover:text-accent"
        >
          {c.verify} <ExternalIcon />
        </a>
      </div>
    </article>
  )
}
