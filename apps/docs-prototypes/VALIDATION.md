# Validation and review

## Navigation remake / Round two

The active layouts supersede the original comparison below:
`reference` = Turbo-style grouped tree, `portal` = Reading-first browse panel,
`workbench` = Package-first horizontal tabs and native API picker.
Both local packages and all 63 generated API pages remain available.

- Prototype `lint`, `test:types`, `test:unit` (7 tests), and `build` passed.
- Captured 24 new `navigation-*` home/API screenshots: three layouts, desktop
  1440×1000/mobile 390×844, light/dark. `navigation-checks.json` records correct
  headings, theme state, and no horizontal page overflow.
- `navigation-interactions.json` records search for both `clamp` and
  `useElementSize`, package switching, mobile browse navigation, Reading-first's
  browse-to-API path, and Package-first's native API selection on both screen
  sizes, without new console errors.
- Full `pnpm test` was rerun for the remake and passed: 374 unit tests, plus
  repository lint, types and package checks. Independent reviews below are
  historical; the separate remake review is described next.
- An independent review of the remake found a skip-navigation target issue.
  The skip link now targets the focusable article main instead of the wrapper
  containing the header and navigation. Browser checks confirmed Enter moves
  keyboard focus into the article main for every layout.
- One redundant standalone build overlapped the full suite's build and was
  refused by Next's build lock. Rerunning it sequentially passed.
- No dependencies added; production Nextra and published-package source remain unchanged.

The remaining evidence is historical and describes round one.

Validated locally on 2026-12-06 against `origin/main`
(`e7d26a87bef762ffd48381fa31b540e6c0d7f876`) in the independent
`feat/fumadocs-prototypes` Orca workspace (local host, parent none).
The protected planning checkout was not modified.

## Checks

- `pnpm -F docs-prototypes lint`, `test:types`, `test:unit`, and `build`: passed.
- `pnpm test`: passed all four repository stages: lint, types, unit and package.
  Final unit coverage is **372 passing tests across 73 test files**, including
  five prototype content/link tests. Turbo reused unchanged package results.
- Clean-generation smoke check: moved only the prototype's generated `content/`
  and `.source/` into a temporary backup, then ran its direct `test:types`.
  Preparation regenerated both and type checking passed.
- Turbo dry-run verified the prototype build waits for React utilities' build
  and includes the actual external source documents/manifests in its cache key.
- Formatting and `git diff --cached --check`: passed.
- Changeset scope helper, using `origin/main` and the working tree: passed.
  `.changeset/quiet-docs-prototypes.md` has empty frontmatter because the only
  affected workspace is private. Changesets status parsing/planning passed;
  its listed package releases come from pre-existing changesets, not this work.

Red/green evidence: the generated-link test first failed on the missing adapter;
the similarly-named-route test failed when `/prototype-other` was incorrectly
decorated; included-production-link test failed when React utilities escaped to
the live site; obsolete-content test failed when a removed page remained after
preparation. Each passed after its corresponding implementation change.

## Browser checks

Orca's embedded browser was used for both live inspiration inspection and the
running prototype. See `screenshots/checks.json` and `interactions.json`.

- All three getting-started and generated API surfaces captured at desktop
  1440×1000 and mobile 390×844, light and dark: **24 PNGs**.
- Every capture checked the actual theme, heading, viewport and horizontal page
  overflow. All used the intended system sans-serif stack (Arial); none overflowed.
- All three variants: real search query → API result → correct local route with
  variant preserved; return link → getting started; mobile menu → API; menu closed
  after navigation. No new console errors in the final checks.
- Workbench Preview/Usage tabs and keyboard switching worked. A focused slider's
  arrow key changed its value without changing the prototype variant.
- Floating switcher wrapped from Workbench to Reference while preserving the API
  route and `#example`.
- Browser-discovered nested brand links, provider remounts, a shrinking mobile
  search icon and mobile navigation state were corrected, then checked again.

## Standards

An independent read-only standards review found task ordering, external cache
inputs, fresh type-generation prerequisites, direct-command content freshness
and obsolete-page cleanup issues. All were fixed. A final follow-up reported
**no remaining material findings** in the fixes.

## Spec

An independent read-only review against the free-form brief found the mobile
search icon defect. It was fixed and confirmed from the updated screenshot.
The reviewer reported **no outstanding findings** from that review.

## Warnings and deliberate exclusions

- `pnpm peers check` still reports existing TypeScript 6 peer-range mismatches in
  Nextra's Twoslash and the React Native ESLint workspace. The prototype has no
  reported peer mismatch.
- The production Nextra build emitted existing Node localStorage experimental
  warnings on the initial full run but built successfully.
- Existing package-check profiles intentionally ignore unsupported Node 10
  resolutions and, for ESM-only packages, CJS loading. Those exclusions were not
  changed or expanded.
- No accessibility audit, browser certification, deployment, push, PR, release,
  production migration or final design selection was performed.

## Multiple-package follow-up

- Added the actual `utils` README and all **29 generated utility API pages**.
  Both packages now expose **63 API pages** in total. No dependencies or published
  package sources changed.
- Package-aware navigation, API lists, headings, examples and search work across
  all three alternatives. Reference has explicit package cards and opens the
  selected package's tree; Portal puts the two local package cards first.
  Workbench distinguishes function references from hook references.
- Shared guides retain neutral context rather than inheriting React ownership.
- New link-mapping and real-generation tests were observed failing before the
  implementation and passing afterward. There are now seven prototype tests.
- Full `pnpm test` passed with **374 unit tests across 73 files**; targeted
  lint/types/build checks also passed.
- `utils-interactions.json` records successful search-to-clamp and desktop/mobile
  package switching for every alternative, without new console errors.
- `utils-checks.json` records 24 additional overview/API captures at the same
  desktop/mobile sizes, in light/dark, with no horizontal page overflow.
  Original captures document the initial single-package exploration.
- Incremental independent Standards review: no material findings, low risk.
  Spec review: no blocking findings; its minor shared-guide context note was fixed.
