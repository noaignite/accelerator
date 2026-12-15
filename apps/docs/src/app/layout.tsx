import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import packageJson from '../../package.json'
import { Provider } from '../components/provider'
import './global.css'

export const metadata: Metadata = {
  title: { default: 'NoA Accelerator', template: '%s | NoA Accelerator' },
  description: packageJson.description,
  metadataBase: new URL(packageJson.homepage),
  icons: { icon: { url: '/accelerator-logo.png', type: 'image/png' } },
}

export const viewport: Viewport = {
  themeColor: '#151214',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>
        <Provider>{children}</Provider>
      </body>
    </html>
  )
}
