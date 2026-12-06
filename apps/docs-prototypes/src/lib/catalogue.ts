import fs from 'node:fs'
import path from 'node:path'
import { prototypePackages } from '../../scripts/packages'

// Read actual package identity instead of inventing marketing names or descriptions.
const directory = path.resolve(process.cwd(), '../../packages')
export const catalogue = fs
  .readdirSync(directory)
  .flatMap((slug) => {
    const manifest = path.join(directory, slug, 'package.json')
    if (!fs.existsSync(manifest)) return []
    const pkg = JSON.parse(fs.readFileSync(manifest, 'utf8')) as {
      name: string
      version: string
      description?: string
      private?: boolean
    }
    return pkg.private
      ? []
      : [{ slug, ...pkg, local: prototypePackages.some((item) => item.slug === slug) }]
  })
  .sort((a, b) => Number(b.local) - Number(a.local))
