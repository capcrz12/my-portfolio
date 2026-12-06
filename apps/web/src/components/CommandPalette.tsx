import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { rememberLang } from '../lib/langPref'
import { useLocation, useNavigate } from 'react-router'
import { swapLangInPath, useContent, useLang } from '../content'
import { profile } from '../content/profile'
import { completeCommand, runCommand, type Action } from '../lib/commands'
import { scrollToId } from '../lib/scroll'
import { useExperience } from '../store/experience'

const CERTIFICATE_URL = 'https://threejs-journey.com/certificate/view/53367/threejs-journey'

interface Entry {
  id: number
  kind: 'input' | 'output'
  text: string
}

/** Terminal con comandos para moverse por la web. Se abre con Ctrl/⌘+K o «/» (ver Layout). */
export default function CommandPalette({ onClose }: { onClose: () => void }) {
  const t = useContent()
  const term = t.terminal
  const lang = useLang()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [value, setValue] = useState('')
  const [log, setLog] = useState<Entry[]>(() => [{ id: 0, kind: 'output', text: term.welcome }])
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState(-1)
  const input = useRef<HTMLInputElement>(null)
  const logEnd = useRef<HTMLDivElement>(null)
  const nextId = useRef(1)

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    input.current?.focus()
    return () => previous?.focus()
  }, [])

  useEffect(() => {
    logEnd.current?.scrollIntoView({ block: 'end' })
  }, [log])

  const goTo = (id: string) => {
    onClose()
    if (pathname === `/${lang}` || pathname === `/${lang}/`) {
      requestAnimationFrame(() => scrollToId(id))
    } else {
      navigate(`/${lang}#${id}`)
    }
  }

  const run = (action: Action) => {
    const s = useExperience.getState()
    switch (action.type) {
      case 'scroll':
        return goTo(action.id)
      case 'cv':
        onClose()
        return navigate(`/${lang}/cv`)
      case 'lang':
        rememberLang(action.value)
        return navigate(swapLangInPath(pathname, action.value))
      case 'open':
        return window.open(action.url, '_blank', 'noopener,noreferrer')
      case 'theme':
        return s.setTheme(action.value)
      case 'time':
        return s.setDayPart(action.value)
      case 'sound':
        return action.value !== s.sound && s.toggleSound()
      case 'pause':
        return s.togglePaused()
      case 'clay':
        s.setVisitorName(action.text)
        return goTo('play')
      case 'hire':
        window.setTimeout(() => {
          goTo('contact')
          window.setTimeout(() => useExperience.getState().launchPlane(), 900)
        }, 1200)
        return
      case 'clear':
        return setLog([])
      case 'close':
        return onClose()
    }
  }

  const submit = () => {
    const line = value
    const result = runCommand(line, {
      text: term,
      links: {
        linkedin: profile.links.linkedin,
        github: profile.links.github,
        email: profile.email,
        certificate: CERTIFICATE_URL,
      },
    })
    const entries: Entry[] = [
      { id: nextId.current++, kind: 'input', text: line },
      ...result.lines.map((text) => ({ id: nextId.current++, kind: 'output' as const, text })),
    ]
    setLog((l) => [...l, ...entries])
    if (line.trim()) setHistory((h) => [...h, line])
    setCursor(-1)
    setValue('')
    result.actions.forEach(run)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      submit()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    } else if (e.key === 'Tab') {
      const matches = completeCommand(value)
      if (matches.length === 0) return
      e.preventDefault()
      if (matches.length === 1) setValue(`${matches[0]} `)
      else
        setLog((l) => [...l, { id: nextId.current++, kind: 'output', text: matches.join('   ') }])
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      if (history.length === 0) return
      e.preventDefault()
      const next =
        e.key === 'ArrowUp'
          ? cursor < 0
            ? history.length - 1
            : Math.max(0, cursor - 1)
          : cursor < 0 || cursor >= history.length - 1
            ? -1
            : cursor + 1
      setCursor(next)
      setValue(next < 0 ? '' : history[next]!)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
      role="presentation"
    >
      <div
        className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={term.title}
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-ink font-mono text-sm text-cream shadow-2xl"
      >
        <div className="flex items-center gap-2 border-b border-cream/10 px-5 py-3">
          <span aria-hidden="true" className="size-3 rounded-full bg-terracotta" />
          <span aria-hidden="true" className="size-3 rounded-full bg-mustard" />
          <span aria-hidden="true" className="size-3 rounded-full bg-sage" />
          <p className="ml-2 text-xs text-cream/60">carlos@portfolio: ~</p>
          <button
            type="button"
            onClick={onClose}
            aria-label={term.close}
            className="ml-auto rounded-full px-2 text-cream/60 hover:text-cream"
          >
            esc
          </button>
        </div>
        <div
          role="log"
          aria-live="polite"
          data-lenis-prevent
          className="max-h-[50vh] overflow-y-auto px-5 py-4 leading-relaxed"
        >
          {log.map((entry) => (
            <p
              key={entry.id}
              className={
                entry.kind === 'input' ? 'text-cream' : 'whitespace-pre-wrap text-cream/75'
              }
            >
              {entry.kind === 'input' && <span className="text-terracotta">$ </span>}
              {entry.text}
            </p>
          ))}
          <div ref={logEnd} />
        </div>
        <label className="flex items-center gap-2 border-t border-cream/10 px-5 py-3">
          <span className="text-terracotta" aria-hidden="true">
            $
          </span>
          <span className="sr-only">{term.label}</span>
          <input
            ref={input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            className="flex-1 bg-transparent text-cream caret-terracotta outline-none placeholder:text-cream/30"
            placeholder="help"
          />
        </label>
      </div>
    </div>
  )
}
