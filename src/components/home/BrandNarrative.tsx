import { Armchair, Medal, Wind } from 'lucide-react'
import Link from 'next/link'
import { ProductImage } from '@/components/ProductImage'
import { buttonVariants } from '@/components/ui/button'
import { ADDRESS_LINE, SITE } from '@/config/site'
import { MAP_URL } from '@/lib/maps'
import { BRANDS } from '@/lib/taxonomy'

const PILLARS = [
  {
    number: '01',
    icon: Armchair,
    heading: 'Support that fits how you sleep',
    body: 'From full orthopedic to semi-orthopedic and spring mattresses, choose the firmness that suits your body and your sleeping position.',
  },
  {
    number: '02',
    icon: Wind,
    heading: 'Made with warm nights in mind',
    body: 'Breathable quilted fabrics and lighter cotton bedding help you stay comfortable through Nigeria’s warm seasons.',
  },
  {
    number: '03',
    icon: Medal,
    heading: 'Backed by a warranty',
    body: 'Our mattresses come with a manufacturer warranty, so you can buy with confidence.',
  },
] as const

const FACTS = [
  { value: '24 hrs', label: 'Open Hours' },
  { value: String(BRANDS.length), label: 'Trusted Brands' },
  { value: 'Nationwide', label: 'Delivery Available' },
] as const

function PillarRow({ number, icon: Icon, heading, body }: (typeof PILLARS)[number]) {
  return (
    <li className="flex gap-5 border-b border-border pb-8 last:border-b-0 last:pb-0">
      {/* Number + icon */}
      <div className="flex shrink-0 flex-col items-center gap-2 pt-1">
        <span className="text-[11px] font-bold uppercase tabular-nums tracking-[0.18em] text-muted-foreground/50">
          {number}
        </span>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
          <Icon className="h-[18px] w-[18px] text-primary" aria-hidden="true" />
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="mb-2 font-heading text-[18px] font-semibold leading-snug tracking-[-0.01em] text-foreground sm:text-[20px]">
          {heading}
        </h3>
        <p className="text-[14px] leading-[1.72] text-muted-foreground sm:text-[15px]">{body}</p>
      </div>
    </li>
  )
}

export function BrandNarrative() {
  return (
    <section
      id="brand-narrative"
      aria-labelledby="brand-narrative-heading"
      className="w-full overflow-hidden bg-background py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 xl:px-8">
        {/* Editorial headline */}
        <div className="mb-14 lg:mb-20">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
            Why {SITE.name}
          </p>
          <h2
            id="brand-narrative-heading"
            className="max-w-[720px] font-heading text-[32px] font-semibold leading-[1.08] tracking-[-0.025em] text-foreground sm:text-[40px] lg:text-[52px]"
          >
            Sleep isn’t a luxury.{' '}
            <span className="relative inline-block text-primary before:absolute before:-bottom-1 before:left-0 before:h-[2px] before:w-full before:rounded-full before:bg-gradient-to-r before:from-primary before:to-accent">
              It’s a foundation.
            </span>
          </h2>
        </div>

        {/* Asymmetric split: sticky image (5/12) and feature rows (7/12) */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Image column */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-border shadow-[0_24px_64px_rgba(43,29,24,0.14)] lg:rounded-[2rem]">
              <ProductImage
                src="/brand-narrative.jpg"
                alt="Crisp cotton sheets on a made bed beside an open louvred window, a rattan nightstand and a tropical plant"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-top"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/10 via-transparent to-transparent"
              />

              {/* Floating caption */}
              <div className="absolute inset-x-4 bottom-4 rounded-xl border border-border bg-background/88 px-4 py-3 backdrop-blur-md">
                <p className="mb-0.5 font-heading text-[13px] font-semibold leading-snug text-foreground">
                  “Designed for Nigeria’s warmth.”
                </p>
                <p className="text-[11px] font-medium text-muted-foreground">
                  Mattresses · Pillows · Bedding
                </p>
              </div>
            </div>

            {/* Facts */}
            <dl className="mt-4 grid grid-cols-3 gap-3">
              {FACTS.map(({ value, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center rounded-xl bg-muted p-3 text-center"
                >
                  <dd className="order-first font-heading text-[16px] font-semibold leading-none text-foreground">
                    {value}
                  </dd>
                  <dt className="mt-1 text-[10.5px] font-medium leading-snug text-muted-foreground">
                    {label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          {/* Feature rows */}
          <div className="flex flex-col gap-8 lg:col-span-7">
            <ol className="flex flex-col gap-8">
              {PILLARS.map((pillar) => (
                <PillarRow key={pillar.number} {...pillar} />
              ))}
            </ol>

            <div className="flex flex-col gap-4 pt-4 sm:flex-row">
              <Link
                href="/shop"
                className={buttonVariants({
                  size: 'lg',
                  className:
                    'shadow-[0_4px_24px_rgba(200,107,83,0.28)] hover:shadow-[0_6px_32px_rgba(200,107,83,0.42)] duration-300',
                })}
              >
                Shop Our Range
              </Link>
              <Link
                href="/mattresses"
                className={buttonVariants({
                  variant: 'outline',
                  size: 'lg',
                  className: 'border-border px-7',
                })}
              >
                Explore Mattresses
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Showroom band */}
      <div className="mt-20 bg-foreground lg:mt-28">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-6 px-5 py-12 lg:flex-row lg:items-center lg:py-14 xl:px-8">
          <p className="max-w-[560px] font-heading text-[20px] font-semibold leading-snug tracking-[-0.015em] text-background sm:text-[24px] lg:text-[28px]">
            Come and feel the difference before you buy.
          </p>
          <div className="flex shrink-0 items-center gap-4">
            <div aria-hidden="true" className="hidden h-px w-10 bg-primary lg:block" />
            <div>
              <p className="text-[13px] font-semibold leading-snug text-background/90">
                Visit our showroom
              </p>
              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-0.5 block text-[11px] font-medium text-background/60 underline-offset-4 transition-colors hover:text-background hover:underline"
              >
                {ADDRESS_LINE}
              </a>
              <p className="mt-0.5 text-[11px] font-medium text-background/50">
                {SITE.contact.hours}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
