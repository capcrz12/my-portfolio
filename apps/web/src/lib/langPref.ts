import { detectLang, isLang } from '../content'
import type { Lang } from '../content/types'

/**
 * Idioma de la primera visita a `/` (#21). Lo decide primero Vercel con las reglas de
 * vercel.json, antes de cargar nada; estas funciones son la misma lógica en el navegador,
 * para el servidor de desarrollo y por si la redirección no llegara a aplicarse.
 *
 * 1. El idioma elegido a mano (cookie `lang`), que manda sobre el navegador.
 * 2. El primer idioma del navegador que la web tiene (es o en).
 * 3. Español.
 */
export const LANG_COOKIE = 'lang'

/** Un año: la elección se recuerda entre visitas. */
const MAX_AGE = 60 * 60 * 24 * 365

export function readLangCookie(cookie: string): Lang | null {
  const value = cookie
    .split(';')
    .map((part) => part.trim().split('='))
    .find(([name]) => name === LANG_COOKIE)?.[1]
  return isLang(value) ? value : null
}

export function chooseLang(cookie: string, languages: readonly string[]): Lang {
  return readLangCookie(cookie) ?? detectLang(languages)
}

/** Los idiomas de la cabecera Accept-Language, en el orden de preferencia que envía el navegador. */
export function parseAcceptLanguage(header: string): string[] {
  return header
    .split(',')
    .map((part) => part.split(';')[0]!.trim())
    .filter(Boolean)
}

/** Guarda el idioma que el visitante elige a mano (botón de idioma o `lang` en la terminal). */
export function rememberLang(lang: Lang): void {
  document.cookie = `${LANG_COOKIE}=${lang}; Path=/; Max-Age=${MAX_AGE}; SameSite=Lax`
}
