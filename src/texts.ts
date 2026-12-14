import type { Language } from './language.ts'

// Page text in English and Spanish, written by hand with no translation library
// (docs/adr/0002-spanish-lives-under-es.md). Restaurant and Dish data, names
// included, lives in menu.ts. Spanish uses the glossary's Spanish words: la
// carta for the Menu, el plato for a Dish, el pedido and pedir for an Order.

type Texts = {
  /** The language's own name for itself, which the switch link shows on the other language's pages. */
  languageName: string
  /** The Dish page's link back to the Menu. */
  backToMenu: string
  /** The label of the Order button on the Dish page. */
  orderButton: string
  /** What replaces the Order button once clicked, naming the Dish in this language. */
  orderConfirmation: (dishName: string) => string
}

export const texts: Readonly<Record<Language, Texts>> = {
  en: {
    languageName: 'English',
    backToMenu: 'Back to Menu',
    orderButton: 'Order',
    orderConfirmation: (dishName) => `Your ${dishName} is on its way!`,
  },
  es: {
    languageName: 'Español',
    backToMenu: 'Volver a la carta',
    orderButton: 'Pedir',
    // "Tu pedido de …" agrees with every Dish name, singular or plural.
    orderConfirmation: (dishName) => `¡Tu pedido de ${dishName} está en camino!`,
  },
}
