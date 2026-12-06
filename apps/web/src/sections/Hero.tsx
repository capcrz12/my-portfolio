import { Link } from 'react-router'
import { AnimatedHeadline } from '../components/AnimatedHeadline'
import { ClientOnly } from '../components/ClientOnly'
import { ArrowIcon } from '../components/Icons'
import { useContent, useLang } from '../content'
import { profile } from '../content/profile'
import { scrollToId } from '../lib/scroll'
import { useExperience } from '../store/experience'
import { Section, Step } from './layout'

export function Hero() {
  const t = useContent()
  const lang = useLang()
  const company = useExperience((s) => s.company)
  const dayPart = useExperience((s) => s.dayPart)
  return (
    <Section id="hero" title={t.nav.sections.hero}>
      <Step shape={company ? 'company' : 'initials'}>
        <p className="fade-up mb-4 text-lg text-muted">
          {company ? (
            t.hero.personalGreeting(company, dayPart)
          ) : (
            // La hora del visitante solo se conoce en el navegador.
            <ClientOnly fallback={t.hero.greeting(null)}>{t.hero.greeting(dayPart)}</ClientOnly>
          )}
        </p>
        <h1 className="font-display text-6xl font-semibold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
          <AnimatedHeadline text={profile.name} />
        </h1>
        <p className="mt-6 text-2xl font-medium md:text-3xl">
          <AnimatedHeadline text={t.hero.role} delay={250} />
        </p>
        <p className="fade-up mt-2 text-muted" style={{ animationDelay: '500ms' }}>
          {t.hero.degree}
        </p>
        <p
          className="fade-up font-display mt-8 max-w-md text-xl italic text-accent"
          style={{ animationDelay: '650ms' }}
        >
          {t.hero.tagline}
        </p>
        <div className="fade-up mt-10 flex flex-wrap gap-3" style={{ animationDelay: '800ms' }}>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('projects')
            }}
            className="clay-button"
          >
            {t.hero.ctaProjects} <ArrowIcon />
          </a>
          <Link
            to={`/${lang}/cv`}
            className="clay-card inline-flex items-center !rounded-full px-5 py-3 font-semibold"
          >
            {t.hero.ctaCv}
          </Link>
        </div>
        <p className="mt-14 hidden font-mono text-xs uppercase tracking-[0.25em] text-muted md:block">
          ↓ {t.hero.scrollHint}
        </p>
      </Step>
    </Section>
  )
}
