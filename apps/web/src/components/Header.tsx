import type { ReactNode } from 'react'
import { rememberLang } from '../lib/langPref'
import { Link, useLocation } from 'react-router'
import { otherLang, swapLangInPath, useContent, useLang } from '../content'
import { useExperience } from '../store/experience'
import {
  HandIcon,
  MoonIcon,
  PauseIcon,
  PlayIcon,
  SoundOffIcon,
  SoundOnIcon,
  SunIcon,
  TerminalIcon,
} from './Icons'

function IconButton({
  label,
  pressed,
  onClick,
  children,
  className = '',
  keyShortcuts,
}: {
  label: string
  pressed?: boolean
  onClick: () => void
  children: ReactNode
  className?: string
  keyShortcuts?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={pressed}
      aria-keyshortcuts={keyShortcuts}
      title={label}
      className={`${className} grid size-10 place-items-center rounded-full text-fg transition hover:bg-surface aria-pressed:bg-terracotta aria-pressed:text-cream`}
    >
      {children}
    </button>
  )
}

export function Header({ sceneControls = false }: { sceneControls?: boolean }) {
  const t = useContent()
  const lang = useLang()
  const location = useLocation()
  const { theme, sound, mold, paused, toggleTheme, toggleSound, toggleMold, togglePaused } =
    useExperience()
  const to = otherLang(lang)

  return (
    <header className="no-print fixed inset-x-0 top-0 z-40 px-4 pt-4 md:px-8">
      <a
        href="#main"
        className="clay-card sr-only px-4 py-2 focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        {t.nav.skipToContent}
      </a>
      <div className="clay-card mx-auto flex max-w-6xl items-center gap-2 !rounded-full px-3 py-1.5">
        <Link
          to={`/${lang}`}
          className="font-display rounded-full px-3 py-1 text-xl font-semibold tracking-tight"
          aria-label={t.nav.home}
        >
          C<span className="text-terracotta">.</span>P
        </Link>
        <nav aria-label="Principal" className="ml-auto flex items-center gap-1 text-sm font-medium">
          <Link to={`/${lang}/cv`} className="rounded-full px-3 py-2 hover:bg-surface">
            {t.nav.cv}
          </Link>
          <Link
            to={`/${lang}/how-its-built`}
            className="hidden rounded-full px-3 py-2 hover:bg-surface sm:inline-block"
          >
            {t.nav.howItsBuilt}
          </Link>
          <Link
            to={swapLangInPath(location.pathname, to) + location.hash}
            hrefLang={to}
            lang={to}
            onClick={() => rememberLang(to)}
            className="rounded-full px-3 py-2 hover:bg-surface"
          >
            <span className="sm:hidden">{to.toUpperCase()}</span>
            <span className="hidden sm:inline">{t.nav.switchLanguage}</span>
          </Link>
        </nav>
        <div className="flex items-center">
          {sceneControls && (
            <>
              <IconButton
                label={mold ? t.nav.moldOff : t.nav.moldOn}
                pressed={mold}
                onClick={toggleMold}
              >
                <HandIcon />
              </IconButton>
              <IconButton
                label={paused ? t.nav.resume : t.nav.pause}
                pressed={paused}
                onClick={togglePaused}
              >
                {paused ? <PlayIcon /> : <PauseIcon />}
              </IconButton>
              <IconButton
                label={sound ? t.nav.soundOff : t.nav.soundOn}
                pressed={sound}
                onClick={toggleSound}
              >
                {sound ? <SoundOnIcon /> : <SoundOffIcon />}
              </IconButton>
            </>
          )}
          <IconButton
            label={t.nav.terminal}
            onClick={() => useExperience.getState().setTerminalOpen(true)}
            className="!hidden md:!grid"
            keyShortcuts="Control+K Meta+K /"
          >
            <TerminalIcon />
          </IconButton>
          <IconButton
            label={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </IconButton>
        </div>
      </div>
    </header>
  )
}
