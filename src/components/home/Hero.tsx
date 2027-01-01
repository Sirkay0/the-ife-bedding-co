import { ArrowRight, BadgeCheck, MessageCircle, Truck } from 'lucide-react'
import Link from 'next/link'
import { ProductImage } from '@/components/ProductImage'
import { buttonVariants } from '@/components/ui/button'
import { SITE } from '@/config/site'
import { getProduct } from '@/lib/catalog'
import { formatNaira } from '@/lib/format'
import { cheapestVariant, productHref } from '@/lib/product-helpers'
import { ProductBadge } from '@/components/product/ProductBadge'

const TRUST_SIGNALS = [
  { icon: BadgeCheck, label: 'Genuine Green Earth, Prestige & Vono' },
  { icon: Truck, label: 'Nationwide Delivery' },
  { icon: MessageCircle, label: 'Order on WhatsApp' },
] as const

// The mattress shown on the photo, and the size whose price is displayed.
const SPOTLIGHT = { slug: 'majestic', brand: 'vono', variantId: 'maj-6x6x10' } as const

export function Hero() {
  const spotlight = getProduct('mattresses', SPOTLIGHT.slug, SPOTLIGHT.brand)
  const spotlightVariant =
    spotlight?.variants.find((variant) => variant.id === SPOTLIGHT.variantId) ??
    (spotlight ? cheapestVariant(spotlight) : undefined)

  return (
    <section
      id="hero"
      aria-label={`${SITE.name} hero`}
      className="relative w-full overflow-hidden bg-background"
    >
      {/* Two columns on lg and up: copy (7/12) and image (5/12). Stacked on phones, image first. */}
      <div className="mx-auto max-w-[1320px] px-5 xl:px-8">
        <div className="grid min-h-[calc(100svh-112px)] gap-0 lg:min-h-[88svh] lg:grid-cols-12">
          {/* Copy column */}
          <div className="flex flex-col justify-center pb-12 pt-16 lg:col-span-7 lg:pb-0 lg:pr-10 lg:pt-0 xl:col-span-6 xl:pr-16">
            <p className="mb-8 inline-flex items-center gap-2 self-start text-[12px] font-medium text-warm-taupe">
              <Truck className="h-3.5 w-3.5 text-baked-clay" aria-hidden="true" />
              Nationwide delivery · Showroom in Ogun State
            </p>

            <h1 className="mb-6 font-heading text-[40px] font-semibold leading-[1.08] tracking-[-0.02em] text-foreground sm:text-[52px] lg:text-[56px] xl:text-[64px]">
              Bring the 5-star hotel{' '}
              <span className="relative inline-block before:absolute before:-bottom-1 before:left-0 before:h-[3px] before:w-full before:rounded-full before:bg-gradient-to-r before:from-baked-clay before:to-dusty-rose">
                experience
              </span>{' '}
              home.
            </h1>

            <p className="mb-10 max-w-[480px] text-[16px] leading-[1.72] text-warm-taupe sm:text-[17px]">
              Premium orthopedic mattresses, breathable cotton bedsheets, and plush duvets curated
              for your <span className="font-medium text-foreground">deepest rest.</span>
            </p>

            <div className="mb-14 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
              <Link
                href="/shop"
                className={buttonVariants({ size: 'lg', className: 'group/cta gap-3 duration-300' })}
              >
                Shop the Collection
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/cta:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/mattresses"
                className={buttonVariants({ variant: 'outline', size: 'lg', className: 'px-7' })}
              >
                Explore Mattresses
              </Link>
            </div>

            <ul className="flex flex-col gap-5 border-t border-warm-taupe/20 pt-8 sm:flex-row sm:gap-8">
              {TRUST_SIGNALS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-muted-sage/30 bg-muted-sage/18">
                    <Icon className="h-3.5 w-3.5 text-muted-sage" aria-hidden="true" />
                  </span>
                  <span className="text-[12.5px] font-medium leading-snug text-foreground/75">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Image column */}
          <div className="relative order-first -mx-5 flex items-center justify-center lg:order-last lg:col-span-5 lg:mx-0 lg:-mr-8 xl:col-span-6 xl:-mr-16">
            <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[600px]">
              {/* Soft decorative blobs */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-[380px] w-[380px] rounded-full bg-muted-sage/12 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-8 -left-8 h-[260px] w-[260px] rounded-full bg-dusty-rose/15 blur-3xl"
              />

              {/* Image frame: rounded on the left edge only on large screens */}
              <div className="relative h-full w-full overflow-hidden rounded-2xl border border-warm-taupe/15 shadow-[0_32px_80px_rgba(43,29,24,0.18)] lg:rounded-l-[2.5rem] lg:rounded-r-none">
                {/* The largest image on the page: the only one that should preload. */}
                <ProductImage
                  src="/hero-bedroom.jpg"
                  alt="A serene luxury bedroom with a rattan bed frame, linen sheets and a throw in warm earth tones"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  preload
                  className="object-center"
                />

                {/* Blends the photo into the page background */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/30 via-transparent to-transparent"
                />

                {/* Floating product card */}
                {spotlight && spotlightVariant && (
                  <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-warm-taupe/25 bg-background/92 p-4 shadow-[0_8px_32px_rgba(43,29,24,0.14)] backdrop-blur-md sm:right-auto sm:w-[260px]">
                    {spotlight.badge && (
                      <ProductBadge badge={spotlight.badge} className="mb-2 px-2.5 tracking-[0.16em]" />
                    )}

                    <h3 className="mb-0.5 font-heading text-[15px] font-semibold leading-snug text-foreground">
                      {spotlight.name}
                    </h3>
                    <p className="mb-3 text-[12px] text-warm-taupe">
                      {spotlight.subType} · {spotlightVariant.sizeLabel}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-[16px] font-bold text-foreground">
                        {formatNaira(spotlightVariant.price)}
                      </span>
                      <Link
                        href={productHref(spotlight)}
                        className="flex items-center gap-1.5 rounded-full bg-baked-clay px-3.5 py-2 text-[11px] font-semibold text-cloud-dancer transition-colors hover:bg-baked-clay-dark"
                      >
                        Shop <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                )}

                {/* Delivery badge */}
                <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-deep-espresso/88 px-3 py-1.5 text-[11px] font-semibold text-cloud-dancer backdrop-blur-sm">
                  <Truck className="h-3 w-3 text-muted-sage" aria-hidden="true" />
                  Nationwide Delivery
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint (desktop) */}
      <div
        aria-hidden="true"
        className="hidden items-center justify-center gap-2 pb-6 text-[11px] font-medium uppercase tracking-[0.2em] text-warm-taupe/60 lg:flex"
      >
        <span className="block h-6 w-px bg-gradient-to-b from-transparent to-warm-taupe/40" />
        Scroll to explore
      </div>
    </section>
  )
}
