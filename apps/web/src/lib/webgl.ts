let cached: boolean | null = null

export function supportsWebGL2(): boolean {
  if (cached !== null) return cached
  // En el pre-renderizado del build no hay navegador: se supone WebGL, como en casi todas las
  // visitas, para que el HTML estático coincida con lo que pinta el cliente.
  if (typeof document === 'undefined') return true
  try {
    const canvas = document.createElement('canvas')
    cached = !!canvas.getContext('webgl2')
  } catch {
    cached = false
  }
  return cached
}
