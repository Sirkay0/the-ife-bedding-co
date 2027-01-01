import {
  Award,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  ThermometerSnowflake,
  Truck,
  type LucideIcon,
} from 'lucide-react'
import { Breadcrumbs, type Crumb } from '@/components/product/Breadcrumbs'
import { ProductGallery } from '@/components/product/ProductGallery'
import { ProductTabs, type ProductTab } from '@/components/product/ProductTabs'
import { PurchasePanel } from '@/components/product/PurchasePanel'
import { RelatedProducts } from '@/components/product/RelatedProducts'
import { JsonLd } from '@/components/seo/JsonLd'
import { ADDRESS_LINE, SITE } from '@/config/site'
import { getRelatedProducts } from '@/lib/catalog'
import { productHref } from '@/lib/product-helpers'
import { breadcrumbJsonLd, productJsonLd } from '@/lib/seo'
import { shopHref } from '@/lib/shop-params'
import { CATEGORY_LABEL } from '@/lib/taxonomy'
import { warrantyLabel } from '@/lib/variants'
import type { HighlightIcon, Product } from '@/types/product'

const HIGHLIGHT_ICONS: Record<HighlightIcon, LucideIcon> = {
  shield: ShieldCheck,
  flake: ThermometerSnowflake,
  sparkle: Sparkles,
  layers: Layers,
}

/** The firmness bar: 1–3 plush, 4–6 medium, 7–8 semi-orthopedic, 9–10 full orthopedic. */
function FirmnessGauge({ score, label }: { score: number; label: string }) {
  const position = Math.min(97, Math.max(3, (score / 10) * 100))

  return (
    <div className="mt-2 flex flex-col gap-4 rounded-2xl border border-border bg-muted/60 p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            <Award className="h-4 w-4 text-primary" aria-hidden="true" />
            Sleep Ergonomics & Firmness Scale
          </h2>
          <p className="mt-0.5 text-sm font-semibold text-foreground">{label}</p>
        </div>
        <div className="text-right">
          <span className="font-heading text-2xl font-bold text-primary">{score}</span>
          <span className="text-xs font-medium text-muted-foreground"> / 10</span>
        </div>
      </div>

      <div className="space-y-1.5" role="img" aria-label={`Firmness ${score} out of 10: ${label}`}>
        <div className="relative flex h-2.5 w-full overflow-hidden rounded-full bg-border">
          <div className="w-[30%] bg-dusty-rose/40" />
          <div className="w-[30%] bg-muted-sage/50" />
          <div className="w-[20%] bg-primary/60" />
          <div className="w-[20%] bg-primary" />
          <div
            className="absolute bottom-0 top-0 -ml-1.5 w-3 rounded-full border-2 border-cloud-dancer bg-deep-espresso shadow-md"
            style={{ left: `${position}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-medium tracking-tight text-muted-foreground">
          <span>Plush Soft</span>
          <span>Medium</span>
          <span>Semi-Ortho</span>
          <span className="font-bold text-foreground">Full Ortho</span>
        </div>
      </div>
    </div>
  )
}

const CARE_TIPS = [
  'Rotate head-to-toe every 3 months for uniform settling.',
  'Pair with a waterproof Mackintosh protector to keep the cover clean.',
  'Use on a solid platform or a properly spaced slatted bed base.',
]

function buildTabs(product: Product): ProductTab[] {
  const specifications: [string, string][] = [
    ['Brand', product.brand],
    ['Category', CATEGORY_LABEL[product.category]],
    ['Type / Spec', product.subType],
    ...Object.entries(product.specifications ?? {}),
  ]

  return [
    {
      id: 'description',
      label: 'Description',
      content: <p>{product.description}</p>,
    },
    {
      id: 'specs',
      label: 'Specifications',
      content: (
        <dl className="divide-y divide-border/60">
          {specifications.map(([key, value]) => (
            <div key={key} className="flex justify-between gap-4 py-2.5">
              <dt className="w-1/3 shrink-0 font-medium text-foreground">{key}</dt>
              <dd className="w-2/3 text-right">{value}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      id: 'delivery',
      label: 'Shipping',
      content: (
        <div className="space-y-3 py-1">
          <p>{product.deliveryInfo ?? SITE.delivery.summary}</p>
          <div className="flex items-start gap-2.5 rounded-xl border border-border bg-cloud-dancer p-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <span className="block font-bold text-foreground">Visit our showroom</span>
              {ADDRESS_LINE}. {SITE.contact.hours}.
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'warranty',
      label: 'Warranty & Care',
      content: (
        <div className="space-y-3 py-1">
          {product.warrantyInfo && <p>{product.warrantyInfo}</p>}
          {product.category === 'mattresses' && (
            <ul className="list-disc space-y-1.5 pl-4">
              {CARE_TIPS.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          )}
        </div>
      ),
    },
  ]
}

export function ProductPage({ product }: { product: Product }) {
  const categoryHref = `/${product.category}`
  const crumbs: Crumb[] = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/shop' },
    { name: CATEGORY_LABEL[product.category], href: categoryHref },
    { name: product.brand, href: shopHref({ brand: [product.brand] }, categoryHref) },
    { name: product.name },
  ]

  const warranty = product.category === 'mattresses' ? warrantyLabel(product) : undefined

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-[1360px] px-4 py-6 pb-24 focus:outline-none sm:px-6 lg:px-8 lg:py-10 lg:pb-10"
    >
      <JsonLd data={productJsonLd(product)} />
      <JsonLd
        data={breadcrumbJsonLd(
          crumbs.map((crumb) => ({ name: crumb.name, href: crumb.href ?? productHref(product) })),
        )}
      />

      <Breadcrumbs items={crumbs} />

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        {/* Left: photos, firmness, highlights */}
        <div className="flex flex-col gap-4 sm:gap-6 lg:sticky lg:top-24 lg:col-span-7">
          <ProductGallery
            images={product.images}
            name={product.name}
            caption={product.brand}
            subType={product.subType}
            warranty={warranty}
          />

          {product.firmnessScore !== undefined && (
            <FirmnessGauge
              score={product.firmnessScore}
              label={product.firmnessLabel ?? product.subType}
            />
          )}

          {product.keyHighlights && product.keyHighlights.length > 0 && (
            <ul className="grid grid-cols-2 gap-3 sm:gap-4">
              {product.keyHighlights.map((highlight) => {
                const Icon = HIGHLIGHT_ICONS[highlight.icon]
                return (
                  <li
                    key={highlight.title}
                    className="flex flex-col gap-1.5 rounded-xl border border-border/80 bg-cloud-dancer p-4"
                  >
                    <div className="flex items-center gap-2 text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <h3 className="font-sans text-xs font-bold text-foreground">{highlight.title}</h3>
                    </div>
                    <p className="text-[11.5px] leading-relaxed text-muted-foreground">
                      {highlight.description}
                    </p>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {/* Right: title, purchase options, details */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
            {product.brand} Line
          </p>

          <div>
            <h1 className="font-heading text-3xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-4xl">
              {product.name}
            </h1>
            {product.tagline && (
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.tagline}</p>
            )}
          </div>

          {/* key= makes a different product start with fresh selections */}
          <PurchasePanel key={product.id} product={product} />

          <ul className="grid grid-cols-3 gap-2 border-y border-border py-4 text-center">
            <li className="flex flex-col items-center gap-1 p-2">
              <Truck className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="text-[11px] font-bold text-foreground">Nationwide</span>
              <span className="text-[10px] leading-tight text-muted-foreground">Delivery across Nigeria</span>
            </li>
            <li className="flex flex-col items-center gap-1 border-x border-border p-2">
              <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="text-[11px] font-bold text-foreground">Genuine Brand</span>
              <span className="text-[10px] leading-tight text-muted-foreground">{warrantyLabel(product)}</span>
            </li>
            <li className="flex flex-col items-center gap-1 p-2">
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="text-[11px] font-bold text-foreground">Showroom</span>
              <span className="text-[10px] leading-tight text-muted-foreground">
                {SITE.contact.address.state}
              </span>
            </li>
          </ul>

          <ProductTabs tabs={buildTabs(product)} />
        </div>
      </div>

      <RelatedProducts products={getRelatedProducts(product)} />
    </main>
  )
}
