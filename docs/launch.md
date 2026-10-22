# Business verification and future integrations

## Verify with the owner

The source website supplied these details; they have not been independently confirmed:

| Item | Retained value / issue |
| --- | --- |
| Products | Custard ₱25; Creamy Spinach ₱30; Chowfan ₱45 |
| Business history | Started in 2023 |
| First location | Named Imus, but address says Molino IV, Bacoor; original postcode `641001` omitted |
| Second location | Aguinaldo Highway / Tirona Highway, Bacoor, 4102 |
| Hours | Saturday–Sunday, 10 AM–10 PM at both listings |
| Contact | +63 976 021 0667; +63 935 025 0025; pocketpies@pinoystylepan.com |
| Ingredients | Descriptive source copy only; no verified allergen or cross-contact information |
| Images / brand | Existing project assets retained; confirm usage rights |

Visible location/contact caveats should be updated when verified. Avoid adding reviews, certifications, availability, delivery promises, or allergen claims without evidence.

## Real ordering

Agree fulfillment areas, pickup/delivery rules, stock handling, taxes/fees, refunds, and order notifications first. Add a backend that validates products, prices, and inventory on the server. Use a payment provider’s hosted checkout and verify signed webhooks before confirming payment. Keep card numbers and security codes out of this application. Handle duplicate submissions and failed payments, and test provider sandbox flows before release.

## Messaging and subscriptions

Connect a verified destination/service before introducing forms. Include server validation, abuse controls, explicit submission errors and success states, appropriate consent, retention rules, and a privacy notice for the actual services used.

## Hosting

Publish `dist/` on an HTTPS static host. For GitHub Pages, use the checked-in Actions workflow and the GitHub Actions publishing source. It derives `BASE_PATH` from Pages metadata, preserving `/pinoy-style-pan-website/` project hosting and domain-root hosting. Publishing the repository root skips generated clean-route directories and is not supported.

Configure absolute social images/canonical URLs once the real domain is known. No domain-dependent sitemap is fabricated in the repository. Add host-level caching and security headers supported by the selected platform, then verify deep links, legacy HTML bookmarks, fonts, images, filters, and bag images at the deployed project URL.
