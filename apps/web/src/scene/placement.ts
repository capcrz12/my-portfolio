/** Tamaño visible del plano z = 0, en unidades de la escena. */
export interface Viewport {
  width: number
  height: number
  aspect: number
}

export interface Placement {
  x: number
  y: number
  scale: number
}

/**
 * Dónde va la escultura.
 * - Escritorio: a la derecha del texto en pantallas anchas, arriba en pantallas altas.
 * - Móvil (`compact`): el canvas es solo la franja de arriba. Va centrada en horizontal y algo por
 *   debajo del centro, porque la cabecera flotante tapa la parte de arriba de la franja.
 */
export function placement(vp: Viewport, compact: boolean): Placement {
  if (compact) {
    return { x: 0, y: -vp.height * 0.1, scale: Math.min((vp.height * 0.78) / 4.4, vp.width / 4.4) }
  }
  const wide = vp.aspect > 1.05
  return {
    x: wide ? vp.width * 0.2 : 0,
    y: wide ? 0 : vp.height * 0.2,
    scale: wide ? Math.min(1, vp.height / 4.6) : Math.min(0.85, vp.width / 4.4),
  }
}
