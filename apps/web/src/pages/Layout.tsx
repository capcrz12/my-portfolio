import { useEffect } from 'react'
import { Outlet, useParams } from 'react-router'
import { CustomCursor } from '../components/CustomCursor'
import { isLang } from '../content'
import { useExperience } from '../store/experience'
import { NotFoundPage } from './NotFoundPage'

export function Layout() {
  const { lang } = useParams()
  const valid = isLang(lang)
  const setReducedMotion = useExperience((s) => s.setReducedMotion)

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
