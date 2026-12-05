import { Link } from 'react-router'
import { useContent, useLang } from '../content'
import { profile } from '../content/profile'

export function Footer() {
  const t = useContent()
  const lang = useLang()
  return (
    <footer className="no-print relative z-10 mx-auto max-w-6xl snap-end px-5 pb-10 md:px-8">
      <div className="clay-card flex flex-col gap-3 px-6 py-5 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {t.footer.rights} · {t.footer.built}
        </p>
        <div className="flex gap-4">
          <Link to={`/${lang}/how-its-built`} className="underline-offset-4 hover:underline">
            {t.nav.howItsBuilt}
          </Link>
          <a href={profile.links.repo} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
            {t.footer.source}
          </a>
        </div>
      </div>
    </footer>
  )
}
