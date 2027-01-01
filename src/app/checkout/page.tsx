import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckoutClient } from '@/components/checkout/CheckoutClient'
import { SITE } from '@/config/site'

export const metadata: Metadata = {
  title: 'Checkout',
  robots: { index: false, follow: false },
}

export default function CheckoutPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-[1280px] px-5 py-10 focus:outline-none lg:py-14 xl:px-8"
    >
      <Link
        href="/shop"
        className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to Collections
      </Link>

      <div className="mb-10 border-b border-border pb-6">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
          {SITE.name}
        </p>
        <h1 className="font-heading text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-[44px]">
          Complete Your{' '}
          <span className="relative inline-block before:absolute before:-bottom-1 before:left-0 before:h-[2px] before:w-full before:rounded-full before:bg-gradient-to-r before:from-primary before:to-accent">
            Order
          </span>
        </h1>
        <p className="mt-3 max-w-[540px] text-sm text-muted-foreground">
          Review your items and enter your delivery details. Your order summary opens in WhatsApp so
          our team can confirm availability, the delivery fee and the timing.
        </p>
      </div>

      <CheckoutClient />
    </main>
  )
}
