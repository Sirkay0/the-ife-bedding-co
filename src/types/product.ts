// ─── Core Product Types for The Ife Bedding Co. ──────────────────────────────

export interface ProductVariant {
  id: string         // e.g. "sv-6x7x12"
  sizeLabel: string  // e.g. "6×7 ft"
  dimensions: string // e.g. '6ft × 7ft (72" × 84")'
  thickness: string  // e.g. "12 inches"
  price: number      // in Naira, no kobo
  image?: string     // dedicated photo for this specific size/thickness variant
  images?: string[]  // optional dedicated gallery images for this variant
}

export interface Product {
  id: string
  slug: string
  name: string
  category: 'mattresses' | 'pillows' | 'bedding'
  brand: 'Green Earth' | 'Prestige' | 'Vono'
  subType: string   // "Full Orthopedic" | "Semi-Orthopedic" | "Spring" | "Fibre" | "Memory Foam" | "Bedding"
  description: string
  images: string[]
  variants: ProductVariant[]
  featured?: boolean
  badge?: { label: string; variant: 'new' | 'top' | 'sale' }
  // PDP extras
  firmnessScore?: number  // 1–10
  firmnessLabel?: string
  keyHighlights?: { title: string; description: string; icon: string }[]
  specifications?: Record<string, string>
  warrantyInfo?: string
  deliveryInfo?: string
  tagline?: string
  rating?: number
  reviewCount?: number
}

// Utility — cheapest variant price
export function startingPrice(product: Product): number {
  if (!product.variants.length) return 0
  return Math.min(...product.variants.map((v) => v.price))
}

// Utility — primary image for a variant with seamless fallback to parent product image
export function getVariantPrimaryImage(product: Product, variant?: ProductVariant): string {
  return (
    variant?.image ||
    variant?.images?.[0] ||
    product.images[0] ||
    '/product-ortho-mattress.jpg'
  )
}

// Utility — gallery images ordered with the active variant's photo(s) first, followed by parent images
export function getVariantGalleryImages(product: Product, variant?: ProductVariant): string[] {
  const variantPhotos: string[] = []
  if (variant?.image) variantPhotos.push(variant.image)
  if (variant?.images?.length) {
    for (const src of variant.images) {
      if (src && !variantPhotos.includes(src)) variantPhotos.push(src)
    }
  }

  const combined = [...variantPhotos]
  for (const src of product.images) {
    if (src && !combined.includes(src)) combined.push(src)
  }

  return combined.length > 0 ? combined : ['/product-ortho-mattress.jpg']
}
