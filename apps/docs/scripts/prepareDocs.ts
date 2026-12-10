import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { findPackagesWithDocs } from '../../../scripts/findPackagesWithDocs.ts'

const root = path.resolve(import.meta.dirname, '../../..')

// Turbo's docs#build prerequisites already produce complete package artifacts.
// Direct app builds (including hosting providers) need the docs-only task instead.
// eslint-disable-next-line turbo/no-undeclared-env-vars -- Turbo injects its task hash automatically.
if (!process.env.TURBO_HASH) {
  execFileSync('pnpm', ['packages:build-docs'], {
    cwd: root,
    stdio: 'inherit',
  })
}

await import('../../../scripts/assembleDocsContent.ts')

// Give package search results distinct names rather than ten "Getting Started" pages.
const labels: Record<string, string> = { 'react-utils': 'React utilities', utils: 'Utilities' }
const packages = findPackagesWithDocs(root).map((slug) => {
  const { name, description } = JSON.parse(
    fs.readFileSync(path.join(root, 'packages', slug, 'package.json'), 'utf8'),
  ) as { name: string; description: string }
  const overview = path.join(process.cwd(), 'src/content', slug, 'index.md')
  const content = fs.readFileSync(overview, 'utf8')
  fs.writeFileSync(
    overview,
    content.replace(/^(---\r?\n)title:[^\r\n]*/, `$1title: ${JSON.stringify(name)}`),
  )
  return { slug, label: labels[slug] ?? slug, name, description }
})
fs.writeFileSync(path.join(process.cwd(), 'src/content/_packages.json'), JSON.stringify(packages))
