import path from 'node:path'

/**
 * Resolve generated Markdown references without capturing repository-only files.
 *
 * @param href - The original Markdown link.
 * @param filePath - The current document path relative to the content root.
 * @param routes - The public routes available in the assembled content.
 * @returns A public docs route or the unchanged external link.
 */
export function contentLink(href: string, filePath: string, routes: ReadonlySet<string>) {
  if (href.startsWith('#')) return href
  if (href.startsWith('https://noaignite.dev')) {
    const url = new URL(href)
    if (url.hostname === 'noaignite.dev') return `${url.pathname}${url.search}${url.hash}`
  }
  if (/^(?:[a-z]+:|\/\/|\/)/i.test(href)) return href
  const url = new URL(href, `https://docs.local/${filePath}`)
  const route =
    path.posix
      .normalize(url.pathname)
      .replace(/\.(?:md|mdx)$/, '')
      .replace(/\/(?:index|README)$/, '') || '/'
  if (!routes.has(route)) {
    return `https://github.com/noaignite/accelerator/blob/main${url.pathname}${url.search}${url.hash}`
  }
  return `${route}${url.search}${url.hash}`
}
