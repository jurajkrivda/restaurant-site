import { createContext, use } from 'react'

// The address alone decides the language (docs/adr/0002-spanish-lives-under-es.md):
// English pages live at `/…` and Spanish pages at `/es/…`. The browser's
// language setting is never consulted.

export type Language = 'en' | 'es'

/** The language of the page being shown, set by its route's LanguageLayout. */
export const LanguageContext = createContext<Language>('en')

export function useLanguage(): Language {
  return use(LanguageContext)
}

export function otherLanguage(language: Language): Language {
  return language === 'en' ? 'es' : 'en'
}

/**
 * The address of a page in the given language, from its English address:
 * `pathIn('es', '/dishes/goulash')` → `/es/dishes/goulash`.
 */
export function pathIn(language: Language, path: string): string {
  return language === 'es' ? `/es${path}` : path
}

/**
 * The English address of a page, from its address in the given language, the
 * reverse of `pathIn`: `englishPath('es', '/es/dishes/goulash')` →
 * `/dishes/goulash`.
 */
export function englishPath(language: Language, path: string): string {
  return language === 'es' ? path.slice('/es'.length) || '/' : path
}
