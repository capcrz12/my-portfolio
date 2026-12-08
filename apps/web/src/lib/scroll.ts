import Lenis from 'lenis'

let lenis: Lenis | null = null
let frame = 0

/** Scroll suavizado. Se desactiva con movimiento reducido. */
export function startSmoothScroll(): () => void {
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9 })
  const raf = (time: number) => {
    lenis?.raf(time)
    frame = requestAnimationFrame(raf)
  }
  frame = requestAnimationFrame(raf)
  return () => {
    cancelAnimationFrame(frame)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToId(id: string): void {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) {
    // Lenis calcula el destino con su scroll interno, que solo se actualiza con el evento
    // `scroll`. Si la página se acaba de mover sin él (un `focus()`, un salto nativo…), ese valor
    // está desfasado y el destino sale mal: se sincroniza antes.
    lenis.resize()
    lenis.scrollTo(el, { offset: 0 })
  } else el.scrollIntoView({ behavior: 'smooth' })
  el.focus({ preventScroll: true })
}
