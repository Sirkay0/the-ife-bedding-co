import type { MetadataRoute } from 'next'
import { SITE } from '@/config/site'
import { ALL_PRODUCTS } from '@/data/products'
import { productHref } from '@/lib/product-helpers'

// Every public page. Checkout is left out on purpose.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/shop', '/mattresses', '/pillows', '/bedding', ...ALL_PRODUCTS.map(productHref)]
  return paths.map((path) => ({ url: new URL(path, SITE.url).toString() }))
}
