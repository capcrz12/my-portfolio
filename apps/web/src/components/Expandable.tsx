import { useEffect, useState, type ReactNode } from 'react'
import { useContent } from '../content'

const COMPACT = '(max-width: 767px)'

function useCompact(): boolean {
  const [compact, setCompact] = useState(() => window.matchMedia(COMPACT).matches)
  useEffect(() => {
    const mq = window.matchMedia(COMPACT)
    const onChange = () => setCompact(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return compact
}

/**
 * En móvil pliega el detalle de una tarjeta tras «Leer más» (<details>, accesible por defecto),
 * para que las tarjetas sean más cortas y se vea la escena entre una y otra. En escritorio,
 * el contenido se muestra siempre.
 */
export function Expandable({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const t = useContent()
  const compact = useCompact()
  const [open, setOpen] = useState(false)
  if (!compact) return <div className={className}>{children}</div>
  return (
    <details
      className={`group ${className}`}
      open={open}
      onToggle={(e) => setOpen(e.currentTarget.open)}
    >
      <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-full text-sm font-semibold text-accent underline decoration-terracotta/50 underline-offset-4 [&::-webkit-details-marker]:hidden">
        {open ? t.nav.readLess : t.nav.readMore}
        <span aria-hidden="true" className="transition-transform group-open:rotate-180">
          ↓
        </span>
      </summary>
      <div className="mt-3">{children}</div>
    </details>
  )
}
