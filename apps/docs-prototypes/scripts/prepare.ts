import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { resetDirectory } from '../../../scripts/docsUtils.ts'
import { prototypePackages } from './packages.ts'

// Throwaway, read-only consumer of the same generator as the production Nextra site.
const root = path.resolve(import.meta.dirname, '../../..')
const app = path.resolve(import.meta.dirname, '..')
// Turbo orders package builds before this consumer. Do not regenerate shared
// output here when it exists: Nextra may be reading it in a parallel task.
// Direct package scripts regenerate so edits to source docs appear on restart.
// TURBO_HASH is supplied by Turbo itself to every task, not a user-set option.
// eslint-disable-next-line turbo/no-undeclared-env-vars -- Turbo injects this task marker; it is not a configurable input.
const fromTurbo = Boolean(process.env.TURBO_HASH)
for (const { slug } of prototypePackages) {
  if (!fromTurbo || !fs.existsSync(path.join(root, `packages/${slug}/dist/docs/index.md`))) {
    execFileSync('pnpm', ['-F', `@noaignite/${slug}`, 'build:docs'], {
      cwd: root,
      stdio: 'inherit',
    })
  }
}
resetDirectory(path.join(app, 'content'))
for (const { slug, label, example } of prototypePackages) {
  fs.cpSync(path.join(root, `packages/${slug}/dist/docs`), path.join(app, `content/${slug}`), {
    recursive: true,
  })
  fs.writeFileSync(
    path.join(app, `content/${slug}/meta.json`),
    JSON.stringify({ title: label, pages: ['index', example, '...'] }),
  )
}
const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8')
// Keep the source unmodified. Its production links intentionally stay external.
fs.writeFileSync(
  path.join(app, 'content/index.md'),
  `---\ntitle: Getting started\ndescription: First-class TypeScript packages and tools by NoA Ignite.\n---\n\n${readme}`,
)
fs.writeFileSync(
  path.join(app, 'content/Contributing.md'),
  `---\ntitle: Contributing\n---\n\n${fs.readFileSync(path.join(root, 'CONTRIBUTING.md'), 'utf8')}`,
)
fs.writeFileSync(
  path.join(app, 'content/meta.json'),
  JSON.stringify({
    title: 'Accelerator',
    pages: ['index', ...prototypePackages.map(({ slug }) => slug), 'Contributing'],
  }),
)
fs.mkdirSync(path.join(app, 'public'), { recursive: true })
fs.copyFileSync(
  path.join(root, 'apps/docs/public/accelerator-logo.png'),
  path.join(app, 'public/accelerator-logo.png'),
)
