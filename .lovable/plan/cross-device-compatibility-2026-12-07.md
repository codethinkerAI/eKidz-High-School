# Cross-device compatibility

## Goal
Make all seven eKIDZ pages comfortable and usable across Android and iOS phones, tablets, laptops, and desktop screens.

## Work
- Fix small-screen layout problems found in the initial device audit, especially the homepage hero’s admission button overlapping the feature strip on short phones.
- Improve viewport and safe-area handling for notched phones and mobile browser chrome; preserve clear touch targets and avoid page-level horizontal scrolling.
- Check the shared header, page sections, forms, gallery, and footer at narrow phones, common tablet sizes, and desktop widths; adjust only where real layout issues appear.
- Verify every public page at representative widths and test the mobile menu and key interactions after the changes.

## Technical details
- Keep the existing TanStack routes, shared site shell, semantic design tokens, and mobile-first Tailwind conventions.
- Add or update focused responsive regression checks alongside existing project tests where practical.
