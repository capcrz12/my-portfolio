import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import { detectLang } from './content'
import { CvPage } from './pages/CvPage'
import { HomePage } from './pages/HomePage'
import { HowItsBuiltPage } from './pages/HowItsBuiltPage'
import { Layout } from './pages/Layout'
import { NotFoundPage } from './pages/NotFoundPage'

const router = createBrowserRouter([
  { path: '/', element: <Navigate to={`/${detectLang()}`} replace /> },
  {
    path: '/:lang',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'cv', element: <CvPage /> },
      { path: 'how-its-built', element: <HowItsBuiltPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])

export function App() {
  return <RouterProvider router={router} />
}
