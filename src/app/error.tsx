'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { buttonVariants } from '@/components/ui/button'

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto flex w-full max-w-[720px] flex-1 flex-col items-center justify-center space-y-5 px-5 py-24 text-center focus:outline-none"
    >
      <h1 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
        Something went wrong
      </h1>
      <p className="max-w-[460px] text-sm text-muted-foreground">
        Sorry about that. Please try again. If it keeps happening, message us on WhatsApp.
      </p>
      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <button type="button" onClick={reset} className={buttonVariants({ size: 'lg' })}>
          Try again
        </button>
        <Link href="/" className={buttonVariants({ variant: 'outline', size: 'lg', className: 'border-border' })}>
          Back to Home
        </Link>
      </div>
    </main>
  )
}
