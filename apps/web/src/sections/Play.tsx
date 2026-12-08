import { useEffect, useState, type FormEvent } from 'react'
import { useContent, useLang } from '../content'
import { CLAY_TEXT_MAX } from '../lib/clayText'
import { supportsWebGL2 } from '../lib/webgl'
import { useExperience } from '../store/experience'
import { Card, Eyebrow, H2, Section, Step } from './layout'

/** Parámetro de la URL que rellena el nombre: `?nombre=Ana` en español, `?name=Ana` en inglés. */
const PARAM = { es: 'nombre', en: 'name' } as const

const inputClass =
  'mt-1 w-full rounded-2xl border border-line bg-bg/70 px-4 py-3 text-fg focus:border-terracotta focus:outline-none'

/** «Tu nombre en arcilla»: las bolitas forman el texto que escriba el visitante. */
export function Play() {
  const t = useContent()
  const p = t.play
  const lang = useLang()
  const visitorName = useExperience((s) => s.visitorName)
  const setVisitorName = useExperience((s) => s.setVisitorName)
  const [value, setValue] = useState(visitorName ?? '')
  const [copied, setCopied] = useState(false)
  const webgl = supportsWebGL2()

  // Un enlace compartido (?nombre=Ana#play) llega con el nombre ya moldeado.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const shared = (params.get(PARAM.es) ?? params.get(PARAM.en) ?? '')
      .trim()
      .slice(0, CLAY_TEXT_MAX)
    if (shared) {
      setValue(shared)
      setVisitorName(shared)
    }
  }, [setVisitorName])

  // Si otro sitio cambia el nombre (la terminal con `clay`), el campo lo refleja.
  useEffect(() => {
    if (visitorName) setValue(visitorName)
  }, [visitorName])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const name = value.trim()
    if (!name) return
    setVisitorName(name)
    setCopied(false)
  }

  const copyLink = async () => {
    const name = (visitorName ?? value).trim()
    if (!name) return
    const url = new URL(`/${lang}`, window.location.origin)
    url.searchParams.set(PARAM[lang], name)
    url.hash = 'play'
    try {
      await navigator.clipboard.writeText(url.toString())
      setCopied(true)
    } catch {
      window.prompt(p.copyFallback, url.toString())
    }
  }

  return (
    <Section id="play" title={t.nav.sections.play}>
      <Step shape="visitor">
        <Card>
          <Eyebrow>07 · {t.nav.sections.play}</Eyebrow>
          <H2>{p.title}</H2>
          <p className="mt-4 leading-relaxed text-fg/90">{p.intro}</p>
          <form onSubmit={submit} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
            <label className="block flex-1 text-sm font-medium">
              {p.label}
              <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                maxLength={CLAY_TEXT_MAX}
                placeholder={p.placeholder}
                autoComplete="given-name"
                className={inputClass}
              />
            </label>
            <button type="submit" className="clay-button" disabled={!value.trim()}>
              {p.submit}
            </button>
          </form>
          {visitorName && (
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
              <button type="button" onClick={copyLink} className="clay-chip !py-2">
                {p.copy}
              </button>
              <span aria-live="polite" className="text-muted">
                {copied && p.copied}
              </span>
            </div>
          )}
          {!webgl && visitorName && (
            <p className="font-display mt-6 text-5xl font-semibold text-terracotta">
              {visitorName}
            </p>
          )}
          {!webgl && <p className="mt-4 text-sm text-muted">{p.noWebgl}</p>}
        </Card>
      </Step>
    </Section>
  )
}
