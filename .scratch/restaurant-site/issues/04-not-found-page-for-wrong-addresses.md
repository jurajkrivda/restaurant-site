# 04: Not-found page for wrong addresses

**What to build:** A visitor who follows a wrong link never lands on a blank page. An address for a Dish that doesn't exist, like `/dishes/pizza`, shows "Dish not found". Any other unknown address, like `/foo`, shows a not-found message too. Both offer a link back to the Menu.

**Blocked by:** 02 (Open a Dish on its own page).

**Status:** ready-for-agent

- [ ] `/dishes/pizza` (or any unknown slug) shows "Dish not found" with a link to the Menu
- [ ] An address outside the Menu and Dish pages, such as `/foo`, shows a not-found message with a link to the Menu
- [ ] The link returns to the Menu
- [ ] Valid Dish pages and the Menu are unaffected
- [ ] `npm run build` passes
