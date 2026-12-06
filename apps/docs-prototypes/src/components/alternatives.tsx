import type * as PageTree from 'fumadocs-core/page-tree'
import type { TOCItemType } from 'fumadocs-core/toc'
import { DocsLayout } from 'fumadocs-ui/layouts/notebook'
import { DocsPage, DocsTitle, DocsDescription } from 'fumadocs-ui/layouts/notebook/page'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { variantLink, type Variant } from '../../scripts/links'
import { catalogue } from '../lib/catalogue'
import { Brand, BrandContent } from './brand'
import { Tools } from './controls'
import { WorkbenchPreview } from './workbench-preview'

export type DocumentView = {
  title: string
  description: string
  slug: string
  toc: TOCItemType[]
  tree: PageTree.Root
  children: ReactNode
  links: { name: string; url: string }[]
}

function documentHref(slug: string, variant: Variant) {
  return variantLink(`/prototype${slug ? `/${slug}` : ''}`, variant)
}

function packageSymbol(slug: string) {
  if (slug.includes('react')) return '↗'
  if (slug.includes('type')) return '{}'
  return '⌘'
}

function Header({ variant }: { variant: Variant }) {
  return (
    <header className="app-header">
      <Brand href={documentHref('', variant)} />
      <nav aria-label="Primary">
        <Link href={documentHref('', variant)}>Documentation</Link>
        <Link href={documentHref('react-utils', variant)}>Packages</Link>
        <Link href="https://github.com/noaignite/accelerator">GitHub ↗</Link>
      </nav>
      <Tools />
    </header>
  )
}

function Navigation({
  variant,
  slug,
  links,
}: {
  variant: Variant
  slug: string
  links: DocumentView['links']
}) {
  return (
    <nav className="document-navigation" aria-label="Documentation">
      <span className="nav-section">START HERE</span>
      <Link aria-current={slug === '' ? 'page' : undefined} href={documentHref('', variant)}>
        Getting started
      </Link>
      <Link
        aria-current={slug === 'Contributing' ? 'page' : undefined}
        href={documentHref('Contributing', variant)}
      >
        Contributing
      </Link>
      <span className="nav-section">PACKAGES</span>
      <Link
        aria-current={slug === 'react-utils' ? 'page' : undefined}
        href={documentHref('react-utils', variant)}
      >
        React utilities <span className="nav-count">{links.length}</span>
      </Link>
      <span className="nav-section">API REFERENCE</span>
      {links.map((link) => (
        <Link
          key={link.url}
          href={variantLink(link.url, variant)}
          aria-current={link.url === `/prototype/${slug}` ? 'page' : undefined}
        >
          {link.name}
        </Link>
      ))}
    </nav>
  )
}

function MobileNavigation(props: Parameters<typeof Navigation>[0]) {
  return (
    <details className="mobile-navigation">
      <summary>Browse documentation</summary>
      <Navigation {...props} />
    </details>
  )
}

function Outline({ toc }: { toc: TOCItemType[] }) {
  return (
    <aside className="document-outline">
      <span className="eyebrow">ON THIS PAGE</span>
      {toc.map((item) => (
        <a key={item.url} href={item.url} style={{ paddingLeft: item.depth > 2 ? 12 : 0 }}>
          {item.title}
        </a>
      ))}
      <div className="outline-note">
        <b>Built to be shared.</b>
        <p>First-class tools for the next NoA Ignite project.</p>
        <a href="https://github.com/noaignite/accelerator">Contribute on GitHub ↗</a>
      </div>
    </aside>
  )
}

export function Reference(view: DocumentView) {
  return (
    <div className="variant-reference">
      <DocsLayout
        tree={view.tree}
        nav={{ title: <BrandContent />, url: '/prototype?variant=reference', mode: 'top' }}
        links={[
          { text: 'Design lab', url: '/' },
          { text: 'GitHub', url: 'https://github.com/noaignite/accelerator' },
        ]}
        sidebar={{ collapsible: false, defaultOpenLevel: 2 }}
      >
        <DocsPage toc={view.toc}>
          <div className="reference-kicker">
            DOCUMENTATION{' '}
            <span>/ {view.slug.startsWith('react-utils') ? 'REACT UTILITIES' : 'OVERVIEW'}</span>
          </div>
          <DocsTitle>{view.title}</DocsTitle>
          <DocsDescription>{view.description}</DocsDescription>
          <div className="reference-meta">
            <span>TypeScript first</span>
            <span>Open source · MIT</span>
            <Link href="/prototype/react-utils?variant=reference">Package index →</Link>
          </div>
          {view.children}
        </DocsPage>
      </DocsLayout>
    </div>
  )
}

export function Portal(view: DocumentView) {
  const isHome = view.slug === ''
  return (
    <div className="variant-portal">
      <Header variant="portal" />
      <MobileNavigation key={view.slug} variant="portal" slug={view.slug} links={view.links} />
      {isHome ? (
        <>
          <section className="portal-hero">
            <div className="portal-hero-copy">
              <p className="eyebrow">THE NOA IGNITE DEVELOPER TOOLKIT</p>
              <h1>
                Start ahead.
                <br />
                Build together<span className="accent">.</span>
              </h1>
              <p>
                First-class TypeScript packages and tools.
                <br />
                One shared foundation for your next project.
              </p>
              <div className="hero-actions">
                <Link href="#packages" className="solid-button">
                  Find your package ↗
                </Link>
                <Link href="#guide">Read the guide ↓</Link>
              </div>
            </div>
            <div className="package-map" aria-label="Accelerator package families">
              <span className="map-core">
                ◈<b>Accelerator</b>
                <small>TURBOREPO POWERED</small>
              </span>
              <span className="map-node node-react">
                React<span>Hooks & patterns</span>
              </span>
              <span className="map-node node-types">
                TypeScript<span>Types & utilities</span>
              </span>
              <span className="map-node node-tools">
                Tooling<span>Shared standards</span>
              </span>
            </div>
          </section>
          <section className="portal-packages" id="packages">
            <div className="section-heading">
              <div>
                <p className="eyebrow">PICK YOUR STARTING POINT</p>
                <h2>A toolkit, not a framework.</h2>
              </div>
              <span>{catalogue.length} published packages · MIT</span>
            </div>
            <div className="package-grid">
              {catalogue.map((pkg) => (
                <Link
                  key={pkg.slug}
                  className="package-card"
                  href={
                    pkg.slug === 'react-utils'
                      ? '/prototype/react-utils?variant=portal'
                      : `https://noaignite.dev/${pkg.slug}`
                  }
                >
                  <div className="package-card-top">
                    <span className="package-symbol">{packageSymbol(pkg.slug)}</span>
                    <span>{pkg.slug === 'react-utils' ? 'LOCAL PREVIEW' : 'LIVE DOCS ↗'}</span>
                  </div>
                  <h3>{pkg.slug}</h3>
                  <p>{pkg.description}</p>
                  <div className="package-card-footer">
                    <code>@noaignite/{pkg.slug}</code>
                    <span>v{pkg.version}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </>
      ) : null}
      <div className={`portal-doc-grid ${isHome ? 'portal-guide' : ''}`} id="guide">
        <aside className="portal-sidebar">
          <span className="eyebrow">THE DOCUMENTATION</span>
          <Navigation variant="portal" slug={view.slug} links={view.links} />
        </aside>
        <main className="portal-article">
          <p className="eyebrow">{isHome ? 'START BUILDING' : '@NOAIGNITE / REACT-UTILS'}</p>
          <h1>{view.title}</h1>
          <p className="document-description">{view.description}</p>
          {view.children}
        </main>
        <Outline toc={view.toc} />
      </div>
    </div>
  )
}

export function Workbench(view: DocumentView) {
  const isApi = view.slug.startsWith('react-utils/')
  return (
    <div className="variant-workbench">
      <Header variant="workbench" />
      <MobileNavigation key={view.slug} variant="workbench" slug={view.slug} links={view.links} />
      <div className="workbench-grid">
        <aside className="workbench-sidebar">
          <div className="workspace-label">
            <span>◈</span>
            <div>
              React workspace<small>@noaignite/react-utils</small>
            </div>
          </div>
          <Navigation variant="workbench" slug={view.slug} links={view.links} />
        </aside>
        <main className="workbench-article">
          <div className="workbench-breadcrumb">
            <Link href="/prototype?variant=workbench">Docs</Link>
            <span>/</span>
            <Link href="/prototype/react-utils?variant=workbench">React utilities</Link>
            {isApi ? (
              <>
                <span>/</span>
                <span>{view.title}</span>
              </>
            ) : null}
          </div>
          <div className="workbench-heading">
            <div>
              <span className="eyebrow">{isApi ? 'HOOK REFERENCE' : 'THE SHARED TOOLKIT'}</span>
              <h1>{view.title}</h1>
              <p className="document-description">{view.description}</p>
            </div>
            <span className="typescript-badge">TS</span>
          </div>
          {view.slug === 'react-utils/useElementSize' ? (
            <WorkbenchPreview />
          ) : (
            <div className="workbench-start">
              <span className="eyebrow">A GOOD PLACE TO START</span>
              <div>
                <h2>
                  Small utilities.
                  <br />
                  Better building blocks.
                </h2>
                <p>
                  Explore a real generated hook reference, with an illustrative usage preview
                  alongside the API.
                </p>
              </div>
              <Link href="/prototype/react-utils/useElementSize?variant=workbench">
                Explore useElementSize ↗
              </Link>
              <code>pnpm add @noaignite/react-utils</code>
            </div>
          )}
          <div className="source-heading">
            <span>Documentation</span>
            <span>From repository source</span>
          </div>
          {view.children}
        </main>
        <Outline toc={view.toc} />
      </div>
    </div>
  )
}
