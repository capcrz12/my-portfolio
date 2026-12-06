import { useLocation } from 'react-router'
import { swapLangInPath, useContent, useLang } from '../content'
import { absoluteUrl, DEFAULT_OG_IMAGE } from '../content/site'
import { LANGS } from '../content/types'
import { useExperience } from '../store/experience'

interface SeoProps {
  title?: string
  description?: string
  /** Ruta de una imagen Open Graph de 1200 × 630 propia de la página. */
  image?: string
  imageAlt?: string
}

/**
 * Metadatos por página. React 19 los eleva al <head>, tanto en el navegador como en el
 * pre-renderizado del build (ADR-0010), que los escribe en el HTML de cada página.
 */
export function Seo({ title, description, image, imageAlt }: SeoProps) {
  const t = useContent()
  const lang = useLang()
  const { pathname } = useLocation()
  const company = useExperience((s) => s.company)
  const baseTitle = title ? `${title} · Carlos Pérez` : t.meta.title
  const fullTitle = company ? `${baseTitle} · ${t.hero.forCompany(company)}` : baseTitle
  const desc = description ?? t.meta.description
  const url = absoluteUrl(pathname)
  const ogImage = absoluteUrl(image ?? DEFAULT_OG_IMAGE)
  const ogImageAlt = image ? (imageAlt ?? fullTitle) : t.meta.ogImageAlt

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Carlos Pérez" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:locale" content={t.meta.locale} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={ogImageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={ogImage} />
      <link rel="canonical" href={url} />
      {LANGS.map((l) => (
        <link
          key={l}
          rel="alternate"
          hrefLang={l}
          href={absoluteUrl(swapLangInPath(pathname, l))}
        />
      ))}
      <link
        rel="alternate"
        hrefLang="x-default"
        href={absoluteUrl(swapLangInPath(pathname, 'es'))}
      />
      <meta name="language" content={lang} />
    </>
  )
}
