# Spec: Restaurant site

Status: ready-for-agent

## Problem Statement

The presenter wants to show colleagues, in a live session of about an hour, how the agent-skills workflow takes an idea from interview to reviewed code. That needs a small, concrete project the audience grasps instantly and can watch go from nothing to a working website in a handful of tickets. The repo currently holds only docs: no application code exists.

## Solution

A two-page React website for one made-up Restaurant, **Kotlík** ("Central European home cooking"). Visitors see the Menu: a grid of six Dishes, each with a photo, name and price. Clicking a Dish opens its own page with a description and an **Order** button. Ordering shows a confirmation on the spot; nothing is stored or sent (see ADR 0001). Everything is mocked: the Menu is hardcoded and the photos are hot-linked from TheMealDB, a free food-image service.

## User Stories

1. As a visitor, I want the Menu to be the first thing I see at the site's root address, so that I can start browsing immediately.
2. As a visitor, I want the Restaurant's name and tagline at the top of the Menu, so that I know whose Menu I'm looking at.
3. As a visitor, I want to see every Dish on the Menu at once in a grid, so that I can compare them without scrolling through pages.
4. As a visitor, I want each Dish on the Menu to show its photo, so that I can judge it by how it looks.
5. As a visitor, I want each Dish on the Menu to show its name, so that I know what it is.
6. As a visitor, I want each Dish on the Menu to show its price in euros, so that I can decide what fits my budget.
7. As a visitor, I want prices written in a consistent format like €12.90, so that they're easy to compare.
8. As a visitor, I want to click anywhere on a Dish's card to open it, so that I don't have to hunt for a small link.
9. As a visitor, I want each Dish to have its own address, so that I can bookmark it or send it to someone.
10. As a visitor, I want the Dish page to show a larger photo, so that I can see the Dish in more detail.
11. As a visitor, I want the Dish page to show the Dish's name and price, so that I keep the key facts in view.
12. As a visitor, I want the Dish page to show a short description, so that I know what's in it before ordering.
13. As a visitor, I want an Order button on the Dish page, so that I can order that Dish.
14. As a visitor, I want a confirmation message in place of the Order button after I click it, so that I know my Order went through and I don't order twice by accident.
15. As a visitor, I want the confirmation to name the Dish I ordered, so that I'm sure I ordered the right thing.
16. As a visitor, I want a link back to the Menu on every Dish page, so that I can keep browsing.
17. As a visitor, I want the browser's back button to return me from a Dish page to the Menu, so that navigation behaves like any website.
18. As a visitor, I want a reload of a Dish page to show the Order button again, so that the page starts fresh.
19. As a visitor, I want the confirmation for one Dish not to carry over when I move to another Dish, so that every Dish page starts with its own Order button.
20. As a visitor who follows a wrong link to a Dish that doesn't exist, I want a "Dish not found" message with a link to the Menu, so that I'm not stuck on a blank page.
21. As a visitor who types a wrong address anywhere else on the site, I want the same kind of not-found message with a link to the Menu, so that every dead end has a way out.
22. As a visitor whose photos fail to load, I want to still see each Dish's name in place of its photo, so that the Menu stays usable.
23. As a visitor on a laptop, I want the layout to look tidy at a typical laptop width, so that the site feels finished.
24. As a visitor using a screen reader, I want each photo to be described by its Dish's name, so that I know what it shows.
25. As the presenter, I want to start the site locally with a single command, so that I can show it during the session without deploying anything.
26. As the presenter, I want `npm run build` to pass, so that I can show the audience a concrete check that the code is sound.
27. As the presenter, I want the work split into a few small tickets, each landing as its own commit, so that colleagues can follow how each step adds up.
28. As the presenter, I want the code to use the same words as the glossary (Restaurant, Menu, Dish, Order), so that I can show how the glossary shapes the code.
29. As a colleague watching the demo, I want to open the repo afterwards and find the glossary, ADR, spec, tickets and commits, so that I can retrace the workflow on my own.
30. As a colleague watching the demo, I want the site's content to be self-explanatory, so that I can focus on the workflow and not on what the app does.

## Implementation Decisions

- **Stack:** Vite with the React + TypeScript template, npm, plain CSS and React Router. No UI library and no other runtime dependencies.
- **Routes** (clean browser-history URLs):
  - `/`: the Menu.
  - `/dishes/:slug`: one Dish, found by its slug.
  - Anything else: a not-found view with a link to the Menu. (This wasn't discussed explicitly; it mirrors the agreed "Dish not found" behaviour.)
- **Menu data module:** the only source of Restaurant and Dish data, hardcoded.
  - Exposes the Restaurant's name and tagline, all Dishes in Menu order, and a lookup of a Dish by slug that returns nothing when no Dish matches.
  - A Dish has: slug, name, short description, price, and photo URL.
  - Prices are stored as whole euro cents and formatted for display with English number formatting in euros (e.g. `€12.90`).
- **The Menu** (agreed content; each photo is the TheMealDB photo of the listed meal):

  | Dish | Slug | Price | TheMealDB meal for the photo |
  |---|---|---|---|
  | Goulash | `goulash` | €12.90 | Traditional Croatian Goulash |
  | Pierogi | `pierogi` | €10.50 | Pierogi (Polish Dumplings) |
  | Cabbage Rolls | `cabbage-rolls` | €11.90 | Golabki (cabbage roll) |
  | Borscht | `borscht` | €5.90 | Beetroot Soup (Borscht) |
  | Hunter's Stew | `hunters-stew` | €12.50 | Bigos (Hunters Stew) |
  | Pączki | `paczki` | €4.50 | Polish doughnuts (Pączki) |

  Descriptions are one or two sentences each, written in English during implementation. Photo URLs are looked up once from TheMealDB's search API while implementing and hardcoded. The site makes no API calls at runtime: it only links to the images.
- **Menu page:** a header with the Restaurant name and tagline, then a grid of Dish cards. At laptop width, roughly three per row. Each card shows the photo, name and formatted price, and the whole card links to the Dish page.
- **Dish page:** a larger photo, name, formatted price and description, the Order button, and a "Back to Menu" link.
  - Clicking Order swaps the button for a confirmation naming the Dish (e.g. "Your Goulash is on its way!").
  - The ordered flag is local view state only. It resets on reload and whenever the shown Dish changes, so the view must reset when the slug changes, not only on mount.
- **Dish not found:** an unknown slug renders "Dish not found" with a link to the Menu.
- **Photos:** each image has the Dish name as alt text and a fixed aspect ratio, so the layout doesn't jump while photos load.
- **Styling:** plain CSS, one accent colour, readable type, laid out for a laptop screen. No mobile-specific layout.
- **Orders are mocked** per ADR 0001: no basket, no persistence and no network call on Order.
- **Language:** all page text, code identifiers and docs in English. Code uses the glossary terms `Restaurant`, `Menu`, `Dish` and `Order`, and avoids "menu item", "meal" and "product".

## Testing Decisions

- **One seam: the running site in the browser**, at its two routes and the not-found fallback. There are no lower seams. No test framework is added, because `/tdd` was dropped from this demo and the site has almost no logic.
- **Automated check:** `npm run build` (TypeScript type-check plus production build) must pass after every ticket.
- **Manual check after every ticket**, against `npm run dev`, covering what that ticket touched:
  - The Menu shows six Dishes with photo, name and `€` price.
  - Clicking a card opens `/dishes/<slug>` with the matching Dish.
  - Order shows a confirmation naming the Dish, and a reload brings the button back.
  - Back to Menu and the browser back button both return to the Menu.
  - `/dishes/pizza` and an unrelated address show the not-found view with a working link.
- **What makes a good check:** observe only what a visitor sees at a URL, not component internals. If automated tests are added later, they should drive the rendered routes the same way.
- **Prior art:** none. The repo has no code yet.

## Out of Scope

- A basket, quantities, totals, checkout or payment.
- Sending, storing or listing Orders, and any backend, database or user accounts.
- Drinks, and grouping the Menu into courses or categories.
- Allergens, ingredient lists, dietary labels, search or filtering.
- Home, about, contact or opening-hours pages.
- Mobile or tablet layouts.
- Deployment and hosting, and a pull request (the repo has no remote).
- Slovak or any other language, and translations.
- Automated tests and a test framework.
- Copies of the photos inside the repo.

## Further Notes

- Glossary: `GLOSSARY.md` defines Restaurant, Menu, Dish and Order. ADR: `docs/adr/0001-orders-are-mocked.md`.
- The photos need an internet connection during the demo. If they fail, the alt text keeps the Menu readable.
- TheMealDB's free tier is meant for development and educational use, which fits this demo. Only image links are used.
- Workflow for the demo: `/to-tickets` next, then `/implement` and `/code-review`. Each ticket is one commit on the current branch, and there's no pull request.
