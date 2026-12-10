# Accelerator documentation

The production documentation site uses Fumadocs, grouped package navigation and
the NoA Ignite Spectrum dark theme. It serves every documented workspace package
at its existing URL, including `/react-utils/`, `/utils/`, `/types/` and the
case-sensitive `/Contributing/` and `/Changelog/` guides.

## Development

From the repository root:

```sh
pnpm install
pnpm -F docs dev
```

Open http://localhost:3000. Direct dev/build commands generate all package docs
and assemble `src/content/`. Turbo runs use the existing package prerequisites.
Restart the dev command after editing package source documentation.

```sh
pnpm -F docs lint
pnpm -F docs test:unit
pnpm -F docs test:types
pnpm -F docs build
pnpm -F docs start
```

`build` verifies that every generated Markdown document has a prerendered route.
Search uses Fumadocs' source index at `/api/search`. The sitemap includes all
documents; unknown routes return 404. Page titles and canonical URLs use
https://noaignite.dev.

## Design and interaction

- Dark only, with warm neutral surfaces, pink accents and restrained
  yellow/coral/pink gradients inspired by https://noaignite.com.
- Short sidebar sections; package API branches expand in context.
- Mobile navigation uses a native disclosure, with search in the header.
- The right-hand outline tracks the section being read and exposes
  `aria-current="location"`. Anchor offsets account for the sticky header.
- Keyboard skip navigation, browser zoom and reduced-motion preferences remain
  available. There are no experiment routes, layout/palette switchers, or preview widgets.

The local `public/ignite-icon.svg` is from https://noaignite.com/icon.svg.
Generated content and `.source/` are not authored or committed. Published-package
source remains the authority for package documentation.
