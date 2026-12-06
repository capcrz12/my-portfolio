import { Analytics } from '@vercel/analytics/react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { analyticsUrl } from './lib/analytics'
import { routes } from './routes'
import { useExperience } from './store/experience'

const router = createBrowserRouter(routes)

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
