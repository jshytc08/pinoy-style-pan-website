# Pinoy Style Pan

A responsive bakery catalog with a browser-local planning bag. Built with semantic HTML, shared page templates, CSS design tokens, and native JavaScript modules. No package installation or framework runtime is required.

## Develop and verify

Install Node.js 22 or newer. No dependency installation is required.

```sh
npm run dev
npm test
npm run build
npm run preview
```

Open http://127.0.0.1:4187. Run development and build preview one at a time; they share the same port. Development watches JavaScript source changes; refresh the browser after HTML/CSS edits. Serve through HTTP, rather than opening files directly.

Deploy the contents of `dist/` at the root of an HTTPS static host. The build produces directory index pages for clean URLs and full HTML aliases for old bookmarks. Public asset links are root-relative, so nested pages can load them reliably. A deployment under a subdirectory needs an explicit base-path adaptation.

| Canonical URL | Existing bookmark |
| --- | --- |
| `/` | `/index.html` |
| `/menu/` | `/menu.html` |
| `/about/` | `/about.html` |
| `/locations/` | `/locations.html` |
| `/contact/` | `/contact.html` |
| `/bag/` | `/add-to-cart.html` |

The included server redirects extensionless paths and legacy bookmarks to the canonical URL, retaining query parameters. Static hosts can serve the generated aliases directly without rewrite rules. Configure the host’s missing-page behavior to use `404.html`.

## Editing

- `script/products.js` owns product names, descriptions, prices, and image references.
- `script/cart.js` validates saved quantities and calculates totals; `script/app.js` handles the interface.
- `script/product-markup.js` generates product cards for both initial HTML and client filtering. The menu remains readable without JavaScript.
- `src/pages/` owns page content; `src/layout.js` owns the shared shell; `src/routes.js` owns URLs and metadata.
- Root HTML pages are generated compatibility snapshots. Edit source templates and run the build; do not edit generated HTML directly.
- `styles/site.css` owns the typography, color, spacing, and responsive design. See [design system](docs/design-system.md) when changing visual styles.
- `assets/images/` contains brand/product images; `assets/fonts/` contains locally hosted fonts and licenses. See [third-party assets](docs/third-party-assets.md).
- `tools/` contains the dependency-free development server and static build. The server exposes public assets and routes, not project source or documentation.
- `tests/` covers cart validation/calculations, rendered links and landmarks, route redirects, fonts, missing pages, and development/static-build parity.

## Functional boundaries

This is a catalog, not an order processing service. A downloaded summary does not reserve inventory, place an order, or collect money. The bag persists in localStorage where available, synchronizes between tabs, and falls back to memory when storage is blocked. Only product IDs and quantities are saved. No analytics, third-party scripts, contact submissions, accounts, or card fields are included. Hosting providers may maintain their own access logs.

Contact links open the visitor’s phone or email app. They do not automatically send messages. Unconnected newsletter and contact forms were removed rather than claiming successful delivery.

## Before a public launch

See [business verification and integrations](docs/launch.md). In particular, contact details, addresses, hours, prices, ingredient descriptions, and image rights require owner verification. The original Imus listing conflicts with its Bacoor address; the incorrect-looking `641001` postcode has been omitted pending verification.

## Manual checks

Check all six pages at mobile and desktop widths. Use keyboard navigation, the skip link, mobile menu, and Escape. Filter products, add several pies, reload, adjust quantities, remove products, clear the bag, and download a summary. Test a second browser tab and denied/corrupted storage. Verify that an empty bag cannot download a summary. Confirm the site never claims to have accepted an order or sent a message.

Open clean paths, legacy `.html` bookmarks, and an unknown URL directly. Check images/fonts on nested routes and in build preview. Keep generated snapshots in sync by running the build before committing. Verification performed during the upgrades is recorded in [verification notes](docs/verification.md).
