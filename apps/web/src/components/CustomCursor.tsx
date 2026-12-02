import { useEffect, useRef } from 'react'
import { useExperience } from '../store/experience'

const INTERACTIVE = 'a, button, input, textarea, select, label, [data-cursor]'

/** Cursor de arcilla: crece sobre elementos interactivos y se agranda en modo moldear. */
export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null)
  const mold = useExperience((s) => s.mold)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const el = dot.current
    if (!el) return
    document.documentElement.classList.add('has-custom-cursor')
    let x = -100
    let y = -100
    let cx = x
    let cy = y
    let hover = false
    let down = false
    let frame = 0

    const move = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      hover = !!(e.target as Element | null)?.closest?.(INTERACTIVE)
    }
    const press = () => (down = true)
    const release = () => (down = false)
    const loop = () => {
      cx += (x - cx) * 0.25
      cy += (y - cy) * 0.25
      const molding = useExperience.getState().mold
      const scale = (molding ? 3.2 : hover ? 2.2 : 1) * (down ? 0.8 : 1)
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) scale(${scale})`
      frame = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', press)
    window.addEventListener('pointerup', release)
    frame = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('pointerup', release)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('is-molding', mold)
  }, [mold])

  return (
    <div
      ref={dot}
      aria-hidden="true"
      className={[
        'no-print pointer-events-none fixed left-0 top-0 z-[60] hidden size-4 rounded-full transition-[background-color,border] duration-200 [@media(pointer:fine)]:block',
        mold
          ? 'border-2 border-terracotta bg-terracotta/15'
          : 'bg-terracotta/90 mix-blend-multiply dark:mix-blend-screen',
      ].join(' ')}
    />
  )
}
