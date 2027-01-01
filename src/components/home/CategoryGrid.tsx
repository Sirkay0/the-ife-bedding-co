import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { ProductImage } from '@/components/ProductImage'
import { SectionHeading } from '@/components/SectionHeading'
import { buttonVariants } from '@/components/ui/button'
import { getProductsByCategory } from '@/lib/catalog'

// Static card content. The badge text is counted from the catalog in CategoryGrid().
const CATEGORIES = [
  {
    id: 'mattresses',
    label: 'Mattresses',
    tagline: 'Green Earth, Prestige & Vono: full orthopedic to spring, every sleep style covered.',
    href: '/mattresses',
    image: '/category-mattress.jpg',
    imageAlt: 'A premium orthopedic mattress with quilted fabric on a solid bed frame in a warm-toned bedroom.',
    gradient: 'from-deep-espresso/70 via-deep-espresso/30 to-transparent',
    unit: 'Models',
  },
  {
    id: 'pillows',
    label: 'Pillows',
    tagline: 'Fibre, memory, executive & more: the right pillow for every neck.',
    href: '/pillows',
    image: '/category-pillows.jpg',
    imageAlt: 'A stack of sleep pillows in ivory and warm taupe on a natural bedsheet.',
    gradient: 'from-warm-taupe/70 via-warm-taupe/25 to-transparent',
    unit: 'Styles',
  },
  {
    id: 'bedding',
    label: 'Bedding & Accessories',
    tagline: 'Bedsheets, duvets, bedcovers, Mackintosh protectors & mattress toppers.',
    href: '/bedding',
    image: '/category-bedding.jpg',
    imageAlt: 'A neatly dressed bed with crisp sheets, a duvet cover and a mattress protector.',
    gradient: 'from-baked-clay/65 via-baked-clay/25 to-transparent',
    unit: 'Items',
  },
] as const

type CategoryCardProps = (typeof CATEGORIES)[number] & { badge: string }

function CategoryCard({ label, tagline, href, image, imageAlt, gradient, badge }: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      {/* 3:4 portrait image */}
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        <ProductImage
          src={image}
          alt={imageAlt}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 33vw, 400px"
          className="transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-105 motion-reduce:transition-none"
        />

        {/* Bottom-up gradient so the text is readable */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${gradient}`}
        />

        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <span className="mb-3 inline-flex items-center rounded-full border border-cloud-dancer/25 bg-cloud-dancer/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-cloud-dancer backdrop-blur-sm">
            {badge}
          </span>

          <h3 className="mb-1.5 font-heading text-[22px] font-semibold leading-tight text-cloud-dancer sm:text-[24px]">
            {label}
          </h3>

          <p className="mb-4 max-w-[240px] text-[13px] font-medium leading-snug text-cloud-dancer/75">
            {tagline}
          </p>

          <div className="inline-flex items-center gap-2 border-b border-cloud-dancer/50 pb-0.5 text-[13px] font-semibold text-cloud-dancer transition-all duration-200 group-hover:gap-3 group-hover:border-cloud-dancer">
            Shop Now
            <ArrowRight
              className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </Link>
  )
}

export function CategoryGrid() {
  return (
    <section
      id="shop-by-category"
      aria-labelledby="category-section-heading"
      className="w-full bg-background py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 xl:px-8">
        <SectionHeading
          id="category-section-heading"
          eyebrow="Curated for You"
          before="Shop by "
          highlight="Category"
          action={{ href: '/shop', label: 'View all products' }}
        />

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {CATEGORIES.map((category) => (
            <li key={category.id}>
              <CategoryCard
                {...category}
                badge={`${getProductsByCategory(category.id).length} ${category.unit}`}
              />
            </li>
          ))}
        </ul>

        {/* Phones: full-width button (the header link is hidden on small screens) */}
        <div className="mt-8 sm:hidden">
          <Link
            href="/shop"
            className={buttonVariants({
              variant: 'outline',
              className: 'w-full border-border py-3.5 text-[14px]',
            })}
          >
            View all products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
