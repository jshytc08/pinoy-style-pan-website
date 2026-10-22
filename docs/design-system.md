# Visual system

The design keeps the bakery’s forest green, warm paper, and terracotta palette. Product photography leads; the existing logo anchors navigation. Content hierarchy and comfortable reading take priority over decoration.

## Typography

Fraunces is the display face for headings and the wordmark. DM Sans is the reading/UI face. Both are locally hosted variable fonts with `font-display: swap`, Latin subsets, and system fallbacks. Body copy is 16px with a 1.65 line height; lead copy is 18px. Main headings scale between 40–64px, with a larger homepage treatment. Prices use tabular numerals. Avoid tiny secondary copy; the small wordmark tagline is decorative branding.

Use the `--font-*` and `--text-*` tokens in `styles/site.css` when adding components. Emphasized heading text uses the terracotta accent rather than a second display style.

## Spacing and layout

Use the 4px-based `--space-*` scale for component gaps, padding, and section rhythm. The content width is capped at 1160px, with responsive side gutters. Page intros, breadcrumbs, toolbar borders, and the footer establish a consistent structure across routes.

Product cards use flex layout to keep actions aligned as descriptions grow. Avoid fixed description heights. Product photos retain a consistent crop; team photography keeps its natural aspect ratio. Supporting-page text columns use readable line lengths.

## Interaction

Primary actions use solid green; secondary actions use an outline. Keep focus indicators visible and respect reduced-motion preferences. Mobile navigation uses a hamburger/close button and a vertical panel beneath the header with full-width links and current-page highlighting. Escape returns focus to the toggle; outside clicks, navigation, and moving focus outside close the panel. Switching between mobile and desktop clears the open state. Without JavaScript, navigation and menu content remain visible; interactive bag/filter controls are unavailable.

Keep prices, names, availability disclaimers, and quantity behavior consistent across cards and the bag. Shared layout or product changes belong in the shared source, rather than individual generated pages.
