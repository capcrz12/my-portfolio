import { useEffect } from 'react'
import { Outlet, useLocation, useParams } from 'react-router'
import { CustomCursor } from '../components/CustomCursor'
import { isLang } from '../content'
import { resolveCompany, sessionStore } from '../lib/personalize'
import { useExperience } from '../store/experience'
import { NotFoundPage } from './NotFoundPage'

export function Layout() {
  const { lang } = useParams()
  const valid = isLang(lang)
  const setReducedMotion = useExperience((s) => s.setReducedMotion)
  const setCompany = useExperience((s) => s.setCompany)
  const { search } = useLocation()

  useEffect(() => {
    setCompany(resolveCompany(search, sessionStore()))
  }, [search, setCompany])

  useEffect(() => {
    if (valid) document.documentElement.lang = lang
  }, [lang, valid])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [setReducedMotion])

  if (!valid) return <NotFoundPage />
  return (
    <>
      <CustomCursor />
      <Outlet />
    </>
  )
}
