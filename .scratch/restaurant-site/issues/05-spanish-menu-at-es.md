# 05: Spanish Menu at /es/

**What to build:** A Spanish-speaking visitor opens `/es/` and sees the Menu in Spain's Spanish: the Restaurant name Kotlík, the translated tagline, and all six Dishes with their Spanish names and prices written the Spanish way, like `12,90 €`. The address alone decides the language, as ADR 0002 says: `/` stays English, even in a browser set to Spanish, and nothing redirects. Both Menu pages show a switch link in the top-right corner, named in the other language in that language: "Español" on `/` leads to `/es/`, and "English" on `/es/` leads to `/`. This ticket lays the groundwork that 06 and 07 build on. Page text comes from shared English and Spanish texts instead of strings written inline. The Menu data module holds each Dish's Spanish name. Prices are formatted the way the page's language writes them. See the Menu table in `.scratch/restaurant-site/spec.md` for the Spanish names and `GLOSSARY.md` for the Spanish words to use. Apart from the switch link, the English site looks the same as before. The cards on `/es/` lead to `/es/dishes/<slug>`, which 06 builds. Until 06 lands, they open a not-found page.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [x] `/es/` shows Kotlík, the Spanish tagline and the six Dishes in the spec's order with their Spanish names: Gulash, Pierogi, Rollitos de col, Borsch, Estofado del cazador, Pączki
- [x] Prices on `/es/` read like `12,90 €`, and prices on `/` still read like `€12.90`
- [x] Each photo on `/es/` has the Dish's Spanish name as alt text
- [x] `/es/` declares its language as `es`, and `/` declares `en`
- [x] `/` shows the switch link "Español" in its top-right corner, which opens `/es/`, and `/es/` shows "English", which opens `/`
- [x] Each Dish card on `/es/` links to `/es/dishes/<slug>`, using the same slug as in English
- [x] `/` opens in English when the browser's language is set to Spanish, and no address redirects based on the browser's language
- [x] Text a visitor reads on the Menu pages, the switch labels included, comes from the Menu data module or the shared English and Spanish texts, never from a string written inline
- [x] No translation library or other new runtime dependency is added
- [x] Apart from the switch link, the English Menu, Dish pages and not-found pages look and behave as before
- [x] `npm run build` passes
