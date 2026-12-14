# Spanish lives under /es/

The site was English only. It now also comes in Spain's Spanish, and the address alone decides the language: English stays at `/` and `/dishes/<slug>`, and Spanish is at `/es/` and `/es/dishes/<slug>`, with the same slugs. We chose the address over a switch remembered in the browser or detection from the browser's language setting, because a bookmarked or shared link must open in the language the visitor saw. For the same reason `/` never redirects a Spanish browser to `/es/`. With two languages, about fifteen phrases and six Dishes, the English and Spanish texts are written by hand in the code, with no translation library.

## Consequences

- Links people have shared depend on `/es/`, so moving Spanish elsewhere later would break them.
- Every link inside a page stays in that page's language. Only the switch link changes it.
- Code identifiers, CSS classes, docs and the glossary terms stay English. Only text a visitor reads exists in both languages.
