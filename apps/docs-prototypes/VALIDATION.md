# Validation and review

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
