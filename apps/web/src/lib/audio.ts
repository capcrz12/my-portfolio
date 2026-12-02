/** Sonidos sintetizados con Web Audio: sin archivos que descargar. */
let ctx: AudioContext | null = null

function context(): AudioContext | null {
  if (typeof window === 'undefined' || !('AudioContext' in window)) return null
  ctx ??= new AudioContext()
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

/** "Pop" suave de arcilla. `pitch` > 1 más agudo, < 1 más grave. */
export function playPop(pitch = 1, volume = 0.18): void {
  const ac = context()
  if (!ac) return
  const now = ac.currentTime
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  const filter = ac.createBiquadFilter()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(380 * pitch, now)
  osc.frequency.exponentialRampToValueAtTime(110 * pitch, now + 0.14)
  filter.type = 'lowpass'
  filter.frequency.value = 1400
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22)
  osc.connect(filter).connect(gain).connect(ac.destination)
  osc.start(now)
  osc.stop(now + 0.25)
}

/** "Plop" grave para lanzar una bolita. */
export function playPlop(): void {
  playPop(0.6, 0.25)
}
