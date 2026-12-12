import type { TOCItemType } from 'fumadocs-core/toc'
import Link from 'next/link'
import type { ReactNode } from 'react'
import type { packages } from '../lib/packages'
import { Outline } from './outline'
import { Search } from './provider'

export type PackageNavigation = (typeof packages)[number] & {
  pages: { title: string; url: string }[]
}

function Navigation({
  slug,
  packages: packageList,
}: {
  slug: string
  packages: PackageNavigation[]
}) {
  return (
    <nav className="document-navigation" aria-label="Documentation">
      <Link href="/" aria-current={slug === '' ? 'page' : undefined}>
        Introduction
      </Link>
      <details open={slug === 'Contributing' || slug === 'Changelog'}>
        <summary>Getting started</summary>
        <Link href="/">Overview</Link>
        <Link href="/Contributing/" aria-current={slug === 'Contributing' ? 'page' : undefined}>
          Contributing
        </Link>
        <Link href="/Changelog/" aria-current={slug === 'Changelog' ? 'page' : undefined}>
          Changelog
        </Link>
      </details>
      <span className="navigation-label">Packages</span>
      {packageList.map((pkg) => (
        <details key={pkg.slug} open={slug === pkg.slug || slug.startsWith(`${pkg.slug}/`)}>
          <summary>
            {pkg.label}
            {pkg.pages.length > 0 ? <small>{pkg.pages.length}</small> : null}
          </summary>
          <Link href={`/${pkg.slug}/`} aria-current={slug === pkg.slug ? 'page' : undefined}>
            Overview & installation
          </Link>
          {pkg.pages.length > 0 ? (
            <details open={slug.startsWith(`${pkg.slug}/`)}>
              <summary>API reference</summary>
              {pkg.pages.map((page) => (
                <Link
                  key={page.url}
                  href={page.url}
                  aria-current={page.url.replace(/\/$/, '') === `/${slug}` ? 'page' : undefined}
                >
                  {page.title}
                </Link>
              ))}
            </details>
          ) : null}
        </details>
      ))}
      <div className="navigation-footer">
        <a href="https://github.com/noaignite/accelerator">GitHub ↗</a>
        <a href="https://noaignite.com/contact/">Contact NoA Ignite ↗</a>
      </div>
    </nav>
  )
}

export function DocsLayout({
  title,
  description,
  slug,
  toc,
  packages: packageList,
  children,
}: {
  title: string
  description: string
  slug: string
  toc: TOCItemType[]
  packages: PackageNavigation[]
  children: ReactNode
}) {
  const navigation = <Navigation slug={slug} packages={packageList} />
  return (
    <div className="docs-site">
      <a href="#main-content" className="skip-link">
        Skip to documentation
      </a>
      <header className="site-header">
        <Link href="/" className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element -- Local SVG; no image optimization required. */}
          <img src="/ignite-icon.svg" alt="" width={32} height={32} />
          <span>
            Accelerator<small>by NoA Ignite</small>
          </span>
        </Link>
        <nav aria-label="Primary">
          <Link href="/">Docs</Link>
          <a href="https://github.com/noaignite/accelerator">GitHub ↗</a>
          <a href="https://noaignite.com/">NoA Ignite ↗</a>
        </nav>
        <Search />
      </header>
      <details className="mobile-navigation" key={`mobile-${slug}`}>
        <summary>Browse documentation</summary>
        <div>{navigation}</div>
      </details>
      <div className="docs-grid">
        <aside className="sidebar" key={`sidebar-${slug}`}>
          {navigation}
        </aside>
        <main id="main-content" className="document" tabIndex={-1}>
          <h1>{title}</h1>
          <p className="document-description">{description}</p>
          {children}
        </main>
        <Outline key={`outline-${slug}`} toc={toc} />
      </div>
      <footer className="site-footer">
        <span>Shared foundations. Distinctly Ignite.</span>
        <span>MIT · {new Date().getFullYear()} © NoA Ignite</span>
      </footer>
    </div>
  )
}
