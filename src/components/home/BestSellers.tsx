import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { ProductImage } from '@/components/ProductImage'
import { ProductBadge } from '@/components/product/ProductBadge'
import { RatingStars } from '@/components/product/RatingStars'
import { SectionHeading } from '@/components/SectionHeading'
import { buttonVariants } from '@/components/ui/button'
import { ScrollButtons } from '@/components/home/ScrollButtons'
import { getFeaturedProducts } from '@/lib/catalog'
import { formatNaira } from '@/lib/format'
import { productHref, productImage, startingPrice } from '@/lib/product-helpers'
import type { Product } from '@/types/product'

const LIST_ID = 'best-sellers-list'

function BestSellerCard({ product }: { product: Product }) {
  const hasManySizes = product.variants.length > 1

  return (
    <li className="w-[72vw] shrink-0 sm:w-auto">
      <Link
        href={productHref(product)}
        className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <div className="relative mb-4 aspect-[4/5] w-full overflow-hidden rounded-2xl bg-muted">
          <ProductImage
            src={productImage(product)}
            alt={`${product.name}: ${product.subType}`}
            sizes="(max-width: 640px) 72vw, (max-width: 1024px) 50vw, 25vw"
            className="transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-105 motion-reduce:transition-none"
          />
          {product.badge && <ProductBadge badge={product.badge} className="absolute left-3 top-3 z-10" />}
        </div>

        <div className="space-y-1.5">
          {product.rating && product.reviewCount ? (
            <RatingStars rating={product.rating} count={product.reviewCount} />
          ) : null}

          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-warm-taupe">
            {product.brand} · {product.subType}
          </p>

          <h3 className="font-sans text-[15px] font-semibold leading-snug text-foreground transition-colors duration-150 group-hover:text-primary">
            {product.name}
          </h3>

          <p className="pt-0.5 text-[15px] font-bold text-foreground">
            {hasManySizes && 'From '}
            {formatNaira(startingPrice(product))}
          </p>
        </div>
      </Link>
    </li>
  )
}

export function BestSellers() {
  const featured = getFeaturedProducts(4)

  return (
    <section
      id="best-sellers"
      aria-labelledby="bestsellers-heading"
      className="w-full bg-muted/50 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 xl:px-8">
        <SectionHeading
          id="bestsellers-heading"
          eyebrow="Customer Favourites"
          before="Our Best "
          highlight="Sellers"
          action={{ href: '/shop', label: 'View all products' }}
        />

        {/* Phones: swipe sideways. Tablets and up: a grid. */}
        <ul
          id={LIST_ID}
          className="scrollbar-hide flex gap-4 overflow-x-auto scroll-smooth pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4"
        >
          {featured.map((product) => (
            <BestSellerCard key={product.id} product={product} />
          ))}
        </ul>

        {/* Phones: "View all" plus previous / next buttons */}
        <div className="mt-8 flex items-center gap-3 sm:hidden">
          <Link
            href="/shop"
            className={buttonVariants({
              variant: 'outline',
              className: 'min-w-0 flex-1 whitespace-normal border-border px-4 py-3.5 text-center text-[14px]',
            })}
          >
            View all products <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <ScrollButtons targetId={LIST_ID} />
        </div>
      </div>
    </section>
  )
}
