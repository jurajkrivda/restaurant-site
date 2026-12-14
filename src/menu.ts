// The only source of Restaurant and Dish data. Everything is hardcoded:
// photos are hot-linked from TheMealDB, looked up once by hand, so the site
// makes no API calls at runtime. A Dish's slug, price and photo are shared by
// both languages.

import type { Language } from './language.ts'

/** Text a visitor reads, in each language. */
export type Translated = Readonly<Record<Language, string>>

export type Restaurant = {
  /** The same in every language. */
  name: string
  tagline: Translated
}

export type Dish = {
  slug: string
  name: Translated
  description: string
  /** Whole euro cents, e.g. 1290 for €12.90. */
  priceInCents: number
  photoUrl: string
}

export const restaurant: Restaurant = {
  name: 'Kotlík',
  tagline: {
    en: 'Central European home cooking',
    es: 'Cocina casera centroeuropea',
  },
}

/** Every Dish the Restaurant serves, in Menu order. */
export const menu: readonly Dish[] = [
  {
    slug: 'goulash',
    name: { en: 'Goulash', es: 'Gulash' },
    description:
      'Beef slow-simmered with sweet paprika, onions and caraway until it falls apart. Served with fresh bread for the sauce.',
    priceInCents: 1290,
    photoUrl:
      'https://www.themealdb.com/images/media/meals/n1hcou1628770088.jpg',
  },
  {
    slug: 'pierogi',
    name: { en: 'Pierogi', es: 'Pierogi' },
    description:
      "Soft dumplings filled with potato and farmer's cheese, topped with golden fried onions and a spoon of sour cream.",
    priceInCents: 1050,
    photoUrl:
      'https://www.themealdb.com/images/media/meals/45xxr21593348847.jpg',
  },
  {
    slug: 'cabbage-rolls',
    name: { en: 'Cabbage Rolls', es: 'Rollitos de col' },
    description:
      'Tender cabbage leaves wrapped around seasoned pork and rice, baked in a rich tomato sauce.',
    priceInCents: 1190,
    photoUrl:
      'https://www.themealdb.com/images/media/meals/q8sp3j1593349686.jpg',
  },
  {
    slug: 'borscht',
    name: { en: 'Borscht', es: 'Borsch' },
    description:
      'A bright beetroot soup with root vegetables and dill, finished with a swirl of sour cream.',
    priceInCents: 590,
    photoUrl:
      'https://www.themealdb.com/images/media/meals/zadvgb1699012544.jpg',
  },
  {
    slug: 'hunters-stew',
    name: { en: "Hunter's Stew", es: 'Estofado del cazador' },
    description:
      'Sauerkraut and fresh cabbage cooked low and slow with smoked sausage and mixed meats. Hearty and even better the next day.',
    priceInCents: 1250,
    photoUrl:
      'https://www.themealdb.com/images/media/meals/md8w601593348504.jpg',
  },
  {
    slug: 'paczki',
    name: { en: 'Pączki', es: 'Pączki' },
    description:
      'Fluffy fried doughnuts filled with rose-hip jam and dusted with icing sugar.',
    priceInCents: 450,
    photoUrl:
      'https://www.themealdb.com/images/media/meals/x6jqog1764359857.jpg',
  },
]

/** The Dish with this slug, or `undefined` when no Dish on the Menu matches. */
export function findDish(slug: string): Dish | undefined {
  return menu.find((dish) => dish.slug === slug)
}

const euroFormatters: Readonly<Record<Language, Intl.NumberFormat>> = {
  en: new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR' }),
  es: new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }),
}

/**
 * Formats a price in euro cents the way the language writes it, e.g. 1290 →
 * "€12.90" in English and "12,90 €" in Spanish.
 */
export function formatPrice(priceInCents: number, language: Language): string {
  return euroFormatters[language].format(priceInCents / 100)
}
