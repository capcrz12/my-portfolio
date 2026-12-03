import { useState, type FormEvent } from 'react'
import { GitHubIcon, LinkedInIcon, MailIcon } from '../components/Icons'
import { useContent } from '../content'
import { profile } from '../content/profile'
import { playPop } from '../lib/audio'
import { useExperience } from '../store/experience'
import { Card, Eyebrow, H2, Section, Step } from './layout'

const inputClass =
  'mt-1 w-full rounded-2xl border border-line bg-bg/70 px-4 py-3 text-fg focus:border-terracotta focus:outline-none'

export function Contact() {
  const t = useContent()
  const c = t.contact
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio · ${name}`)
    const body = encodeURIComponent(`${message}\n\n${name}`)
    const s = useExperience.getState()
    s.launchPlane()
    if (s.sound) playPop(1.4, 0.15)
    setSent(true)
    window.setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    }, 700)
  }

  return (
    <Section id="contact" title={t.nav.sections.contact}>
      <Step shape="paperPlane">
        <Card>
          <Eyebrow>06 · {t.nav.sections.contact}</Eyebrow>
          <H2>{c.title}</H2>
          <p className="mt-4 leading-relaxed text-fg/90">{c.intro}</p>
          <form onSubmit={submit} className="mt-6 space-y-4">
            <label className="block text-sm font-medium">
              {c.name}
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
                autoComplete="name"
              />
            </label>
            <label className="block text-sm font-medium">
              {c.message}
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={inputClass}
              />
            </label>
            <button type="submit" className="clay-button">
              {c.submit}
            </button>
            <p aria-live="polite" className="text-sm text-muted">
              {sent && c.sent}
            </p>
          </form>
          <div className="mt-8 border-t border-line pt-6">
            <p className="text-sm text-muted">{c.or}</p>
            <ul className="mt-3 flex flex-wrap gap-3">
              <li>
                <a href={`mailto:${profile.email}`} className="clay-chip gap-2 !py-2">
                  <MailIcon /> {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="clay-chip gap-2 !py-2"
                >
                  <LinkedInIcon /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="clay-chip gap-2 !py-2"
                >
                  <GitHubIcon /> GitHub
                </a>
              </li>
            </ul>
            <p className="mt-4 text-sm">{c.availability}</p>
          </div>
        </Card>
      </Step>
    </Section>
  )
}
