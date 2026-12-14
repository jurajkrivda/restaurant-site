# 02: Open a Dish on its own page

**What to build:** A visitor clicks any Dish on the Menu and lands on that Dish's own page at `/dishes/<slug>`. The page shows a larger photo, the name, the price and the description, plus a "Back to Menu" link. The address can be bookmarked or shared, and the browser's back button returns to the Menu. This ticket brings in React Router, now that there's a second page.

**Blocked by:** 01 (Show the Menu).

**Status:** ready-for-agent

- [ ] Clicking anywhere on a Dish's card on the Menu opens that Dish's page
- [ ] Each Dish's page is at `/dishes/<slug>` and loads directly when the address is opened in a new tab
- [ ] The Dish page shows a larger photo, the name, the price (same format as the Menu) and the description
- [ ] "Back to Menu" returns to the Menu, and so does the browser's back button
- [ ] `npm run build` passes
