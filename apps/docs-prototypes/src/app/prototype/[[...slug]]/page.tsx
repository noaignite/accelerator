import type * as PageTree from 'fumadocs-core/page-tree'
import defaultComponents from 'fumadocs-ui/mdx'
import { DocsBody } from 'fumadocs-ui/page'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { contentLink, getVariant, variantLink, type Variant } from '../../../../scripts/links'
import { Reference, Portal, Workbench } from '../../../components/alternatives'
import { Switcher } from '../../../components/controls'
import { source } from '../../../lib/source'

function variantTree(tree: PageTree.Root, variant: Variant): PageTree.Root {
  function node(item: PageTree.Node): PageTree.Node {
    if (item.type === 'page') {
      return {
        ...item,
        name:
          typeof item.name === 'string'
            ? item.name.replace('@noaignite/react-utils: ', '')
            : item.name,
        url: variantLink(item.url, variant),
      }
    }
    if (item.type === 'folder') {
      return {
        ...item,
        index: item.index
          ? { ...item.index, url: variantLink(item.index.url, variant) }
          : undefined,
        children: item.children.map(node),
      }
    }
    return item
  }
  return { ...tree, children: tree.children.map(node) }
}

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ slug?: string[] }>
  searchParams: Promise<{ variant?: string }>
}) {
  const { slug = [] } = await params
  const variant = getVariant((await searchParams).variant)
  const page = source.getPage(slug)
  if (!page) notFound()
  const MDX = page.data.body
  const key = slug.join('/')
  const titles: Record<string, string> = { '': 'Getting started', 'react-utils': 'React utilities' }
  const descriptions: Record<string, string> = {
    '': 'The shared foundation for frontend projects at NoA Ignite.',
    'react-utils':
      'Reusable React patterns, component logic, and hooks. Ready for your next project.',
    'react-utils/useElementSize': 'Track an element’s dimensions as it resizes.',
  }
  const title = titles[key] ?? page.data.title.replace('@noaignite/react-utils: ', '')
  const description =
    descriptions[key] ?? 'Accelerator documentation, generated from the repository source.'
  const links = source
    .getPages()
    .filter((item) => item.slugs[0] === 'react-utils' && item.slugs.length > 1)
    .map((item) => ({
      name: item.data.title.replace('@noaignite/react-utils: ', ''),
      url: item.url,
    }))
  const body: ReactNode = (
    <DocsBody className={`source-body ${key === '' ? 'root-content' : ''}`}>
      <MDX
        components={{
          ...defaultComponents,
          a: ({ href = '', ...props }) => (
            <Link {...props} href={contentLink(href, page.path, variant)} />
          ),
        }}
      />
      <div className="sample-next">
        <Link
          href={variantLink(
            key === 'react-utils/useElementSize'
              ? '/prototype'
              : '/prototype/react-utils/useElementSize',
            variant,
          )}
        >
          {key === 'react-utils/useElementSize'
            ? '← Back to getting started'
            : 'Next: useElementSize API →'}
        </Link>
        <span>Same source content in all three alternatives</span>
      </div>
    </DocsBody>
  )
  const view = {
    title,
    description,
    slug: key,
    toc: page.data.toc,
    tree: variantTree(source.pageTree, variant),
    links,
    children: body,
  }
  const alternatives = { reference: Reference, portal: Portal, workbench: Workbench }
  const Alternative = alternatives[variant]
  return (
    <>
      <a href="#document" className="skip-link">
        Skip to documentation
      </a>
      <div id="document">
        <Alternative {...view} />
      </div>
      <Switcher variant={variant} />
    </>
  )
}
