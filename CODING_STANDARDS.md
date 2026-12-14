# Coding standards

Rules the Standards reviewer applies to every change. Type errors and lint rules belong to `npm run build` and `npm run lint`.

## Domain language

- Name components, functions, types, CSS classes and page text with the `GLOSSARY.md` terms: Restaurant, Menu, Dish, Order. Each entry's _Avoid_ line lists the words to replace. Write all of it in English.
- TheMealDB is a service name: it and its image URLs stay as they are.

## Restaurant and Dish data

- `src/menu.ts` is the single source of Restaurant and Dish data. Components read names, descriptions, prices and photos from it. The static `<title>` in `index.html` is the one accepted copy of the Restaurant name.
- Look a Dish up by slug with `findDish`.
- Show every price with `formatPrice(dish.priceInCents)`. Prices stay in whole euro cents until that call.

## Orders

- Ordering changes only local view state on the Dish page: it shows a confirmation, and nothing is stored or sent (`docs/adr/0001-orders-are-mocked.md`).

## Styling

- Plain CSS. Colours come from the custom properties in `:root` in `src/index.css`, and `--accent` is the one accent colour.
- Class names follow the existing `block__element` pattern, e.g. `dish-card__price`.

## Dependencies

- Runtime dependencies are `react`, `react-dom` and `react-router`. A new runtime dependency needs a decision in the spec or an ADR first.
