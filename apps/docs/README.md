# Accelerator documentation

Fumadocs serves generated package documentation and the case-sensitive
`/Contributing/` and `/Changelog/` guides.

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

## Maintenance

The site is dark-only and extends Fumadocs' standard docs layout, mobile
navigation, search trigger and scroll-aware table of contents.
Brand overrides live in `src/app/global.css`; the page tree is assembled in
`src/lib/navigation.ts`.
`public/accelerator-logo.png` is used in the header and favicon.
Generated content and `.source/` are not authored or committed. Published-package
source remains the authority for package documentation.
