import type { Language } from './language.ts'

// Page text in English and Spanish, written by hand with no translation library
// (docs/adr/0002-spanish-lives-under-es.md). Restaurant and Dish data, names
// included, lives in menu.ts.

type Texts = {
  /** The language's own name for itself, which the switch link shows on the other language's pages. */
  languageName: string
}

export const texts: Readonly<Record<Language, Texts>> = {
  en: {
    languageName: 'English',
  },
  es: {
    languageName: 'Español',
  },
}
