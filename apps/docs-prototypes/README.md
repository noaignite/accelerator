# Accelerator / Fumadocs design lab

**Throwaway exploration, not an approved migration.** Which documentation structure
best fits Accelerator: a reference, a monorepo portal, or a React workbench?
Production `apps/docs` remains Nextra; no deployment or release configuration is changed.

## Run and compare

From the repository root:

```sh
pnpm install
pnpm -F docs-prototypes dev
```

Open **http://localhost:3100** for the chooser.

| Direction         | Getting started                                                                   | Same generated API                                                                             |
| ----------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 01 Reference      | [/prototype?variant=reference](http://localhost:3100/prototype?variant=reference) | [useElementSize](http://localhost:3100/prototype/react-utils/useElementSize?variant=reference) |
| 02 Package portal | [/prototype?variant=portal](http://localhost:3100/prototype?variant=portal)       | [useElementSize](http://localhost:3100/prototype/react-utils/useElementSize?variant=portal)    |
| 03 Workbench      | [/prototype?variant=workbench](http://localhost:3100/prototype?variant=workbench) | [useElementSize](http://localhost:3100/prototype/react-utils/useElementSize?variant=workbench) |

Use the floating arrows (or keyboard left/right outside inputs, tabs and dialogs)
to switch alternatives without losing the current document or heading.
Use the theme control, or Fumadocs' `d` shortcut, to switch light/dark.
Reference puts its mobile theme control inside the sidebar.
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

- **Reference:** Fumadocs notebook shell, expanded dense tree, stable reading column,
  built-in mobile sidebar and table of contents. Best when the reader already
  knows the package or API they need.
- **Package portal:** product-led front door, real package catalogue and versions,
  package-family map, then contextual documentation. Best for discovering the
  breadth of the monorepo; the tradeoff is more distance to the first prose.
- **Workbench:** custom catalogue rail and specimen-first hook reference,
  Preview/Usage tabs, then the unchanged generated documentation. Best for
  learning React utilities through examples; examples require ongoing ownership.

**Recommendation to evaluate, not a decision:** portal as Accelerator's front door,
with the reference's low-maintenance article structure. Use the workbench specimen
pattern selectively for hooks where interaction adds explanatory value.

## Content and isolation

- `scripts/prepare.ts` consumes the existing `@noaignite/react-utils` `build:docs`
  output, which uses `scripts/buildPackageDocs.ts`, exactly as production does.
  Standalone commands regenerate it on each restart. App-local Turbo edges
  order the consumer after the package build, so it never rewrites shared
  output while Nextra is reading it. Shared source inputs are in the cache key.
- The root README, CONTRIBUTING, package README and **34 generated API pages**
  are copied into ignored local `content/`. Source Markdown is not edited.
- This intentionally does not run `assembleDocsContent.ts`: that requires every
  package's generated output and rebuilds an entire content directory. Reusing the
  underlying generator gives a representative slice without altering Nextra's
  content, routes or Pagefind setup.
- All variants use the same MDX source, syntax-highlighted code, package/API
  routes and content link adapter. Included production links stay local; other
  packages open the existing live docs, and repository-only links open GitHub.
- The catalogue reads names, descriptions and versions from actual manifests.
  Cards labeled **LIVE DOCS ↗** are external, not pretend local prototype pages.
- The private app is an ordinary `apps/*` workspace, so broad local Turbo
  commands also discover it. It is not connected to a hosting project.
- After editing React utility source during exploration, restart the standalone
  dev command, or use Turbo to rebuild with the declared dependencies.

## Limitations

- Workbench's slider is an **illustrative UI preview**, not an execution of
  `@noaignite/react-utils`. Its Usage tab is explanatory sample code.
- The unchanged upstream JSDoc example for `useElementSize` destructures
  `clientWidth`/`clientHeight` but renders `innerWidth`/`innerHeight`. This pre-existing
  source inconsistency is deliberately not fixed in a design exploration.
- Only React utilities, getting started and contributing are local. This is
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
