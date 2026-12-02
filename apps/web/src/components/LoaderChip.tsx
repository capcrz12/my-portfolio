import { useContent } from '../content'
import { useExperience } from '../store/experience'

/** Indicador discreto mientras se descargan las formas: el contenido ya es legible desde el primer momento. */
export function LoaderChip() {
  const t = useContent()
  const progress = useExperience((s) => s.loadProgress)
  const ready = useExperience((s) => s.sceneReady)

  return (
    <div
      role="status"
      aria-live="polite"
      className={[
        'no-print clay-card fixed bottom-5 left-5 z-30 flex items-center gap-3 !rounded-full px-4 py-2 text-sm transition-opacity duration-700',
        ready ? 'pointer-events-none opacity-0' : 'opacity-100',
      ].join(' ')}
    >
      <span className="flex gap-1" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-2 animate-bounce rounded-full bg-terracotta"
            style={{ animationDelay: `${i * 120}ms` }}
          />
        ))}
      </span>
      <span>
        {t.loader} <span className="font-mono tabular-nums">{Math.round(progress * 100)}%</span>
      </span>
    </div>
  )
}
