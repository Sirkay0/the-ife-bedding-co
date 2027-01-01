import Link from 'next/link'
import { ProductImage } from '@/components/ProductImage'
import { ProductBadge } from '@/components/product/ProductBadge'
import { QuickAddButton } from '@/components/product/QuickAddButton'
import { RatingStars } from '@/components/product/RatingStars'
import { formatNaira } from '@/lib/format'
import { productHref, productImage, startingPrice } from '@/lib/product-helpers'
import type { Brand, Product } from '@/types/product'

const BRAND_PILL: Record<Brand, string> = {
  'Green Earth': 'bg-muted-sage/15 text-muted-sage',
  Prestige: 'bg-primary/10 text-primary',
  Vono: 'bg-dusty-rose/20 text-deep-espresso',
}

/** The card used in the shop grid. */
export function ProductCard({ product }: { product: Product }) {
  const sizeCount = product.variants.length
  const hasManySizes = sizeCount > 1
  const href = productHref(product)
  // Only single-size products can be added without choosing a size first.
  const quickAddVariant = hasManySizes ? undefined : product.variants[0]

  return (
    <article className="group relative flex flex-col">
      {/* Image */}
      <div className="relative mb-4 aspect-[4/5] w-full overflow-hidden rounded-2xl bg-muted">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
          <ProductImage
            src={productImage(product)}
            alt=""
            sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
            className="transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-105 motion-reduce:transition-none"
          />
        </Link>

        {product.badge && (
          <ProductBadge badge={product.badge} className="pointer-events-none absolute left-3 top-3 z-10" />
        )}

        {hasManySizes && (
          <span className="pointer-events-none absolute right-3 top-3 z-10 rounded-full bg-deep-espresso/85 px-2.5 py-1 text-[10px] font-semibold text-cloud-dancer">
            {sizeCount} sizes
          </span>
        )}

        {quickAddVariant && (
          <div className="absolute inset-x-3 bottom-3 z-10 translate-y-2 opacity-0 transition-all duration-300 ease-out focus-within:translate-y-0 focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100">
            <QuickAddButton variantId={quickAddVariant.id} name={product.name} />
          </div>
        )}
      </div>

      {/* Copy */}
      <Link
        href={href}
        className="block space-y-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <span
          className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] ${BRAND_PILL[product.brand]}`}
        >
          {product.brand}
        </span>

        {product.rating && product.reviewCount ? (
          <RatingStars rating={product.rating} count={product.reviewCount} />
        ) : null}

        <h3 className="font-sans text-[15px] font-semibold leading-snug text-foreground transition-colors duration-150 group-hover:text-primary">
          {product.name}
        </h3>

        <p className="text-[12px] font-medium leading-snug text-muted-foreground">
          {product.subType}
          {hasManySizes
            ? ` · ${sizeCount} size options`
            : ` · ${product.variants[0]?.sizeLabel ?? 'Standard'}`}
        </p>

        <p className="flex items-baseline gap-1.5 pt-0.5">
          {hasManySizes && (
            <span className="text-[11px] font-medium text-muted-foreground">Starting from</span>
          )}
          <span className="text-[15px] font-bold text-foreground">
            {formatNaira(startingPrice(product))}
          </span>
        </p>
      </Link>
    </article>
  )
}
