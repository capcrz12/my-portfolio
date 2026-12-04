import { useEffect, useRef, useState } from 'react'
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

function Intro() {
  const t = useContent()
  return (
    <div className="mb-6">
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
 */
function HorizontalPrinciples() {
  const t = useContent()
  const markers = useRef<(HTMLDivElement | null)[]>([])
  const rail = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const vh = window.innerHeight
      const offsets = markers.current.map((m) => {
        const r = m?.getBoundingClientRect()
        return r ? r.top + r.height / 2 - vh / 2 : 0
      })
      const x = railPosition(offsets)
      if (rail.current) rail.current.style.transform = `translate3d(${-x * 100}%, 0, 0)`
      setActive(Math.round(x))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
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
        <div className="sticky top-0 flex h-svh items-end pb-10 pt-24 md:items-center md:py-28">
          <div className="w-full md:max-w-[48%]">
            <Intro />
            {/* Cada tarjeta lleva su propio margen para la sombra, así las vecinas no asoman por los lados. */}
            <div className="-m-4 overflow-hidden py-4">
              <div ref={rail} className="flex will-change-transform">
                {PRINCIPLE_IDS.map((id, i) => (
                  <div key={id} className="w-full shrink-0 px-4">
                    <PrincipleCard id={id} index={i} />
                  </div>
                ))}
              </div>
            </div>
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
    </Section>
  )
}
