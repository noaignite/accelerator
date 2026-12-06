import path from 'node:path'
import { prototypePackages } from './packages.ts'

export const variants = ['reference', 'portal', 'workbench'] as const
export type Variant = (typeof variants)[number]

export function getVariant(value: unknown): Variant {
  return variants.find((variant) => variant === value) ?? 'reference'
}

export function variantLink(href: string, variant: Variant) {
  const url = new URL(href, 'https://prototype.local')
  if (url.pathname !== '/prototype' && !url.pathname.startsWith('/prototype/')) return href
  url.searchParams.set('variant', variant)
  return `${url.pathname}${url.search}${url.hash}`
}

// Resolve the Markdown links emitted by Accelerator's package docs generator.
export function contentLink(href: string, filePath: string, variant: Variant) {
  if (href.startsWith('#')) return href
  if (href.startsWith('/prototype')) return variantLink(href, variant)
  if (href.startsWith('https://noaignite.dev')) {
    const production = new URL(href)
    if (
      production.hostname === 'noaignite.dev' &&
      (production.pathname === '/' ||
        prototypePackages.some(
          ({ slug }) =>
            production.pathname === `/${slug}` || production.pathname.startsWith(`/${slug}/`),
        ))
    ) {
      return variantLink(
        `/prototype${production.pathname.replace(/\/$/, '')}${production.search}${production.hash}`,
        variant,
      )
    }
  }
  if (/^(?:[a-z]+:|\/\/|\/)/i.test(href)) return href
  const url = new URL(href, `https://prototype.local/${filePath}`)
  if (
    !prototypePackages.some(({ slug }) => url.pathname.startsWith(`/${slug}/`)) &&
    !['/README.md', '/index.md', '/Contributing.md'].includes(url.pathname)
  ) {
    return `https://github.com/noaignite/accelerator/blob/main${url.pathname}${url.search}${url.hash}`
  }
  const route = path.posix
    .normalize(url.pathname)
    .replace(/\.(?:md|mdx)$/, '')
    .replace(/\/(?:index|README)$/, '')
  return variantLink(`/prototype${route}${url.search}${url.hash}`, variant)
}
