import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { test } from 'vitest'
// eslint-disable-next-line no-restricted-imports -- Private docs application routing boundary.
import { contentRoutes } from './routes.ts'

test('route coverage includes all package API pages, case-sensitive guides and the root', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'docs-routes-'))
  try {
    fs.mkdirSync(path.join(directory, 'utils'))
    fs.writeFileSync(path.join(directory, 'index.md'), '')
    fs.writeFileSync(path.join(directory, 'Contributing.md'), '')
    fs.writeFileSync(path.join(directory, 'utils/index.md'), '')
    fs.writeFileSync(path.join(directory, 'utils/clamp.mdx'), '')
    fs.writeFileSync(path.join(directory, 'utils/meta.json'), '{}')
    assert.deepEqual(contentRoutes(directory), ['/', '/Contributing', '/utils', '/utils/clamp'])
  } finally {
    fs.rmSync(directory, { recursive: true, force: true })
  }
})
