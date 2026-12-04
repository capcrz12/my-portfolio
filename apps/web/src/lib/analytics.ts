/**
 * Limpia la URL de cada visita antes de enviarla a Vercel Web Analytics:
 * - Quita `?nombre=` / `?name=`: son nombres de visitantes (datos personales).
 * - Convierte `?para=Acme` / `?for=Acme` en la ruta `/para/acme`, para que cada empresa del
 *   enlace personalizado aparezca como una página en el panel sin eventos personalizados (de pago).
 *   Se usa la empresa de la sesión, así que también cuenta al navegar después a otras páginas.
 */
const PRIVATE_PARAMS = ['nombre', 'name', 'para', 'for']

export function companySlug(company: string): string {
  return company
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function analyticsUrl(raw: string, company: string | null): string {
  const url = new URL(raw)
  for (const param of PRIVATE_PARAMS) url.searchParams.delete(param)
  const slug = company ? companySlug(company) : ''
  if (slug) url.pathname = `${url.pathname.replace(/\/$/, '')}/para/${slug}`
  return url.toString()
}
