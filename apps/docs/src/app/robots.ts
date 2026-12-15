import type { MetadataRoute } from 'next'
import packageJson from '../../package.json'

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${packageJson.homepage}/sitemap.xml` }
}
