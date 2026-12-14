# Coding standards

Rules the Standards reviewer applies to every change. Type errors and lint rules belong to `npm run build` and `npm run lint`.

## Domain language

- Name components, functions, types and CSS classes with the `GLOSSARY.md` terms: Restaurant, Menu, Dish, Order. Write them in English.
- Page text comes in English and Spanish. English page text uses the terms themselves, and Spanish page text uses each term's _Spanish_ word. Each entry's _Avoid_ and _Avoid in Spanish_ lines list the words to replace.
- TheMealDB is a service name: it and its image URLs stay as they are.

## Languages

- The address decides the language (`docs/adr/0002-spanish-lives-under-es.md`): English at `/…`, Spanish at `/es/…`. Every link on a page keeps that page's language. Only the switch link changes it.
- Every piece of page text exists in both languages. Components take it from the shared English and Spanish texts, never from a string written inline.

## Restaurant and Dish data

- `src/menu.ts` is the single source of Restaurant and Dish data, in both languages. Components read names, descriptions, prices and photos from it. The static `<title>` in `index.html` is the one accepted copy of the Restaurant name.
- Look a Dish up by slug with `findDish`. A Dish has one slug, shared by both languages.
- Show every price with `formatPrice`, which writes it the way the page's language does: `€12.90` in English, `12,90 €` in Spanish. Prices stay in whole euro cents until that call.

## Orders

- Ordering changes only local view state on the Dish page: it shows a confirmation, and nothing is stored or sent (`docs/adr/0001-orders-are-mocked.md`).

## Styling

- Plain CSS. Colours come from the custom properties in `:root` in `src/index.css`, and `--accent` is the one accent colour.
- Class names follow the existing `block__element` pattern, e.g. `dish-card__price`.

## Dependencies

- Runtime dependencies are `react`, `react-dom` and `react-router`. A new runtime dependency needs a decision in the spec or an ADR first. Translations are written by hand, with no translation library (`docs/adr/0002-spanish-lives-under-es.md`).
