import { useLayoutEffect } from 'react'
import { Outlet } from 'react-router'
import { LanguageContext, type Language } from './language.ts'

// Every page renders under the layout of its address's language. It tells the
// page's components which language to show, and declares that language on
// <html> before the page is painted, so screen readers pronounce it correctly.
export function LanguageLayout({ language }: { language: Language }) {
  useLayoutEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return (
    <LanguageContext value={language}>
      <Outlet />
    </LanguageContext>
  )
}
