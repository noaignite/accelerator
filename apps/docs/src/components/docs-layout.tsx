import { DocsLayout as FumadocsLayout } from 'fumadocs-ui/layouts/docs'
import Image from 'next/image'
import type { ReactNode } from 'react'
import { navigation } from '../lib/navigation'

export function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <FumadocsLayout
      tree={navigation}
      tabs={false}
      nav={{
        title: (
          <>
            <Image src="/accelerator-logo.png" alt="" width={32} height={31} />
            <span>
              Accelerator
              <small className="block text-xs font-normal text-fd-muted-foreground">
                by NoA Ignite
              </small>
            </span>
          </>
        ),
      }}
      links={[
        { text: 'GitHub', url: 'https://github.com/noaignite/accelerator', external: true },
        { text: 'NoA Ignite', url: 'https://noaignite.com/', external: true },
      ]}
      themeSwitch={{ enabled: false }}
      sidebar={{
        defaultOpenLevel: 0,
        collapsible: false,
        footer: (
          <p className="border-t pt-3 text-xs leading-relaxed text-fd-muted-foreground">
            Shared foundations. Distinctly Ignite.
            <br />
            MIT · {new Date().getFullYear()} © NoA Ignite
          </p>
        ),
      }}
    >
      {children}
    </FumadocsLayout>
  )
}
