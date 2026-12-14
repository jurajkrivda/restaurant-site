import { useLocation } from 'react-router'
import { BackToMenuLink } from './BackToMenuLink.tsx'
import { englishPath, useLanguage } from './language.ts'
import { LanguageSwitch } from './LanguageSwitch.tsx'
import { texts, type Missing } from './texts.ts'

// Every wrong address ends here instead of on a blank page, in the address's
// language and with a way back to that language's Menu: an unknown Dish slug
// and any address the site doesn't serve. The switch link leads to the same
// wrong address in the other language, so `/foo` and `/es/foo` link to each
// other.
export function NotFoundPage({ missing }: { missing: Missing }) {
  const language = useLanguage()
  const { pathname } = useLocation()
  const { title, message } = texts[language].notFound[missing]

  return (
    <>
      <LanguageSwitch path={englishPath(language, pathname)} />
      <main className="not-found">
        <h1 className="not-found__title">{title}</h1>
        <p className="not-found__message">{message}</p>
        <BackToMenuLink className="not-found__link" />
      </main>
    </>
  )
}
