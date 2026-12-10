# Fumadocs migration validation

Validated locally on 2026-12-10 on `feat/fumadocs-docs`. The selected design is
Turbo-style grouped navigation with the Spectrum dark-only palette.

## Coverage

- Production `apps/docs` replaces Nextra. The standalone experiment app, alternate
  layouts, palette controls, preview widgets and screenshot artifacts are removed.
- All ten packages remain included. Build-time route verification and HTTP checks
  passed for all **99 document routes**, including API pages and case-sensitive
  guides. Unknown routes and the removed `/prototype/` route return 404.
- Search found real API content from Utils, React utilities and Types, with public
  URLs rather than experiment URLs. The 99-entry sitemap and canonical URLs use
  https://noaignite.dev.

## Checks

- `pnpm -F docs build`: passed, including TypeScript and route verification.
- `pnpm -F docs test:unit`: four tests passed.
- `pnpm test`: passed repository lint, types, **371 unit tests**, and package checks.
- `pnpm format:check`: passed.
- Browser: desktop navigation, mobile package switching, search selection, active
  outline scrolling/anchor clicks, skip-link focus, and forced dark mode passed
  without new console errors.
- Responsive checks passed on nine representative pages at widths 390, 1024 and
  1440, including long API names and tables; no horizontal page overflow.
- Empty-frontmatter changeset coverage against `origin/main`, including local
  changes, and Changesets status passed. No published-package release entries.

The initial build exposed a server-bundling issue with `import.meta.dirname`.
Package metadata is now generated and bundled as JSON, and link resolution uses
the compiled content's route set. A clean rebuild and the full suite passed.

## Independent review

- Standards: the one finding was the cache schema policy. With explicit approval,
  the CI prefix was bumped from `turbo-v4` to `turbo-v5` for the output changes.
- Spec: no actionable mismatches found.
- No release, publishing, or deployment steps were changed or executed.

This is not a full accessibility audit. Package source and its existing generated
examples were not modified. The Orca workspace display name is `fumadocs-docs`;
the on-disk checkout path is unchanged.
