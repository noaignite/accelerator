import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Provider } from '../components/controls'
import './global.css'

export const metadata: Metadata = {
  title: 'Accelerator / Fumadocs design lab',
  description: 'Three throwaway documentation alternatives. Not a production migration.',
  robots: { index: false, follow: false },
  icons: { icon: '/accelerator-logo.png' },
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Provider>{children}</Provider>
      </body>
    </html>
  )
}
