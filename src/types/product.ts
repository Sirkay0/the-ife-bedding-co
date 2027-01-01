// Types only. Helper functions live in `@/lib/product-helpers` and `@/lib/catalog`.

export type Category = 'mattresses' | 'pillows' | 'bedding'
export type Brand = 'Green Earth' | 'Prestige' | 'Vono'
export type SubType =
  | 'Full Orthopedic'
  | 'Semi-Orthopedic'
  | 'Spring'
  | 'Fibre'
  | 'Memory Foam'
  | 'Bedding'
export type HighlightIcon = 'shield' | 'flake' | 'sparkle' | 'layers'

export interface ProductVariant {
  id: string // e.g. "sv-6x7x12". Must be unique across the whole catalog.
  sizeLabel: string // e.g. "6×7 ft"
  dimensions: string // e.g. '6ft × 7ft (72" × 84")'
  thickness: string // e.g. "12 inches"
  price: number // whole naira
  image?: string
  images?: string[]
}

export interface ProductBadge {
  label: string
  variant: 'new' | 'top' | 'sale'
}

export interface ProductHighlight {
  title: string
  description: string
  icon: HighlightIcon
}

export interface Product {
  id: string
  slug: string
  name: string
  category: Category
  brand: Brand
  subType: SubType
  description: string
  images: string[]
  variants: ProductVariant[]
  featured?: boolean
  badge?: ProductBadge
  firmnessScore?: number // 1–10
  firmnessLabel?: string
  keyHighlights?: ProductHighlight[]
  specifications?: Record<string, string>
  warrantyInfo?: string
  deliveryInfo?: string // overrides the site-wide delivery text when set
  tagline?: string
  // Only show ratings when they come from real customer reviews.
  rating?: number
  reviewCount?: number
}
