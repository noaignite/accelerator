'use client'

import type { TOCItemType } from 'fumadocs-core/toc'
import { useEffect, useState } from 'react'

function OutlineLinks({ toc }: { toc: TOCItemType[] }) {
  const [active, setActive] = useState(toc[0]?.url)
  useEffect(() => {
    let frame = 0
    const headings = toc.flatMap((item) => {
      const element = document.getElementById(decodeURIComponent(item.url.slice(1)))
      return element ? [{ url: item.url, element }] : []
    })
    function update() {
      frame = 0
      const readingLine =
        (document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0) + 24
      const visibleHeadings = headings.filter(
        ({ element }) => element.getBoundingClientRect().height > 0,
      )
      let current = visibleHeadings[0]?.url
      for (const { url, element } of visibleHeadings) {
        if (element.getBoundingClientRect().top > readingLine) break
        current = url
      }
      if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      ) {
        current = visibleHeadings.at(-1)?.url
      }
      setActive(current)
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    const resize = new ResizeObserver(schedule)
    const article = document.getElementById('main-content')
    if (article) resize.observe(article)
    schedule()
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      resize.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [toc])
  return (
    <nav aria-label="On this page">
      {toc.map((item) => (
        <a
          key={item.url}
          href={item.url}
          data-active={active === item.url}
          aria-current={active === item.url ? 'location' : undefined}
          style={{ paddingLeft: item.depth > 2 ? 24 : 16 }}
        >
          {item.title}
        </a>
      ))}
    </nav>
  )
}

export function Outline({ toc }: { toc: TOCItemType[] }) {
  return (
    <aside className="document-outline">
      <p>On this page</p>
      <OutlineLinks toc={toc} />
      <div className="outline-note">
        <a href="https://github.com/noaignite/accelerator">View repository ↗</a>
        <span>Open source. Shared foundations.</span>
      </div>
    </aside>
  )
}
