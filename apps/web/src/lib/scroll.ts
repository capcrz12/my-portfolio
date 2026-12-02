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
  if (lenis) lenis.scrollTo(el, { offset: 0 })
  else el.scrollIntoView({ behavior: 'smooth' })
  el.focus({ preventScroll: true })
}
