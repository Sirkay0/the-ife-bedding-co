import type { Metadata } from 'next'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { SITE } from '@/config/site'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto flex w-full max-w-[720px] flex-1 flex-col items-center justify-center space-y-5 px-5 py-24 text-center focus:outline-none"
    >
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
        {SITE.name}
      </p>
      <h1 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
        Page not found
      </h1>
      <p className="max-w-[460px] text-sm text-muted-foreground">
        We couldn’t find the page you were looking for. Explore our full collection of mattresses,
        pillows and bedding instead.
      </p>
      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <Link href="/shop" className={buttonVariants({ size: 'lg' })}>
          Browse All Products
        </Link>
        <Link href="/" className={buttonVariants({ variant: 'outline', size: 'lg', className: 'border-border' })}>
          Back to Home
        </Link>
      </div>
    </main>
  )
}
