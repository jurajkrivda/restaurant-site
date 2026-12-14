import { Link } from 'react-router'
import { pathIn, useLanguage } from './language.ts'
import { texts } from './texts.ts'

// The way back to the Menu from the Dish page and the not-found page. It keeps
// the page's language, like every link but the switch.
export function BackToMenuLink({ className }: { className: string }) {
  const language = useLanguage()

  return (
    <Link className={className} to={pathIn(language, '/')}>
      <span aria-hidden="true">←</span> {texts[language].backToMenu}
    </Link>
  )
}
