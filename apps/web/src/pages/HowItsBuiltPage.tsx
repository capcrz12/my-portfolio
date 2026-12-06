import { Leva, useControls } from 'leva'
import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router'
import { ClientOnly } from '../components/ClientOnly'
import { Header } from '../components/Header'
import { Seo } from '../components/Seo'
import { useContent, useLang, type Lang } from '../content'
import { profile } from '../content/profile'
import { supportsWebGL2 } from '../lib/webgl'
import type { LabSettings, LabStats } from '../scene/LabScene'
import { SHAPE_COUNT, SHAPE_LAB_COUNT, SHAPE_NAMES } from '../scene/shapes/generated'
import { useExperience } from '../store/experience'

const LabScene = lazy(() => import('../scene/LabScene'))

const ARCHITECTURE: Record<Lang, { title: string; items: string[] }[]> = {
  es: [
    {
      title: 'Frontend · Vercel',
      items: [
        'React 19 + TypeScript',
        'React Router (/es, /en)',
        'Zustand',
        'Lenis',
        'Tailwind CSS 4',
      ],
    },
    {
      title: 'Escena · WebGL2',
      items: [
        'React Three Fiber',
        'InstancedMesh + onBeforeCompile',
        'Formas en DataTexture',
        'N8AO + grano',
      ],
    },
    {
      title: 'Build y calidad',
      items: ['shape-baker (Node + three)', 'Vite', 'Vitest', 'GitHub Actions'],
    },
  ],
  en: [
    {
      title: 'Frontend · Vercel',
      items: [
        'React 19 + TypeScript',
        'React Router (/es, /en)',
        'Zustand',
        'Lenis',
        'Tailwind CSS 4',
      ],
    },
    {
      title: 'Scene · WebGL2',
      items: [
        'React Three Fiber',
        'InstancedMesh + onBeforeCompile',
        'Shapes in a DataTexture',
        'N8AO + grain',
      ],
    },
    {
      title: 'Build and quality',
      items: ['shape-baker (Node + three)', 'Vite', 'Vitest', 'GitHub Actions'],
    },
  ],
}

export function HowItsBuiltPage() {
  const t = useContent()
  const lang = useLang()
  const h = t.howItsBuilt
  const theme = useExperience((s) => s.theme)
  const [stats, setStats] = useState<LabStats | null>(null)
  const webgl = supportsWebGL2()

  const settings = useControls({
    renderer: { value: 'meshes', options: ['meshes', 'points'] },
    dense: false,
    autoplay: true,
    from: { value: 'initials', options: SHAPE_NAMES as unknown as string[] },
    to: { value: 'reactAtom', options: SHAPE_NAMES as unknown as string[] },
    t: { value: 1, min: 0, max: 1, step: 0.01 },
    count: { value: SHAPE_COUNT, min: 300, max: SHAPE_LAB_COUNT, step: 100 },
    beadSize: { value: 0.048, min: 0.005, max: 0.12, step: 0.001 },
    springFreq: { value: 9, min: 1, max: 20, step: 0.5 },
    springDamp: { value: 6, min: 1, max: 14, step: 0.5 },
    scatter: { value: 0.35, min: 0, max: 1.5, step: 0.05 },
    lowPoly: false,
    shadows: true,
    sphereDepth: true,
    wireframe: false,
    showTargets: false,
    ao: true,
  }) as LabSettings

  return (
    <>
      <Seo title={h.title} description={h.intro} />
      <Header />
      <main id="main" className="mx-auto max-w-6xl px-5 pb-20 pt-28 md:px-8">
        <Link to={`/${lang}`} className="text-sm underline-offset-4 hover:underline">
          ← {h.back}
        </Link>
        <h1 className="font-display mt-4 text-5xl font-semibold tracking-tight md:text-6xl">
          {h.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{h.intro}</p>

        {webgl && (
          <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_300px]">
            <div className="clay-card relative h-[60svh] min-h-[420px] overflow-hidden">
              <ClientOnly>
                <Suspense fallback={null}>
                  <LabScene settings={settings} theme={theme} onStats={setStats} />
                </Suspense>
              </ClientOnly>
              <dl
                aria-live="off"
                className="absolute left-4 top-4 grid grid-cols-2 gap-x-4 gap-y-1 rounded-2xl bg-ink/80 px-4 py-3 font-mono text-xs text-cream"
              >
                <dt>{h.panel.fps}</dt>
                <dd className="text-right tabular-nums">{stats?.fps ?? '–'}</dd>
                <dt>{h.panel.frame}</dt>
                <dd className="text-right tabular-nums">{stats?.frameMs ?? '–'}</dd>
                <dt>{h.panel.instances}</dt>
                <dd className="text-right tabular-nums">
                  {stats ? stats.instances.toLocaleString(lang) : '–'}
                </dd>
                <dt>{h.panel.calls}</dt>
                <dd className="text-right tabular-nums">{stats?.calls ?? '–'}</dd>
                <dt>{h.panel.triangles}</dt>
                <dd className="text-right tabular-nums">
                  {stats ? stats.triangles.toLocaleString(lang) : '–'}
                </dd>
                <dt>{h.panel.points}</dt>
                <dd className="text-right tabular-nums">
                  {stats ? stats.points.toLocaleString(lang) : '–'}
                </dd>
              </dl>
            </div>
            <div className="clay-card overflow-hidden p-2">
              <Leva fill flat titleBar={{ title: 'Lab', drag: false, filter: false }} />
              <p className="px-3 py-3 text-sm text-muted">{h.labHint}</p>
            </div>
          </div>
        )}

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {h.sections.map((s) => (
            <section key={s.title} className="clay-card p-7">
              <h2 className="font-display text-2xl font-semibold">{s.title}</h2>
              <div className="mt-3 space-y-3 leading-relaxed text-fg/90">
                {s.body.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-16">
          <h2 className="font-display text-3xl font-semibold">{h.architectureTitle}</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {ARCHITECTURE[lang].map((box, i) => (
              <li key={box.title} className="clay-card relative p-5">
                <p className="font-mono text-xs text-accent">0{i + 1}</p>
                <h3 className="mt-1 font-semibold">{box.title}</h3>
                <ul className="mt-3 space-y-1 text-sm text-fg/85">
                  {box.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-3xl font-semibold">{h.adrTitle}</h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {h.adrs.map((adr) => (
              <li key={adr.id}>
                <a
                  href={`${profile.links.repo}/blob/main/docs/adr/${adr.file}`}
                  target="_blank"
                  rel="noreferrer"
                  className="clay-card flex items-center gap-4 px-5 py-4 hover:-translate-y-0.5"
                >
                  <span className="font-mono text-sm text-accent">ADR-{adr.id}</span>
                  <span>{adr.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  )
}
