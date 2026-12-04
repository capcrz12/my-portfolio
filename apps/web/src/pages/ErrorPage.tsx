import { useEffect } from 'react'
import { useRouteError } from 'react-router'
import { dictionaries, isLang } from '../content'

/**
 * Error inesperado en una ruta (al pintar o al navegar). Sustituye a la pantalla de desarrollo de
 * React Router. No depende del Layout ni del router: puede ser lo que ha fallado.
 */
export function ErrorPage() {
  const error = useRouteError()
  const segment = window.location.pathname.split('/')[1]
  const lang = isLang(segment) ? segment : 'es'
  const t = dictionaries[lang].error

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main id="main" className="grid min-h-svh place-items-center px-6 text-center">
      <title>{t.title}</title>
      <meta name="robots" content="noindex" />
      <div className="clay-card max-w-md p-10">
        <h1 className="font-display text-4xl font-semibold">{t.title}</h1>
        <p className="mt-4 text-muted">{t.body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => window.location.reload()} className="clay-button">
            {t.reload}
          </button>
          {/* Recarga completa a propósito: el estado de la aplicación puede estar roto. */}
          <a
            href={`/${lang}`}
            className="clay-card inline-flex items-center !rounded-full px-5 py-2.5 font-semibold"
          >
            {t.home}
          </a>
        </div>
      </div>
    </main>
  )
}
