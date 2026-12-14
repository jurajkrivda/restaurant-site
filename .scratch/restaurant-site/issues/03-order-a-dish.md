# 03: Order a Dish

**What to build:** Each Dish page gets an **Order** button. When a visitor clicks it, the button is replaced by a confirmation that names the Dish, such as "Your Goulash is on its way!". Orders are mocked, as ADR 0001 says: nothing is stored or sent, and there is no basket. The confirmation belongs to the Dish page being shown, so a reload or a move to another Dish brings the Order button back.

**Blocked by:** 02 (Open a Dish on its own page).

**Status:** ready-for-agent

- [ ] Every Dish page shows an Order button
- [ ] Clicking Order replaces the button with a confirmation naming that Dish
- [ ] Reloading the page shows the Order button again
- [ ] Ordering one Dish, then moving to another Dish (via the Menu or the browser's back and forward buttons), shows the second Dish's Order button, not a carried-over confirmation
- [ ] Clicking Order makes no network request and stores nothing
- [ ] `npm run build` passes
