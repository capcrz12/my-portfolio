import { lazy, Suspense, useEffect } from 'react'
import { Header } from '../components/Header'
import { LoaderChip } from '../components/LoaderChip'
import { SectionNav } from '../components/SectionNav'
import { Seo } from '../components/Seo'
import { StaticBackdrop } from '../components/StaticBackdrop'
import { useContent } from '../content'
import { startSmoothScroll } from '../lib/scroll'
import { supportsWebGL2 } from '../lib/webgl'
import { About } from '../sections/About'
import { Contact } from '../sections/Contact'
import { Experience } from '../sections/Experience'
import { Footer } from '../sections/Footer'
import { Hero } from '../sections/Hero'
import { Play } from '../sections/Play'
import { Principles } from '../sections/Principles'
import { Projects } from '../sections/Projects'
import { Stack } from '../sections/Stack'
import { useExperience } from '../store/experience'

const HomeScene = lazy(() => import('../scene/HomeScene'))

export function HomePage() {
  const t = useContent()
  const reducedMotion = useExperience((s) => s.reducedMotion)
  const webgl = supportsWebGL2()

  useEffect(() => {
    if (reducedMotion) return
    return startSmoothScroll()
  }, [reducedMotion])

  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [])

  return (
    <>
      <Seo />
      <Header sceneControls={webgl} />
      <SectionNav />
      {webgl ? (
        <>
          <Suspense fallback={null}>
            <HomeScene labels={t.shapes} shapeText={t.shapeText} />
          </Suspense>
          <LoaderChip />
        </>
      ) : (
        <StaticBackdrop />
      )}
      {/* Sin z-index propio: así una capa (las tarjetas de Principios) puede quedar detrás del canvas. */}
      <main id="main" className="relative">
        <Hero />
        <About />
        <Experience />
        <Principles />
        <Stack />
        <Projects />
        <Play />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
