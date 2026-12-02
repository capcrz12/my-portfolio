import { useEffect } from 'react'
import { useContent } from '../content'
import { SECTION_IDS } from '../content/profile'
import { scrollToId } from '../lib/scroll'
import { useExperience } from '../store/experience'

/** Índice lateral: un punto de arcilla por sección que se rellena según avanzas. */
export function SectionNav() {
  const t = useContent()
  const active = useExperience((s) => s.activeSection)
  const setActive = useExperience((s) => s.setActiveSection)
  const activeIndex = SECTION_IDS.indexOf(active)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        const top = visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (top) setActive(top.target.id as (typeof SECTION_IDS)[number])
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.1] },
    )
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [setActive])

  return (
    <nav
      aria-label={t.nav.sectionNav}
      className="no-print fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 lg:block"
    >
      <ol className="flex flex-col gap-3">
        {SECTION_IDS.map((id, i) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault()
                scrollToId(id)
              }}
              aria-current={id === active ? 'true' : undefined}
              className="group flex items-center justify-end gap-3"
            >
              <span className="pointer-events-none translate-x-1 text-xs font-medium text-muted opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                {t.nav.sections[id]}
              </span>
              <span
                className={[
                  'block size-3 rounded-full border-2 border-terracotta transition-all duration-500',
                  i <= activeIndex ? 'bg-terracotta' : 'bg-transparent',
                  id === active ? 'scale-150' : '',
                ].join(' ')}
              />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
