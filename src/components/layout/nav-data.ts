import { ALL_PRODUCTS } from '@/data/products'
import { getProduct } from '@/lib/catalog'
import { productHref } from '@/lib/product-helpers'
import { BRANDS } from '@/lib/taxonomy'
import type { Category, Product } from '@/types/product'

export interface NavLink {
  label: string
  href: string
  badge?: string
}

export interface NavColumn {
  heading: string
  links: NavLink[]
}

export interface NavItem {
  label: string
  href: string
  columns: NavColumn[]
  /** Small line at the bottom of the desktop mega menu. */
  note?: string
}

// "Prestige Apex" -> "Apex". The brand is already the column heading.
function toLink(product: Product): NavLink {
  return {
    label: product.name.replace(`${product.brand} `, ''),
    href: productHref(product),
    badge: product.badge?.label,
  }
}

function brandColumns(category: Category): NavColumn[] {
  return BRANDS.map((brand) => ({
    heading: `${brand} Line`,
    links: ALL_PRODUCTS.filter(
      (product) => product.category === category && product.brand === brand,
    ).map(toLink),
  })).filter((column) => column.links.length > 0)
}

function beddingLinks(slugs: string[]): NavLink[] {
  return slugs.flatMap((slug) => {
    const product = getProduct('bedding', slug)
    return product ? [toLink(product)] : []
  })
}

/** The menus are built from the catalog, so a new product appears in the menu automatically. */
export function getNavItems(): NavItem[] {
  return [
    {
      label: 'Mattresses',
      href: '/mattresses',
      columns: brandColumns('mattresses'),
      note: '10-Year Warranty',
    },
    {
      label: 'Pillows',
      href: '/pillows',
      columns: brandColumns('pillows'),
    },
    {
      label: 'Bedding & Accessories',
      href: '/bedding',
      columns: [
        { heading: 'Bedding', links: beddingLinks(['bedsheets', 'duvets', 'bedcovers']) },
        { heading: 'Protectors & Toppers', links: beddingLinks(['mackintosh', 'mattress-toppers']) },
      ],
    },
  ]
}

const QUICK_BEDDING = [
  ['Bedsheets', 'bedsheets'],
  ['Duvets', 'duvets'],
  ['Bedcovers', 'bedcovers'],
  ['Mackintosh', 'mackintosh'],
  ['Mattress Toppers', 'mattress-toppers'],
] as const

/** The small row of shortcuts under the main navigation (desktop only). */
export function getQuickLinks(): NavLink[] {
  return [
    { label: 'Mattresses', href: '/mattresses' },
    { label: 'Pillows', href: '/pillows' },
    ...QUICK_BEDDING.flatMap(([label, slug]) => {
      const product = getProduct('bedding', slug)
      return product ? [{ label, href: productHref(product) }] : []
    }),
    { label: 'All Products', href: '/shop' },
  ]
}
