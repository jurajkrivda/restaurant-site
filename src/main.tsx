import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { DishPage } from './DishPage.tsx'
import './index.css'
import { MenuPage } from './MenuPage.tsx'
import { NotFoundPage } from './NotFoundPage.tsx'
import { SiteLayout } from './SiteLayout.tsx'

const router = createBrowserRouter([
  {
    Component: SiteLayout,
    children: [
      { path: '/', Component: MenuPage },
      { path: '/dishes/:slug', Component: DishPage },
      {
        path: '*',
        element: (
          <NotFoundPage
            title="Page not found"
            message="There's nothing at this address."
          />
        ),
      },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
