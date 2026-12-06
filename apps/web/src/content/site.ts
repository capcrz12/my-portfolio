/**
 * Dominio público de la web. Las URL canónicas, hreflang y Open Graph son absolutas y apuntan
 * siempre aquí, también desde las previews de Vercel: así Google y LinkedIn solo conocen una.
 */
export const SITE_URL = 'https://carlosperezcruz.dev'

/** Imagen Open Graph por defecto (1200 × 630). */
export const DEFAULT_OG_IMAGE = '/og.jpg'

export function absoluteUrl(path: string): string {
  return SITE_URL + (path.startsWith('/') ? path : `/${path}`)
}
