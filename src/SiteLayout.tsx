import { Outlet, ScrollRestoration } from 'react-router'

// Every page renders inside this layout, so each navigation starts at the top
// of the page and the browser's back button returns to where the visitor was.
export function SiteLayout() {
  return (
    <>
      <ScrollRestoration />
      <Outlet />
    </>
  )
}
