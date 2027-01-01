import { ArrowRight, SlidersHorizontal, X } from 'lucide-react'
import Link from 'next/link'
import { ProductCard } from '@/components/product/ProductCard'
import { FilterPanel } from '@/components/shop/FilterPanel'
import { MobileFilters } from '@/components/shop/MobileFilters'
import { SortSelect } from '@/components/shop/SortSelect'
import { buttonVariants } from '@/components/ui/button'
import { SITE } from '@/config/site'
import { filterProducts } from '@/lib/catalog'
import { shopHref, type ShopParams } from '@/lib/shop-params'
import { SHOP_CATEGORIES, SHOP_TAB_LABEL } from '@/lib/taxonomy'

interface CatalogViewProps {
  /** Already validated. `category` is 'all' on /shop, or the category of the current category page. */
  params: ShopParams
  /** /shop, /mattresses, /pillows or /bedding */
  basePath: string
  heading: string
  intro: string
}

const TAB_PATH = {
  all: '/shop',
  mattresses: '/mattresses',
  pillows: '/pillows',
  bedding: '/bedding',
} as const

const chipClass =
  'flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors'

export function CatalogView({ params, basePath, heading, intro }: CatalogViewProps) {
  const products = filterProducts(params)
  const hasFilters = params.brand.length > 0 || params.type.length > 0
  const hasChips = hasFilters || params.q !== ''

  // Links never repeat the category: it is part of the path.
  const href = (next: Partial<ShopParams>) => shopHref({ ...params, ...next, category: 'all' }, basePath)

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-background focus:outline-none">
      {/* Page header */}
      <section className="border-b border-border bg-cloud-dancer">
        <div className="mx-auto max-w-[1320px] px-5 pb-10 pt-14 lg:pb-12 lg:pt-16 xl:px-8">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
            {SITE.name}
          </p>
          <h1 className="mb-3 font-heading text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] text-foreground sm:text-[44px] lg:text-[52px]">
            {heading}
          </h1>
          <p className="mb-8 max-w-[520px] text-[15px] leading-relaxed text-muted-foreground">{intro}</p>

          {/* Category tabs: each is a real page */}
          <nav aria-label="Product categories" className="flex flex-wrap items-center gap-2">
            {SHOP_CATEGORIES.map((tab) => {
              const active = (basePath === '/shop' ? 'all' : params.category) === tab
              return (
                <Link
                  key={tab}
                  href={TAB_PATH[tab]}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full border px-5 py-2.5 text-[13px] font-semibold transition-all duration-200 ${
                    active
                      ? 'border-primary bg-primary text-primary-foreground shadow-[0_2px_12px_rgba(200,107,83,0.28)]'
                      : 'border-border bg-transparent text-foreground hover:border-foreground hover:bg-foreground/5'
                  }`}
                >
                  {SHOP_TAB_LABEL[tab]}
                </Link>
              )
            })}
          </nav>
        </div>
      </section>

      {/* Sidebar + results */}
      <div className="mx-auto max-w-[1320px] px-5 py-10 lg:py-14 xl:px-8">
        <div className="flex items-start gap-10 xl:gap-14">
          {/* Sidebar (desktop) */}
          <aside
            aria-label="Filters"
            className="sticky top-28 hidden w-[220px] shrink-0 self-start lg:block xl:w-[240px]"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-heading text-[17px] font-semibold text-foreground">Filters</h2>
              {hasFilters && (
                <Link
                  href={href({ brand: [], type: [] })}
                  className="text-[11px] font-semibold uppercase tracking-[0.1em] text-primary transition-colors hover:text-primary/80"
                >
                  Clear
                </Link>
              )}
            </div>
            <FilterPanel params={params} basePath={basePath} idPrefix="side" />
          </aside>

          {/* Results */}
          <div className="min-w-0 flex-1">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
              <div className="flex items-center gap-3">
                <MobileFilters params={params} basePath={basePath} />
                <p className="text-[13px] font-medium text-muted-foreground" aria-live="polite">
                  <span className="font-semibold text-foreground">{products.length}</span>{' '}
                  {products.length === 1 ? 'product' : 'products'}
                </p>
              </div>
              <SortSelect params={params} basePath={basePath} />
            </div>

            {/* Active filters: each chip is a link that removes it */}
            {hasChips && (
              <ul className="mb-6 flex flex-wrap items-center gap-2" aria-label="Active filters">
                {params.q !== '' && (
                  <li>
                    <Link
                      href={href({ q: '' })}
                      aria-label={`Remove search for ${params.q}`}
                      className={`${chipClass} border-border bg-muted text-muted-foreground hover:bg-muted/80`}
                    >
                      Search: “{params.q}”
                      <X className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </li>
                )}
                {params.brand.map((brand) => (
                  <li key={brand}>
                    <Link
                      href={href({ brand: params.brand.filter((item) => item !== brand) })}
                      aria-label={`Remove filter ${brand}`}
                      className={`${chipClass} border-primary/20 bg-primary/10 text-primary hover:bg-primary/20`}
                    >
                      {brand}
                      <X className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
                {params.type.map((type) => (
                  <li key={type}>
                    <Link
                      href={href({ type: params.type.filter((item) => item !== type) })}
                      aria-label={`Remove filter ${type}`}
                      className={`${chipClass} border-border bg-muted text-muted-foreground hover:bg-muted/80`}
                    >
                      {type}
                      <X className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {products.length > 0 ? (
              <ul className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4">
                {products.map((product) => (
                  <li key={product.id}>
                    <ProductCard product={product} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                  <SlidersHorizontal className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
                </div>
                <h2 className="mb-2 font-heading text-[20px] font-semibold text-foreground">
                  No products found
                </h2>
                <p className="mb-6 max-w-[280px] text-[14px] text-muted-foreground">
                  Try adjusting your filters or browsing all categories.
                </p>
                <Link
                  href={href({ brand: [], type: [], q: '' })}
                  className={buttonVariants({ size: 'default', className: 'text-[13px]' })}
                >
                  Clear filters <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
