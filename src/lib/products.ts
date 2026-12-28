// src/lib/products.ts
import type { Product, ProductVariant } from '@/types/product'

const FALLBACK_IMAGE = '/product-ortho-mattress.jpg'

export function startingPrice(product: Product): number {
  return product.variants.length
    ? Math.min(...product.variants.map((v) => v.price))
    : 0
}

export function getVariantPrimaryImage(product: Product, variant?: ProductVariant): string {
  return variant?.image || variant?.images?.[0] || product.images[0] || FALLBACK_IMAGE
}

// The Set removes duplicates and keeps order: variant photos first, then product photos
export function getVariantGalleryImages(product: Product, variant?: ProductVariant): string[] {
  const images = new Set<string>()
  for (const src of [variant?.image, ...(variant?.images ?? []), ...product.images]) {
    if (src) images.add(src)
  }
  return images.size ? [...images] : [FALLBACK_IMAGE]
}