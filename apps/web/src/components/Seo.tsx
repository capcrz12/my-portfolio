import { useLocation } from 'react-router'
import { swapLangInPath, useContent, useLang } from '../content'
import { LANGS } from '../content/types'
import { useExperience } from '../store/experience'

/** Metadatos por página. React 19 los eleva automáticamente al <head>. */
export function Seo({ title, description }: { title?: string; description?: string }) {
  const t = useContent()
  const lang = useLang()
  const { pathname } = useLocation()
  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  const company = useExperience((s) => s.company)
  const baseTitle = title ? `${title} · Carlos Pérez` : t.meta.title
  const fullTitle = company ? `${baseTitle} · ${t.hero.forCompany(company)}` : baseTitle
  const desc = description ?? t.meta.description

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:locale" content={t.meta.locale} />
      <meta property="og:url" content={origin + pathname} />
      <link rel="canonical" href={origin + pathname} />
      {LANGS.map((l) => (
        <link key={l} rel="alternate" hrefLang={l} href={origin + swapLangInPath(pathname, l)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={origin + swapLangInPath(pathname, 'es')} />
      <meta name="language" content={lang} />
    </>
  )
}
