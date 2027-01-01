import { SITE } from '@/config/site'
import { productHref, startingPrice } from '@/lib/product-helpers'
import type { Product } from '@/types/product'

const absolute = (path: string) => new URL(path, SITE.url).toString()

/** Structured data for Google. It deliberately contains no ratings or stock claims. */
export function productJsonLd(product: Product) {
  const prices = product.variants.map((variant) => variant.price)
  const low = prices.length ? Math.min(...prices) : startingPrice(product)
  const high = prices.length ? Math.max(...prices) : low
  const url = absolute(productHref(product))

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images.map(absolute),
    brand: { '@type': 'Brand', name: product.brand },
    category: product.category,
    url,
    offers:
      prices.length > 1
        ? {
            '@type': 'AggregateOffer',
            priceCurrency: 'NGN',
            lowPrice: low,
            highPrice: high,
            offerCount: prices.length,
            url,
          }
        : { '@type': 'Offer', priceCurrency: 'NGN', price: low, url },
  }
}

export function breadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absolute(item.href),
    })),
  }
}

/** A search-engine friendly description: one sentence, about 155 characters at most. */
export function metaDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`
}
