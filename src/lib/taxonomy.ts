import type { Brand, Category, SubType } from '@/types/product'

export const BRANDS = ['Green Earth', 'Prestige', 'Vono'] as const satisfies readonly Brand[]

export const SUB_TYPES = [
  'Full Orthopedic',
  'Semi-Orthopedic',
  'Spring',
  'Fibre',
  'Memory Foam',
  'Bedding',
] as const satisfies readonly SubType[]

export const SHOP_CATEGORIES = ['all', 'mattresses', 'pillows', 'bedding'] as const
export type ShopCategory = (typeof SHOP_CATEGORIES)[number]

export const SORTS = ['featured', 'price-asc', 'price-desc'] as const
export type SortKey = (typeof SORTS)[number]

export const CATEGORY_LABEL: Record<Category, string> = {
  mattresses: 'Mattresses',
  pillows: 'Pillows',
  bedding: 'Bedding & Accessories',
}

export const SHOP_TAB_LABEL: Record<ShopCategory, string> = {
  all: 'All Products',
  ...CATEGORY_LABEL,
}

export const SORT_LABEL: Record<SortKey, string> = {
  featured: 'Featured',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
}

/** Which "Type / Spec" filters make sense for each tab. */
export const SUB_TYPES_BY_CATEGORY: Record<ShopCategory, readonly SubType[]> = {
  all: SUB_TYPES,
  mattresses: ['Full Orthopedic', 'Semi-Orthopedic', 'Spring'],
  pillows: ['Fibre', 'Memory Foam'],
  bedding: ['Bedding'],
}
