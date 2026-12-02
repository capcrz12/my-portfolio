import { Link } from 'react-router'
import { dictionaries, isLang } from '../content'

export function NotFoundPage() {
  const segment = window.location.pathname.split('/')[1]
  const lang = isLang(segment) ? segment : 'es'
  const t = dictionaries[lang].notFound
  return (
    <main id="main" className="grid min-h-svh place-items-center px-6 text-center">
      <title>{`404 · ${t.title}`}</title>
      <meta name="robots" content="noindex" />
      <div className="clay-card max-w-md p-10">
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="font-display mt-2 text-4xl font-semibold">{t.title}</h1>
        <p className="mt-4 text-muted">{t.body}</p>
        <Link to={`/${lang}`} className="clay-button mt-8">
          {t.back}
        </Link>
      </div>
    </main>
  )
}
