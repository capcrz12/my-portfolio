import { Analytics } from '@vercel/analytics/react'
import { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import { detectLang, PROJECTS_SEGMENT } from './content'
import { analyticsUrl } from './lib/analytics'
import { useExperience } from './store/experience'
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

const router = createBrowserRouter([
  { path: '/', element: <Navigate to={`/${detectLang()}`} replace />, errorElement: <ErrorPage /> },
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
])

export function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Analytics
        beforeSend={(event) => ({
          ...event,
          url: analyticsUrl(event.url, useExperience.getState().company),
        })}
      />
    </>
  )
}
