import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { test } from 'vitest'

test('preparing content removes obsolete generated API routes', () => {
  const obsolete = path.resolve('content/react-utils/obsolete-prototype-test.md')
  fs.mkdirSync(path.dirname(obsolete), { recursive: true })
  fs.writeFileSync(obsolete, '---\ntitle: Obsolete test fixture\n---\n')
  try {
    execFileSync(process.execPath, ['scripts/prepare.ts'], {
      env: { ...process.env, TURBO_HASH: 'prototype-content-test' },
    })
    assert.equal(fs.existsSync(obsolete), false)
  } finally {
    if (fs.existsSync(obsolete)) fs.unlinkSync(obsolete)
  }
})

test('preparing content includes real utils package and generated clamp documentation', () => {
  execFileSync(process.execPath, ['scripts/prepare.ts'], {
    env: { ...process.env, TURBO_HASH: 'prototype-content-test' },
  })
  assert.match(fs.readFileSync('content/utils/index.md', 'utf8'), /@noaignite\/utils/)
  assert.match(fs.readFileSync('content/utils/clamp.md', 'utf8'), /clamp/)
})
