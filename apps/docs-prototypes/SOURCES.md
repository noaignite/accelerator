# Source inspiration

## Round two / Navigation remake

Revisited [Turborepo's actual documentation](https://turborepo.dev/docs) on
2026-12-06 at desktop size, rather than borrowing its marketing landing page.
The current docs use a flat header, restrained collapsible sidebar sections,
a broad article column and a quiet right-hand outline. The prototype adapts
that hierarchy into Introduction, Getting started and two collapsible package
branches. It does not copy Turbo branding or introduce a Geistdocs dependency.

Re-read the current open-source
[docs layout](https://github.com/vercel/turborepo/blob/main/apps/docs/components/geistdocs/docs-layout.tsx)
and [config](https://github.com/vercel/turborepo/blob/main/apps/docs/lib/geistdocs/config.tsx):
the layout delegates to `@vercel/geistdocs/layout`, not a stock Fumadocs shell.
The other two alternatives deliberately diverge: reading-first removes both
persistent rails; package-first moves package selection above the article and
replaces the API tree with a native picker.

The references below document the original, superseded designs.

Inspected on 2026-12-06. These are navigation and composition references, not
third-party branding to reproduce. Both live pages and current open-source
implementation files were inspected before implementation.

## Discovery

- [Fumadocs showcase](https://www.fumadocs.dev/showcase) supplied candidates,
  not proof of their current implementation.
- Fumadocs itself: [fuma-nama/fumadocs](https://github.com/fuma-nama/fumadocs),
  including `apps/docs/content/docs/ui/index.mdx` and the installed package's
  actual layout, provider, MDX and search type declarations.
- Installed versions: `fumadocs-core` / `fumadocs-ui` **16.19.11**,
  `fumadocs-mdx` **15.6.6**. The latest core's default search implementation
  uses `zbsearch`; do not assume an older Orama tutorial matches this version.
  The approved optional `@orama/core` dependency is available but the prototype
  uses the default supported `createFromSource` search, not a custom search mock.

## 01 / Reference — Zod and nuqs

Live pages: [zod.dev](https://zod.dev), [nuqs.47ng.com/docs](https://nuqs.47ng.com/docs)
(the latter currently redirects to `nuqs.dev/docs/installation`).

- Zod inspected commit: `9758cb66f47e82328f80ca59974dad0707f9ed48`.
  [packages/docs/app/(doc)/layout.tsx](https://github.com/colinhacks/zod/blob/9758cb66f47e82328f80ca59974dad0707f9ed48/packages/docs/app/%28doc%29/layout.tsx)
  uses `fumadocs-ui/layouts/docs`, custom tree items/separators, package/version
  tabs and a non-collapsible sidebar.
  [The document page](https://github.com/colinhacks/zod/blob/9758cb66f47e82328f80ca59974dad0707f9ed48/packages/docs/app/%28doc%29/%5B%5B...slug%5D%5D/page.tsx)
  uses Fumadocs page/body/title, a filtered TOC, source links and MDX overrides.
- nuqs inspected commit: `15e373956c6e3532c08364bcf7ece48014d48ed8`.
  [packages/docs/src/app/docs/layout.tsx](https://github.com/47ng/nuqs/blob/15e373956c6e3532c08364bcf7ece48014d48ed8/packages/docs/src/app/docs/layout.tsx)
  explicitly imports the **notebook** layout, puts navigation at the top and
  disables sidebar collapsing.
  [Its document page](https://github.com/47ng/nuqs/blob/15e373956c6e3532c08364bcf7ece48014d48ed8/packages/docs/src/app/docs/%5B%5B...slug%5D%5D/page.tsx)
  places title/description and page actions above the MDX body.

Borrowed: persistent grouped navigation, a quiet document frame, small metadata
and close-to-content search. Implemented with a real Fumadocs notebook shell.
Not borrowed: logos, sponsors, package versions, custom AI functionality.

## 02 / Package portal — Turborepo

Live: [turbo.build](https://turbo.build) now redirects to
[turborepo.dev](https://turborepo.dev).
Inspected repository commit: `adcc3e4bad4e9683a8b0076920328b1a859225cb`.

- [apps/docs/app/[lang]/(home)/page.tsx](https://github.com/vercel/turborepo/blob/adcc3e4bad4e9683a8b0076920328b1a859225cb/apps/docs/app/%5Blang%5D/%28home%29/page.tsx)
  separates product landing composition from docs: an asymmetric hero, a command
  prompt, workflow feature groups and links into documentation.
- [apps/docs/components/geistdocs/docs-layout.tsx](https://github.com/vercel/turborepo/blob/adcc3e4bad4e9683a8b0076920328b1a859225cb/apps/docs/components/geistdocs/docs-layout.tsx)
  delegates to `@vercel/geistdocs/layout` with site config, a constrained container
  and a sidebar-top version warning. It is **not** simply an unmodified Fumadocs
  `DocsLayout`; the showcase alone would not reveal this.

Borrowed: product-front-door versus reference separation, strong primary
navigation, purposeful hero/diagram composition and discoverable entry points.
Adapted for Accelerator's real ten-package catalogue rather than fabricated
performance metrics, customer logos, Vercel branding or an unsupported AI button.
No Geistdocs dependency was added.

## 03 / Workbench — shadcn/ui

Live: [ui.shadcn.com/docs](https://ui.shadcn.com/docs) and
[Button](https://ui.shadcn.com/docs/components/base/button).
Inspected commit: `e4734c7c1a09272e5fad0713cee2b35979eedad4`.

- [apps/v4/app/(app)/docs/layout.tsx](https://github.com/shadcn-ui/ui/blob/e4734c7c1a09272e5fad0713cee2b35979eedad4/apps/v4/app/%28app%29/docs/layout.tsx)
  uses a custom `SidebarProvider` / `DocsSidebar` around a Fumadocs source tree.
- [apps/v4/app/(app)/docs/[[...slug]]/page.tsx](https://github.com/shadcn-ui/ui/blob/e4734c7c1a09272e5fad0713cee2b35979eedad4/apps/v4/app/%28app%29/docs/%5B%5B...slug%5D%5D/page.tsx)
  uses a custom page composition, narrow reading column, separate sticky TOC,
  MDX body and neighboring-page controls with Fumadocs tree helpers.
- The live Button page places a component specimen ahead of installation,
  usage and API sections. That is a more useful pattern for React utilities than
  copying its component catalogue or “Open in v0” actions.

Borrowed: a catalogue rail, specimen-first learning, Preview/Usage tabs and
clearly separated source reference. Implemented with Fumadocs tabs and MDX/code
components in an original Accelerator shell. No shadcn source components or
branding were copied; no registry-install or code-export feature is implied.
