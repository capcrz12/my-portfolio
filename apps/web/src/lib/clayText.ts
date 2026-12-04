/** Máximo de caracteres que se moldean en arcilla: más largo, las letras quedan demasiado finas. */
export const CLAY_TEXT_MAX = 18

/** A partir de esta longitud, un texto con espacios se parte en dos líneas. */
const TWO_LINES_FROM = 11

/**
 * Limpia un texto para moldearlo: cambia las letras acentuadas sin glifo por su letra base,
 * quita los demás caracteres sin glifo en la fuente, junta espacios repetidos y lo recorta
 * a CLAY_TEXT_MAX. Devuelve '' si no queda nada.
 */
export function normalizeClayText(input: string, hasGlyph: (char: string) => boolean): string {
  const kept = [...input.normalize('NFC')]
    .map((c) => (/\s/.test(c) ? ' ' : hasGlyph(c) ? c : withoutAccent(c)))
    .filter((c) => c === ' ' || hasGlyph(c))
    .join('')
  return [...kept.replace(/ +/g, ' ').trim()].slice(0, CLAY_TEXT_MAX).join('').trim()
}

/** «ñ» → «n», «á» → «a»…: la fuente no tiene todos los caracteres acentuados. */
function withoutAccent(c: string): string {
  return c.normalize('NFD').replace(/\p{M}/gu, '')
}

/** Reparte el texto en una o dos líneas, cortando por el espacio más cercano a la mitad. */
export function splitClayLines(text: string): string[] {
  if (text.length < TWO_LINES_FROM || !text.includes(' ')) return text ? [text] : []
  const middle = text.length / 2
  let best = -1
  for (let i = 0; i < text.length; i++) {
    if (text[i] === ' ' && (best < 0 || Math.abs(i - middle) < Math.abs(best - middle))) best = i
  }
  return [text.slice(0, best), text.slice(best + 1)]
}
