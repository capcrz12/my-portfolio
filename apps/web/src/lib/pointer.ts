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
}

export function pointerActive(now = performance.now()): boolean {
  return now - pointer.lastMove < 1500
}
