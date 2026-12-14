# Project guidance

- This is a static bakery catalog and planning bag. Preserve the six existing HTML routes.
- Keep product data in `script/products.js`; cart quantities must be validated against that catalog and bounded to 1–99.
- Payment and order submission require an explicitly configured backend/provider. Keep the interface honest about the current catalog-only behavior.
- Business facts are unverified. Read `docs/launch.md` when changing contact, location, fulfillment, or payment content.
- Page content lives in `src/pages/`; shared navigation, metadata, and footer live in `src/layout.js`. Root HTML files are generated compatibility snapshots: edit the source and run `npm run build` to refresh them.
- `src/routes.js` owns canonical paths and legacy aliases. Resolve public URLs through the deployment base path using `script/paths.js`; preserve domain-root hosting, GitHub Pages project-folder hosting, directory-based clean routes, and all six HTML aliases. Functional checks must include the project-hosting regression test.
- Shared styling belongs in `styles/site.css`. Reuse its typography and spacing tokens. Image and font assets use lowercase, hyphenated names under `assets/`; retain font licenses.
- Run `npm test` and `npm run build` after functional edits. For UI changes, check mobile/desktop layout and keyboard interactions using the README manual checklist; report any verification limits.
- `/graphify`: read the installed graphify skill before handling the invocation.

## Automatic local commits

- After completing an authorized task, automatically commit its relevant local changes, including documentation, assets, and regenerated HTML snapshots, without requesting another confirmation.
- Run the applicable checks before committing. Functional changes require `npm test` and `npm run build`; use the README manual checklist for UI changes and report any verification limits. Documentation-only changes require a content/link review and `git diff --check`.
- Review Git status, the diff, and `git diff --check`. Stage only changes belonging to the authorized work, inspect the staged diff, and preserve unrelated user changes. Respect ignored files and keep secrets, credentials, local output, and dependencies out of commits.
- Split distinct changes into focused commits with descriptive messages. Include generated snapshots with the source change that produced them. Skip empty commits.
- Use the existing Git identity. If identity or hooks block a commit, report the blocker rather than changing identity or bypassing hooks.
- Keep commits local. Pushing, publishing, amending history, and force-pushing require explicit user authorization.
- Before reporting completion, inspect the final status and report the commit hashes, checks completed, and any remaining changes or blockers.

## Project Context

For project status, session history, related work, or "save progress", read the Project Context routing file at `C:/Users/DESKTOP/Documents/Personal Projects/Project Context/AGENTS.md` and follow its route for this workspace. Keep these workspace instructions in effect.
