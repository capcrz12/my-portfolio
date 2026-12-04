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

/** Bloque de scroll asociado a una forma de la escena. Sin `shape`, las formas las declaran sus hijos. */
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
      className={`flex min-h-[100svh] items-end pb-14 pt-[46svh] md:items-center md:py-28 ${className}`}
    >
      <div className="w-full md:max-w-[48%]">{children}</div>
    </div>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`clay-card p-6 md:p-9 ${className}`}>{children}</div>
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

export function Chips({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="clay-chip">
          {item}
        </li>
      ))}
    </ul>
  )
}
