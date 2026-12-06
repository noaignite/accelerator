'use client'

import { useRouter } from 'next/navigation'
import { variantLink } from '../../scripts/links'

export function ApiPicker({
  title,
  links,
  slug,
  packageSlug,
}: {
  title: string
  links: { name: string; url: string }[]
  slug: string
  packageSlug: string
}) {
  const router = useRouter()
  return (
    <label className="nav2-api-picker">
      <span>Jump to API</span>
      <select
        aria-label={`${title} API`}
        value={slug.startsWith(packageSlug) ? `/prototype/${slug}` : ''}
        onChange={(event) => router.push(variantLink(event.target.value, 'workbench'))}
      >
        <option value="" disabled>
          Choose an API…
        </option>
        <option value={`/prototype/${packageSlug}`}>Overview & installation</option>
        {links.map((link) => (
          <option key={link.url} value={link.url}>
            {link.name}
          </option>
        ))}
      </select>
    </label>
  )
}
