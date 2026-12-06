import Link from 'next/link'
import { Brand } from '../components/brand'
import { Tools } from '../components/controls'

const alternatives = [
  {
    key: 'reference',
    number: '01',
    title: 'A simpler tree.\nA familiar rhythm.',
    name: 'Turbo-style',
    description:
      'A quiet, collapsible tree inspired by Turbo’s current docs. Packages open on demand, not one long list of APIs.',
    inspiration: 'Turborepo docs',
    className: 'mini-reference',
  },
  {
    key: 'portal',
    number: '02',
    title: 'Close the sidebar.\nOpen the page.',
    name: 'Reading-first',
    description:
      'No persistent sidebar. A focused reading column, search, and an on-demand browse panel when you need it.',
    inspiration: 'Editorial / on-demand navigation',
    className: 'mini-portal',
  },
  {
    key: 'workbench',
    number: '03',
    title: 'Choose a package.\nJump to an API.',
    name: 'Package-first',
    description:
      'Horizontal package tabs and a compact API picker. Switch context without scanning a left-hand navigation tree.',
    inspiration: 'Horizontal / contextual navigation',
    className: 'mini-workbench',
  },
]

export default function Page() {
  return (
    <>
      <div className="chooser">
        <header className="lab-header">
          <Brand />
          <span>EXPLORATION / 002 · NAVIGATION</span>
          <Tools />
        </header>
        <main>
          <div className="lab-intro">
            <p className="eyebrow">ACCELERATOR DESIGN LAB · FUMADOCS</p>
            <h1>
              A clearer way
              <br />
              through the toolkit<span className="accent">.</span>
            </h1>
            <p>
              Three directions. One real toolkit. Explore the same documentation
              <br className="desktop-break" /> through three different lenses, and choose what feels
              right.
            </p>
            <div className="lab-status">
              <span />
              Runnable exploration, not a production migration
            </div>
          </div>
          <div className="alternatives">
            {alternatives.map((item) => (
              <section key={item.key} className={`alternative ${item.className}`}>
                <Link
                  href={`/prototype?variant=${item.key}`}
                  className="alternative-preview"
                  aria-label={`Explore ${item.name}`}
                >
                  <div className="mini-top">
                    <span>◈ Accelerator</span>
                    <span>Docs &nbsp; / &nbsp; Packages</span>
                  </div>
                  <div className="mini-layout">
                    <div className="mini-sidebar">
                      <b>Getting started</b>
                      <span>Overview</span>
                      <span>React utilities ›</span>
                      <span>Utilities ›</span>
                      <span>Contributing</span>
                    </div>
                    <div className="mini-content">
                      <span className="eyebrow">{item.name}</span>
                      <strong>{item.title}</strong>
                      <div className="mini-lines" />
                      <div className="mini-code">
                        <span>import</span> {'{ useElementSize }'}
                        <br />
                        <span>from</span> &apos;@noaignite/react-utils&apos;
                      </div>
                      <div className="mini-tiles">
                        <i>React utilities</i>
                        <i>Utilities</i>
                      </div>
                    </div>
                  </div>
                </Link>
                <div className="alternative-caption">
                  <span>
                    {item.number} / {item.inspiration}
                  </span>
                  <h2>{item.name}</h2>
                  <p>{item.description}</p>
                  <Link className="text-link" href={`/prototype?variant=${item.key}`}>
                    Explore direction <span>↗</span>
                  </Link>
                  <Link
                    className="api-shortcut"
                    href={`/prototype/react-utils/useElementSize?variant=${item.key}`}
                  >
                    Compare API page →
                  </Link>
                  <Link
                    className="api-shortcut"
                    href={`/prototype/utils/clamp?variant=${item.key}`}
                  >
                    Compare utils API →
                  </Link>
                </div>
              </section>
            ))}
          </div>
          <footer className="lab-footer">
            <span>Same content · Real Fumadocs · Light & dark · Responsive</span>
            <Link href="https://github.com/noaignite/accelerator">Source content ↗</Link>
            <span>Production Nextra site remains untouched.</span>
          </footer>
        </main>
      </div>
    </>
  )
}
