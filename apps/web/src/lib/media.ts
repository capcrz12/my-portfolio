import { useEffect, useState } from 'react'

/** Móvil: por debajo del breakpoint `md` de Tailwind. */
export const COMPACT_QUERY = '(max-width: 767px)'

export function isCompact(): boolean {
  return typeof window !== 'undefined' && window.matchMedia(COMPACT_QUERY).matches
}

export function useCompact(): boolean {
  const [compact, setCompact] = useState(isCompact)
  useEffect(() => {
    const mq = window.matchMedia(COMPACT_QUERY)
    const onChange = () => setCompact(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return compact
}
