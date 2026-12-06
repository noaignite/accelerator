import type * as PageTree from 'fumadocs-core/page-tree'
import defaultComponents from 'fumadocs-ui/mdx'
import { DocsBody } from 'fumadocs-ui/page'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { contentLink, getVariant, variantLink, type Variant } from '../../../../scripts/links'
import { prototypePackages } from '../../../../scripts/packages'
import { Switcher } from '../../../components/controls'
import { Reference, Portal, Workbench } from '../../../components/navigation-prototypes'
import { source } from '../../../lib/source'

function variantTree(tree: PageTree.Root, variant: Variant, packageSlug?: string): PageTree.Root {
  function node(item: PageTree.Node): PageTree.Node {
    if (item.type === 'page') {
      return {
        ...item,
        name:
          typeof item.name === 'string' ? item.name.replace(/^@noaignite\/[^:]+: /, '') : item.name,
        url: variantLink(item.url, variant),
      }
    }
    if (item.type === 'folder') {
      return {
        ...item,
        defaultOpen:
          item.index?.url === `/prototype/${packageSlug}` ||
          item.children.some(
            (child) => child.type === 'page' && child.url === `/prototype/${packageSlug}`,
          ),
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
  const selectedPackage = prototypePackages.find((pkg) => pkg.slug === slug[0])
  const activePackage = selectedPackage ?? prototypePackages[0]
  const packageLinks = prototypePackages.map((pkg) => ({
    ...pkg,
    count: source.getPages().filter((item) => item.slugs[0] === pkg.slug && item.slugs.length > 1)
      .length,
    apis: source
      .getPages()
      .filter((item) => item.slugs[0] === pkg.slug && item.slugs.length > 1)
      .map((item) => ({
        name: item.data.title.replace(/^@noaignite\/[^:]+: /, ''),
        url: item.url,
      })),
  }))
  const titles: Record<string, string> = {
    '': 'Getting started',
    ...Object.fromEntries(prototypePackages.map((pkg) => [pkg.slug, pkg.label])),
  }
  const descriptions: Record<string, string> = {
    '': 'The shared foundation for frontend projects at NoA Ignite.',
    ...Object.fromEntries(
      prototypePackages.flatMap((pkg) => [
        [pkg.slug, pkg.description],
        [`${pkg.slug}/${pkg.example}`, pkg.exampleDescription],
      ]),
    ),
  }
  const title = titles[key] ?? page.data.title.replace(/^@noaignite\/[^:]+: /, '')
  const description =
    descriptions[key] ?? 'Accelerator documentation, generated from the repository source.'
  const links = source
    .getPages()
    .filter((item) => item.slugs[0] === activePackage.slug && item.slugs.length > 1)
    .map((item) => ({
      name: item.data.title.replace(/^@noaignite\/[^:]+: /, ''),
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
            key === `${activePackage.slug}/${activePackage.example}`
              ? '/prototype'
              : `/prototype/${activePackage.slug}/${activePackage.example}`,
            variant,
          )}
        >
          {key === `${activePackage.slug}/${activePackage.example}`
            ? '← Back to getting started'
            : `Next: ${activePackage.example} API →`}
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
    tree: variantTree(source.pageTree, variant, selectedPackage?.slug),
    links,
    activePackage,
    packageContext: Boolean(selectedPackage),
    packageLinks,
    children: body,
  }
  const alternatives = { reference: Reference, portal: Portal, workbench: Workbench }
  const Alternative = alternatives[variant]
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to documentation
      </a>
      <div id="document">
        <Alternative {...view} />
      </div>
      <Switcher variant={variant} />
    </>
  )
}
