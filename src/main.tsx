import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { DishPage } from './DishPage.tsx'
import './index.css'
import { LanguageLayout } from './LanguageLayout.tsx'
import { MenuPage } from './MenuPage.tsx'
import { NotFoundPage } from './NotFoundPage.tsx'
import { SiteLayout } from './SiteLayout.tsx'

// The address alone decides the language (docs/adr/0002-spanish-lives-under-es.md):
// every address under /es is Spanish, wrong ones included, and English owns
// every other address, /en/… and /fr/… included.
const router = createBrowserRouter([
  {
    Component: SiteLayout,
    children: [
      {
        path: '/',
        element: <LanguageLayout language="en" />,
        children: [
          { index: true, Component: MenuPage },
          { path: 'dishes/:slug', Component: DishPage },
          { path: '*', element: <NotFoundPage missing="page" /> },
        ],
      },
      {
        path: '/es',
        element: <LanguageLayout language="es" />,
        children: [
          { index: true, Component: MenuPage },
          { path: 'dishes/:slug', Component: DishPage },
          { path: '*', element: <NotFoundPage missing="page" /> },
        ],
      },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
