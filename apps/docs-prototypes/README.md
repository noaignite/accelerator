# Accelerator / Fumadocs design lab

**Throwaway exploration, not an approved migration.** Which documentation structure
best fits Accelerator: a grouped tree, on-demand browsing, or horizontal package navigation?
Production `apps/docs` remains Nextra; no deployment or release configuration is changed.

## Run and compare

From the repository root:

```sh
pnpm install
pnpm -F docs-prototypes dev
```

Open **http://localhost:3100** for the chooser.

| Direction        | Getting started                                                                   | Same generated API                                                                             |
| ---------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 01 Turbo-style   | [/prototype?variant=reference](http://localhost:3100/prototype?variant=reference) | [useElementSize](http://localhost:3100/prototype/react-utils/useElementSize?variant=reference) |
| 02 Reading-first | [/prototype?variant=portal](http://localhost:3100/prototype?variant=portal)       | [useElementSize](http://localhost:3100/prototype/react-utils/useElementSize?variant=portal)    |
| 03 Package-first | [/prototype?variant=workbench](http://localhost:3100/prototype?variant=workbench) | [useElementSize](http://localhost:3100/prototype/react-utils/useElementSize?variant=workbench) |

Both **React utilities** and **Utilities** are fully local. Round two replaces the
three initial navigation designs, retaining URL keys so existing document links work:
`reference` = **Turbo-style**, `portal` = **Reading-first**, `workbench` = **Package-first**.
Switch packages through the grouped tree, browse panel, or horizontal tabs respectively.

| Direction     | Utilities overview                                                   | Generated utility API                                                  |
| ------------- | -------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Turbo-style   | [Utilities](http://localhost:3100/prototype/utils?variant=reference) | [clamp](http://localhost:3100/prototype/utils/clamp?variant=reference) |
| Reading-first | [Utilities](http://localhost:3100/prototype/utils?variant=portal)    | [clamp](http://localhost:3100/prototype/utils/clamp?variant=portal)    |
| Package-first | [Utilities](http://localhost:3100/prototype/utils?variant=workbench) | [clamp](http://localhost:3100/prototype/utils/clamp?variant=workbench) |

Use the floating arrows (or keyboard left/right outside inputs, tabs and dialogs)
to switch alternatives without losing the current document or heading.
Use the theme control, or Fumadocs' `d` shortcut, to switch light/dark.
Search and theme controls remain in the header on mobile.
Search uses Fumadocs' real source index and dialog (`⌘K` / `Ctrl+K`), preserves
the chosen alternative, and includes all locally generated pages.

For a production-build smoke check, stop the dev server first:

```sh
pnpm -F docs-prototypes build
pnpm -F docs-prototypes start
```

The floating experimental switcher is intentionally hidden in production builds;
the chooser and URL parameters still work.

## Three actual layout choices

- **Turbo-style (`reference`):** short, collapsible sections inspired by the current
  Turborepo docs. The current package expands; other packages stay closed. API
  references are nested, with a quiet right-hand outline. Mobile uses on-demand browsing.
- **Reading-first (`portal`):** no persistent left or right rail. A centered article,
  header browse panel, package shortcuts and collapsible article outline. Best for
  focused reading, with navigation available only when requested.
- **Package-first (`workbench`):** horizontal package tabs and a native API picker.
  No left sidebar; package context stays separate from the page outline.

These are navigation alternatives, not a final recommendation. The original
layouts remain in `src/components/alternatives.tsx` as prior exploration; the
active route renders `src/components/navigation-prototypes.tsx`.

## Content and isolation

- `scripts/prepare.ts` consumes the existing `@noaignite/react-utils` and
  `@noaignite/utils` `build:docs` outputs, using `scripts/buildPackageDocs.ts`,
  exactly as production does.
  Standalone commands regenerate it on each restart. App-local Turbo edges
  order the consumer after the package build, so it never rewrites shared
  output while Nextra is reading it. Shared source inputs are in the cache key.
- The root README, CONTRIBUTING, both package READMEs and **63 generated API pages**
  (34 React utilities and 29 framework-agnostic utilities)
  are copied into ignored local `content/`. Source Markdown is not edited.
- This intentionally does not run `assembleDocsContent.ts`: that requires every
  package's generated output and rebuilds an entire content directory. Reusing the
  underlying generator gives a representative slice without altering Nextra's
  content, routes or Pagefind setup.
- All variants use the same MDX source, syntax-highlighted code, package/API
  routes and content link adapter. Included production links stay local; other
  packages open the existing live docs, and repository-only links open GitHub.
- The previous package catalogue is retained as exploration source, not rendered
  by the new navigation alternatives.
- The private app is an ordinary `apps/*` workspace, so broad local Turbo
  commands also discover it. It is not connected to a hosting project.
- After editing either package's source during exploration, restart the standalone
  dev command, or use Turbo to rebuild with the declared dependencies.

## Limitations

- The earlier Workbench slider is retained in source but no longer rendered.
- The unchanged upstream JSDoc example for `useElementSize` destructures
  `clientWidth`/`clientHeight` but renders `innerWidth`/`innerHeight`. This pre-existing
  source inconsistency is deliberately not fixed in a design exploration.
- Only React utilities, Utilities, getting started and contributing are local. This is
  not a migration of every package, redirect, SEO surface or release note.
- The original root README's decorative logo/heading are visually suppressed
  below each alternative's own heading; the source itself is preserved.
- Local Node.js execution is required (not a static-export demo). Theme preference
  uses Fumadocs' normal local browser persistence; prototype demo state is in memory.
- No accessibility audit or supported-browser certification is claimed.

## Evidence and verification

See [SOURCES.md](./SOURCES.md) for the actual sites and implementation paths inspected.
See [VALIDATION.md](./VALIDATION.md) for checks, review fixes and known warnings.
See [screenshots](./screenshots/) for getting-started and API captures for all
three variants at desktop (1440×1000) and mobile (390×844), in light and dark.
`screenshots/checks.json` records viewport, rendered heading, theme class and
horizontal-overflow checks for the 24 captures.
The `utils-*` captures and `utils-checks.json` cover the added package in each variant.
These document round one. `navigation-*` captures and `navigation-checks.json`
document the replacement navigation designs.

Targeted checks:

```sh
pnpm -F docs-prototypes test:unit
pnpm -F docs-prototypes lint
pnpm -F docs-prototypes test:types
pnpm -F docs-prototypes build
```

Tests cover generated Markdown links, existing production links, repository-only
links, search-result URL decoration and removal of obsolete generated routes. Static decorative markup is intentionally
not unit tested. Choose a direction before considering production migration work.
