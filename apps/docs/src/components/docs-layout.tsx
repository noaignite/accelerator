import type { TOCItemType } from 'fumadocs-core/toc'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import type { packages } from '../lib/packages'
import { Outline } from './outline'
import { Search } from './provider'

export type PackageNavigation = (typeof packages)[number] & {
  pages: { title: string; url: string }[]
}

function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 3h6v6M10 14 21 3" />
      <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
    </svg>
  )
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
        <summary>Guides</summary>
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
            Getting Started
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
          <Image src="/accelerator-logo.png" alt="" width={38} height={37} />
          <span>
            Accelerator<small>by NoA Ignite</small>
          </span>
        </Link>
        <nav aria-label="Primary">
          <Link href="/">Docs</Link>
          <a href="https://github.com/noaignite/accelerator">
            GitHub <ExternalLinkIcon />
          </a>
          <a href="https://noaignite.com/">
            NoA Ignite <ExternalLinkIcon />
          </a>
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
          <h1 className="document-title">{title}</h1>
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
