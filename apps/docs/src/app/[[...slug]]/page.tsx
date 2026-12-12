import defaultComponents from 'fumadocs-ui/mdx'
import { DocsBody } from 'fumadocs-ui/page'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { contentLink } from '../../../scripts/links'
import { DocsLayout } from '../../components/docs-layout'
import { packages } from '../../lib/packages'
import { source } from '../../lib/source'

type Props = { params: Promise<{ slug?: string[] }> }
const routes = new Set(source.getPages().map((page) => page.url.replace(/\/$/, '') || '/'))
const titles: Record<string, string> = {
  '': 'Getting started',
  Contributing: 'Contributing',
  Changelog: 'Changelog',
}

function documentTitle(title: string) {
  return title.replace(/^@noaignite\/[^:]+: /, '')
}

const packageNavigation = packages.map((pkg) => ({
  ...pkg,
  pages: source
    .getPages()
    .filter((item) => item.slugs[0] === pkg.slug && item.slugs.length > 1)
    .map((item) => ({
      title: documentTitle(item.data.title),
      url: item.url,
    }))
    .sort((a, b) => a.title.localeCompare(b.title)),
}))

function getDocument(slug: string[] = []) {
  const page = source.getPage(slug)
  if (!page) notFound()
  const pkg = packages.find((item) => item.slug === slug[0])
  const key = slug.join('/')
  const title =
    titles[key] ?? (slug.length === 1 ? pkg?.label : undefined) ?? documentTitle(page.data.title)
  const description =
    page.data.description ??
    (slug.length === 1 ? pkg?.description : undefined) ??
    (slug.length === 0
      ? 'The shared foundation for frontend projects at NoA Ignite.'
      : 'Accelerator documentation, generated from the repository source.')
  return { page, title, description, key }
}

export const dynamicParams = false
export function generateStaticParams() {
  return source.getPages().map((page) => ({ slug: page.slugs }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page, title, description } = getDocument((await params).slug)
  return { title, description, alternates: { canonical: `${page.url.replace(/\/$/, '')}/` } }
}

export default async function Page({ params }: Props) {
  const { page, title, description, key } = getDocument((await params).slug)
  const MDX = page.data.body
  const toc = page.data.toc.filter((item) => item.depth > 1)
  return (
    <DocsLayout
      title={title}
      description={description}
      slug={key}
      toc={toc}
      packages={packageNavigation}
    >
      <DocsBody className={`source-body ${key === '' ? 'root-content' : ''}`}>
        <MDX
          components={{
            ...defaultComponents,
            a: ({ href = '', ...props }) => (
              <Link {...props} href={contentLink(href, page.path, routes)} />
            ),
          }}
        />
      </DocsBody>
    </DocsLayout>
  )
}
