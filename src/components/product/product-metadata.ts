import type { Metadata } from 'next'
import { metaDescription } from '@/lib/seo'
import { productHref } from '@/lib/product-helpers'
import type { Product } from '@/types/product'

export function productMetadata(product: Product): Metadata {
  const description = metaDescription(product.description)
  return {
    title: product.name,
    description,
    alternates: { canonical: productHref(product) },
    openGraph: {
      title: product.name,
      description,
      type: 'website',
      images: product.images.slice(0, 1),
    },
  }
}
