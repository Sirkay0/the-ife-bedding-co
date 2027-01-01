import type { MetadataRoute } from 'next'
import { SITE } from '@/config/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/checkout'] },
    sitemap: new URL('/sitemap.xml', SITE.url).toString(),
  }
}
