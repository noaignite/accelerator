import Link from 'next/link'
import { Brand } from '../components/brand'
import { Tools } from '../components/controls'

const alternatives = [
  {
    key: 'reference',
    number: '01',
    title: 'Less interface.\nMore reference.',
    name: 'The reference',
    description:
      'A quiet reading surface. Persistent, dense navigation. The shortest path from a question to an answer.',
    inspiration: 'Zod + nuqs',
    className: 'mini-reference',
  },
  {
    key: 'portal',
    number: '02',
    title: 'One toolkit.\nMany starting points.',
    name: 'The package portal',
    description:
      'A front door for the whole monorepo. Discover packages by purpose, then step into their documentation.',
    inspiration: 'Turborepo',
    className: 'mini-portal',
  },
  {
    key: 'workbench',
    number: '03',
    title: 'See the pattern.\nThen build with it.',
    name: 'The workbench',
    description:
      'A hands-on reference for React developers. Examples, installation and API details share the same workspace.',
    inspiration: 'shadcn/ui',
    className: 'mini-workbench',
  },
]

export default function Page() {
  return (
    <>
      <div className="chooser">
        <header className="lab-header">
          <Brand />
          <span>EXPLORATION / 001</span>
          <Tools />
        </header>
        <main>
          <div className="lab-intro">
            <p className="eyebrow">ACCELERATOR DESIGN LAB · FUMADOCS</p>
            <h1>
              A better home
              <br />
              for the things we build<span className="accent">.</span>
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
                      <span>React utilities</span>
                      <span>API reference</span>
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
                        <i>React</i>
                        <i>TypeScript</i>
                        <i>Tooling</i>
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
