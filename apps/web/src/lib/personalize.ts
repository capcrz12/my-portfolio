/**
 * Enlace personalizado para cada candidatura: `/es?para=Acme` (o `/en?for=Acme`) saluda a la
 * empresa y moldea su nombre en arcilla. Se guarda en sessionStorage para que se mantenga al
 * cambiar de idioma o de página, porque esos enlaces no conservan la query.
 */
const STORAGE_KEY = 'portfolio:company'
const PARAMS = ['para', 'for'] as const
const MAX_LENGTH = 30

/** Limpia el nombre: sin saltos de línea ni espacios repetidos, y con una longitud razonable. */
export function cleanCompany(raw: string): string {
  return [
    ...raw
      .replace(/\p{Cc}/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim(),
  ]
    .slice(0, MAX_LENGTH)
    .join('')
    .trim()
}

/** Empresa de la URL actual; si la URL no trae ninguna, la de esta sesión. `?para=` vacío la borra. */
type SessionStore = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

/** sessionStorage, o null si el navegador no deja usarlo (algunos modos privados lanzan al acceder). */
export function sessionStore(): SessionStore | null {
  try {
    return window.sessionStorage
  } catch {
    return null
  }
}

export function resolveCompany(search: string, storage: SessionStore | null): string | null {
  const params = new URLSearchParams(search)
  const key = PARAMS.find((p) => params.has(p))
  const fromUrl = key ? cleanCompany(params.get(key) ?? '') || null : null
  try {
    if (!key) return storage?.getItem(STORAGE_KEY) ?? null
    if (fromUrl) storage?.setItem(STORAGE_KEY, fromUrl)
    else storage?.removeItem(STORAGE_KEY)
  } catch {
    // Sin almacenamiento: la empresa solo vale para la URL actual.
  }
  return fromUrl
}
