import { useParams } from 'react-router'
import { en } from './en'
import { es } from './es'
import { LANGS, type Content, type Lang } from './types'

export const dictionaries: Record<Lang, Content> = { es, en }

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (LANGS as readonly string[]).includes(value)
}

export function detectLang(languages: readonly string[] = navigator.languages): Lang {
  const match = languages.map((l) => l.slice(0, 2).toLowerCase()).find(isLang)
  return match ?? 'es'
}

export function useLang(): Lang {
  const { lang } = useParams()
  return isLang(lang) ? lang : 'es'
}

export function useContent(): Content {
  return dictionaries[useLang()]
}

export function otherLang(lang: Lang): Lang {
  return lang === 'es' ? 'en' : 'es'
}

/** Segmento de las páginas de proyecto, traducido: /es/proyectos/:id, /en/projects/:id */
export const PROJECTS_SEGMENT: Record<Lang, string> = { es: 'proyectos', en: 'projects' }

export function projectPath(lang: Lang, id: string): string {
  return `/${lang}/${PROJECTS_SEGMENT[lang]}/${id}`
}

/** Cambia el prefijo de idioma de una ruta: /es/cv -> /en/cv, /es/proyectos/x -> /en/projects/x */
export function swapLangInPath(pathname: string, to: Lang): string {
  const parts = pathname.split('/')
  if (isLang(parts[1])) parts[1] = to
  else parts.splice(1, 0, to)
  if (Object.values(PROJECTS_SEGMENT).includes(parts[2] ?? '')) parts[2] = PROJECTS_SEGMENT[to]
  return parts.join('/') || `/${to}`
}

export type { Content, Lang }
