'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { Star, ShoppingBag, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { CoverImage } from '@/components/myImage'
import { getFeaturedProducts, startingPrice } from '@/data/products'
import type { Product } from '@/types/product'

// ─── Helpers ──────────────────────────────────────────────────────────────────

const BADGE_STYLES = {
  new:  'bg-muted-sage/20  text-muted-sage  border-muted-sage/30',
  top:  'bg-primary/12    text-primary      border-primary/25',
  sale: 'bg-accent/20     text-accent-foreground border-accent/30',
}

function formatNaira(amount: number) {
  return '₦' + amount.toLocaleString('en-NG')
}

function StarRating({ rating, count }: { rating: number; count: number }) {
  const stars = Math.round(rating)
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-3 h-3 ${
              i < stars
                ? 'fill-primary text-primary'
                : 'fill-muted text-muted-foreground/40'
            }`}
            aria-hidden="true"
          />
        ))}
      </div>
      <span className="text-[11px] text-muted-foreground font-medium">
        ({count.toLocaleString()})
      </span>
    </div>
  )
}

// ─── Build href from product ──────────────────────────────────────────────────

function productHref(p: Product): string {
  if (p.category === 'mattresses') return `/mattresses/${p.brand.toLowerCase().replace(/ /g, '-')}/${p.slug}`
  if (p.category === 'pillows') return `/pillows/${p.brand.toLowerCase().replace(/ /g, '-')}/${p.slug}`
  return `/bedding/${p.slug}`
}

// ─── Product Card ─────────────────────────────────────────────────────────────

function ProductCard({ product }: { product: Product }) {
  const minPrice = startingPrice(product)
  const hasMultipleVariants = product.variants.length > 1
  const href = productHref(product)

  return (
    <article className="group flex-none w-[72vw] sm:w-auto">
      <Link href={href} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-2xl">

        {/* ── Image container ── */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-muted mb-4">

          <CoverImage
            src={product.images[0] || '/product-ortho-mattress.jpg'}
            alt={`${product.name} — ${product.subType}`}
            sizes="(max-width: 640px) 72vw, (max-width: 1024px) 50vw, 25vw"
            className="
              transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]
              group-hover:scale-105
            "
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

          {/* Quick Add overlay */}
          <div className="
            absolute inset-x-3 bottom-3 z-10
            translate-y-2 opacity-0
            group-hover:translate-y-0 group-hover:opacity-100
            transition-all duration-300 ease-out
          ">
            <button
              aria-label={`Quick view ${product.name}`}
              onClick={(e) => e.preventDefault()}
              className="
                w-full flex items-center justify-center gap-2
                bg-foreground/90 backdrop-blur-md text-background
                py-3 rounded-xl
                text-[12px] font-semibold tracking-wide
                hover:bg-foreground
                transition-colors duration-150
              "
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
              View Product
            </button>
          </div>
        </div>

        {/* ── Card copy ── */}
        <div className="space-y-1.5">
          {product.rating && product.reviewCount ? (
            <StarRating rating={product.rating} count={product.reviewCount} />
          ) : null}

          {/* Brand tag */}
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-warm-taupe">
            {product.brand} · {product.subType}
          </p>

          <h3 className="
            font-sans text-[15px] font-semibold leading-snug
            text-foreground group-hover:text-primary
            transition-colors duration-150
          ">
            {product.name}
          </h3>

          {/* Price row */}
          <div className="flex items-baseline gap-2 pt-0.5">
            <span className="text-[15px] font-bold text-foreground">
              {hasMultipleVariants ? 'From ' : ''}{formatNaira(minPrice)}
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}

// ─── Best Sellers Section ─────────────────────────────────────────────────────

export default function BestSellers() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const featured = getFeaturedProducts(4)

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return
    const cardW = el.querySelector('article')?.clientWidth ?? 280
    el.scrollBy({ left: dir === 'left' ? -(cardW + 16) : (cardW + 16), behavior: 'smooth' })
  }

  return (
    <section
      id="best-sellers"
      aria-labelledby="bestsellers-heading"
      className="w-full bg-muted/50 py-20 lg:py-28"
    >
      <div className="max-w-[1320px] mx-auto px-5 xl:px-8">

        {/* ── Section Header ── */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 lg:mb-14">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground mb-3">
              Customer Favourites
            </p>
            <h2
              id="bestsellers-heading"
              className="
                font-heading
                text-[32px] sm:text-[38px] lg:text-[44px]
                font-semibold leading-[1.1] tracking-[-0.02em]
                text-foreground
              "
            >
              Our Best{' '}
              <span className="
                relative inline-block
                before:absolute before:-bottom-1 before:left-0 before:w-full before:h-[2px]
                before:bg-gradient-to-r before:from-primary before:to-accent
                before:rounded-full
              ">
                Sellers
              </span>
            </h2>
          </div>

          {/* Desktop controls */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/shop"
              className="
                inline-flex items-center gap-2 shrink-0
                text-[13px] font-semibold text-muted-foreground
                hover:text-foreground transition-colors duration-150
                border-b border-transparent hover:border-foreground pb-0.5
                mr-2
              "
            >
              View all products <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={() => scroll('left')}
              aria-label="Scroll left"
              className="
                lg:hidden
                w-9 h-9 rounded-full border border-border
                flex items-center justify-center
                text-muted-foreground hover:text-foreground hover:border-foreground
                transition-all
              "
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              aria-label="Scroll right"
              className="
                lg:hidden
                w-9 h-9 rounded-full border border-border
                flex items-center justify-center
                text-muted-foreground hover:text-foreground hover:border-foreground
                transition-all
              "
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Product Grid / Carousel */}
        <div
          ref={scrollRef}
          className="
            flex gap-4
            overflow-x-auto scroll-smooth scrollbar-hide
            sm:grid sm:grid-cols-2 sm:overflow-visible
            lg:grid-cols-4
            pb-2 sm:pb-0
          "
        >
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Mobile: View All + arrows row */}
        <div className="mt-8 sm:hidden flex items-center gap-3">
          <Link
            href="/shop"
            className="
              flex-1 flex items-center justify-center gap-2
              border border-border text-foreground
              py-3.5 rounded-full
              text-[14px] font-medium
              hover:border-foreground hover:bg-foreground/5
              transition-all duration-200
            "
          >
            View all products <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            onClick={() => scroll('left')}
            aria-label="Scroll left"
            className="
              w-12 h-12 rounded-full border border-border shrink-0
              flex items-center justify-center
              text-muted-foreground hover:text-foreground hover:border-foreground
              transition-all
            "
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            aria-label="Scroll right"
            className="
              w-12 h-12 rounded-full border border-border shrink-0
              flex items-center justify-center
              text-muted-foreground hover:text-foreground hover:border-foreground
              transition-all
            "
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  )
}
