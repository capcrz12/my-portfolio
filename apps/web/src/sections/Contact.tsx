import { useState, type FormEvent } from 'react'
import { GitHubIcon, LinkedInIcon, MailIcon } from '../components/Icons'
import { useContent } from '../content'
import { profile } from '../content/profile'
import { playPop } from '../lib/audio'
import { useExperience } from '../store/experience'
import { Card, Eyebrow, H2, Section, Step } from './layout'

const inputClass =
  'mt-1 w-full rounded-2xl border border-line bg-bg/70 px-4 py-3 text-fg focus:border-terracotta focus:outline-none'

/** Clave pública de Web3Forms: reenvía el formulario al correo sin backend propio. */
const FORM_KEY =
  (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined) || profile.contactFormKey

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function Contact() {
  const t = useContent()
  const c = t.contact
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [botcheck, setBotcheck] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  const celebrate = () => {
    const s = useExperience.getState()
    s.launchPlane()
    if (s.sound) playPop(1.4, 0.15)
  }

  /** Sin clave configurada (p. ej. en local) se abre el cliente de correo, como antes. */
  const openMailClient = () => {
    const subject = encodeURIComponent(`Portfolio · ${name}`)
    const body = encodeURIComponent(`${message}

${name} · ${email}`)
    celebrate()
    setStatus('sent')
    window.setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    }, 700)
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return
    if (!FORM_KEY) return openMailClient()
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: FORM_KEY,
          subject: `Portfolio · ${name.trim()}`,
          from_name: 'Portfolio',
          name: name.trim(),
          email: email.trim(),
          replyto: email.trim(),
          message: message.trim(),
          botcheck,
        }),
      })
      const data = (await res.json()) as { success?: boolean }
      if (!res.ok || !data.success) throw new Error(`HTTP ${res.status}`)
      celebrate()
      setStatus('sent')
      setName('')
      setEmail('')
      setMessage('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section id="contact" title={t.nav.sections.contact}>
      <Step shape="paperPlane">
        <Card keepOnMobile>
          <Eyebrow>08 · {t.nav.sections.contact}</Eyebrow>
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
              {c.email}
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                autoComplete="email"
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
            {/* Trampa para bots: invisible para personas y fuera del orden de tabulación. */}
            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              aria-hidden="true"
              autoComplete="off"
              checked={botcheck === 'on'}
              onChange={(e) => setBotcheck(e.target.checked ? 'on' : '')}
              className="hidden"
            />
            <button type="submit" className="clay-button" disabled={status === 'sending'}>
              {status === 'sending' ? c.sending : c.submit}
            </button>
            <div aria-live="polite" className="text-sm">
              {status === 'sent' && <p className="text-muted">{c.sent}</p>}
              {status === 'error' && (
                <p className="text-accent">
                  {c.error}{' '}
                  <a href={`mailto:${profile.email}`} className="underline underline-offset-4">
                    {profile.email}
                  </a>
                </p>
              )}
            </div>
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
