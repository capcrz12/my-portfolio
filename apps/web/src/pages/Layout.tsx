import { lazy, Suspense, useEffect } from 'react'
import { Outlet, useLocation, useParams } from 'react-router'
import { CustomCursor } from '../components/CustomCursor'
import { isLang } from '../content'
import { resolveCompany, sessionStore } from '../lib/personalize'
import { useExperience } from '../store/experience'
import { NotFoundPage } from './NotFoundPage'

const CommandPalette = lazy(() => import('../components/CommandPalette'))

/** Ctrl/⌘+K, o «/» fuera de un campo de texto. */
function isTerminalShortcut(e: KeyboardEvent): boolean {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') return true
  const target = e.target as HTMLElement | null
  const typing = !!target?.closest('input, textarea, select, [contenteditable="true"]')
  return e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey
}

export function Layout() {
  const { lang } = useParams()
  const valid = isLang(lang)
  const setReducedMotion = useExperience((s) => s.setReducedMotion)
  const setCompany = useExperience((s) => s.setCompany)
  const { search } = useLocation()
  const terminalOpen = useExperience((s) => s.terminalOpen)
  const setTerminalOpen = useExperience((s) => s.setTerminalOpen)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!isTerminalShortcut(e)) return
      e.preventDefault()
      setTerminalOpen(!useExperience.getState().terminalOpen)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setTerminalOpen])

  useEffect(() => {
    setCompany(resolveCompany(search, sessionStore()))
  }, [search, setCompany])

  useEffect(() => {
    if (valid) document.documentElement.lang = lang
  }, [lang, valid])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [setReducedMotion])

  if (!valid) return <NotFoundPage />
  return (
    <>
      <CustomCursor />
      <Outlet />
      {terminalOpen && (
        <Suspense fallback={null}>
          <CommandPalette onClose={() => setTerminalOpen(false)} />
        </Suspense>
      )}
    </>
  )
}
