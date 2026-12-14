# 01: Show the Menu

**What to build:** Set up the site (Vite, React, TypeScript, plain CSS, npm) and make the Menu visible. A visitor who opens the site's root address sees the Restaurant's name, **Kotlík**, and its tagline, "Central European home cooking". Below that is a grid of all six Dishes, each card showing the Dish's photo, name and price in euros. All Restaurant and Dish data, including each Dish's description, is hardcoded in one Menu data module that later tickets read from. See the Menu table in `.scratch/restaurant-site/spec.md` for the Dishes, slugs, prices and the TheMealDB meal behind each photo.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [x] `npm run dev` starts the site and `npm run build` passes
- [x] The root address shows the Restaurant name and tagline at the top
- [x] The Menu shows exactly six Dishes in the spec's order: Goulash, Pierogi, Cabbage Rolls, Borscht, Hunter's Stew, Pączki
- [x] Each Dish card shows its TheMealDB photo, name and price formatted like `€12.90`
- [x] Photo links are looked up once and hardcoded, so the site makes no API calls at runtime
- [x] Each Dish has a slug, name, one- or two-sentence English description, price stored in euro cents, and photo URL, and the Menu data module can find a Dish by its slug
- [x] Each photo has the Dish name as alt text and a fixed aspect ratio, so the layout doesn't jump while photos load
- [x] The grid shows roughly three Dishes per row at laptop width, styled with plain CSS and one accent colour
- [x] Code uses the glossary terms Restaurant, Menu and Dish, never "menu item", "meal" or "product"
