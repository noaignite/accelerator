import { searchPath } from 'fumadocs-core/breadcrumb'
import { describe, expect, it, vi } from 'vitest'
// eslint-disable-next-line no-restricted-imports -- Private docs application navigation boundary.
import { navigation } from './navigation'

vi.mock('./packages', () => ({
  packages: [{ slug: 'utils', label: 'Utilities' }],
}))

vi.mock('./source', () => ({
  source: {
    getPages: () => [
      {
        slugs: ['utils', 'clamp'],
        url: '/utils/clamp',
        data: { title: '@noaignite/utils: clamp' },
      },
    ],
  },
}))

describe('navigation folder matching', () => {
  it.each(['/Contributing', '/Changelog'])('keeps Guides active for %s', (url) => {
    // Fumadocs uses this path to keep ancestor folders open on navigation.
    const path = searchPath(navigation.children, url)
    expect(path?.map((node) => node.name)).toEqual(['Guides', url.slice(1)])
    expect(searchPath(navigation.children, `${url}/`)).toEqual(path)
  })

  it('keeps the package folder active on its Getting Started page', () => {
    expect(searchPath(navigation.children, '/utils')?.map((node) => node.name)).toEqual([
      'Packages',
      'Utilities',
      'Getting Started',
    ])
  })
})
