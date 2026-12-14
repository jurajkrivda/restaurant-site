# Spec: Restaurant site

Status: ready-for-agent

## Problem Statement

The presenter wants to show colleagues, in a live session of about an hour, how the agent-skills workflow takes an idea from interview to reviewed code. That needs a small, concrete project the audience grasps instantly and can watch go from nothing to a working website in a handful of tickets. The repo currently holds only docs: no application code exists.

## Solution

A two-page React website for one made-up Restaurant, **Kotlík** ("Central European home cooking"). Visitors see the Menu: a grid of six Dishes, each with a photo, name and price. Clicking a Dish opens its own page with a description and an **Order** button. Ordering shows a confirmation on the spot; nothing is stored or sent (see ADR 0001). Everything is mocked: the Menu is hardcoded and the photos are hot-linked from TheMealDB, a free food-image service.

The whole site also comes in Spain's Spanish, at the same addresses under `/es/`, with a link on every page that switches to the same page in the other language (see ADR 0002).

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
31. As a Spanish-speaking visitor, I want the whole site in Spanish, so that I can browse the Menu, read about a Dish and order it in my language.
32. As a visitor, I want a link on every page that switches to the same page in the other language, so that I can change language without losing my place.
33. As a visitor, I want a Spanish address to open in Spanish when I bookmark or share it, so that whoever opens it sees what I saw.
34. As a visitor, I want the site's root address to always open in English, so that the same link shows the same page to everyone.
35. As a Spanish-speaking visitor, I want Dish names a Spanish speaker would use, such as "Rollitos de col", so that the Menu reads naturally.
36. As a Spanish-speaking visitor, I want prices written the Spanish way, like 12,90 €, so that they read naturally.
37. As a visitor on a Spanish page, I want every link except the switch to keep me in Spanish, so that I don't drop back into English by accident.
38. As a visitor using a screen reader, I want each page to declare its language, so that Spanish text is pronounced as Spanish.
39. As a visitor who follows a wrong Spanish address, I want the not-found message in Spanish with a link to the Spanish Menu, so that I stay in my language.

## Implementation Decisions

- **Stack:** Vite with the React + TypeScript template, npm, plain CSS and React Router. No UI library, no translation library and no other runtime dependencies.
- **Routes** (clean browser-history URLs):
  - `/`: the Menu, in English.
  - `/dishes/:slug`: one Dish, found by its slug, in English.
  - `/es/` and `/es/dishes/:slug`: the same two pages in Spanish, with the same slugs.
  - A wrong address under `/es/` (such as `/es/dishes/pizza` or `/es/foo`): the Spanish not-found view, linking to `/es/`.
  - Anything else, including `/en/…` and `/fr/…`: the English not-found view, linking to `/`.
- **Languages** (ADR 0002): English and Spain's Spanish.
  - The address alone decides the language. `/` is always English, and the visitor's browser language is never used to pick one or to redirect.
  - Every page shows a switch link in its top-right corner, named in the other language in that language: "Español" on English pages, "English" on Spanish pages. It leads to the same page in the other language, so `/dishes/goulash` and `/es/dishes/goulash` link to each other, and a not-found page links to the same wrong address in the other language. Switching after an Order brings the Order button back, like a reload.
  - Every other link keeps the page's language: on a Spanish page the Dish cards go to `/es/dishes/…` and "Volver a la carta" goes to `/es/`.
  - Each page declares its language to the browser (`en` or `es`), so screen readers pronounce it correctly.
  - Page text is written by hand in both languages. Spanish uses the glossary's Spanish words: *la carta* for the Menu, *el plato* for a Dish, *el pedido* and *pedir* for an Order. The Spanish is drafted during implementation and skimmed in review, with no native-speaker sign-off.
- **Menu data module:** the only source of Restaurant and Dish data, hardcoded, in both languages.
  - Exposes the Restaurant's name and tagline, all Dishes in Menu order, and a lookup of a Dish by slug that returns nothing when no Dish matches.
  - A Dish has: slug, name, short description, price, and photo URL. The name and description exist in English and Spanish, and the slug, price and photo are shared.
  - The Restaurant name is Kotlík in both languages. The tagline is translated.
  - Prices are stored once as whole euro cents and formatted for display in euros the way the page's language writes them: `€12.90` in English, `12,90 €` in Spanish.
- **The Menu** (agreed content; each photo is the TheMealDB photo of the listed meal):

  | Dish | Spanish name | Slug | Price | TheMealDB meal for the photo |
  |---|---|---|---|---|
  | Goulash | Gulash | `goulash` | €12.90 | Traditional Croatian Goulash |
  | Pierogi | Pierogi | `pierogi` | €10.50 | Pierogi (Polish Dumplings) |
  | Cabbage Rolls | Rollitos de col | `cabbage-rolls` | €11.90 | Golabki (cabbage roll) |
  | Borscht | Borsch | `borscht` | €5.90 | Beetroot Soup (Borscht) |
  | Hunter's Stew | Estofado del cazador | `hunters-stew` | €12.50 | Bigos (Hunters Stew) |
  | Pączki | Pączki | `paczki` | €4.50 | Polish doughnuts (Pączki) |

  Descriptions are one or two sentences each, written in English and Spanish during implementation. The photo descriptions for screen readers and the Order confirmation use the Dish name in the page's language. Photo URLs are looked up once from TheMealDB's search API while implementing and hardcoded. The site makes no API calls at runtime: it only links to the images.
- **Menu page:** a header with the Restaurant name and tagline, then a grid of Dish cards. At laptop width, roughly three per row. Each card shows the photo, name and formatted price, and the whole card links to the Dish page.
- **Dish page:** a larger photo, name, formatted price and description, the Order button, and a "Back to Menu" link.
  - Clicking Order swaps the button for a confirmation naming the Dish (e.g. "Your Goulash is on its way!").
  - The ordered flag is local view state only. It resets on reload and whenever the shown Dish changes, so the view must reset when the slug changes, not only on mount.
- **Dish not found:** an unknown slug renders "Dish not found" with a link to the Menu. Under `/es/` it renders "Plato no encontrado", and any other wrong Spanish address renders "Página no encontrada", both with a link to the Spanish Menu.
- **Photos:** each image has the Dish name as alt text and a fixed aspect ratio, so the layout doesn't jump while photos load.
- **Styling:** plain CSS, one accent colour, readable type, laid out for a laptop screen. No mobile-specific layout.
- **Orders are mocked** per ADR 0001: no basket, no persistence and no network call on Order.
- **Language:** page text in English and Spanish; code identifiers, CSS classes, docs and tickets in English only. Code uses the glossary terms `Restaurant`, `Menu`, `Dish` and `Order`, and avoids "menu item", "meal" and "product".

## Testing Decisions

- **One seam: the running site in the browser**, at its two routes and the not-found fallback. There are no lower seams. No test framework is added, because `/tdd` was dropped from this demo and the site has almost no logic.
- **Automated check:** `npm run build` (TypeScript type-check plus production build) must pass after every ticket.
- **Manual check after every ticket**, against `npm run dev`, covering what that ticket touched:
  - The Menu shows six Dishes with photo, name and `€` price.
  - Clicking a card opens `/dishes/<slug>` with the matching Dish.
  - Order shows a confirmation naming the Dish, and a reload brings the button back.
  - Back to Menu and the browser back button both return to the Menu.
  - `/dishes/pizza` and an unrelated address show the not-found view with a working link.
  - `/es/` shows the Spanish Menu with `12,90 €`-style prices. Its cards, the Order confirmation and "Volver a la carta" stay in Spanish.
  - The switch link on every page opens the same page in the other language, and `/` opens in English even with the browser set to Spanish.
  - `/es/dishes/pizza` and `/es/foo` show the Spanish not-found view, linking to `/es/`.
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
- Languages other than English and Spain's Spanish, including Latin American Spanish and Slovak.
- Picking or redirecting by the browser's language setting.
- Translated addresses such as `/es/platos/gulash`.
- A translation library.
- Automated tests and a test framework.
- Copies of the photos inside the repo.

## Further Notes

- Glossary: `GLOSSARY.md` defines Restaurant, Menu, Dish and Order, with their Spanish words. ADRs: `docs/adr/0001-orders-are-mocked.md` and `docs/adr/0002-spanish-lives-under-es.md`.
- Spanish was added after tickets 01–04 shipped, reversing the first version's "English only" decision. It is built in tickets 05 onwards.
- The photos need an internet connection during the demo. If they fail, the alt text keeps the Menu readable.
- TheMealDB's free tier is meant for development and educational use, which fits this demo. Only image links are used.
- Workflow for the demo: `/to-tickets` next, then `/implement` and `/code-review`. Each ticket is one commit on the current branch, and there's no pull request.
