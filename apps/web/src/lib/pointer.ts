/**
 * Estado del puntero a nivel de ventana. El canvas queda por detrás del contenido HTML,
 * así que no recibe eventos propios: la escena lee este objeto en cada frame.
 */
export const pointer = {
  /** Coordenadas normalizadas [-1, 1], como `state.pointer` de R3F. */
  x: 0,
  y: 0,
  down: false,
  lastMove: 0,
}

/**
 * Inclinación del móvil (giroscopio), normalizada a [-1, 1]. En pantallas táctiles sustituye al
 * puntero para girar la escultura: inclinar el móvil la hace rotar y se aprecia que es 3D.
 */
export const tilt = {
  x: 0,
  y: 0,
  active: false,
}

/** Grados de inclinación que llevan el giro al máximo. */
const TILT_RANGE = 25

const clamp1 = (v: number) => Math.max(-1, Math.min(1, v))

/**
 * Convierte la orientación del dispositivo en inclinación normalizada. `gamma` es el giro
 * izquierda-derecha y `beta` el adelante-atrás, relativo a `baseBeta` (cómo se sostiene el móvil).
 */
export function tiltFrom(gamma: number, beta: number, baseBeta: number): { x: number; y: number } {
  return { x: clamp1(gamma / TILT_RANGE), y: clamp1((baseBeta - beta) / TILT_RANGE) }
}

export function coarsePointer(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
}

interface OrientationPermission {
  requestPermission?: () => Promise<'granted' | 'denied'>
}

function listenOrientation(): void {
  if (!('DeviceOrientationEvent' in window)) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  let base: number | null = null
  const onOrientation = (e: DeviceOrientationEvent) => {
    // Solo en vertical: en horizontal los ejes se intercambian.
    const angle = screen.orientation?.angle ?? 0
    if (e.beta === null || e.gamma === null || angle % 180 !== 0) {
      tilt.active = false
      return
    }
    // La posición de reposo se adapta despacio a cómo se sujeta el móvil.
    base = base === null ? e.beta : base + (e.beta - base) * 0.02
    const t = tiltFrom(e.gamma, e.beta, base)
    tilt.x = t.x
    tilt.y = t.y
    tilt.active = true
  }
  const start = () => window.addEventListener('deviceorientation', onOrientation)
  const permission = DeviceOrientationEvent as unknown as OrientationPermission
  if (typeof permission.requestPermission === 'function') {
    // iOS: el permiso solo puede pedirse desde un gesto del usuario, así que se pide al primer toque.
    const ask = permission.requestPermission
    window.addEventListener(
      'touchend',
      () => {
        ask()
          .then((state) => state === 'granted' && start())
          .catch(() => undefined)
      },
      { once: true },
    )
  } else {
    start()
  }
}

let listening = false

export function listenPointer(): void {
  if (listening || typeof window === 'undefined') return
  listening = true
  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1
      pointer.lastMove = performance.now()
    },
    { passive: true },
  )
  window.addEventListener('pointerdown', () => (pointer.down = true), { passive: true })
  window.addEventListener('pointerup', () => (pointer.down = false), { passive: true })
  document.addEventListener('pointerleave', () => (pointer.lastMove = 0))
  if (coarsePointer()) listenOrientation()
}

export function pointerActive(now = performance.now()): boolean {
  return now - pointer.lastMove < 1500
}
