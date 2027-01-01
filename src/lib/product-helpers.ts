import type { Brand, Product, ProductVariant } from '@/types/product'

export const FALLBACK_PRODUCT_IMAGE = '/product-ortho-mattress.jpg'

/** "Green Earth" -> "green-earth" (used in URLs). */
export function brandSlug(brand: Brand): string {
  return brand.toLowerCase().replaceAll(' ', '-')
}

/** Canonical URL of a product page. */
export function productHref(product: Product): string {
  switch (product.category) {
    case 'mattresses':
      return `/mattresses/${brandSlug(product.brand)}/${product.slug}`
    case 'pillows':
      return `/pillows/${brandSlug(product.brand)}/${product.slug}`
    case 'bedding':
      return `/bedding/${product.slug}`
  }
}

export function cheapestVariant(product: Product): ProductVariant | undefined {
  return product.variants.reduce<ProductVariant | undefined>(
    (best, variant) => (best === undefined || variant.price < best.price ? variant : best),
    undefined,
  )
}

export function startingPrice(product: Product): number {
  return cheapestVariant(product)?.price ?? 0
}

export function productImage(product: Product): string {
  return product.images[0] ?? FALLBACK_PRODUCT_IMAGE
}
