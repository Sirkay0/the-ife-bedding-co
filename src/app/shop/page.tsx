'use client'

import { useState, useMemo, useEffect, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import {
  Star,
  ShoppingBag,
  SlidersHorizontal,
  X,
  ChevronDown,
  ArrowRight,
  Check,
} from 'lucide-react'
import { CoverImage } from '@/components/myImage'
import Navbar from '@/components/homepage/navbar'
import { ALL_PRODUCTS, startingPrice, productHref, getVariantPrimaryImage } from '@/data/products'
import type { Product } from '@/types/product'
import { useCart } from '@/context/CartContext'

// ─── Types ────────────────────────────────────────────────────────────────────

type TopCategory = 'all' | 'mattresses' | 'pillows' | 'bedding'
type BrandLine   = 'Green Earth' | 'Prestige' | 'Vono'
type SpecType    = 'Full Orthopedic' | 'Semi-Orthopedic' | 'Spring' | 'Fibre' | 'Memory Foam' | 'Bedding'
type SortKey     = 'featured' | 'price-asc' | 'price-desc'

// ─── Constants ────────────────────────────────────────────────────────────────

const TOP_TABS: { label: string; value: TopCategory }[] = [
  { label: 'All Products',          value: 'all'        },
  { label: 'Mattresses',            value: 'mattresses' },
  { label: 'Pillows',               value: 'pillows'    },
  { label: 'Bedding & Accessories', value: 'bedding'    },
]

const BRAND_LINES: BrandLine[] = ['Green Earth', 'Prestige', 'Vono']

const SPEC_TYPES: { label: string; value: SpecType }[] = [
  { label: 'Full Orthopedic', value: 'Full Orthopedic' },
  { label: 'Semi-Orthopedic', value: 'Semi-Orthopedic' },
  { label: 'Spring',          value: 'Spring'          },
  { label: 'Fibre',           value: 'Fibre'           },
  { label: 'Memory Foam',     value: 'Memory Foam'     },
  { label: 'Bedding',         value: 'Bedding'         },
]

const SORT_OPTIONS: { label: string; value: SortKey }[] = [
  { label: 'Featured',           value: 'featured'   },
  { label: 'Price: Low to High', value: 'price-asc'  },
  { label: 'Price: High to Low', value: 'price-desc' },
]

const BADGE_STYLES = {
  new:  'bg-muted-sage/20 text-muted-sage border-muted-sage/30',
  top:  'bg-primary/12 text-primary border-primary/25',
  sale: 'bg-accent/20 text-accent-foreground border-accent/30',
}

const BRAND_PILL: Record<BrandLine, string> = {
  'Green Earth': 'bg-muted-sage/15 text-muted-sage',
  'Prestige':    'bg-primary/10 text-primary',
  'Vono':        'bg-dusty-rose/20 text-deep-espresso',
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmt(n: number) {
  return '₦' + n.toLocaleString('en-NG')
}

// ─── Star Rating ──────────────────────────────────────────────────────────────

function StarRating({ rating, count }: { rating: number; count: number }) {
  const stars = Math.round(rating)
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-3 h-3 ${
              i < stars ? 'fill-primary text-primary' : 'fill-muted text-muted-foreground/40'
            }`}
            aria-hidden="true"
          />
        ))}
      </div>
      <span className="text-[11px] text-muted-foreground font-medium">({count.toLocaleString()})</span>
    </div>
  )
}

// ─── Product Card ─────────────────────────────────────────────────────────────

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const minPrice = startingPrice(product)
  const hasMultipleVariants = product.variants.length > 1
  const href = productHref(product)
  const image = product.images[0] || '/product-ortho-mattress.jpg'

  const startingVariant = useMemo(() => {
    if (!product.variants.length) return undefined
    return [...product.variants].sort((a, b) => a.price - b.price)[0]
  }, [product.variants])

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!startingVariant) return
    addItem({
      productId: product.id,
      variantId: startingVariant.id,
      productName: product.name,
      brand: product.brand,
      sizeLabel: startingVariant.sizeLabel,
      dimensions: startingVariant.dimensions,
      thickness: startingVariant.thickness,
      price: startingVariant.price,
      quantity: 1,
      image: getVariantPrimaryImage(product, startingVariant),
      fallbackImage: image,
      slug: product.slug,
    })
  }

  return (
    <article className="group flex flex-col">
      <Link href={href} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-2xl">

        {/* Image */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-muted mb-4">
          <CoverImage
            src={image}
            alt={`${product.name} — ${product.subType}`}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-105"
          />

          {/* Badge */}
          {product.badge && (
            <span className={`
              absolute top-3 left-3 z-10
              inline-flex items-center
              px-2.5 py-1 rounded-full
              text-[10px] font-bold uppercase tracking-[0.14em]
              border backdrop-blur-sm
              ${BADGE_STYLES[product.badge.variant]}
            `}>
              {product.badge.label}
            </span>
          )}

          {/* Variant count pill */}
          {hasMultipleVariants && (
            <span className="
              absolute top-3 right-3 z-10
              bg-deep-espresso/85 text-cloud-dancer
              px-2.5 py-1 rounded-full
              text-[10px] font-semibold
            ">
              {product.variants.length} sizes
            </span>
          )}

          {/* Quick Add overlay */}
          <div className="
            absolute inset-x-3 bottom-3 z-10
            translate-y-2 opacity-0
            group-hover:translate-y-0 group-hover:opacity-100
            transition-all duration-300 ease-out
          ">
            <button
              type="button"
              aria-label={`Quick add ${product.name} to cart`}
              onClick={handleQuickAdd}
              className="
                w-full flex items-center justify-center gap-2
                bg-deep-espresso/90 backdrop-blur-md text-cloud-dancer
                py-3 rounded-xl
                text-[12px] font-semibold tracking-wide
                hover:bg-deep-espresso
                transition-colors duration-150
              "
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
              {hasMultipleVariants ? `Quick Add (${startingVariant?.sizeLabel})` : 'Add to Cart'}
            </button>
          </div>
        </div>

        {/* Copy */}
        <div className="space-y-1.5">
          {/* Brand pill */}
          <span className={`inline-block text-[10px] font-bold uppercase tracking-[0.14em] px-2 py-0.5 rounded-full ${BRAND_PILL[product.brand]}`}>
            {product.brand}
          </span>

          {product.rating && product.reviewCount ? (
            <StarRating rating={product.rating} count={product.reviewCount} />
          ) : null}

          <h3 className="
            font-sans text-[15px] font-semibold leading-snug
            text-foreground group-hover:text-primary
            transition-colors duration-150
          ">
            {product.name}
          </h3>

          <p className="text-[12px] text-muted-foreground font-medium leading-snug">
            {product.subType}{hasMultipleVariants ? ` · ${product.variants.length} size options` : ` · ${product.variants[0]?.sizeLabel ?? 'Standard'}`}
          </p>

          {/* Price */}
          <div className="flex items-baseline gap-1.5 pt-0.5">
            {hasMultipleVariants && (
              <span className="text-[11px] text-muted-foreground font-medium">
                Starting from
              </span>
            )}
            <span className="text-[15px] font-bold text-foreground">{fmt(minPrice)}</span>
          </div>
        </div>
      </Link>
    </article>
  )
}

// ─── Filter Checkbox Row ──────────────────────────────────────────────────────

function FilterCheckbox({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <button
      onClick={onChange}
      className="flex items-center gap-2.5 py-1.5 w-full text-left group"
    >
      <span className={`
        flex-shrink-0 w-4 h-4 rounded border
        flex items-center justify-center
        transition-colors duration-150
        ${checked
          ? 'bg-primary border-primary text-primary-foreground'
          : 'border-border bg-background group-hover:border-primary/50'
        }
      `}>
        {checked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
      </span>
      <span className={`text-[13px] font-medium transition-colors ${checked ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
        {label}
      </span>
    </button>
  )
}

// ─── Filter Panel (shared by sidebar and drawer) ──────────────────────────────

function FilterPanel({
  brands,
  specs,
  activeBrands,
  activeSpecs,
  onToggleBrand,
  onToggleSpec,
  onClearAll,
}: {
  brands: BrandLine[]
  specs: typeof SPEC_TYPES
  activeBrands: Set<BrandLine>
  activeSpecs: Set<SpecType>
  onToggleBrand: (b: BrandLine) => void
  onToggleSpec: (s: SpecType) => void
  onClearAll: () => void
}) {
  const hasFilters = activeBrands.size > 0 || activeSpecs.size > 0

  return (
    <div className="space-y-6">

      {/* Clear all */}
      {hasFilters && (
        <button
          onClick={onClearAll}
          className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary hover:text-primary/80 transition-colors"
        >
          Clear all filters
        </button>
      )}

      {/* Brand Line */}
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground mb-3">
          Brand Line
        </p>
        <div className="space-y-0.5">
          {brands.map((b) => (
            <FilterCheckbox
              key={b}
              label={b}
              checked={activeBrands.has(b)}
              onChange={() => onToggleBrand(b)}
            />
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-border" />

      {/* Spec / Firmness */}
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground mb-3">
          Type / Spec
        </p>
        <div className="space-y-0.5">
          {specs.map(({ label, value }) => (
            <FilterCheckbox
              key={value}
              label={label}
              checked={activeSpecs.has(value)}
              onChange={() => onToggleSpec(value)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Mobile Filter Drawer ─────────────────────────────────────────────────────

function MobileFilterDrawer({
  open,
  onClose,
  ...filterProps
}: {
  open: boolean
  onClose: () => void
} & React.ComponentProps<typeof FilterPanel>) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <div
        onClick={onClose}
        className={`
          fixed inset-0 z-40 bg-deep-espresso/50 backdrop-blur-sm
          transition-opacity duration-300
          ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
      />

      <aside
        className={`
          fixed bottom-0 left-0 right-0 z-50
          bg-cloud-dancer rounded-t-3xl
          shadow-[0_-24px_64px_rgba(43,29,24,0.18)]
          transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]
          ${open ? 'translate-y-0' : 'translate-y-full'}
          max-h-[82svh] flex flex-col
        `}
      >
        <div className="flex justify-center pt-3 pb-1 shrink-0">
          <span className="w-10 h-1 bg-border rounded-full" />
        </div>

        <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
          <span className="font-heading text-[18px] font-semibold text-deep-espresso">Filters</span>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Close filters"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 flex-1">
          <FilterPanel {...filterProps} />
        </div>

        <div className="px-6 py-5 border-t border-border shrink-0">
          <button
            onClick={onClose}
            className="
              w-full bg-primary text-primary-foreground
              py-3.5 rounded-full
              text-[14px] font-semibold tracking-wide
              hover:bg-primary/90 transition-colors
              shadow-[0_4px_24px_rgba(200,107,83,0.28)]
            "
          >
            Show Results
          </button>
        </div>
      </aside>
    </>
  )
}

// ─── Sort Dropdown ────────────────────────────────────────────────────────────

function SortDropdown({
  value,
  onChange,
}: {
  value: SortKey
  onChange: (v: SortKey) => void
}) {
  const [open, setOpen] = useState(false)
  const current = SORT_OPTIONS.find((o) => o.value === value)!

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="
          flex items-center gap-2
          border border-border rounded-full
          px-4 py-2
          text-[13px] font-medium text-foreground
          hover:border-foreground transition-colors
          bg-background
        "
      >
        <span>{current.label}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="
            absolute right-0 top-[calc(100%+6px)] z-20
            w-48 bg-cloud-dancer
            border border-border rounded-2xl
            shadow-[0_12px_40px_rgba(43,29,24,0.14)]
            overflow-hidden
            animate-[fadeIn_0.15s_ease]
          ">
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => { onChange(opt.value); setOpen(false) }}
                className={`
                  w-full flex items-center justify-between
                  px-4 py-3 text-[13px] font-medium
                  hover:bg-muted transition-colors text-left
                  ${value === opt.value ? 'text-primary' : 'text-foreground'}
                `}
              >
                {opt.label}
                {value === opt.value && <Check className="w-3.5 h-3.5 text-primary" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

function ShopContent() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get('category') as TopCategory | null

  const [activeTab,    setActiveTab]    = useState<TopCategory>(
    initialCategory === 'mattresses' || initialCategory === 'pillows' || initialCategory === 'bedding'
      ? initialCategory
      : 'all'
  )
  const [activeBrands, setActiveBrands] = useState<Set<BrandLine>>(new Set())
  const [activeSpecs,  setActiveSpecs]  = useState<Set<SpecType>>(new Set())
  const [sortKey,      setSortKey]      = useState<SortKey>('featured')
  const [drawerOpen,   setDrawerOpen]   = useState(false)

  useEffect(() => {
    if (initialCategory && ['mattresses', 'pillows', 'bedding'].includes(initialCategory)) {
      setActiveTab(initialCategory as TopCategory)
    }
  }, [initialCategory])

  const visibleSpecs = useMemo(() => {
    if (activeTab === 'pillows') return SPEC_TYPES.filter(s => s.value === 'Fibre' || s.value === 'Memory Foam')
    if (activeTab === 'bedding') return SPEC_TYPES.filter(s => s.value === 'Bedding')
    if (activeTab === 'mattresses') return SPEC_TYPES.filter(s => s.value !== 'Fibre' && s.value !== 'Memory Foam' && s.value !== 'Bedding')
    return SPEC_TYPES
  }, [activeTab])

  const handleTabChange = (tab: TopCategory) => {
    setActiveTab(tab)
    setActiveSpecs(new Set())
  }

  const toggleBrand = (b: BrandLine) => {
    setActiveBrands(prev => {
      const next = new Set(prev)
      next.has(b) ? next.delete(b) : next.add(b)
      return next
    })
  }

  const toggleSpec = (s: SpecType) => {
    setActiveSpecs(prev => {
      const next = new Set(prev)
      next.has(s) ? next.delete(s) : next.add(s)
      return next
    })
  }

  const clearAll = () => {
    setActiveBrands(new Set())
    setActiveSpecs(new Set())
  }

  const displayedProducts = useMemo(() => {
    let list = ALL_PRODUCTS

    if (activeTab !== 'all')   list = list.filter(p => p.category === activeTab)
    if (activeBrands.size > 0) list = list.filter(p => activeBrands.has(p.brand))
    if (activeSpecs.size > 0)  list = list.filter(p => activeSpecs.has(p.subType as SpecType))

    if (sortKey === 'featured')   list = [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    if (sortKey === 'price-asc')  list = [...list].sort((a, b) => startingPrice(a) - startingPrice(b))
    if (sortKey === 'price-desc') list = [...list].sort((a, b) => startingPrice(b) - startingPrice(a))

    return list
  }, [activeTab, activeBrands, activeSpecs, sortKey])

  const hasFilters = activeBrands.size > 0 || activeSpecs.size > 0
  const activeFilterCount = activeBrands.size + activeSpecs.size

  const filterPanelProps = {
    brands: BRAND_LINES,
    specs: visibleSpecs,
    activeBrands,
    activeSpecs,
    onToggleBrand: toggleBrand,
    onToggleSpec: toggleSpec,
    onClearAll: clearAll,
  }

  return (
    <>
      <Navbar />

      <main className="bg-background min-h-screen">

        {/* ── Page Hero Header ────────────────────────────────────────────── */}
        <section className="bg-cloud-dancer border-b border-border">
          <div className="max-w-[1320px] mx-auto px-5 xl:px-8 pt-14 pb-10 lg:pt-16 lg:pb-12">

            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground mb-3">
              The Ife Bedding Co.
            </p>
            <h1 className="font-heading text-[36px] sm:text-[44px] lg:text-[52px] font-semibold leading-[1.08] tracking-[-0.02em] text-foreground mb-3">
              Our{' '}
              <span className="
                relative inline-block
                before:absolute before:-bottom-1 before:left-0 before:w-full before:h-[3px]
                before:bg-gradient-to-r before:from-primary before:to-accent
                before:rounded-full
              ">
                Collections
              </span>
            </h1>
            <p className="text-[15px] text-muted-foreground max-w-[520px] leading-relaxed mb-8">
              Green Earth, Prestige & Vono — every mattress, pillow, and bedding piece we carry, in one place.
            </p>

            {/* ── Top Category Tabs ── */}
            <div className="flex items-center gap-2 flex-wrap">
              {TOP_TABS.map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => handleTabChange(tab.value)}
                  className={`
                    px-5 py-2.5 rounded-full text-[13px] font-semibold
                    border transition-all duration-200
                    ${activeTab === tab.value
                      ? 'bg-primary text-primary-foreground border-primary shadow-[0_2px_12px_rgba(200,107,83,0.28)]'
                      : 'bg-transparent text-foreground border-border hover:border-foreground hover:bg-foreground/5'
                    }
                  `}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ── Main Content: Sidebar + Grid ────────────────────────────────── */}
        <div className="max-w-[1320px] mx-auto px-5 xl:px-8 py-10 lg:py-14">
          <div className="flex gap-10 xl:gap-14 items-start">

            {/* ── SIDEBAR — desktop only ── */}
            <aside className="hidden lg:block w-[220px] xl:w-[240px] shrink-0 sticky top-28 self-start">
              <div className="flex items-center justify-between mb-6">
                <span className="font-heading text-[17px] font-semibold text-foreground">Filters</span>
                {hasFilters && (
                  <button
                    onClick={clearAll}
                    className="text-[11px] font-semibold text-primary hover:text-primary/80 transition-colors uppercase tracking-[0.1em]"
                  >
                    Clear
                  </button>
                )}
              </div>

              <FilterPanel {...filterPanelProps} />
            </aside>

            {/* ── RIGHT COLUMN ── */}
            <div className="flex-1 min-w-0">

              {/* Toolbar: result count + mobile filter + sort */}
              <div className="flex items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setDrawerOpen(true)}
                    className="
                      lg:hidden
                      flex items-center gap-2
                      border border-border rounded-full
                      px-4 py-2
                      text-[13px] font-medium text-foreground
                      hover:border-foreground transition-colors
                      relative
                    "
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    Filters
                    {activeFilterCount > 0 && (
                      <span className="
                        absolute -top-1.5 -right-1.5
                        min-w-[18px] h-[18px] px-1
                        bg-primary text-primary-foreground
                        text-[9px] font-bold rounded-full
                        flex items-center justify-center
                      ">
                        {activeFilterCount}
                      </span>
                    )}
                  </button>

                  <p className="text-[13px] text-muted-foreground font-medium">
                    <span className="text-foreground font-semibold">{displayedProducts.length}</span>
                    {' '}products
                  </p>
                </div>

                <SortDropdown value={sortKey} onChange={setSortKey} />
              </div>

              {/* Active filter chips */}
              {hasFilters && (
                <div className="flex items-center gap-2 flex-wrap mb-6">
                  {[...activeBrands].map(b => (
                    <button
                      key={b}
                      onClick={() => toggleBrand(b)}
                      className="
                        flex items-center gap-1.5
                        bg-primary/10 text-primary
                        border border-primary/20
                        px-3 py-1 rounded-full
                        text-[11px] font-semibold uppercase tracking-[0.1em]
                        hover:bg-primary/20 transition-colors
                      "
                    >
                      {b}
                      <X className="w-3 h-3" />
                    </button>
                  ))}
                  {[...activeSpecs].map(s => (
                    <button
                      key={s}
                      onClick={() => toggleSpec(s)}
                      className="
                        flex items-center gap-1.5
                        bg-muted text-muted-foreground
                        border border-border
                        px-3 py-1 rounded-full
                        text-[11px] font-semibold uppercase tracking-[0.1em]
                        hover:bg-muted/80 transition-colors
                      "
                    >
                      {s}
                      <X className="w-3 h-3" />
                    </button>
                  ))}
                </div>
              )}

              {/* Product Grid */}
              {displayedProducts.length > 0 ? (
                <div className="
                  grid gap-5
                  grid-cols-2
                  sm:grid-cols-2
                  md:grid-cols-3
                  xl:grid-cols-4
                ">
                  {displayedProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-5">
                    <SlidersHorizontal className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <h3 className="font-heading text-[20px] font-semibold text-foreground mb-2">
                    No products found
                  </h3>
                  <p className="text-[14px] text-muted-foreground mb-6 max-w-[280px]">
                    Try adjusting your filters or browsing all categories.
                  </p>
                  <button
                    onClick={clearAll}
                    className="
                      flex items-center gap-2
                      bg-primary text-primary-foreground
                      px-6 py-3 rounded-full
                      text-[13px] font-semibold
                      hover:bg-primary/90 transition-colors
                    "
                  >
                    Clear filters <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Mobile Drawer ── */}
        <MobileFilterDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          {...filterPanelProps}
        />

      </main>
    </>
  )
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <ShopContent />
    </Suspense>
  )
}
