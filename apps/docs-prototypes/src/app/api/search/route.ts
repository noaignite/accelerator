import { createFromSource } from 'fumadocs-core/search/server'
import { getVariant, variantLink } from '../../../../scripts/links'
import { source } from '../../../lib/source'

const search = createFromSource(source)

export async function GET(request: Request) {
  const url = new URL(request.url)
  const variant = getVariant(url.searchParams.get('variant'))
  const results = await search.search(url.searchParams.get('query') ?? '')
  return Response.json(
    results.map((result) => ({ ...result, url: variantLink(result.url, variant) })),
  )
}
