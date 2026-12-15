import fs from 'node:fs'
import path from 'node:path'

/**
 * Enumerate the public routes required by generated documentation.
 *
 * @param contentDir - The assembled documentation directory.
 * @returns The sorted public route paths, including package API pages.
 */
export function contentRoutes(contentDir: string): string[] {
  const routes: string[] = []
  function visit(directory: string) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const file = path.join(directory, entry.name)
      if (entry.isDirectory()) visit(file)
      else if (/\.mdx?$/.test(entry.name)) {
        const relative = path.relative(contentDir, file).split(path.sep).join('/')
        routes.push(`/${relative}`.replace(/\.mdx?$/, '').replace(/\/index$/, '') || '/')
      }
    }
  }
  visit(contentDir)
  return routes.sort()
}
