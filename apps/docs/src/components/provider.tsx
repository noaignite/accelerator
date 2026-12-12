'use client'

import { FullSearchTrigger } from 'fumadocs-ui/layouts/shared/slots/search-trigger'
import { RootProvider } from 'fumadocs-ui/provider/next'
import type { ReactNode } from 'react'

export function Provider({ children }: { children: ReactNode }) {
  return (
    <RootProvider theme={{ defaultTheme: 'dark', forcedTheme: 'dark', enableSystem: false }}>
      {children}
    </RootProvider>
  )
}

export function Search() {
  return <FullSearchTrigger className="search-trigger" />
}
