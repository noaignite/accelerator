'use client'

import DefaultSearchDialog, {
  type DefaultSearchDialogProps,
} from 'fumadocs-ui/components/dialog/search-default'
import { FullSearchTrigger } from 'fumadocs-ui/layouts/shared/slots/search-trigger'
import { ThemeSwitch } from 'fumadocs-ui/layouts/shared/slots/theme-switch'
import { RootProvider } from 'fumadocs-ui/provider/next'
import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useEffect, type ReactNode } from 'react'
import { getVariant, variants, variantLink, type Variant } from '../../scripts/links'

export const labels = {
  reference: '01 / Turbo-style',
  portal: '02 / Reading-first',
  workbench: '03 / Package-first',
}

export function Provider({ children }: { children: ReactNode }) {
  return (
    <RootProvider theme={{ defaultTheme: 'light' }} search={{ SearchDialog: VariantSearchDialog }}>
      {children}
    </RootProvider>
  )
}

function VariantSearchDialog(props: DefaultSearchDialogProps) {
  const params = useSearchParams()
  const variant = getVariant(params.get('variant'))
  return (
    <DefaultSearchDialog
      {...props}
      api={`/api/search?variant=${variant}`}
      links={[
        ['Getting started', variantLink('/prototype', variant)],
        ['useElementSize', variantLink('/prototype/react-utils/useElementSize', variant)],
        ['Utilities', variantLink('/prototype/utils', variant)],
        ['clamp', variantLink('/prototype/utils/clamp', variant)],
      ]}
    />
  )
}

export function Tools() {
  return (
    <div className="tools">
      <FullSearchTrigger className="search-trigger" />
      <ThemeSwitch />
    </div>
  )
}

export function Switcher({ variant }: { variant: Variant }) {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const index = variants.indexOf(variant)
  function cycle(step: number) {
    const next = variants[(index + step + variants.length) % variants.length]
    const query = new URLSearchParams(params)
    query.set('variant', next ?? 'reference')
    router.replace(`${pathname}?${query}${window.location.hash}`, { scroll: false })
  }
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target
      if (
        target instanceof HTMLElement &&
        (target.closest(
          'input,textarea,select,[contenteditable="true"],[role="dialog"],[role="tablist"]',
        ) ||
          document.querySelector('[role="dialog"]'))
      ) {
        return
      }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        cycle(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
  // The app is isolated, but the experimental overlay still must not ship by accident.
  if (process.env.NODE_ENV === 'production') return null
  return (
    <nav className="prototype-switcher" aria-label="Compare prototype alternatives">
      <Link href="/">Design lab</Link>
      <button onClick={() => cycle(-1)} aria-label="Previous alternative">
        ←
      </button>
      <span>{labels[variant]}</span>
      <button onClick={() => cycle(1)} aria-label="Next alternative">
        →
      </button>
      <span className="prototype-badge">PROTOTYPE</span>
    </nav>
  )
}
