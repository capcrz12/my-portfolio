import type { ReactNode } from 'react'
import type { SceneShape } from '../scene/shapes/loadShapes'
import type { SectionId } from '../content/profile'

export function Section({
  id,
  title,
  children,
}: {
  id: SectionId
  title: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-label={title}
      tabIndex={-1}
      className="relative mx-auto max-w-6xl px-5 md:px-8"
    >
      {children}
    </section>
  )
}

/**
 * Bloque de scroll asociado a una forma de la escena. Sin `shape`, las formas las declaran sus hijos.
 * En móvil ocupa una pantalla, el texto empieza justo bajo la franja de la escena y el scroll
 * encaja en su borde superior (ADR-0009).
 */
export function Step({
  shape,
  children,
  className = '',
}: {
  shape?: SceneShape
  children: ReactNode
  className?: string
}) {
  return (
    <div
      data-shape={shape}
      className={`flex min-h-[100svh] snap-start items-start pb-14 pt-[calc(var(--band)+2rem)] md:items-center md:py-28 ${className}`}
    >
      <div className="w-full md:max-w-[48%]">{children}</div>
    </div>
  )
}

/**
 * Tarjeta de cristal. En móvil el texto va limpio sobre el fondo, sin caja, salvo con
 * `keepOnMobile` (tarjetas de proyecto, formularios).
 */
export function Card({
  children,
  className = '',
  keepOnMobile = false,
}: {
  children: ReactNode
  className?: string
  keepOnMobile?: boolean
}) {
  const box = keepOnMobile ? 'clay-card p-6 md:p-9' : 'md:clay-card md:p-9'
  return <div className={`${box} ${className}`}>{children}</div>
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
      {children}
    </p>
  )
}

export function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-display text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
      {children}
    </h2>
  )
}

export function Chips({
  items,
  pressable,
}: {
  items: readonly string[]
  /** Elementos que se pueden pulsar, con su estado y qué hacer al pulsarlos. */
  pressable?: {
    isPressed: (item: string) => boolean
    onPress: (item: string) => void
    has: (item: string) => boolean
  }
}) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) =>
        pressable?.has(item) ? (
          <li key={item}>
            <button
              type="button"
              aria-pressed={pressable.isPressed(item)}
              onClick={() => pressable.onPress(item)}
              className="clay-chip cursor-pointer gap-1.5 ring-1 ring-accent/50 transition hover:ring-accent aria-pressed:bg-accent aria-pressed:text-white aria-pressed:ring-accent"
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current opacity-70" />
              {item}
            </button>
          </li>
        ) : (
          <li key={item} className="clay-chip">
            {item}
          </li>
        ),
      )}
    </ul>
  )
}
