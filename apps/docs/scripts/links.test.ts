import assert from 'node:assert/strict'
import { test } from 'vitest'
// eslint-disable-next-line no-restricted-imports -- Private docs application routing boundary.
import { contentLink as resolveContentLink } from './links.ts'

const routes = new Set([
  '/',
  '/Contributing',
  '/utils',
  '/utils/clamp',
  '/types/MapKeys',
  '/react-centra-checkout/PaymentEmbed',
])
const contentLink = (href: string, filePath: string) => resolveContentLink(href, filePath, routes)

test('generated links preserve public package paths and anchors', () => {
  assert.equal(contentLink('./clamp.md#example', 'utils/index.md'), '/utils/clamp#example')
  assert.equal(contentLink('./MapKeys.md', 'types/index.md'), '/types/MapKeys')
  assert.equal(
    contentLink('./PaymentEmbed.md', 'react-centra-checkout/index.md'),
    '/react-centra-checkout/PaymentEmbed',
  )
  assert.equal(contentLink('./README.md', 'index.md'), '/')
  assert.equal(
    contentLink('./Contributing.md#environment', 'index.md'),
    '/Contributing#environment',
  )
  assert.equal(contentLink('./index.md', 'utils/clamp.md'), '/utils')
})

test('production links remain local without affecting other origins', () => {
  assert.equal(
    contentLink('https://noaignite.dev/centra-types?lang=en#installation', 'index.md'),
    '/centra-types?lang=en#installation',
  )
  assert.equal(
    contentLink('https://noaignite.dev.example/utils', 'index.md'),
    'https://noaignite.dev.example/utils',
  )
  assert.equal(contentLink('https://example.com', 'index.md'), 'https://example.com')
  assert.equal(contentLink('#example', 'utils/clamp.md'), '#example')
})

test('repository-only files stay linked to GitHub', () => {
  assert.equal(
    contentLink('AGENTS.md#changeset-rules', 'Contributing.md'),
    'https://github.com/noaignite/accelerator/blob/main/AGENTS.md#changeset-rules',
  )
})
