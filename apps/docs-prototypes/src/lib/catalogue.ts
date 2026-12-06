import fs from 'node:fs'
import path from 'node:path'

// Read actual package identity instead of inventing marketing names or descriptions.
const directory = path.resolve(process.cwd(), '../../packages')
export const catalogue = fs.readdirSync(directory).flatMap((slug) => {
  const manifest = path.join(directory, slug, 'package.json')
  if (!fs.existsSync(manifest)) return []
  const pkg = JSON.parse(fs.readFileSync(manifest, 'utf8')) as {
    name: string
    version: string
    description?: string
    private?: boolean
  }
  return pkg.private ? [] : [{ slug, ...pkg }]
})
