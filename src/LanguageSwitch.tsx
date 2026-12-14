import { Link } from 'react-router'
import { otherLanguage, pathIn, useLanguage } from './language.ts'
import { texts } from './texts.ts'

// The one link that changes language (docs/adr/0002-spanish-lives-under-es.md).
// It leads to the same page in the other language and is named in that
// language, so `lang` makes screen readers pronounce it that way.
export function LanguageSwitch({
  path,
}: {
  /** This page's English address, such as `/` for the Menu. */
  path: string
}) {
  const targetLanguage = otherLanguage(useLanguage())

  return (
    <Link
      className="language-switch"
      to={pathIn(targetLanguage, path)}
      lang={targetLanguage}
      hrefLang={targetLanguage}
    >
      {texts[targetLanguage].languageName}
    </Link>
  )
}
