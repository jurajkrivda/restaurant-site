import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { DishPage } from './DishPage.tsx'
import './index.css'
import { MenuPage } from './MenuPage.tsx'
import { SiteLayout } from './SiteLayout.tsx'

const router = createBrowserRouter([
  {
    Component: SiteLayout,
    children: [
      { path: '/', Component: MenuPage },
      { path: '/dishes/:slug', Component: DishPage },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
