import type { Language } from './language.ts'

// Page text in English and Spanish, written by hand with no translation library
// (docs/adr/0002-spanish-lives-under-es.md). Restaurant and Dish data, names
// included, lives in menu.ts. Spanish uses the glossary's Spanish words: la
// carta for the Menu, el plato for a Dish, el pedido and pedir for an Order.

/** What a not-found page couldn't find: the Dish an address names, or any page at all. */
export type Missing = 'dish' | 'page'

type Texts = {
  /** The language's own name for itself, which the switch link shows on the other language's pages. */
  languageName: string
  /** The link back to the Menu, on the Dish page and the not-found page. */
  backToMenu: string
  /** The label of the Order button on the Dish page. */
  orderButton: string
  /** What replaces the Order button once clicked, naming the Dish in this language. */
  orderConfirmation: (dishName: string) => string
  /** The not-found page's heading and message, for each thing it couldn't find. */
  notFound: Readonly<Record<Missing, { title: string; message: string }>>
}

export const texts: Readonly<Record<Language, Texts>> = {
  en: {
    languageName: 'English',
    backToMenu: 'Back to Menu',
    orderButton: 'Order',
    orderConfirmation: (dishName) => `Your ${dishName} is on its way!`,
    notFound: {
      dish: {
        title: 'Dish not found',
        message: "There's no Dish at this address on our Menu.",
      },
      page: {
        title: 'Page not found',
        message: "There's nothing at this address.",
      },
    },
  },
  es: {
    languageName: 'Español',
    backToMenu: 'Volver a la carta',
    orderButton: 'Pedir',
    // "Tu pedido de …" agrees with every Dish name, singular or plural.
    orderConfirmation: (dishName) => `¡Tu pedido de ${dishName} está en camino!`,
    notFound: {
      dish: {
        title: 'Plato no encontrado',
        message: 'No hay ningún plato de nuestra carta en esta dirección.',
      },
      page: {
        title: 'Página no encontrada',
        message: 'No hay nada en esta dirección.',
      },
    },
  },
}
