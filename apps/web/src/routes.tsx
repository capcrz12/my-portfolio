import { lazy, Suspense } from 'react'
import { Navigate, type RouteObject } from 'react-router'
import { PROJECTS_SEGMENT } from './content'
import { chooseLang } from './lib/langPref'
import { HomePage } from './pages/HomePage'
import { Layout } from './pages/Layout'
import { ErrorPage } from './pages/ErrorPage'
import { NotFoundPage } from './pages/NotFoundPage'

// Las páginas secundarias se descargan solo al visitarlas (leva, el laboratorio…).
const CvPage = lazy(() => import('./pages/CvPage').then((m) => ({ default: m.CvPage })))
const HowItsBuiltPage = lazy(() =>
  import('./pages/HowItsBuiltPage').then((m) => ({ default: m.HowItsBuiltPage })),
)
const ProjectPage = lazy(() =>
  import('./pages/ProjectPage').then((m) => ({ default: m.ProjectPage })),
)

// /es/proyectos/:id y /en/projects/:id. Cada idioma acepta los dos y ProjectPage corrige el segmento.
const projectRoutes = Object.values(PROJECTS_SEGMENT).map((segment) => ({
  path: `${segment}/:id`,
  element: (
    <Suspense fallback={null}>
      <ProjectPage />
    </Suspense>
  ),
}))

/** `/` lleva al idioma elegido o al del navegador (#21). En producción lo resuelve antes Vercel. */
function RootRedirect() {
  return <Navigate to={`/${chooseLang(document.cookie, navigator.languages)}`} replace />
}

/** Rutas de la web: las usan el router del navegador y el pre-renderizado del build. */
export const routes: RouteObject[] = [
  { path: '/', element: <RootRedirect />, errorElement: <ErrorPage /> },
  {
    path: '/:lang',
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'cv',
        element: (
          <Suspense fallback={null}>
            <CvPage />
          </Suspense>
        ),
      },
      {
        path: 'how-its-built',
        element: (
          <Suspense fallback={null}>
            <HowItsBuiltPage />
          </Suspense>
        ),
      },
      ...projectRoutes,
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  { path: '*', element: <NotFoundPage />, errorElement: <ErrorPage /> },
]
