// Throwaway round two: grouped tree, reading-first drawer, and horizontal package navigation.
import Link from 'next/link'
import { variantLink, type Variant } from '../../scripts/links'
import type { DocumentView } from './alternatives'
import { ApiPicker } from './api-picker'
import { Brand } from './brand'
import { Tools } from './controls'

function href(slug: string, variant: Variant) {
  return variantLink(`/prototype${slug ? `/${slug}` : ''}`, variant)
}

function Outline({ view }: { view: DocumentView }) {
  return (
    <aside className="nav2-outline">
      <p>On this page</p>
      {view.toc.map((item) => (
        <a key={item.url} href={item.url}>
          {item.title}
        </a>
      ))}
      <div className="nav2-outline-footer">
        <a href="https://github.com/noaignite/accelerator">View repository ↗</a>
        <span>Open source. Shared foundations.</span>
      </div>
    </aside>
  )
}

function GroupedNavigation({ view, variant }: { view: DocumentView; variant: Variant }) {
  return (
    <nav className="nav2-tree" aria-label="Documentation">
      <Link href={href('', variant)} aria-current={view.slug === '' ? 'page' : undefined}>
        Introduction
      </Link>
      <details open={view.slug === 'Contributing'}>
        <summary>Getting started</summary>
        <Link href={href('', variant)}>Overview</Link>
        <Link
          href={href('Contributing', variant)}
          aria-current={view.slug === 'Contributing' ? 'page' : undefined}
        >
          Contributing
        </Link>
      </details>
      <span className="nav2-group-label">Packages</span>
      {view.packageLinks.map((pkg) => (
        <details key={pkg.slug} open={view.slug.startsWith(pkg.slug)}>
          <summary>
            {pkg.label}
            <small>{pkg.count}</small>
          </summary>
          <Link
            href={href(pkg.slug, variant)}
            aria-current={view.slug === pkg.slug ? 'page' : undefined}
          >
            Overview & installation
          </Link>
          <details open={view.slug.startsWith(`${pkg.slug}/`)}>
            <summary>API reference</summary>
            {pkg.apis.map((api) => (
              <Link
                key={api.url}
                href={variantLink(api.url, variant)}
                aria-current={api.url === `/prototype/${view.slug}` ? 'page' : undefined}
              >
                {api.name}
              </Link>
            ))}
          </details>
        </details>
      ))}
      <div className="nav2-tree-footer">
        <Link href="/">Design lab ↗</Link>
        <a href="https://github.com/noaignite/accelerator">GitHub ↗</a>
      </div>
    </nav>
  )
}

function Browse({ view, variant }: { view: DocumentView; variant: Variant }) {
  return (
    <details className="nav2-browse" key={`${variant}/${view.slug}`}>
      <summary>
        Browse docs <span>☰</span>
      </summary>
      <div className="nav2-browse-panel">
        <p className="eyebrow">ACCELERATOR / DOCUMENTATION</p>
        <GroupedNavigation view={view} variant={variant} />
      </div>
    </details>
  )
}

export function Reference(view: DocumentView) {
  return (
    <div className="nav2 nav2-turbo">
      <header className="nav2-header">
        <Brand href={href('', 'reference')} />
        <nav aria-label="Primary">
          <Link href={href('', 'reference')}>Docs</Link>
          <Link href="/">Design lab</Link>
          <a href="https://github.com/noaignite/accelerator">GitHub ↗</a>
        </nav>
        <Tools />
      </header>
      <div className="nav2-turbo-mobile">
        <Browse view={view} variant="reference" />
      </div>
      <div className="nav2-turbo-grid">
        <aside className="nav2-sidebar" key={view.slug}>
          <GroupedNavigation view={view} variant="reference" />
        </aside>
        <main className="nav2-article" id="main-content" tabIndex={-1}>
          <h1>{view.title}</h1>
          <p className="nav2-description">{view.description}</p>
          {view.children}
        </main>
        <Outline view={view} />
      </div>
    </div>
  )
}

export function Portal(view: DocumentView) {
  return (
    <div className="nav2 nav2-reader">
      <header className="nav2-header">
        <Brand href={href('', 'portal')} />
        <Browse view={view} variant="portal" />
        <Tools />
      </header>
      <div className="nav2-reader-context">
        <Link href={href('', 'portal')}>Documentation</Link>
        <span>/</span>
        {view.packageContext ? (
          <Link href={href(view.activePackage.slug, 'portal')}>{view.activePackage.label}</Link>
        ) : (
          <span>Guides</span>
        )}
        <span className="nav2-reading-note">A little less interface. A little more focus.</span>
      </div>
      <main className="nav2-reader-main" id="main-content" tabIndex={-1}>
        <p className="eyebrow">
          {view.packageContext ? `@noaignite/${view.activePackage.slug}` : 'THE SHARED FOUNDATION'}
        </p>
        <h1>{view.title}</h1>
        <p className="nav2-description">{view.description}</p>
        <nav className="nav2-reader-packages" aria-label="Packages">
          {view.packageLinks.map((pkg) => (
            <Link
              key={pkg.slug}
              href={href(pkg.slug, 'portal')}
              aria-current={view.slug.startsWith(pkg.slug) ? 'page' : undefined}
            >
              {pkg.label} <span>↗</span>
            </Link>
          ))}
        </nav>
        <details className="nav2-inline-outline">
          <summary>In this article</summary>
          {view.toc.map((item) => (
            <a key={item.url} href={item.url}>
              {item.title}
            </a>
          ))}
        </details>
        {view.children}
        <footer className="nav2-reader-footer">
          Looking for something else?{' '}
          <Link href={href(`${view.activePackage.slug}/${view.activePackage.example}`, 'portal')}>
            Explore {view.activePackage.example} →
          </Link>
        </footer>
      </main>
    </div>
  )
}

export function Workbench(view: DocumentView) {
  return (
    <div className="nav2 nav2-packages">
      <header className="nav2-header">
        <Brand href={href('', 'workbench')} />
        <nav aria-label="Primary">
          <Link href={href('', 'workbench')}>Overview</Link>
          <Link href={href('Contributing', 'workbench')}>Contributing</Link>
        </nav>
        <Tools />
      </header>
      <nav className="nav2-package-strip" aria-label="Packages">
        <span>THE TOOLKIT</span>
        {view.packageLinks.map((pkg) => (
          <Link
            key={pkg.slug}
            href={href(pkg.slug, 'workbench')}
            aria-current={view.slug.startsWith(pkg.slug) ? 'page' : undefined}
          >
            <b>{pkg.label}</b>
            <code>@noaignite/{pkg.slug}</code>
            <span>{pkg.count} APIs</span>
          </Link>
        ))}
      </nav>
      <div className="nav2-api-bar">
        <nav aria-label="Documentation">
          <Link href={href('', 'workbench')}>Docs</Link>
          <span>/</span>
          <span>{view.packageContext ? view.activePackage.label : 'Guides'}</span>
          <Link href={href('Contributing', 'workbench')}>Contributing</Link>
        </nav>
        <ApiPicker
          key={view.slug}
          title={view.activePackage.label}
          links={view.links}
          slug={view.slug}
          packageSlug={view.activePackage.slug}
        />
      </div>
      <div className="nav2-package-content">
        <main className="nav2-article" id="main-content" tabIndex={-1}>
          <p className="eyebrow">
            {view.packageContext
              ? `@noaignite/${view.activePackage.slug}`
              : 'ACCELERATOR / DOCUMENTATION'}
          </p>
          <h1>{view.title}</h1>
          <p className="nav2-description">{view.description}</p>
          {view.children}
        </main>
        <Outline view={view} />
      </div>
    </div>
  )
}
