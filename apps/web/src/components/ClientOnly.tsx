import { useEffect, useState, type ReactNode } from 'react'

/**
 * Pinta sus hijos solo en el navegador, después del primer render. El HTML pre-renderizado en el
 * build (ADR-0010) no los incluye, y el primer render del cliente coincide con él: las escenas
 * WebGL aparecen después sin cambiar lo que ya se veía.
 */
export function ClientOnly({
  children,
  fallback = null,
}: {
  children: ReactNode
  /** Lo que se pinta antes (y en el HTML pre-renderizado). */
  fallback?: ReactNode
}) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])
  return mounted ? children : fallback
}
