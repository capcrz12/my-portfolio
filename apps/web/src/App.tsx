import { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import { detectLang } from './content'
import { HomePage } from './pages/HomePage'
import { Layout } from './pages/Layout'
import { NotFoundPage } from './pages/NotFoundPage'

// Las páginas secundarias se descargan solo al visitarlas (leva, el laboratorio…).
const CvPage = lazy(() => import('./pages/CvPage').then((m) => ({ default: m.CvPage })))
const HowItsBuiltPage = lazy(() =>
  import('./pages/HowItsBuiltPage').then((m) => ({ default: m.HowItsBuiltPage })),
)

const router = createBrowserRouter([
  { path: '/', element: <Navigate to={`/${detectLang()}`} replace /> },
  {
    path: '/:lang',
    element: <Layout />,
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
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])

export function App() {
  return <RouterProvider router={router} />
}
