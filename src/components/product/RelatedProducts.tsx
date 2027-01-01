import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { ProductImage } from '@/components/ProductImage'
import { formatNaira } from '@/lib/format'
import { productHref, productImage, startingPrice } from '@/lib/product-helpers'
import type { Product } from '@/types/product'

export function RelatedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null

  return (
    <section
      aria-labelledby="related-heading"
      className="mt-16 border-t border-border pt-12 sm:mt-24"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Curated Recommendations
          </p>
          <h2
            id="related-heading"
            className="font-heading text-2xl font-semibold text-foreground sm:text-3xl"
          >
            Complete Your Sleep Sanctuary
          </h2>
        </div>
        <Link
          href="/shop"
          className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
        >
          Explore Full Catalog <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <ul className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
        {products.map((item) => (
          <li key={item.id}>
            <Link
              href={productHref(item)}
              className="group flex h-full flex-col rounded-2xl border border-border bg-cloud-dancer p-3 shadow-sm transition-all hover:border-primary/50"
            >
              <div className="relative mb-3 aspect-[4/3] overflow-hidden rounded-xl bg-muted">
                <ProductImage
                  src={productImage(item)}
                  alt=""
                  sizes="250px"
                  className="transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                />
                {item.badge && (
                  <span className="absolute left-2 top-2 rounded-full bg-deep-espresso px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-cloud-dancer">
                    {item.badge.label}
                  </span>
                )}
              </div>
              <h3 className="truncate text-xs font-bold text-foreground transition-colors group-hover:text-primary">
                {item.name}
              </h3>
              <span className="mt-0.5 truncate text-[11px] text-muted-foreground">
                {item.brand} · {item.subType}
              </span>
              <span className="mt-2 text-xs font-bold text-foreground">
                {item.variants.length > 1 ? 'From ' : ''}
                {formatNaira(startingPrice(item))}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
