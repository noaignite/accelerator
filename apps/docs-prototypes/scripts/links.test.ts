import assert from 'node:assert/strict'
import { test } from 'vitest'
// This private application has no package exports; test its content-routing boundary.
// eslint-disable-next-line no-restricted-imports -- Private app routing seam, not a published package.
import { contentLink, variantLink } from './links.ts'

test('generated API links keep the chosen alternative and heading', () => {
  assert.equal(
    contentLink('./useElementSize.md#example', 'react-utils/index.md', 'portal'),
    '/prototype/react-utils/useElementSize?variant=portal#example',
  )
})

test('external links and local anchors are not captured by the prototype', () => {
  assert.equal(
    contentLink('https://noaignite.dev/centra-types', 'index.md', 'portal'),
    'https://noaignite.dev/centra-types',
  )
  assert.equal(contentLink('#example', 'react-utils/useElementSize.md', 'portal'), '#example')
})

test('utils overview and generated API links stay in the selected alternative', () => {
  assert.equal(
    contentLink('https://noaignite.dev/utils', 'index.md', 'portal'),
    '/prototype/utils?variant=portal',
  )
  assert.equal(
    contentLink('./clamp.md#example', 'utils/index.md', 'workbench'),
    '/prototype/utils/clamp?variant=workbench#example',
  )
})

test('search URLs preserve headings and queries, but similarly named routes are not captured', () => {
  assert.equal(
    variantLink('/prototype/react-utils/useElementSize?lang=en#example', 'workbench'),
    '/prototype/react-utils/useElementSize?lang=en&variant=workbench#example',
  )
  assert.equal(variantLink('/prototype-other', 'portal'), '/prototype-other')
})

test('links to included production pages stay local; repository-only files open on GitHub', () => {
  assert.equal(
    contentLink('https://noaignite.dev/react-utils', 'index.md', 'portal'),
    '/prototype/react-utils?variant=portal',
  )
  assert.equal(
    contentLink('AGENTS.md#changeset-rules', 'Contributing.md', 'reference'),
    'https://github.com/noaignite/accelerator/blob/main/AGENTS.md#changeset-rules',
  )
})
