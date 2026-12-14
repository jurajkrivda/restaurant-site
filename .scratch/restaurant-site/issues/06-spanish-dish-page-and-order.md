# 06: Spanish Dish page and Order

**What to build:** A visitor on the Spanish Menu clicks a Dish and lands on `/es/dishes/<slug>`, which is the Dish page in Spanish. It shows a larger photo with the Dish's Spanish name as alt text, the Spanish name, the price written the Spanish way, the Spanish description, and a "Volver a la carta" link back to `/es/`. The Order button reads "Pedir". Clicking it swaps the button for a confirmation that names the Dish in Spanish. Orders stay mocked, as ADR 0001 says. On a Dish page the switch link leads to the same Dish in the other language, so `/dishes/goulash` and `/es/dishes/goulash` link to each other. Switching languages after an Order brings the Order button back, the same as a reload. Each Dish gets a Spanish description of one or two sentences. Write these during implementation using the Spanish words in `GLOSSARY.md`; they get a skim in review. English Dish pages keep working as before.

**Blocked by:** 05 (Spanish Menu at /es/).

**Status:** ready-for-agent

- [x] Clicking a Dish card on `/es/` opens `/es/dishes/<slug>`, and that address also loads directly in a new tab
- [x] The Spanish Dish page shows the larger photo with the Dish's Spanish name as alt text, the Spanish name, a price like `12,90 €` and the Spanish description
- [x] Every Dish in the Menu data module has a Spanish description of one or two sentences
- [x] "Volver a la carta" returns to `/es/`, and so does the browser's back button
- [x] The Order button reads "Pedir", and clicking it shows a Spanish confirmation that names the Dish by its Spanish name
- [x] On `/dishes/<slug>` the switch link reads "Español" and opens `/es/dishes/<slug>`. On `/es/dishes/<slug>` it reads "English" and opens `/dishes/<slug>`
- [x] Ordering a Dish and then switching language shows the Order button on the other language's page
- [x] Ordering one Dish on the Spanish site and then moving to another Dish shows the second Dish's Order button, not a carried-over confirmation
- [x] The Spanish Dish page declares its language as `es`
- [x] Spanish page text uses la carta, el plato, el pedido and pedir, and never el menú, la comida, el producto, el artículo or la compra
- [x] All Dish page text comes from the Menu data module or the shared English and Spanish texts, never from a string written inline
- [x] English Dish pages, Order included, work as before
- [x] `npm run build` passes
