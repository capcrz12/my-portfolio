import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router'
import { dictionaries, PROJECTS_SEGMENT } from './content'
import { PROJECT_IDS } from './content/profile'
import { LANGS } from './content/types'
import { routes } from './routes'

/** Rutas que se pre-renderizan en el build (ADR-0010): cada página en los dos idiomas. */
export function prerenderPaths(): string[] {
  return LANGS.flatMap((lang) => [
    `/${lang}`,
    `/${lang}/cv`,
    `/${lang}/how-its-built`,
    ...PROJECT_IDS.filter((id) => dictionaries[lang].projects.items[id].caseStudy).map(
      (id) => `/${lang}/${PROJECTS_SEGMENT[lang]}/${id}`,
    ),
  ])
}

/**
 * Renderiza una ruta a HTML esperando a los componentes perezosos (Suspense). React 19 deja al
 * principio los elementos que eleva al <head> (title, meta, link): el script del build los separa.
 */
export async function render(path: string): Promise<string> {
  const handler = createStaticHandler(routes)
  const context = await handler.query(new Request(`http://localhost${path}`))
  if (context instanceof Response) throw new Error(`La ruta ${path} redirige`)
  const router = createStaticRouter(handler.dataRoutes, context)
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  )
  return new Response(prelude).text()
}
