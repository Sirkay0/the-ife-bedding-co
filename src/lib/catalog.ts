import { ALL_PRODUCTS } from '@/data/products'
import { brandSlug, startingPrice } from '@/lib/product-helpers'
import type { ShopParams } from '@/lib/shop-params'
import type { Category, Product, ProductVariant } from '@/types/product'

const featuredFirst = (a: Product, b: Product) =>
  Number(b.featured ?? false) - Number(a.featured ?? false)

export function getProductsByCategory(category: Category): Product[] {
  return ALL_PRODUCTS.filter((product) => product.category === category).toSorted(featuredFirst)
}

export function getFeaturedProducts(limit = 4): Product[] {
  return ALL_PRODUCTS.filter((product) => product.featured).slice(0, limit)
}

/** Finds a product by its URL parts. Bedding has no brand in its URL, so `brand` is optional. */
export function getProduct(category: Category, slug: string, brand?: string): Product | undefined {
  return ALL_PRODUCTS.find(
    (product) =>
      product.category === category &&
      product.slug === slug &&
      (brand === undefined || brandSlug(product.brand) === brand),
  )
}

/** URL params for `generateStaticParams`, so every product page is built ahead of time. */
export function getProductParams(category: Category): { brand: string; slug: string }[] {
  return getProductsByCategory(category).map((product) => ({
    brand: brandSlug(product.brand),
    slug: product.slug,
  }))
}

const COMPLEMENTS: Record<Category, Category[]> = {
  mattresses: ['pillows', 'bedding'],
  pillows: ['mattresses', 'bedding'],
  bedding: ['mattresses', 'pillows'],
}

/** "Complete your sleep sanctuary": items from the other categories first, then similar items. */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const complementary = COMPLEMENTS[product.category].flatMap((category) =>
    getProductsByCategory(category).slice(0, 2),
  )
  const similar = getProductsByCategory(product.category).filter((item) => item.id !== product.id)
  return [...complementary, ...similar].slice(0, limit)
}

/** Applies the shop filters, search and sorting. Pure, so it runs on the server. */
export function filterProducts(params: ShopParams): Product[] {
  const tokens = params.q.toLowerCase().split(/\s+/).filter(Boolean)

  const matches = ALL_PRODUCTS.filter((product) => {
    if (params.category !== 'all' && product.category !== params.category) return false
    if (params.brand.length > 0 && !params.brand.includes(product.brand)) return false
    if (params.type.length > 0 && !params.type.includes(product.subType)) return false
    if (tokens.length > 0) {
      const haystack =
        `${product.name} ${product.brand} ${product.subType} ${product.tagline ?? ''}`.toLowerCase()
      if (!tokens.every((token) => haystack.includes(token))) return false
    }
    return true
  })

  switch (params.sort) {
    case 'price-asc':
      return matches.toSorted((a, b) => startingPrice(a) - startingPrice(b))
    case 'price-desc':
      return matches.toSorted((a, b) => startingPrice(b) - startingPrice(a))
    case 'featured':
      return matches.toSorted(featuredFirst)
  }
}

// ─── Variant lookup (used by the cart) ────────────────────────────────────────

type VariantEntry = { product: Product; variant: ProductVariant }
let variantIndex: Map<string, VariantEntry> | undefined

export function getVariantById(variantId: string): VariantEntry | undefined {
  variantIndex ??= new Map(
    ALL_PRODUCTS.flatMap((product) =>
      product.variants.map((variant) => [variant.id, { product, variant }] as const),
    ),
  )
  return variantIndex.get(variantId)
}
