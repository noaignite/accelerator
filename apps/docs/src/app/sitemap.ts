import type { MetadataRoute } from 'next'
import packageJson from '../../package.json'
import { source } from '../lib/source'

export default function sitemap(): MetadataRoute.Sitemap {
  return source.getPages().map((page) => ({
    url: new URL(`${page.url.replace(/\/$/, '')}/`, packageJson.homepage).href,
  }))
}
