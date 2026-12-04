import { useEffect, useRef, useState, type Ref } from 'react'
import { useContent } from '../content'
import { railPosition } from '../lib/rail'
import { PRINCIPLE_IDS, type PrincipleId } from '../content/profile'
import type { ShapeName } from '../scene/shapes/generated'
import { useExperience } from '../store/experience'
import { Card, Eyebrow, H2, Section, Step } from './layout'

const SHAPE: Record<PrincipleId, ShapeName> = {
  clean: 'sphere',
  scalable: 'scalable',
  maintainable: 'scaffold',
  agile: 'agileLoop',
}

const COUNT = PRINCIPLE_IDS.length

export function Principles() {
  const reducedMotion = useExperience((s) => s.reducedMotion)
  // Con movimiento reducido, las tarjetas se apilan en vertical como el resto de secciones.
  return reducedMotion ? <StackedPrinciples /> : <HorizontalPrinciples />
}

function Intro({ ref }: { ref?: Ref<HTMLDivElement> }) {
  const t = useContent()
  return (
    // En móvil, el título lleva fondo de tarjeta para leerse sobre las bolitas.
    <div ref={ref} className="mb-6 max-md:clay-card max-md:p-5">
      <Eyebrow>03 · {t.nav.sections.principles}</Eyebrow>
      <H2>{t.principles.title}</H2>
      <p className="mt-3 text-lg text-muted">{t.principles.intro}</p>
    </div>
  )
}

function PrincipleCard({ id, index }: { id: PrincipleId; index: number }) {
  const t = useContent()
  const p = t.principles.items[id]
  return (
    <Card className="h-full">
      <p className="font-mono text-sm text-accent">
        {String(index + 1).padStart(2, '0')} / {String(COUNT).padStart(2, '0')}
      </p>
      <h3 className="font-display mt-2 text-3xl font-semibold">{p.title}</h3>
      <p className="mt-4 leading-relaxed text-fg/90">{p.body}</p>
      <p className="mt-5 rounded-2xl bg-sage/25 px-4 py-3 text-sm">
        <span aria-hidden="true">→ </span>
        {p.proof}
      </p>
    </Card>
  )
}

function StackedPrinciples() {
  const t = useContent()
  return (
    <Section id="principles" title={t.nav.sections.principles}>
      {PRINCIPLE_IDS.map((id, i) => (
        <Step key={id} shape={SHAPE[id]}>
          {i === 0 && <Intro />}
          <PrincipleCard id={id} index={i} />
        </Step>
      ))}
    </Section>
  )
}

/**
 * El scroll vertical desplaza las tarjetas de derecha a izquierda: la sección queda fija
 * (sticky) mientras se recorre su altura, igual a una pantalla por principio.
 *
 * Hay dos capas fijas superpuestas:
 * - Delante del canvas: el título y el indicador, con un hueco reservado para la tarjeta.
 * - Detrás del canvas (`-z-10`): las tarjetas. Cada una entra desde fuera de la pantalla por la
 *   derecha, pasa por detrás de las bolitas y sale por la izquierda, también fuera de la pantalla.
 */
function HorizontalPrinciples() {
  const t = useContent()
  const markers = useRef<(HTMLDivElement | null)[]>([])
  const cards = useRef<(HTMLDivElement | null)[]>([])
  const back = useRef<HTMLDivElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const slot = useRef<HTMLDivElement>(null)
  const intro = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [railHeight, setRailHeight] = useState(0)

  useEffect(() => {
    let frame = 0
    const compact = window.matchMedia('(max-width: 767px)')
    const update = () => {
      frame = 0
      const vh = window.innerHeight
      const offsets = markers.current.map((m) => {
        const r = m?.getBoundingClientRect()
        return r ? r.top + r.height / 2 - vh / 2 : 0
      })
      const x = railPosition(offsets)
      // La capa trasera ocupa todo el ancho de la pantalla y recorta lo que sale de ella
      // (overflow: clip), así las tarjetas de fuera no generan scroll horizontal.
      const vw = document.documentElement.clientWidth
      if (back.current) {
        const left = back.current.parentElement?.getBoundingClientRect().left ?? 0
        back.current.style.marginLeft = `${-left}px`
        back.current.style.width = `${vw}px`
      }
      // Coloca las tarjetas justo en el hueco que reserva la capa delantera.
      if (rail.current && slot.current && back.current) {
        const s = slot.current.getBoundingClientRect()
        const b = back.current.getBoundingClientRect()
        rail.current.style.top = `${s.top - b.top}px`
        rail.current.style.left = `${s.left - b.left}px`
        rail.current.style.width = `${s.width}px`
      }
      // Un ancho de pantalla entre tarjetas: la siguiente espera fuera, a la derecha.
      cards.current.forEach((card, i) => {
        if (card) card.style.transform = `translate3d(${(i - x) * vw}px, 0, 0)`
      })
      // En móvil el título tapa la escena: se desvanece al pasar del primer principio.
      if (intro.current) {
        const fade = compact.matches ? Math.max(0, 1 - x * 2) : 1
        intro.current.style.opacity = String(fade)
      }
      setActive(Math.round(x))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const resize = new ResizeObserver(() => {
      if (rail.current) setRailHeight(rail.current.offsetHeight)
      schedule()
    })
    if (rail.current) resize.observe(rail.current)
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <Section id="principles" title={t.nav.sections.principles}>
      <div className="relative" style={{ height: `${COUNT * 100}svh` }}>
        {/* Marcadores para el director de escena: uno por pantalla, con la forma de cada principio. */}
        {PRINCIPLE_IDS.map((id, i) => (
          <div
            key={id}
            ref={(el) => {
              markers.current[i] = el
            }}
            data-shape={SHAPE[id]}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 h-svh"
            style={{ top: `${i * 100}svh` }}
          />
        ))}
        {/*
          Cada capa va en su propio contenedor absoluto de toda la altura (sin z-index, para no
          crear un contexto de apilamiento): así ambas dejan de estar fijas a la vez al final.
        */}
        <div className="absolute inset-0">
          <div className="pointer-events-none sticky top-0 flex h-svh items-end pb-10 pt-24 md:items-center md:py-28">
            <div className="w-full md:max-w-[48%]">
              <Intro ref={intro} />
              <div ref={slot} style={{ height: railHeight }} />
              <ol className="mt-5 flex gap-2" aria-hidden="true">
                {PRINCIPLE_IDS.map((id, i) => (
                  <li
                    key={id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === active ? 'w-8 bg-terracotta' : 'w-3 bg-fg/20'
                    }`}
                  />
                ))}
              </ol>
            </div>
          </div>
        </div>
        {/* Capa trasera, por detrás del canvas. */}
        <div className="absolute inset-0">
          <div ref={back} className="sticky top-0 -z-10 h-svh overflow-clip">
            <div ref={rail} className="absolute grid">
              {PRINCIPLE_IDS.map((id, i) => (
                <div
                  key={id}
                  ref={(el) => {
                    cards.current[i] = el
                  }}
                  className="will-change-transform [grid-area:1/1]"
                >
                  <PrincipleCard id={id} index={i} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
