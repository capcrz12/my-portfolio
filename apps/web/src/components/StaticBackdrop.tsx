import { useCompact } from '../lib/media'

/** Alternativa sin WebGL: unas bolitas decorativas en CSS. En móvil, en la misma franja que la escena. */
export function StaticBackdrop() {
  const compact = useCompact()
  const beads = [
    { size: 220, x: '72%', y: '18%', color: 'var(--color-terracotta)' },
    { size: 120, x: '84%', y: '42%', color: 'var(--color-sage)' },
    { size: 80, x: '66%', y: '52%', color: 'var(--color-lavender)' },
    { size: 46, x: '78%', y: '64%', color: 'var(--color-mustard)' },
  ]
  return (
    <div
      aria-hidden="true"
      className={
        compact
          ? 'scene-band pointer-events-none fixed inset-x-0 top-0 z-30'
          : 'pointer-events-none fixed inset-0 z-0 overflow-hidden'
      }
    >
      {beads.map((b) => (
        <span
          key={b.x + b.y}
          className="absolute rounded-full opacity-70"
          style={{
            width: b.size,
            height: b.size,
            left: b.x,
            top: b.y,
            background: `radial-gradient(circle at 35% 30%, color-mix(in srgb, ${b.color} 55%, white), ${b.color} 60%, color-mix(in srgb, ${b.color} 70%, black))`,
            boxShadow: '0 30px 40px -20px rgb(96 64 44 / 0.4)',
          }}
        />
      ))}
    </div>
  )
}
