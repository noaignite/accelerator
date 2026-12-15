import type { Folder, Root } from 'fumadocs-core/page-tree'
import { packages } from './packages'
import { source } from './source'

export function documentTitle(title: string) {
  return title.replace(/^@noaignite\/[^:]+: /, '')
}

// Fumadocs matches tree URLs without trailing slashes to keep ancestor folders open.
export const navigation: Root = {
  name: 'Accelerator',
  children: [
    { type: 'page', name: 'Introduction', url: '/' },
    {
      type: 'folder',
      name: 'Guides',
      children: [
        { type: 'page', name: 'Contributing', url: '/Contributing' },
        { type: 'page', name: 'Changelog', url: '/Changelog' },
      ],
    },
    { type: 'separator', name: 'Packages' },
    ...packages.map((pkg): Folder => {
      const pages = source
        .getPages()
        .filter((page) => page.slugs[0] === pkg.slug && page.slugs.length > 1)
        .map((page) => ({
          type: 'page' as const,
          name: documentTitle(page.data.title),
          url: page.url,
        }))
        .sort((a, b) => a.name.localeCompare(b.name))
      return {
        type: 'folder',
        name: pkg.label,
        children: [
          { type: 'page', name: 'Getting Started', url: `/${pkg.slug}` },
          ...(pages.length
            ? [{ type: 'folder' as const, name: 'API reference', children: pages }]
            : []),
        ],
      }
    }),
  ],
}
