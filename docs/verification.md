# Upgrade verification

Verified locally on 22 October 2026.

- `npm test`: four tests passed, covering malformed/denied storage, product and quantity validation, totals, page landmarks, and local references.
- `npm run build`: static output generated successfully.
- Local HTTP server returned the storefront successfully.
- Browser checks: desktop home rendering and 390px mobile bag rendering; no horizontal overflow in the measured mobile bag view.
- Added a pie, navigated, and reloaded: the saved bag remained available.
- Increased quantity: row and estimated totals updated; keyboard focus remained on the quantity control after rendering.
- Mobile navigation expanded and Escape collapsed it with focus returned to the toggle.
- Sweet filter displayed only Custard Pie.
- Summary download completed successfully.
- Clearing the bag displayed its empty state, moved focus to the menu link, and disabled summary download.

These checks are not a full accessibility audit or cross-browser certification. Real payment, messaging, inventory, and fulfillment integrations are outside this catalog’s scope. Business details still require the owner verification listed in `launch.md`.

## Typography, layout, and routing refinement

Verified locally on 22 October 2026 after the second upgrade:

- Six automated tests pass. Added development/build route checks for canonical directory URLs, extensionless URLs, all six legacy HTML bookmarks, preserved query strings, missing-page responses, public asset boundaries, HEAD requests, and font MIME types.
- Reviewed all six pages as full-page captures at 1440px desktop and 390px mobile widths. Checked every route for horizontal overflow at 320px, and reviewed the menu at 768px tablet width. No horizontal overflow was observed in those views.
- Confirmed local fonts loaded and images used normalized paths. An initial mobile home screenshot had an unloaded below-the-fold lazy image; after scrolling into view it loaded successfully and the capture was replaced.
- Confirmed the mobile menu expands, Escape collapses it and returns focus, legacy `/menu.html` reaches `/menu/`, and savory filtering displays two flavors with updated feedback.
- Existing bag contents survived the URL migration. Increased and decreased a quantity, checked the corresponding totals and retained focus, restored the original contents, and reloaded successfully.
- Verified that initial product markup is generated into HTML, so browsing the menu does not depend on client rendering. Interactive actions still require JavaScript.
- Fixed a whitespace-only live region that could render as a blank toast; the shared layout now generates an empty status container.

These are focused local checks in the in-app browser, not broad device coverage or a formal accessibility certification.

## Mobile navigation correction

Replaced the horizontal mobile link row with a hamburger/close toggle and a vertical dropdown panel shared by all pages. Verified at 390px phone, 768px tablet, and 1440px desktop widths: full-width links, current-page highlighting, Tab entry, Escape with focus return, outside-click dismissal, navigation to another page, and resetting state when crossing the desktop breakpoint. Desktop links remain inline. The six automated checks and static build pass.

## GitHub Pages project-path regression

The live site was publishing the repository root while its HTML requested domain-root assets. The stylesheet at `/styles/site.css` returned 404; `/pinoy-style-pan-website/styles/site.css` returned 200. Generated clean routes such as `/pinoy-style-pan-website/menu/` were missing because only `dist/` contains their directory pages.

Added a regression test before the fix and observed its failure on the escaped stylesheet path. After adding configurable base paths, the test passes against a built site mounted at `/pinoy-style-pan-website/`, checking every page’s public references, legacy redirects, stylesheet-relative fonts, and filtered product markup. All seven tests pass, and the ordinary root build still succeeds.

Browser verification of the prefixed static build confirmed loaded fonts, filtered product photos, navigation links, and a cart image after adding a product. The GitHub Actions workflow publishes the complete `dist/` artifact using the actual Pages metadata; source-branch publishing is no longer the intended deployment method.
