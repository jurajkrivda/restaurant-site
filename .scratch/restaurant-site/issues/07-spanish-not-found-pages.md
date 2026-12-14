# 07: Spanish not-found pages

**What to build:** A visitor who follows a wrong Spanish address stays in Spanish. An unknown Dish under `/es/`, like `/es/dishes/pizza`, shows "Plato no encontrado". Any other wrong address under `/es/`, like `/es/foo`, shows "Página no encontrada". Both pages link back to the Spanish Menu at `/es/`. On a not-found page, the switch link leads to the same wrong address in the other language, so `/foo` and `/es/foo` link to each other. Every other wrong address, `/en/…` and `/fr/…` included, still shows the English not-found page.

**Blocked by:** 06 (Spanish Dish page and Order). The "Plato no encontrado" message belongs to the Spanish Dish page's address, which 06 adds.

**Status:** ready-for-agent

- [ ] `/es/dishes/pizza` (or any other unknown slug under `/es/`) shows "Plato no encontrado", a Spanish message and a link to `/es/`
- [ ] `/es/foo` (or any other wrong address under `/es/`) shows "Página no encontrada", a Spanish message and a link to `/es/`
- [ ] Both links return to the Spanish Menu
- [ ] Spanish not-found pages declare their language as `es`
- [ ] On a not-found page, the switch link leads to the same wrong address in the other language: `/foo` and `/es/foo` link to each other, and so do `/dishes/pizza` and `/es/dishes/pizza`
- [ ] `/en/foo` and `/fr/foo` show the English not-found page, linking to `/`
- [ ] All not-found text comes from the shared English and Spanish texts, never from a string written inline
- [ ] The Menu and Dish pages in both languages are unaffected
- [ ] `npm run build` passes
