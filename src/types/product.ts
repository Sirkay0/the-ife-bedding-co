// src/types/product.ts — types only
export type Category = 'mattresses' | 'pillows' | 'bedding'
export type Brand = 'Green Earth' | 'Prestige' | 'Vono'
export type SubType =
  | 'Full Orthopedic' | 'Semi-Orthopedic' | 'Spring'
  | 'Fibre' | 'Memory Foam' | 'Bedding'
export type HighlightIcon = 'shield' | 'flake' | 'sparkle' | 'layers'

export interface ProductVariant {
  id: string
  sizeLabel: string
  dimensions: string
  thickness: string
  price: number // whole naira
  image?: string
  images?: string[]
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
  badge?: { label: string; variant: 'new' | 'top' | 'sale' }
  firmnessScore?: number
  firmnessLabel?: string
  keyHighlights?: { title: string; description: string; icon: HighlightIcon }[]
  specifications?: Record<string, string>
  warrantyInfo?: string
  deliveryInfo?: string
  tagline?: string
  rating?: number
  reviewCount?: number
}


