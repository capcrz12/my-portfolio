import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Turnstile, turnstileEnabled } from '../components/Turnstile'
import { useContent } from '../content'
import { createVisit, fetchVisits, isDemoMode } from '../lib/guestbookApi'
import { BEAD_COLORS, beadHex, type BeadColor } from '../lib/palette'
import { useExperience } from '../store/experience'
import { Card, Eyebrow, H2, Section, Step } from './layout'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const inputClass =
  'mt-1 w-full rounded-2xl border border-line bg-bg/70 px-4 py-3 text-fg placeholder:text-muted/70 focus:border-terracotta focus:outline-none'

export function Guestbook() {
  const t = useContent()
  const g = t.guestbook
  const visits = useExperience((s) => s.visits)
  const theme = useExperience((s) => s.theme)
  const { setVisits, addVisit, highlightVisit } = useExperience.getState()
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [color, setColor] = useState<BeadColor>('terracotta')
  const [token, setToken] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  useEffect(() => {
    const controller = new AbortController()
    fetchVisits(controller.signal)
      .then(setVisits)
      .catch(() => undefined)
    return () => controller.abort()
  }, [setVisits])

  const onToken = useCallback((value: string) => setToken(value), [])

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || status === 'sending') return
    setStatus('sending')
    try {
      const visit = await createVisit({ name, message, color, turnstileToken: token })
      addVisit(visit)
      setStatus('sent')
      setName('')
      setMessage('')
    } catch {
      setStatus('error')
    }
  }

  const real = visits.filter((v) => !v.demo)
  const recent = [...real].reverse().slice(0, 6)

  return (
    <Section id="guestbook" title={t.nav.sections.guestbook}>
      <Step shape="pedestal">
        <Card>
          <Eyebrow>06 · {t.nav.sections.guestbook}</Eyebrow>
          <H2>{g.title}</H2>
          <p className="mt-4 leading-relaxed text-fg/90">{g.intro}</p>
          <p className="mt-2 font-mono text-sm text-accent" aria-live="polite">
            {g.count(visits.length)}
          </p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <label className="block text-sm font-medium">
              {g.name}
              <input
                required
                maxLength={40}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
                autoComplete="given-name"
              />
            </label>
            <label className="block text-sm font-medium">
              {g.message}
              <textarea
                maxLength={140}
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={inputClass}
              />
            </label>
            <fieldset>
              <legend className="text-sm font-medium">{g.color}</legend>
              <div className="mt-2 flex gap-3">
                {BEAD_COLORS.map((c) => (
                  <label key={c} className="cursor-pointer" title={g.colors[c]}>
                    <input
                      type="radio"
                      name="bead-color"
                      value={c}
                      checked={color === c}
                      onChange={() => setColor(c)}
                      className="peer sr-only"
                    />
                    <span className="sr-only">{g.colors[c]}</span>
                    <span
                      aria-hidden="true"
                      className="block size-9 rounded-full shadow-[inset_0_-4px_0_rgb(0_0_0/0.15)] ring-offset-2 ring-offset-surface transition peer-checked:scale-110 peer-checked:ring-2 peer-checked:ring-fg peer-focus-visible:ring-2 peer-focus-visible:ring-accent"
                      style={{ background: beadHex[theme][c] }}
                    />
                  </label>
                ))}
              </div>
            </fieldset>
            {turnstileEnabled && <Turnstile onToken={onToken} theme={theme} />}
            <button type="submit" className="clay-button" disabled={status === 'sending'}>
              {status === 'sending' ? g.sending : g.submit}
            </button>
            <div aria-live="polite" className="text-sm">
              {status === 'sent' && (
                <p>
                  {g.thanks} {!isDemoMode && g.pending}
                </p>
              )}
              {status === 'error' && <p className="text-accent">{g.error}</p>}
              {isDemoMode && <p className="mt-2 text-muted">{g.demoNotice}</p>}
            </div>
          </form>

          <div className="mt-8 border-t border-line pt-6">
            <h3 className="font-semibold">{g.recent}</h3>
            {recent.length === 0 ? (
              <p className="mt-2 text-sm text-muted">{g.empty}</p>
            ) : (
              <ul className="mt-3 space-y-2">
                {recent.map((v) => (
                  <li
                    key={v.id}
                    onMouseEnter={() => highlightVisit(v.id)}
                    onMouseLeave={() => highlightVisit(null)}
                    className="flex items-start gap-3 rounded-2xl px-2 py-1.5 text-sm hover:bg-bg/60"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1 size-3 shrink-0 rounded-full"
                      style={{ background: beadHex[theme][v.color] }}
                    />
                    <span>
                      <strong>{v.name}</strong>
                      {v.message && <span className="text-fg/80"> · {v.message}</span>}
                      {v.pending && <span className="text-muted"> · {g.pending}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Card>
      </Step>
    </Section>
  )
}
